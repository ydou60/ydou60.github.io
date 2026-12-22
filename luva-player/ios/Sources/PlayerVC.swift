import UIKit
import MobileVLCKit

struct PlayItem { var url, title, sub: String; var live: Bool; var pos: Double; var many: Bool }

/* Lecteur plein écran (VLC) : direct, films et séries */
class PlayerVC: UIViewController, VLCMediaPlayerDelegate {
    weak var host: WebVC?
    var first: PlayItem?
    private(set) var player = VLCMediaPlayer()
    private var item: PlayItem!
    private var tries = 0, fill = false, sliding = false, closing = false, started = false, gen = 0
    private var crop: UnsafeMutablePointer<CChar>?
    private var hideT: Timer?, saveT: Timer?
    private let screen = UIView(), bar = UIView(), top = UIView(), shade = CAGradientLayer()
    private let titleL = UILabel(), subL = UILabel(), msg = UILabel(), now = UILabel(), total = UILabel()
    private let slider = UISlider(), wait = UIActivityIndicatorView(style: .large)
    private let red = UIColor(red: 1, green: 0.176, blue: 0.239, alpha: 1)
    private var playB: UIButton!, prevB: UIButton!, nextB: UIButton!, backB: UIButton!, fwdB: UIButton!, seekRow: UIStackView!

    override var prefersStatusBarHidden: Bool { true }
    override var prefersHomeIndicatorAutoHidden: Bool { true }
    override var supportedInterfaceOrientations: UIInterfaceOrientationMask { .allButUpsideDown }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .black
        screen.frame = view.bounds; screen.autoresizingMask = [.flexibleWidth, .flexibleHeight]; view.addSubview(screen)
        bar.translatesAutoresizingMaskIntoConstraints = false; top.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(bar); view.addSubview(top)
        shade.colors = [UIColor.clear.cgColor, UIColor.black.withAlphaComponent(0.85).cgColor]; bar.layer.addSublayer(shade)

        titleL.font = .systemFont(ofSize: 20, weight: .bold); titleL.textColor = .white; titleL.numberOfLines = 2
        subL.font = .systemFont(ofSize: 13); subL.textColor = .lightGray
        for l in [now, total] { l.font = .monospacedDigitSystemFont(ofSize: 13, weight: .medium); l.textColor = .white; l.setContentHuggingPriority(.required, for: .horizontal) }
        slider.minimumTrackTintColor = red; slider.accessibilityLabel = "Position dans la vidéo"
        slider.addTarget(self, action: #selector(slideStart), for: .touchDown)
        slider.addTarget(self, action: #selector(slide), for: .valueChanged)
        slider.addTarget(self, action: #selector(slideEnd), for: [.touchUpInside, .touchUpOutside, .touchCancel])

        prevB = btn("chevron.left", "Chaîne précédente") { [weak self] in self?.zap(-1) }
        backB = btn("gobackward.10", "Reculer de 10 secondes") { [weak self] in self?.jump(-10) }
        playB = btn("pause.fill", "Pause", big: true) { [weak self] in self?.toggle() }
        fwdB = btn("goforward.10", "Avancer de 10 secondes") { [weak self] in self?.jump(10) }
        nextB = btn("chevron.right", "Chaîne suivante") { [weak self] in self?.zap(1) }
        let row = UIStackView(arrangedSubviews: [prevB, backB, playB, fwdB, nextB]); row.spacing = 18; row.alignment = .center
        let rowBox = UIStackView(arrangedSubviews: [row]); rowBox.axis = .vertical; rowBox.alignment = .center
        seekRow = UIStackView(arrangedSubviews: [now, slider, total]); seekRow.spacing = 10
        let col = UIStackView(arrangedSubviews: [titleL, subL, seekRow, rowBox]); col.axis = .vertical; col.spacing = 8
        col.translatesAutoresizingMaskIntoConstraints = false; bar.addSubview(col)

        let close = btn("xmark", "Fermer") { [weak self] in self?.close() }
        let opt = btn("slider.horizontal.3", "Audio et sous-titres") { [weak self] in self?.options() }
        let size = btn("arrow.up.left.and.arrow.down.right", "Remplir l'écran") { [weak self] in self?.toggleFill() }
        let gap = UIView(); let tr = UIStackView(arrangedSubviews: [close, gap, size, opt]); tr.spacing = 12
        tr.translatesAutoresizingMaskIntoConstraints = false; top.addSubview(tr)

        msg.textColor = .white; msg.numberOfLines = 0; msg.textAlignment = .center; msg.font = .systemFont(ofSize: 17, weight: .semibold)
        wait.color = .white
        for v in [msg, wait] { v.translatesAutoresizingMaskIntoConstraints = false; view.addSubview(v) }
        let g = view.safeAreaLayoutGuide
        NSLayoutConstraint.activate([
            bar.leadingAnchor.constraint(equalTo: view.leadingAnchor), bar.trailingAnchor.constraint(equalTo: view.trailingAnchor), bar.bottomAnchor.constraint(equalTo: view.bottomAnchor),
            col.topAnchor.constraint(equalTo: bar.topAnchor, constant: 40), col.leadingAnchor.constraint(equalTo: g.leadingAnchor, constant: 20),
            col.trailingAnchor.constraint(equalTo: g.trailingAnchor, constant: -20), col.bottomAnchor.constraint(equalTo: g.bottomAnchor, constant: -12),
            top.topAnchor.constraint(equalTo: g.topAnchor), top.leadingAnchor.constraint(equalTo: g.leadingAnchor), top.trailingAnchor.constraint(equalTo: g.trailingAnchor), top.heightAnchor.constraint(equalToConstant: 70),
            tr.leadingAnchor.constraint(equalTo: top.leadingAnchor, constant: 16), tr.trailingAnchor.constraint(equalTo: top.trailingAnchor, constant: -16), tr.centerYAnchor.constraint(equalTo: top.centerYAnchor),
            msg.centerYAnchor.constraint(equalTo: view.centerYAnchor), msg.leadingAnchor.constraint(equalTo: g.leadingAnchor, constant: 30), msg.trailingAnchor.constraint(equalTo: g.trailingAnchor, constant: -30),
            wait.centerXAnchor.constraint(equalTo: view.centerXAnchor), wait.centerYAnchor.constraint(equalTo: view.centerYAnchor)])

        let tap = UITapGestureRecognizer(target: self, action: #selector(tapped)); screen.addGestureRecognizer(tap)
        for (d, s) in [(UISwipeGestureRecognizer.Direction.up, #selector(swipeUp)), (.down, #selector(swipeDown))] { let w = UISwipeGestureRecognizer(target: self, action: s); w.direction = d; screen.addGestureRecognizer(w) }
        player.delegate = self
        player.drawable = screen
        if let f = first { open(f) }
        saveT = Timer.scheduledTimer(withTimeInterval: 5, repeats: true) { [weak self] _ in self?.savePos() }
    }

    override func viewDidAppear(_ a: Bool) { super.viewDidAppear(a); UIApplication.shared.isIdleTimerDisabled = true }
    override func viewDidLayoutSubviews() {
        super.viewDidLayoutSubviews()
        CATransaction.begin(); CATransaction.setDisableActions(true); shade.frame = bar.bounds; CATransaction.commit()
        applyFill()
    }

    private func btn(_ icon: String, _ label: String, big: Bool = false, _ f: @escaping () -> Void) -> UIButton {
        let b = UIButton(type: .system, primaryAction: UIAction { _ in f() }), s: CGFloat = big ? 64 : 48
        b.setImage(UIImage(systemName: icon, withConfiguration: UIImage.SymbolConfiguration(pointSize: big ? 26 : 19, weight: .bold)), for: .normal)
        b.tintColor = .white; b.backgroundColor = big ? red : UIColor(white: 0.12, alpha: 0.8); b.layer.cornerRadius = s / 2; b.accessibilityLabel = label
        b.widthAnchor.constraint(equalToConstant: s).isActive = true; b.heightAnchor.constraint(equalToConstant: s).isActive = true
        return b
    }

    // MARK: lecture
    func open(_ i: PlayItem) { savePos(); item = i; tries = 0; start(); show() }

    private func start() {
        gen += 1; let g = gen; started = false
        msg.text = ""; wait.startAnimating()
        titleL.text = item.title; subL.text = item.sub
        seekRow.isHidden = item.live; backB.isHidden = item.live; fwdB.isHidden = item.live; prevB.isHidden = !item.many; nextB.isHidden = !item.many
        slider.value = 0; now.text = "0:00"; total.text = "0:00"
        var s = item.url
        // en direct : flux direct d'abord, puis l'autre format
        if item.live, tries % 2 == 0, s.range(of: "/live/") != nil, s.hasSuffix(".m3u8") { s = String(s.dropLast(5)) + ".ts" }
        guard let u = URL(string: s) else { fail(); return }
        player.stop()
        let m = VLCMedia(url: u)
        m.addOption(":network-caching=1500"); m.addOption(":http-reconnect")
        if item.pos > 0 { m.addOption(":start-time=\(Int(item.pos))") }
        player.media = m; player.play()
        DispatchQueue.main.asyncAfter(deadline: .now() + 14) { [weak self] in if let s = self, s.gen == g, !s.started { s.retry() } }
    }

    private func retry() {
        guard !closing else { return }
        if tries < 2 { tries += 1; start() } else { fail() }
    }
    private func fail() {
        gen += 1; player.stop(); wait.stopAnimating()
        msg.text = (item.live ? "Cette chaîne ne répond pas" : "Cette vidéo ne répond pas") + " chez ton fournisseur.\nVérifie aussi que l'abonnement n'est pas utilisé sur un autre appareil."
        show()
    }

    func mediaPlayerStateChanged(_ n: Notification) {
        guard !closing else { return }
        DispatchQueue.main.async {
            switch self.player.state {
            case .playing: self.icon()
            case .paused: self.icon()
            case .error: let g = self.gen; DispatchQueue.main.asyncAfter(deadline: .now() + 0.8) { if g == self.gen { self.retry() } }
            case .ended: if self.item.live { self.tries = 0; self.start() } else { self.host?.js("iosPos(1,1)"); self.finished() }
            default: break
            }
        }
    }
    private func finished() { if item.many { zap(1) } else { close() } }

    func mediaPlayerTimeChanged(_ n: Notification) {
        guard !closing, item != nil else { return }
        if !started { started = true; wait.stopAnimating(); msg.text = ""; applyFill(); hideLater() }
        if item.live || sliding { return }
        let t = seconds(), d = duration()
        now.text = fmt(t); total.text = fmt(d); if d > 0 { slider.value = Float(t / d) }
    }

    private func seconds() -> Double { Double(player.time.intValue) / 1000 }
    private func duration() -> Double { Double(player.media?.length.intValue ?? 0) / 1000 }
    private func fmt(_ s: Double) -> String { let i = max(0, Int(s)); return i >= 3600 ? String(format: "%d:%02d:%02d", i / 3600, i / 60 % 60, i % 60) : String(format: "%d:%02d", i / 60, i % 60) }
    private func savePos() { if started, let i = item, !i.live { host?.js("iosPos(\(Int(seconds())),\(Int(duration())))") } }

    // MARK: commandes
    private func icon() {
        let p = player.isPlaying
        playB.setImage(UIImage(systemName: p ? "pause.fill" : "play.fill", withConfiguration: UIImage.SymbolConfiguration(pointSize: 26, weight: .bold)), for: .normal)
        playB.accessibilityLabel = p ? "Pause" : "Lecture"
    }
    private func toggle() {
        if msg.text?.isEmpty == false { tries = 0; start(); return }
        if player.isPlaying { player.pause() } else { player.play() }
        show()
    }
    private func jump(_ s: Int32) { if s > 0 { player.jumpForward(s) } else { player.jumpBackward(-s) }; show() }
    private func zap(_ d: Int) { savePos(); host?.js("iosZap(\(d))") }
    @objc private func swipeUp() { if item.live && item.many { zap(1) } }
    @objc private func swipeDown() { if item.live && item.many { zap(-1) } else { close() } }
    @objc private func slideStart() { sliding = true; hideT?.invalidate() }
    @objc private func slide() { now.text = fmt(Double(slider.value) * duration()) }
    @objc private func slideEnd() { let d = duration(); if d > 0 { player.time = VLCTime(int: Int32(Double(slider.value) * d * 1000)) }; sliding = false; hideLater() }

    private func toggleFill() { fill.toggle(); applyFill(); show() }
    private func applyFill() {
        let b = screen.bounds
        let old = crop
        crop = fill && b.width > 0 ? strdup("\(Int(b.width)):\(Int(b.height))") : nil
        player.videoCropGeometry = crop
        free(old)
    }

    private func options() {
        let a = UIAlertController(title: "Audio et sous-titres", message: nil, preferredStyle: .actionSheet)
        let an = player.audioTrackNames as? [String] ?? [], ai = player.audioTrackIndexes as? [NSNumber] ?? []
        for (n, i) in zip(an, ai) where i.int32Value >= 0 { a.addAction(UIAlertAction(title: (i.int32Value == player.currentAudioTrackIndex ? "✓ " : "") + "Audio : " + n, style: .default) { _ in self.player.currentAudioTrackIndex = i.int32Value }) }
        let sn = player.videoSubTitlesNames as? [String] ?? [], si = player.videoSubTitlesIndexes as? [NSNumber] ?? []
        for (n, i) in zip(sn, si) { a.addAction(UIAlertAction(title: (i.int32Value == player.currentVideoSubTitleIndex ? "✓ " : "") + "Sous-titres : " + (i.int32Value < 0 ? "désactivés" : n), style: .default) { _ in self.player.currentVideoSubTitleIndex = i.int32Value }) }
        a.addAction(UIAlertAction(title: "Fermer", style: .cancel))
        a.popoverPresentationController?.sourceView = top; a.popoverPresentationController?.sourceRect = top.bounds
        present(a, animated: true)
    }

    @objc private func tapped() { if bar.alpha > 0.5 { hide() } else { show() } }
    private func show() { UIView.animate(withDuration: 0.2) { self.bar.alpha = 1; self.top.alpha = 1 }; hideLater() }
    private func hide() { hideT?.invalidate(); if msg.text?.isEmpty == false { return }; UIView.animate(withDuration: 0.25) { self.bar.alpha = 0; self.top.alpha = 0 } }
    private func hideLater() { hideT?.invalidate(); hideT = Timer.scheduledTimer(withTimeInterval: 4, repeats: false) { [weak self] _ in if self?.player.isPlaying == true { self?.hide() } } }

    func close() {
        guard !closing else { return }
        savePos(); closing = true; gen += 1; hideT?.invalidate(); saveT?.invalidate()
        player.delegate = nil; player.stop(); UIApplication.shared.isIdleTimerDisabled = false
        dismiss(animated: true) { self.host?.js("iosClosed()") }
    }

    var status: String { "etat=\(player.state.rawValue) lecture=\(player.isPlaying) temps=\(player.time.intValue) taille=\(Int(player.videoSize.width))x\(Int(player.videoSize.height)) url=\(player.media?.url?.lastPathComponent ?? "-")" }
}
