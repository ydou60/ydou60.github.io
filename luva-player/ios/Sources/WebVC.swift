import UIKit
import WebKit
import Vision

/* L'interface de Luva Player dans une page embarquée ; le réseau passe par l'appli (le « http » est donc accepté). */
class WebVC: UIViewController, WKURLSchemeHandler, WKScriptMessageHandlerWithReply, WKNavigationDelegate, WKUIDelegate {
    var web: WKWebView!
    private var live = Set<ObjectIdentifier>()
    private lazy var net: URLSession = {
        let c = URLSessionConfiguration.default
        c.timeoutIntervalForRequest = 180
        c.requestCachePolicy = .reloadIgnoringLocalCacheData
        return URLSession(configuration: c)
    }()

    static let bridge = """
    (function(){
      var of=window.fetch.bind(window);
      window.fetch=function(u,o){var s=typeof u==='string'?u:(u&&u.url)||String(u);
        if(/^https?:/i.test(s)&&(!o||!o.method||o.method==='GET'))return of('luva://app/__net?u='+encodeURIComponent(s));return of(u,o)};
      var post=function(m){return window.webkit.messageHandlers.luva.postMessage(m)};
      window.LuvaIOS={
        play:function(o){o.k='play';post(o)},
        ocr:function(f){return new Promise(function(ok,ko){var r=new FileReader();r.onerror=ko;r.onload=function(){post({k:'ocr',d:String(r.result).split(',')[1]}).then(function(t){t?ok(t):ko(new Error('vide'))},ko)};r.readAsDataURL(f)})}};
    })();
    """

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor(red: 0.027, green: 0.027, blue: 0.039, alpha: 1)
        let c = WKWebViewConfiguration()
        c.setURLSchemeHandler(self, forURLScheme: "luva")
        c.allowsInlineMediaPlayback = true
        c.mediaTypesRequiringUserActionForPlayback = []
        c.userContentController.addUserScript(WKUserScript(source: WebVC.bridge, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        c.userContentController.addScriptMessageHandler(self, contentWorld: .page, name: "luva")
        web = WKWebView(frame: view.bounds, configuration: c)
        web.translatesAutoresizingMaskIntoConstraints = false
        web.isOpaque = false
        web.backgroundColor = view.backgroundColor
        web.scrollView.backgroundColor = view.backgroundColor
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.navigationDelegate = self
        web.uiDelegate = self
        view.addSubview(web)
        let g = view.safeAreaLayoutGuide
        NSLayoutConstraint.activate([web.topAnchor.constraint(equalTo: g.topAnchor), web.bottomAnchor.constraint(equalTo: view.bottomAnchor),
                                     web.leadingAnchor.constraint(equalTo: g.leadingAnchor), web.trailingAnchor.constraint(equalTo: g.trailingAnchor)])
        web.load(URLRequest(url: URL(string: "luva://app/index.html")!))
        #if DEBUG
        if let t = UserDefaults.standard.string(forKey: "luvatest") { SelfTest.run(self, server: t) }
        #endif
    }

    override var preferredStatusBarStyle: UIStatusBarStyle { .lightContent }

    func js(_ s: String) { DispatchQueue.main.async { self.web.evaluateJavaScript(s, completionHandler: nil) } }

    // MARK: fichiers de l'appli et réseau
    func webView(_ w: WKWebView, start task: WKURLSchemeTask) {
        let id = ObjectIdentifier(task); live.insert(id)
        guard let url = task.request.url, let comp = URLComponents(url: url, resolvingAgainstBaseURL: false) else { return }
        if url.path == "/__net", let s = comp.queryItems?.first(where: { $0.name == "u" })?.value, let u = URL(string: s) {
            net.dataTask(with: u) { d, r, _ in
                DispatchQueue.main.async {
                    guard self.live.contains(id) else { return }
                    let h = r as? HTTPURLResponse
                    self.reply(task, url, h?.statusCode ?? 502, h?.mimeType ?? "text/plain", d ?? Data())
                    self.live.remove(id)
                }
            }.resume()
            return
        }
        let name = url.path == "/" ? "index.html" : String(url.path.dropFirst())
        let base = Bundle.main.resourceURL!.appendingPathComponent("www").standardizedFileURL
        let f = base.appendingPathComponent(name).standardizedFileURL
        let types = ["html": "text/html", "js": "text/javascript", "json": "application/json", "png": "image/png", "wav": "audio/wav"]
        if f.path.hasPrefix(base.path), let d = try? Data(contentsOf: f) { reply(task, url, 200, types[f.pathExtension] ?? "application/octet-stream", d) }
        else { reply(task, url, 404, "text/plain", Data()) }
        live.remove(id)
    }

    private func reply(_ t: WKURLSchemeTask, _ u: URL, _ code: Int, _ mime: String, _ d: Data) {
        let text = mime.hasPrefix("text") || mime.contains("json")
        let h = ["Content-Type": mime + (text ? "; charset=utf-8" : ""), "Content-Length": String(d.count), "Access-Control-Allow-Origin": "*", "Cache-Control": "no-store"]
        t.didReceive(HTTPURLResponse(url: u, statusCode: code, httpVersion: "HTTP/1.1", headerFields: h)!)
        t.didReceive(d)
        t.didFinish()
    }

    func webView(_ w: WKWebView, stop task: WKURLSchemeTask) { live.remove(ObjectIdentifier(task)) }

    // MARK: demandes de la page
    func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage, replyHandler: @escaping (Any?, String?) -> Void) {
        guard let o = m.body as? [String: Any], let k = o["k"] as? String else { replyHandler(nil, "?"); return }
        if k == "play" {
            replyHandler(true, nil)
            let it = PlayItem(url: o["url"] as? String ?? "", title: o["title"] as? String ?? "", sub: o["sub"] as? String ?? "",
                              live: o["live"] as? Bool ?? false, pos: o["pos"] as? Double ?? 0, many: o["many"] as? Bool ?? false)
            if let p = presentedViewController as? PlayerVC { p.open(it) }
            else {
                let p = PlayerVC(); p.host = self; p.modalPresentationStyle = .fullScreen; p.first = it
                if let other = presentedViewController { other.dismiss(animated: false) { self.present(p, animated: true) } } else { present(p, animated: true) }
            }
        } else if k == "ocr", let s = o["d"] as? String, let d = Data(base64Encoded: s), let im = UIImage(data: d)?.cgImage {
            DispatchQueue.global(qos: .userInitiated).async {
                let r = VNRecognizeTextRequest()
                r.recognitionLevel = .accurate; r.usesLanguageCorrection = false
                try? VNImageRequestHandler(cgImage: im, options: [:]).perform([r])
                let obs = (r.results as? [VNRecognizedTextObservation]) ?? []
                // regroupe ce qui est sur la même ligne, de haut en bas puis de gauche à droite
                var rows: [[VNRecognizedTextObservation]] = []
                for b in obs.sorted(by: { $0.boundingBox.midY > $1.boundingBox.midY }) {
                    if let l = rows.last?.first, abs(l.boundingBox.midY - b.boundingBox.midY) < l.boundingBox.height * 0.5 { rows[rows.count - 1].append(b) } else { rows.append([b]) }
                }
                let t = rows.map { $0.sorted { $0.boundingBox.minX < $1.boundingBox.minX }.compactMap { $0.topCandidates(1).first?.string }.joined(separator: " ") }.joined(separator: "\n")
                DispatchQueue.main.async { replyHandler(t, nil) }
            }
        } else { replyHandler(nil, "?") }
    }

    // MARK: liens extérieurs et messages
    func webView(_ w: WKWebView, decidePolicyFor a: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        if a.targetFrame?.isMainFrame != false, let u = a.request.url, let s = u.scheme, s.hasPrefix("http") { UIApplication.shared.open(u); decisionHandler(.cancel); return }
        decisionHandler(.allow)
    }
    func webView(_ w: WKWebView, createWebViewWith c: WKWebViewConfiguration, for a: WKNavigationAction, windowFeatures f: WKWindowFeatures) -> WKWebView? {
        if let u = a.request.url, let s = u.scheme, s.hasPrefix("http") { UIApplication.shared.open(u) }
        return nil
    }
    func webView(_ w: WKWebView, runJavaScriptConfirmPanelWithMessage m: String, initiatedByFrame f: WKFrameInfo, completionHandler: @escaping (Bool) -> Void) {
        let a = UIAlertController(title: nil, message: m, preferredStyle: .alert)
        a.addAction(UIAlertAction(title: "Annuler", style: .cancel) { _ in completionHandler(false) })
        a.addAction(UIAlertAction(title: "OK", style: .default) { _ in completionHandler(true) })
        present(a, animated: true)
    }
    func webViewWebContentProcessDidTerminate(_ w: WKWebView) { w.reload() }
}
