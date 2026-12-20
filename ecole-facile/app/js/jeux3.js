// Izi School : les vrais jeux (on joue pour de vrai, les bonnes réponses sont la clé pour gagner, on peut perdre).
// Ce fichier : le moteur commun (questions, révision espacée, récompenses, écran de fin) + MIND BREAKERS (tir spatial).

// ═════════ Moteur commun ═════════
function vjCore(deck, id, n = 8) {
  const gates = gmGates(deck, n)
  const queue = [...gates], again = new Set(), mastered = []
  const st = { first: 0, done: 0, total: gates.length, combo: 0, best: 0, xp: 0, score: 0 }
  return {
    gates, st, again,
    next: () => queue.shift() || null,
    left: () => queue.length,
    // une réponse juste : ok1 = du premier coup
    right(g, ok1) {
      const qid = String(g.id).split(':')[0]
      if (ok1) { st.first++; st.combo++; st.best = Math.max(st.best, st.combo); st.xp += 15; GU().xp = (GU().xp || 0) + 15; if (!mastered.includes(qid)) mastered.push(qid) }
      else { st.combo = 0; if (!again.has(g.id)) { again.add(g.id); queue.push({ ...g, opts: shuffle(g.opts) }) } }
      srs(qid, ok1); st.done++; store()
    },
    wrong(g) { st.combo = 0 },
    // fin de partie : écran commun
    end({ win, title, sub, extra, again: replay, unlock }) {
      const total = st.total, n20 = Math.round(20 * st.first / Math.max(1, total))
      const rec = (GU()[id + 'Rec'] = GU()[id + 'Rec'] || { games: 0, best: 0, top: [] }); rec.games++
      const isRecord = win && st.score > (rec.best || 0); if (win) { rec.best = Math.max(rec.best || 0, st.score); rec.top = [...(rec.top || []), st.score].sort((a, b) => b - a).slice(0, 5) }
      const rw = win ? earn(n20, id + ':' + deck.id, false, st.first === total) : { coins: 0, bonusMsgs: [], repeat: false }
      store()
      const stars = !win ? 0 : st.first === total ? 3 : st.first >= total * .75 ? 2 : 1
      const missed = gates.filter((c) => again.has(c.id)), g = gmGame(id)
      if (win) { confetti(60); beep([523, 659, 784, 1047]) } else beep([392, 330, 262])
      mount(h('div', { className: 'iz gm-end' + (win ? '' : ' lost') },
        h('div', { className: 'gm-stars' }, [0, 1, 2].map((i) => h('span', { className: i < stars ? 'on' : '', style: `animation-delay:${i * .15}s`, html: icon('star', i === 1 ? 72 : 54, 0) }))),
        h('h1', {}, title), h('p', { className: 'iz-sub', style: 'text-align:center' }, sub || `${deck.t} · ${st.first} sur ${total} du premier coup`),
        isRecord && rec.games > 1 && h('p', { className: 'gm-record' }, 'Nouveau record !'),
        unlock ? h('div', { className: 'vj-unlock' + (unlock.ok ? '' : ' no') }, h('b', {}, unlock.ok ? unlock.t : 'Pas encore débloqué'), h('small', {}, unlock.ok ? unlock.s : unlock.need)) : null,
        extra || null,
        h('div', { className: 'gm-stats' }, h('span', {}, h('b', {}, String(st.score)), 'points'), h('span', {}, h('b', {}, '+' + st.xp), 'XP'), h('span', {}, h('b', {}, rw.coins ? '+' + rw.coins : '0'), 'gouttes'), h('span', {}, h('b', {}, 'x' + st.best), 'meilleur combo')),
        win && !rw.coins && h('p', { className: 'iz-sub', style: 'text-align:center' }, rw.repeat ? 'Gouttes déjà gagnées cette semaine avec cette leçon.' : 'Pour gagner des gouttes : au moins 18/20.'),
        ...rw.bonusMsgs.map((m) => h('p', { className: 'iz-sub', style: 'text-align:center' }, m)),
        rec.top?.length ? h('div', { className: 'card gm-top' }, h('p', { className: 'kicker' }, 'Tes meilleurs scores'), h('ol', {}, rec.top.map((v) => h('li', { className: v === st.score ? 'me' : '' }, h('b', {}, String(v)), ' points')))) : null,
        missed.length ? h('div', { className: 'card' }, h('p', { className: 'kicker' }, 'À retravailler (elles reviendront)'), h('ul', { className: 'gm-miss' }, missed.map((c) => h('li', {}, h('b', {}, c.q), h('p', {}, 'Réponse : ' + c.good))))) : null,
        h('button', { className: 'iz-cta', onclick: () => replay(deck) }, icoEl('play', 16, 0), win ? 'Rejouer' : 'Réessayer'),
        h('button', { className: 'btn ghost', onclick: () => pickLesson(g, gmBack(deck)) }, 'Changer de leçon'),
        h('button', { className: 'btn ghost', onclick: () => universePage() }, 'Changer de jeu')))
      gmSay([win ? (stars === 3 ? 'Victoire parfaite !' : 'Victoire !') : 'Mission échouée. Tu peux réessayer, tu vas y arriver.'])
    },
  }
}
// écran d'accueil d'un jeu (histoire, progression, règles)
function vjIntro(id, deck, { story, prog, rules, go }) {
  const g = gmGame(id), wrap = h('div', { className: 'gm vj-introwrap gm-' + id })
  const close = () => { wrap.remove(); document.body.classList.remove('gm-on') }
  wrap.append(h('div', { className: 'gm-intro' },
    h('button', { className: 'gm-x gm-intro-x', 'aria-label': 'Retour', onclick: () => { close(); pickLesson(g, gmBack(deck)) } }, icoEl('left', 18, 2.8)),
    h('div', { className: 'gm-intro-img' }, h('img', { src: g.img, alt: '' })),
    h('h1', {}, g.name), h('p', { className: 'gm-intro-sub' }, `Avec ta leçon : ${deck.t}`),
    story && h('div', { className: 'vj-story' }, story),
    prog || null,
    h('ul', { className: 'gm-rules' }, ...(rules || []).map((r) => h('li', {}, r))),
    h('button', { className: 'iz-cta', onclick: () => { try { unlockAudio() } catch {} close(); go() } }, icoEl('play', 16, 0), 'C’est parti')))
  document.body.append(wrap); document.body.classList.add('gm-on'); wrap.id = 'gm'
  wrap.__test = { close, start: () => { close(); go() } }
}
// petit utilitaire : couper un texte en lignes pour le canvas
function vjWrap(ctx, t, maxW) { const words = String(t).split(/\s+/), out = []; let cur = ''; for (const w of words) { const s = cur ? cur + ' ' + w : w; if (ctx.measureText(s).width > maxW && cur) { out.push(cur); cur = w } else cur = s } if (cur) out.push(cur); return out }
const vjRound = (ctx, x, y, w, h, r) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath() }

// ═════════ MIND BREAKERS · tir spatial ═════════
// Histoire : une pluie d'astéroïdes fonce sur la planète École. Chaque astéroïde porte une réponse :
// il faut détruire le bon (3 tirs), esquiver les débris, survivre avec 3 vies et battre le vaisseau-mère.
const MB_SHIPS = [['Éclair', '#2fb4ff', 0], ['Comète', '#ff7bb8', 2], ['Phénix', '#ffb03a', 4], ['Nova', '#5fe39b', 6], ['Spectre', '#c79bff', 8]]
const MBS = () => (GU().mb = GU().mb || { sector: 1, ship: 0, wins: 0 })
function mbGame(deck) {
  const m = MBS(), unlocked = MB_SHIPS.filter((s) => m.sector - 1 >= s[2])
  vjIntro('mind', deck, {
    story: 'Alerte ! Une pluie d’astéroïdes fonce sur la planète École. Chacun porte une réponse : seuls les tirs sur la bonne réponse peuvent les briser. Si un mauvais astéroïde explose, ses débris foncent sur toi.',
    prog: h('div', { className: 'vj-prog' }, h('b', {}, `Secteur ${m.sector}`), h('small', {}, `${m.wins} victoires · plus tu avances, plus ça va vite`),
      h('div', { className: 'vj-ships' }, MB_SHIPS.map((s, i) => { const ok = unlocked.includes(s); return h('button', { className: 'vj-ship' + (m.ship === i ? ' on' : '') + (ok ? '' : ' lock'), style: `--c:${s[1]}`, onclick: (e) => { if (!ok) return guToast(`Débloqué au secteur ${s[2] + 1}`); m.ship = i; store(); e.currentTarget.parentNode.querySelectorAll('.vj-ship').forEach((b) => b.classList.remove('on')); e.currentTarget.classList.add('on') } }, h('i'), h('small', {}, ok ? s[0] : `Secteur ${s[2] + 1}`)) }))),
    rules: ['Glisse le doigt pour piloter : ton vaisseau tire tout seul.', 'Tire sur l’astéroïde de la BONNE réponse (3 tirs). Esquive les débris et les cailloux.', '3 vies. Les bonus : bouclier et triple tir. À la fin : le vaisseau-mère.', 'Pour passer au secteur suivant : au moins 6 bonnes réponses sur 8 du premier coup.'],
    go: () => mbPlay(deck),
  })
}
function mbPlay(deck) {
  stopVoice(); document.getElementById('gm')?.remove()
  const core = vjCore(deck, 'mind'); if (!core.gates.length) return guToast('Pas assez de questions dans cette leçon.')
  const m = MBS(), ship = MB_SHIPS[m.ship] || MB_SHIPS[0], speed = 1 + (m.sector - 1) * .12
  const wrap = h('div', { id: 'gm', className: 'gm vj-mind' }), cv = h('canvas'), ctx = cv.getContext('2d')
  const hud = h('div', { className: 'gm-hud' }, h('button', { className: 'gm-x', 'aria-label': 'Quitter', onclick: () => quit() }, icoEl('x', 16, 3)), h('div', { className: 'gm-prog' }), h('b', { className: 'gm-score' }, '0'))
  const qbox = h('div', { className: 'vj-q' }), help = h('div', { className: 'gm-help vj-help', hidden: true })
  wrap.append(cv, hud, qbox, help); document.body.append(wrap); document.body.classList.add('gm-on')
  let W = 0, H = 0, dpr = 1
  const fit = () => { dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px' }
  fit(); addEventListener('resize', fit)
  const P = { x: W / 2, y: H - 120, tx: W / 2, lives: 3, inv: 0, shield: 0, triple: 0 }
  let bullets = [], rocks = [], asts = [], parts = [], pows = [], stars = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), z: .3 + Math.random() * .7 }))
  let gate = null, tries = 0, alive = true, last = performance.now(), fireT = 0, rockT = 2, boss = null, phase = 'play', shake = 0, msgT = 0, msg = ''
  const prog = hud.children[1], scoreEl = hud.children[2]
  const drawProg = () => prog.replaceChildren(...core.gates.map((_, i) => h('i', { className: i < core.st.done ? 'ok' : i === core.st.done ? 'cur' : '' })))
  const setScore = (v) => { core.st.score = v; scoreEl.textContent = String(v) }
  const flash = (t) => { msg = t; msgT = 1.4 }
  const boom = (x, y, col, n = 18, sp = 220) => { for (let i = 0; i < n; i++) { const a = Math.random() * 7, v = 40 + Math.random() * sp; parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: .6 + Math.random() * .5, col, r: 2 + Math.random() * 3 }) } }
  // les commandes : le doigt (ou la souris) donne la position du vaisseau
  const move = (e) => { const t = e.touches ? e.touches[0] : e; if (t) P.tx = Math.max(24, Math.min(W - 24, t.clientX)) }
  cv.addEventListener('pointerdown', move); cv.addEventListener('pointermove', move); cv.addEventListener('touchmove', (e) => { e.preventDefault(); move(e) }, { passive: false })
  const key = (e) => { if (e.key === 'ArrowLeft') P.tx = Math.max(24, P.tx - 40); if (e.key === 'ArrowRight') P.tx = Math.min(W - 24, P.tx + 40) }; addEventListener('keydown', key)
  function showQ() {
    let fig = null; try { fig = gate.d ? drawEl(gate.d) : null } catch {}
    qbox.replaceChildren(h('p', { className: 'gm-k' }, boss ? 'VAISSEAU-MÈRE · dernière question' : `Vague ${core.st.done + 1} sur ${core.st.total} · secteur ${m.sector}`), h('div', { className: 'gm-qt' }, gate.q), ...(fig ? [h('div', { className: 'gm-fig' }, fig)] : []))
    gmSay(gate.q)
  }
  function spawnWave() {
    help.hidden = true; tries = 0; drawProg()
    gate = core.next()
    if (!gate) return startBoss()
    showQ()
    const n = gate.opts.length, top = qbox.getBoundingClientRect().bottom + 10
    asts = gate.opts.map((o, k) => { ctx.font = '800 14px Plus Jakarta Sans, Nunito, sans-serif'; const r = Math.max(42, Math.min(62, (W - 30) / n / 2 - 6)); return { txt: o, good: o === gate.good, x: (k + .5) * W / n, y: top - 120 - k * 30, r, hp: 3, vy: (22 + Math.random() * 8) * speed, rot: Math.random() * 6, lines: null, hit: 0, ph: Math.random() * 6 } })
  }
  function startBoss() {
    // le boss : une question ratée (ou la dernière) revient sur le vaisseau-mère
    const pool = core.gates.filter((g) => core.again.has(g.id)); const g = pool.length ? pick(pool) : pick(core.gates)
    gate = { ...g, opts: shuffle(g.opts) }; tries = 0; boss = { x: W / 2, y: -140, hp: 4, max: 4, t: 0 }
    flash('Le vaisseau-mère arrive !'); showQ(); gmSfx('horn')
    const n = gate.opts.length
    asts = gate.opts.map((o, k) => ({ txt: o, good: o === gate.good, x: (k + .5) * W / n, y: 0, r: 40, hp: 4, vy: 0, rot: 0, boss: true, hit: 0, ph: k }))
  }
  function hurt() {
    if (P.inv > 0) return
    if (P.shield > 0) { P.shield = 0; boom(P.x, P.y, '#8ee8ff', 14); flash('Bouclier détruit'); P.inv = 1; return }
    P.lives--; P.inv = 1.8; shake = .5; gmBuzz([60, 40, 60]); gmSfx('crash'); boom(P.x, P.y, '#ff4a1c', 24)
    if (P.lives <= 0) { phase = 'dead'; flash('Vaisseau détruit…'); setTimeout(() => finish(false), 1600) }
  }
  function astDestroyed(a) {
    boom(a.x, a.y, a.good ? '#ffe08a' : '#ff7bb8', 30, 300); gmSfx('crash'); shake = .25
    if (a.good) {
      const ok1 = tries === 0; core.right(gate, ok1)
      const pts = (ok1 ? 150 : 60) * Math.max(1, core.st.combo); setScore(core.st.score + pts); flash(ok1 ? (core.st.combo >= 3 ? `Combo x${core.st.combo} ! +${pts}` : `+${pts}`) : `+${pts}`)
      gmSfx('good'); gmBuzz(40)
      for (const o of asts) if (o !== a) boom(o.x, o.y, '#9aa5b1', 10, 120)
      asts = []
      if (boss) { boss.hp = 0; boom(boss.x, boss.y, '#ffe08a', 80, 420); setTimeout(() => finish(true), 1300); phase = 'won'; return }
      if (Math.random() < .35) pows.push({ x: a.x, y: a.y, t: Math.random() < .5 ? 'shield' : 'triple', vy: 70 })
      setTimeout(() => { if (alive && phase === 'play') spawnWave() }, 900)
    } else {
      tries++; core.wrong(gate); gmSfx('bad')
      for (let i = 0; i < 6; i++) { const ang = Math.atan2(P.y - a.y, P.x - a.x) + (Math.random() - .5) * .9; rocks.push({ x: a.x, y: a.y, vx: Math.cos(ang) * 170 * speed, vy: Math.sin(ang) * 170 * speed, r: 7 + Math.random() * 6, frag: true }) }
      asts = asts.filter((o) => o !== a)
      const left = asts.length
      if (tries >= 2 || left <= 1) { help.replaceChildren(h('b', {}, 'L’explication'), h('p', {}, `La bonne réponse : « ${gate.good} ». ${gate.why || ''}`)); gmSay([`La bonne réponse, c’est ${gate.good}.`, gate.why || '']) }
      else { const tip = gate.why ? gate.why.split(/(?<=[.!?])\s/)[0].replace(new RegExp(String(gate.good).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), '…') : ''; help.replaceChildren(h('b', {}, 'Mauvaise cible !'), h('p', {}, tip ? 'Indice : ' + tip : 'Relis bien la question.')) }
      help.hidden = false
    }
  }
  function step(dt) {
    if (phase === 'dead') { parts.forEach((p) => { p.x += p.vx * dt; p.y += p.vy * dt; p.t -= dt }); parts = parts.filter((p) => p.t > 0); return }
    P.x += (P.tx - P.x) * Math.min(1, dt * 12); P.inv = Math.max(0, P.inv - dt); P.triple = Math.max(0, P.triple - dt); shake = Math.max(0, shake - dt); msgT = Math.max(0, msgT - dt)
    for (const s of stars) { s.y += dt * .08 * s.z * speed; if (s.y > 1) { s.y = 0; s.x = Math.random() } }
    fireT -= dt
    if (fireT <= 0 && phase === 'play') { fireT = .22; const xs = P.triple > 0 ? [-14, 0, 14] : [0]; for (const dx of xs) bullets.push({ x: P.x + dx, y: P.y - 26, vx: dx * 4, vy: -620 }); gmSfx('step') }
    bullets.forEach((b) => { b.x += b.vx * dt; b.y += b.vy * dt }); bullets = bullets.filter((b) => b.y > -20)
    // cailloux : à esquiver (ou à détruire pour des points)
    rockT -= dt
    if (rockT <= 0 && phase === 'play' && !boss) { rockT = Math.max(.7, 2.4 - core.st.done * .15) / speed; rocks.push({ x: 20 + Math.random() * (W - 40), y: -20, vx: (Math.random() - .5) * 40, vy: (90 + Math.random() * 60) * speed, r: 9 + Math.random() * 9 }) }
    rocks.forEach((r) => { r.x += r.vx * dt; r.y += r.vy * dt }); rocks = rocks.filter((r) => r.y < H + 30 && r.x > -30 && r.x < W + 30)
    const qb = qbox.getBoundingClientRect().bottom
    for (const a of asts) {
      a.ph += dt; a.rot += dt * .5
      if (a.boss && boss) { const k = asts.indexOf(a), n = asts.length; a.x = boss.x + (k - (n - 1) / 2) * Math.min(110, W / n - 8); a.y = boss.y + 70 + Math.sin(a.ph * 2) * 6 }
      else { const target = qb + a.r + 10; if (a.y < target) a.y += Math.max(a.vy, (target - a.y) * 3) * dt; else a.y += a.vy * dt * .35; a.x += Math.sin(a.ph * 1.3) * 18 * dt }
      a.hit = Math.max(0, a.hit - dt * 4)
      if (a.y > H - 60 && !a.boss) {   // l'astéroïde passe : si c'était le bon, c'est une erreur
        if (a.good) { tries = 2; core.wrong(gate); boom(a.x, H - 40, '#ff4a1c', 30); hurt(); asts = []; help.replaceChildren(h('b', {}, 'Raté, il est passé !'), h('p', {}, `La bonne réponse était « ${gate.good} ». ${gate.why || ''}`)); help.hidden = false
          const keep = gate; core.right(keep, false); setTimeout(() => { if (alive && phase === 'play') spawnWave() }, 2200) }
        else asts = asts.filter((o) => o !== a)
      }
    }
    if (boss) { boss.t += dt; const ty = qb + 70; boss.y += (ty - boss.y) * Math.min(1, dt * 1.5); boss.x = W / 2 + Math.sin(boss.t * .7) * (W * .18)
      if (phase === 'play' && Math.random() < dt * .9 * speed) rocks.push({ x: boss.x + (Math.random() - .5) * 120, y: boss.y + 40, vx: (P.x - boss.x) * .3, vy: 160 * speed, r: 8, frag: true }) }
    // collisions tirs → astéroïdes / cailloux
    for (const b of bullets) {
      for (const a of asts) if (Math.hypot(b.x - a.x, b.y - a.y) < a.r) { b.y = -99; a.hp--; a.hit = 1; if (a.boss && a.good && boss) boss.hp = a.hp; setScore(core.st.score + 5); if (a.hp <= 0) { astDestroyed(a); break } }
      for (const r of rocks) if (Math.hypot(b.x - r.x, b.y - r.y) < r.r + 4) { b.y = -99; boom(r.x, r.y, '#9aa5b1', 6); r.y = H + 99; setScore(core.st.score + 10) }
    }
    // collisions vaisseau
    for (const r of rocks) if (Math.hypot(P.x - r.x, P.y - r.y) < r.r + 16) { r.y = H + 99; hurt() }
    for (const p of pows) { p.y += p.vy * dt; if (Math.hypot(P.x - p.x, P.y - p.y) < 30) { p.y = H + 99; if (p.t === 'shield') { P.shield = 1; flash('Bouclier !') } else { P.triple = 8; flash('Triple tir !') } gmSfx('drop') } }
    pows = pows.filter((p) => p.y < H + 20)
    parts.forEach((p) => { p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .97; p.vy *= .97; p.t -= dt }); parts = parts.filter((p) => p.t > 0)
  }
  function draw(t) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const sx = shake ? (Math.random() - .5) * 10 * shake : 0, sy = shake ? (Math.random() - .5) * 10 * shake : 0
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b0820'); g.addColorStop(1, ['#1d1450', '#0e2a4a', '#3a1030', '#103a2a'][(m.sector - 1) % 4]); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)
    ctx.translate(sx, sy)
    for (const s of stars) { ctx.fillStyle = `rgba(255,255,255,${s.z})`; ctx.fillRect(s.x * W, s.y * H, s.z * 2, s.z * 2) }
    // vaisseau-mère
    if (boss && boss.hp > 0) { ctx.save(); ctx.translate(boss.x, boss.y); ctx.fillStyle = '#3b2a7a'; ctx.beginPath(); ctx.ellipse(0, 0, 130, 46, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#c79bff'; ctx.beginPath(); ctx.ellipse(0, -18, 60, 30, 0, Math.PI, 0); ctx.fill()
      for (let i = -3; i <= 3; i++) { ctx.fillStyle = (Math.floor(t * 4) + i) % 2 ? '#ffe08a' : '#ff3ea5'; ctx.beginPath(); ctx.arc(i * 34, 14, 5, 0, 7); ctx.fill() } ctx.restore() }
    // astéroïdes-réponses
    for (const a of asts) {
      ctx.save(); ctx.translate(a.x, a.y)
      ctx.save(); ctx.rotate(a.rot); ctx.fillStyle = a.hit ? '#fff' : '#5b4a8a'; ctx.beginPath(); for (let i = 0; i < 10; i++) { const ang = i / 10 * 7, rr = a.r * (.86 + .14 * Math.sin(i * 2.7)); ctx.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr) } ctx.closePath(); ctx.fill()
      ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.arc(-a.r * .3, -a.r * .2, a.r * .2, 0, 7); ctx.arc(a.r * .35, a.r * .3, a.r * .14, 0, 7); ctx.fill(); ctx.restore()
      ctx.strokeStyle = 'rgba(255,224,138,.8)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, a.r + 4, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * a.hp / (a.boss ? 4 : 3)); ctx.stroke()
      ctx.fillStyle = '#fff'; let fs = 15; ctx.font = `800 ${fs}px Plus Jakarta Sans, Nunito, sans-serif`
      let lines = vjWrap(ctx, a.txt, a.r * 1.6); while ((lines.length > 3 || lines.some((l) => ctx.measureText(l).width > a.r * 1.75)) && fs > 9) { fs--; ctx.font = `800 ${fs}px Plus Jakarta Sans, Nunito, sans-serif`; lines = vjWrap(ctx, a.txt, a.r * 1.6) }
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; lines.forEach((l, i) => { ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(12,8,32,.8)'; const y = (i - (lines.length - 1) / 2) * fs * 1.1; ctx.strokeText(l, 0, y); ctx.fillText(l, 0, y) })
      ctx.restore()
    }
    for (const r of rocks) { ctx.fillStyle = r.frag ? '#ff7bb8' : '#9aa5b1'; ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, 7); ctx.fill() }
    for (const p of pows) { ctx.fillStyle = p.t === 'shield' ? '#8ee8ff' : '#ffe08a'; ctx.beginPath(); ctx.arc(p.x, p.y, 13, 0, 7); ctx.fill(); ctx.fillStyle = '#0b0820'; ctx.font = '900 13px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(p.t === 'shield' ? 'B' : '3', p.x, p.y + 1) }
    ctx.fillStyle = '#ffe08a'; for (const b of bullets) ctx.fillRect(b.x - 2, b.y - 8, 4, 14)
    for (const p of parts) { ctx.globalAlpha = Math.max(0, p.t); ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill() } ctx.globalAlpha = 1
    // le vaisseau
    if (phase !== 'dead' && !(P.inv > 0 && Math.floor(t * 12) % 2)) {
      ctx.save(); ctx.translate(P.x, P.y)
      ctx.fillStyle = 'rgba(255,170,60,.8)'; ctx.beginPath(); ctx.moveTo(-8, 18); ctx.lineTo(0, 30 + Math.random() * 10); ctx.lineTo(8, 18); ctx.fill()
      ctx.fillStyle = ship[1]; ctx.beginPath(); ctx.moveTo(0, -26); ctx.lineTo(20, 18); ctx.lineTo(0, 10); ctx.lineTo(-20, 18); ctx.closePath(); ctx.fill()
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(0, -4, 6, 10, 0, 0, 7); ctx.fill()
      if (P.shield) { ctx.strokeStyle = 'rgba(142,232,255,.85)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 32, 0, 7); ctx.stroke() }
      ctx.restore()
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    // vies et message
    for (let i = 0; i < 3; i++) { ctx.fillStyle = i < P.lives ? '#ff7bb8' : 'rgba(255,255,255,.2)'; ctx.beginPath(); const x = 22 + i * 24, y = H - 26; ctx.moveTo(x, y + 6); ctx.bezierCurveTo(x - 12, y - 4, x - 6, y - 14, x, y - 6); ctx.bezierCurveTo(x + 6, y - 14, x + 12, y - 4, x, y + 6); ctx.fill() }
    if (boss) { ctx.fillStyle = 'rgba(255,255,255,.15)'; vjRound(ctx, W - 130, H - 34, 110, 12, 6); ctx.fill(); ctx.fillStyle = '#ff3ea5'; vjRound(ctx, W - 130, H - 34, 110 * Math.max(0, boss.hp) / boss.max, 12, 6); ctx.fill() }
    if (msgT > 0) { ctx.globalAlpha = Math.min(1, msgT * 2); ctx.font = '800 22px Plus Jakarta Sans, sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(11,8,32,.85)'; ctx.strokeText(msg, W / 2, H * .62); ctx.fillStyle = '#ffe08a'; ctx.fillText(msg, W / 2, H * .62); ctx.globalAlpha = 1 }
  }
  function loop(now) { if (!alive) return; const dt = Math.min(.05, (now - last) / 1000); last = now; step(dt); draw(now / 1000); requestAnimationFrame(loop) }
  function cleanup() { alive = false; musicStop(); stopVoice(); removeEventListener('resize', fit); removeEventListener('keydown', key); wrap.remove(); document.body.classList.remove('gm-on') }
  function quit() { cleanup(); pickLesson(gmGame('mind'), gmBack(deck)) }
  function finish(win) {
    cleanup()
    const ok = win && core.st.first >= Math.ceil(core.st.total * .75)
    if (win) { m.wins++; if (ok) m.sector++; store() }
    const newShip = ok && MB_SHIPS.find((s) => s[2] === m.sector - 1)
    core.end({ win, title: win ? (core.st.first === core.st.total ? 'Planète sauvée, sans faute !' : 'Planète sauvée !') : 'Vaisseau détruit…',
      sub: win ? undefined : `Tu as tenu ${core.st.done} vagues sur ${core.st.total}. Réessaie : les questions ratées reviennent.`,
      unlock: win ? (ok ? { ok: true, t: `Secteur ${m.sector} débloqué !`, s: newShip ? `Nouveau vaisseau : ${newShip[0]}` : 'Les astéroïdes y vont plus vite.' } : { ok: false, need: `Il faut au moins ${Math.ceil(core.st.total * .75)} bonnes réponses du premier coup (tu en as ${core.st.first}).` }) : null,
      again: (d) => mbPlay(d) })
  }
  wrap.__test = { close: cleanup, st: () => ({ ...core.st, lives: P.lives, asts: asts.length, boss: !!boss, phase }),
    win: () => { const a = asts.find((x) => x.good); if (a) { a.hp = 1; bullets.push({ x: a.x, y: a.y + 2, vx: 0, vy: -1 }) } },
    bad: () => { const a = asts.find((x) => !x.good); if (a) { a.hp = 1; bullets.push({ x: a.x, y: a.y + 2, vx: 0, vy: -1 }) } },
    god: () => { P.lives = 99 } }
  drawProg(); musicStart(); spawnWave(); requestAnimationFrame(loop)
}
const _g3 = gmGame('mind'); if (_g3) _g3.open = (d) => mbGame(d)

// ═════════ NEXUS · l'arène des ombres ═════════
// Histoire : les ombres ont volé les cristaux du Nexus. Dans chaque monde, attrape le cristal de la bonne réponse
// en esquivant les ombres qui te poursuivent. 3 vies, un sprint, un gardien à la fin. Gagne avec 6/8 pour libérer le monde.
const NXW = [['Le monde des cristaux', '#7b5cff', '#140b3a'], ['La forêt lumineuse', '#2fcf7f', '#062a1c'], ['Le désert d’or', '#ffb03a', '#3a1c05'], ['L’océan des étoiles', '#2fb4ff', '#04223a'],
  ['Les volcans', '#ff5a2c', '#2e0a04'], ['La cité des nuages', '#c79bff', '#24123f'], ['Les glaces éternelles', '#8ee8ff', '#0b2c3a'], ['Le cœur du Nexus', '#ffe08a', '#2a1f05']]
const NXS = () => (GU().nx2 = GU().nx2 || { world: 0, wins: 0, trail: 0 })
function nxGame(deck) {
  const s = NXS(), w = NXW[Math.min(7, s.world)]
  vjIntro('nexus', deck, {
    story: `Les ombres ont volé les cristaux du Nexus et les mondes s’éteignent un à un. Te voici dans « ${w[0]} ». Attrape le cristal de la bonne réponse… mais attention : les ombres te poursuivent, et chaque mauvais cristal en réveille une de plus.`,
    prog: h('div', { className: 'vj-prog' }, h('b', {}, `Monde ${Math.min(8, s.world + 1)} sur 8`), h('small', {}, s.world >= 8 ? 'Tous les mondes sont libérés ! Rejoue pour ton record.' : `${s.wins} victoires · libère ce monde pour passer au suivant`),
      h('div', { className: 'nx-map vj-map' }, NXW.map((x, i) => h('span', { className: i < s.world ? 'done' : i === s.world ? 'cur' : '', style: `--c:${x[1]}` }, h('b', {}, i < s.world ? '✓' : String(i + 1)), h('small', {}, x[0]))))),
    rules: ['Garde le doigt sur l’écran : ton héros va là où tu touches.', 'Attrape le cristal de la BONNE réponse. Un mauvais cristal réveille une ombre de plus.', 'Touche le bouton Sprint pour filer (il se recharge). 3 vies. Ramasse les gemmes pour des points.', 'Pour libérer le monde : au moins 6 bonnes réponses sur 8 du premier coup.'],
    go: () => nxPlay(deck),
  })
}
function nxPlay(deck) {
  stopVoice(); document.getElementById('gm')?.remove()
  const core = vjCore(deck, 'nexus'); if (!core.gates.length) return guToast('Pas assez de questions dans cette leçon.')
  const s = NXS(), wi = Math.min(7, s.world), w = NXW[wi], hard = 1 + wi * .08
  const wrap = h('div', { id: 'gm', className: 'gm vj-mind vj-nexus' }), cv = h('canvas'), ctx = cv.getContext('2d')
  const hud = h('div', { className: 'gm-hud' }, h('button', { className: 'gm-x', 'aria-label': 'Quitter', onclick: () => quit() }, icoEl('x', 16, 3)), h('div', { className: 'gm-prog' }), h('b', { className: 'gm-score' }, '0'))
  const qbox = h('div', { className: 'vj-q' }), help = h('div', { className: 'gm-help vj-help', hidden: true })
  const dashBtn = h('button', { className: 'vj-dash', onpointerdown: (e) => { e.stopPropagation(); dash() } }, 'Sprint')
  wrap.append(cv, hud, qbox, help, dashBtn); document.body.append(wrap); document.body.classList.add('gm-on')
  let W = 0, H = 0, dpr = 1, top = 160
  const fit = () => { dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px' }
  fit(); addEventListener('resize', fit)
  const P = { x: W / 2, y: H * .7, tx: W / 2, ty: H * .7, lives: 3, inv: 0, dash: 0, cd: 0, trail: [] }
  let crys = [], foes = [], gems = [], parts = [], gate = null, tries = 0, alive = true, last = performance.now(), phase = 'play', stun = 0, msg = '', msgT = 0, shake = 0, gemT = 2, guard = false
  const prog = hud.children[1], scoreEl = hud.children[2]
  const drawProg = () => prog.replaceChildren(...core.gates.map((_, i) => h('i', { className: i < core.st.done ? 'ok' : i === core.st.done ? 'cur' : '' })))
  const setScore = (v) => { core.st.score = v; scoreEl.textContent = String(v) }
  const flash = (t) => { msg = t; msgT = 1.4 }
  const boom = (x, y, col, n = 18, sp = 220) => { for (let i = 0; i < n; i++) { const a = Math.random() * 7, v = 40 + Math.random() * sp; parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: .5 + Math.random() * .5, col, r: 2 + Math.random() * 3 }) } }
  const target = (e) => { const t = e.touches ? e.touches[0] : e; if (!t) return; P.tx = Math.max(16, Math.min(W - 16, t.clientX)); P.ty = Math.max(top + 16, Math.min(H - 16, t.clientY)) }
  let lastTap = 0
  cv.addEventListener('pointerdown', (e) => { target(e); const n = performance.now(); if (n - lastTap < 280) dash(); lastTap = n })
  cv.addEventListener('pointermove', (e) => { if (e.buttons || e.pointerType === 'touch') target(e) })
  cv.addEventListener('touchmove', (e) => { e.preventDefault(); target(e) }, { passive: false })
  function dash() { if (P.cd > 0 || phase !== 'play') return; P.dash = .55; P.cd = 3.5; gmSfx('swoosh'); dashBtn.classList.add('cd') }
  const free = (r) => { for (let k = 0; k < 40; k++) { const x = 72 + Math.random() * (W - 144), y = top + 46 + Math.random() * (H - top - 150); if (Math.hypot(x - P.x, y - P.y) > 130 && crys.every((c) => Math.hypot(c.x - x, c.y - y) > r * 2.4)) return { x, y } } return { x: W / 2, y: (top + H) / 2 } }
  function showQ() {
    let fig = null; try { fig = gate.d ? drawEl(gate.d) : null } catch {}
    qbox.replaceChildren(h('p', { className: 'gm-k' }, guard ? `LE GARDIEN · ${w[0]}` : `Cristal ${core.st.done + 1} sur ${core.st.total} · ${w[0]}`), h('div', { className: 'gm-qt' }, gate.q), ...(fig ? [h('div', { className: 'gm-fig' }, fig)] : []))
    top = qbox.getBoundingClientRect().bottom + 6
    gmSay(gate.q)
  }
  function wave() {
    help.hidden = true; tries = 0; drawProg()
    gate = core.next()
    if (!gate && !guard) { guard = true; const pool = core.gates.filter((g) => core.again.has(g.id)); const g = pool.length ? pick(pool) : pick(core.gates); gate = { ...g, opts: shuffle(g.opts) }; flash('Le Gardien des ombres arrive !'); gmSfx('horn') }
    if (!gate) return finish(true)
    showQ(); crys = []
    for (const o of gate.opts) { const p = free(44); crys.push({ txt: o, good: o === gate.good, x: p.x, y: p.y, r: 40, ph: Math.random() * 6, orbit: guard ? Math.random() * 6 : null }) }
    const n = Math.min(7, 1 + Math.floor(core.st.done / 2) + Math.floor(wi / 2)) + (guard ? 0 : 0)
    while (foes.length < n) foes.push(spawnFoe())
    if (guard && !foes.some((f) => f.big)) foes.push({ ...spawnFoe(), big: true, r: 34, sp: 70 * hard })
  }
  function spawnFoe() { const side = Math.floor(Math.random() * 4), x = side === 0 ? -20 : side === 1 ? W + 20 : Math.random() * W, y = side === 2 ? top : side === 3 ? H + 20 : top + Math.random() * (H - top); return { x, y, r: 16, sp: (48 + Math.random() * 22) * hard, ph: Math.random() * 6 } }
  function hurt(f) {
    if (P.inv > 0) return
    P.lives--; P.inv = 1.6; shake = .4; gmBuzz([60, 40, 60]); gmSfx('crash'); boom(P.x, P.y, '#ff4a1c', 20)
    if (f) { const a = Math.atan2(f.y - P.y, f.x - P.x); f.x += Math.cos(a) * 90; f.y += Math.sin(a) * 90 }
    if (P.lives <= 0) { phase = 'dead'; flash('Les ombres t’ont eu…'); setTimeout(() => finish(false), 1500) }
  }
  function take(c) {
    if (c.good) {
      const ok1 = tries === 0; if (!guard) core.right(gate, ok1); else if (ok1) { core.st.combo++; core.st.best = Math.max(core.st.best, core.st.combo) }
      const pts = (ok1 ? 150 : 60) * Math.max(1, core.st.combo) * (guard ? 2 : 1); setScore(core.st.score + pts)
      boom(c.x, c.y, w[1], 40, 320); gmSfx('good'); gmBuzz(40); flash(guard ? 'Le Gardien est vaincu !' : core.st.combo >= 3 ? `Combo x${core.st.combo} ! +${pts}` : `+${pts}`)
      crys = []; stun = 1.6; for (const f of foes) { const a = Math.atan2(f.y - P.y, f.x - P.x); f.x += Math.cos(a) * 140; f.y += Math.sin(a) * 140 }
      if (guard) { foes = foes.filter((f) => !f.big); phase = 'won'; setTimeout(() => finish(true), 1300); return }
      setTimeout(() => { if (alive && phase === 'play') wave() }, 900)
    } else {
      tries++; core.wrong(gate); gmSfx('bad'); boom(c.x, c.y, '#9aa5b1', 16); crys = crys.filter((x) => x !== c)
      foes.push({ ...spawnFoe(), x: c.x, y: c.y, sp: 60 * hard })
      if (tries >= 2 || crys.length <= 1) { help.replaceChildren(h('b', {}, 'L’explication'), h('p', {}, `La bonne réponse : « ${gate.good} ». ${gate.why || ''}`)); gmSay([`La bonne réponse, c’est ${gate.good}.`, gate.why || '']) }
      else { const tip = gate.why ? gate.why.split(/(?<=[.!?])\s/)[0].replace(new RegExp(String(gate.good).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), '…') : ''; help.replaceChildren(h('b', {}, 'Mauvais cristal : une ombre se réveille !'), h('p', {}, tip ? 'Indice : ' + tip : 'Relis bien la question.')) }
      help.hidden = false
    }
  }
  function step(dt) {
    parts.forEach((p) => { p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .96; p.vy *= .96; p.t -= dt }); parts = parts.filter((p) => p.t > 0)
    if (phase === 'dead') return
    P.inv = Math.max(0, P.inv - dt); P.dash = Math.max(0, P.dash - dt); P.cd = Math.max(0, P.cd - dt); if (P.cd <= 0) dashBtn.classList.remove('cd')
    stun = Math.max(0, stun - dt); msgT = Math.max(0, msgT - dt); shake = Math.max(0, shake - dt)
    const sp = (P.dash > 0 ? 520 : 230), dx = P.tx - P.x, dy = P.ty - P.y, d = Math.hypot(dx, dy)
    if (d > 2) { const k = Math.min(1, sp * dt / d); P.x += dx * k; P.y += dy * k }
    P.trail.push([P.x, P.y]); if (P.trail.length > 14) P.trail.shift()
    for (const f of foes) {
      f.ph += dt
      if (stun > 0) { f.x += Math.sin(f.ph * 3) * 20 * dt; continue }
      const a = Math.atan2(P.y - f.y, P.x - f.x) + Math.sin(f.ph * 1.7) * .5; f.x += Math.cos(a) * f.sp * dt; f.y += Math.sin(a) * f.sp * dt
      f.y = Math.max(top, f.y)
      if (Math.hypot(f.x - P.x, f.y - P.y) < f.r + 14 && phase === 'play') hurt(f)
    }
    for (const c of crys) { c.ph += dt; if (c.orbit != null) { c.orbit += dt * .5; c.x += Math.cos(c.orbit) * 40 * dt; c.y += Math.sin(c.orbit) * 40 * dt; c.x = Math.max(72, Math.min(W - 72, c.x)); c.y = Math.max(top + 46, Math.min(H - 110, c.y)) } }
    for (const c of [...crys]) if (Math.hypot(c.x - P.x, c.y - P.y) < c.r + 10 && phase === 'play') take(c)
    gemT -= dt; if (gemT <= 0 && phase === 'play') { gemT = 2.2; const p = free(20); gems.push({ x: p.x, y: p.y, t: 7 }) }
    for (const g of gems) { g.t -= dt; if (Math.hypot(g.x - P.x, g.y - P.y) < 22) { g.t = 0; setScore(core.st.score + 20); gmSfx('drop'); boom(g.x, g.y, '#ffe08a', 8, 100) } }
    gems = gems.filter((g) => g.t > 0)
  }
  function draw(t) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const g = ctx.createRadialGradient(W / 2, H * .55, 20, W / 2, H * .55, H * .8); g.addColorStop(0, w[1] + '55'); g.addColorStop(1, w[2]); ctx.fillStyle = w[2]; ctx.fillRect(0, 0, W, H); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)
    if (shake) ctx.translate((Math.random() - .5) * 10 * shake, (Math.random() - .5) * 10 * shake)
    ctx.strokeStyle = 'rgba(255,255,255,.05)'; ctx.lineWidth = 1; for (let x = 0; x < W; x += 40) { ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, H); ctx.stroke() } for (let y = top; y < H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke() }
    for (const gm of gems) { ctx.fillStyle = '#ffe08a'; ctx.save(); ctx.translate(gm.x, gm.y); ctx.rotate(t * 2); ctx.fillRect(-6, -6, 12, 12); ctx.restore() }
    // cristaux-réponses
    for (const c of crys) {
      const bob = Math.sin(c.ph * 2) * 4
      ctx.save(); ctx.translate(c.x, c.y + bob)
      ctx.shadowColor = w[1]; ctx.shadowBlur = 22; ctx.fillStyle = w[1]; ctx.beginPath(); ctx.moveTo(0, -c.r); ctx.lineTo(c.r * .8, 0); ctx.lineTo(0, c.r); ctx.lineTo(-c.r * .8, 0); ctx.closePath(); ctx.fill(); ctx.shadowBlur = 0
      ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.moveTo(0, -c.r); ctx.lineTo(c.r * .8, 0); ctx.lineTo(0, -c.r * .1); ctx.closePath(); ctx.fill()
      let fs = 14; ctx.font = `800 ${fs}px Plus Jakarta Sans, Nunito, sans-serif`; let lines = vjWrap(ctx, c.txt, 120)
      while ((lines.length > 3 || lines.some((l) => ctx.measureText(l).width > 124)) && fs > 9) { fs--; ctx.font = `800 ${fs}px Plus Jakarta Sans, Nunito, sans-serif`; lines = vjWrap(ctx, c.txt, 120) }
      const bw = Math.min(132, Math.max(...lines.map((l) => ctx.measureText(l).width)) + 18), bh = lines.length * fs * 1.15 + 10
      ctx.fillStyle = 'rgba(255,255,255,.95)'; vjRound(ctx, -bw / 2, c.r - 6, bw, bh, 10); ctx.fill()
      ctx.fillStyle = '#14123a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; lines.forEach((l, i) => ctx.fillText(l, 0, c.r - 6 + 5 + fs * .6 + i * fs * 1.15))
      ctx.restore()
    }
    // ombres
    for (const f of foes) {
      ctx.save(); ctx.translate(f.x, f.y); const r = f.r * (1 + Math.sin(f.ph * 5) * .06)
      ctx.fillStyle = stun > 0 ? 'rgba(120,120,160,.7)' : f.big ? '#3b0a3a' : '#160b26'; ctx.beginPath(); ctx.arc(0, 0, r, Math.PI, 0); for (let i = 0; i <= 4; i++) ctx.lineTo(r - i * r / 2, r * (i % 2 ? .6 : 1)); ctx.closePath(); ctx.fill()
      ctx.fillStyle = f.big ? '#ff3ea5' : '#ff5a5a'; ctx.beginPath(); ctx.arc(-r * .35, -r * .15, r * .16, 0, 7); ctx.arc(r * .35, -r * .15, r * .16, 0, 7); ctx.fill()
      ctx.restore()
    }
    // héros + traînée
    if (phase !== 'dead') {
      P.trail.forEach(([x, y], i) => { ctx.globalAlpha = i / P.trail.length * .5; ctx.fillStyle = P.dash > 0 ? '#ffe08a' : w[1]; ctx.beginPath(); ctx.arc(x, y, 6 + i * .6, 0, 7); ctx.fill() }); ctx.globalAlpha = 1
      if (!(P.inv > 0 && Math.floor(t * 12) % 2)) { ctx.fillStyle = '#fff'; ctx.shadowColor = '#fff'; ctx.shadowBlur = 16; ctx.beginPath(); ctx.arc(P.x, P.y, 14, 0, 7); ctx.fill(); ctx.shadowBlur = 0; ctx.fillStyle = profileColor() || '#3b30f0'; ctx.beginPath(); ctx.arc(P.x, P.y, 8, 0, 7); ctx.fill() }
    }
    for (const p of parts) { ctx.globalAlpha = Math.max(0, p.t * 1.5); ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill() } ctx.globalAlpha = 1
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    for (let i = 0; i < 3; i++) { ctx.fillStyle = i < P.lives ? '#ff7bb8' : 'rgba(255,255,255,.2)'; ctx.beginPath(); const x = 22 + i * 24, y = H - 26; ctx.moveTo(x, y + 6); ctx.bezierCurveTo(x - 12, y - 4, x - 6, y - 14, x, y - 6); ctx.bezierCurveTo(x + 6, y - 14, x + 12, y - 4, x, y + 6); ctx.fill() }
    if (msgT > 0) { ctx.globalAlpha = Math.min(1, msgT * 2); ctx.font = '800 22px Plus Jakarta Sans, sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(11,8,32,.85)'; ctx.strokeText(msg, W / 2, H * .5); ctx.fillStyle = '#ffe08a'; ctx.fillText(msg, W / 2, H * .5); ctx.globalAlpha = 1 }
  }
  function loop(now) { if (!alive) return; const dt = Math.min(.05, (now - last) / 1000); last = now; step(dt); draw(now / 1000); requestAnimationFrame(loop) }
  function cleanup() { alive = false; musicStop(); stopVoice(); removeEventListener('resize', fit); wrap.remove(); document.body.classList.remove('gm-on') }
  function quit() { cleanup(); pickLesson(gmGame('nexus'), gmBack(deck)) }
  function finish(win) {
    cleanup()
    const ok = win && core.st.first >= Math.ceil(core.st.total * .75)
    if (win) { s.wins++; if (ok && s.world < 8) s.world++; store() }
    core.end({ win, title: win ? (ok ? `${w[0]} est libéré !` : 'Gardien vaincu !') : 'Les ombres ont gagné…',
      sub: win ? undefined : `Tu as repris ${core.st.done} cristaux sur ${core.st.total}. Réessaie : les questions ratées reviennent.`,
      unlock: win ? (ok ? { ok: true, t: s.world >= 8 ? 'Le Nexus est entièrement réparé !' : `Monde suivant : ${NXW[Math.min(7, s.world)][0]}`, s: 'Les ombres y seront plus rapides.' } : { ok: false, need: `Pour libérer ce monde : au moins ${Math.ceil(core.st.total * .75)} bonnes réponses du premier coup (tu en as ${core.st.first}).` }) : null,
      again: (d) => nxPlay(d) })
  }
  wrap.__test = { close: cleanup, st: () => ({ ...core.st, lives: P.lives, crys: crys.length, guard, phase }),
    win: () => { const c = crys.find((x) => x.good); if (c) { P.x = P.tx = c.x; P.y = P.ty = c.y } }, bad: () => { const c = crys.find((x) => !x.good); if (c) { P.x = P.tx = c.x; P.y = P.ty = c.y } }, god: () => { P.lives = 99; P.inv = 5 } }
  drawProg(); musicStart(); wave(); requestAnimationFrame(loop)
}
const _g4 = gmGame('nexus'); if (_g4) _g4.open = (d) => nxGame(d)

// ═════════ SMART CITY · vrai jeu de gestion ═════════
// Histoire : le maire te confie la ville. Chaque bonne réponse à un « contrat » rapporte des pièces.
// Avec les pièces, tu construis où tu veux. Il faut équilibrer logements, emplois, énergie et bonheur
// pour remplir les objectifs du maire, débloquer de nouveaux bâtiments et agrandir la ville.
const CB = {    // [nom, prix, habitants, emplois, énergie (+ produite / − consommée), bonheur, revenu, niveau requis]
  maison: ['Maison', 100, 6, 0, -2, 0, 0, 1], bureau: ['Bureau', 180, 0, 10, -4, 0, 25, 1], parc: ['Parc', 90, 0, 0, 0, 8, 0, 1], eolienne: ['Éolienne', 150, 0, 1, 15, 0, 0, 1],
  magasin: ['Magasin', 160, 0, 6, -3, 4, 30, 2], ecole: ['École', 240, 0, 6, -3, 10, 0, 2], immeuble: ['Immeuble', 320, 24, 0, -6, -2, 0, 3], fontaine: ['Fontaine', 140, 0, 0, 0, 6, 0, 3],
  labo: ['Labo', 380, 0, 16, -6, 2, 60, 4], stade: ['Stade', 500, 0, 10, -8, 18, 40, 4], tour: ['Tour', 650, 50, 10, -12, -4, 30, 5],
}
const CB_SVG = { ...Object.fromEntries(SC_BUILD.map((b) => [b[0], b[2]])),
  bureau: () => `<rect x="12" y="14" width="40" height="52" rx="3" fill="#9aa5b1"/>${[20, 32, 44].map((y) => `<rect x="18" y="${y}" width="28" height="6" fill="#bfe9ff"/>`).join('')}<rect x="28" y="54" width="8" height="12" fill="#4b5563"/>`,
  magasin: () => `<rect x="8" y="30" width="48" height="36" fill="#fff"/><path d="M6 30 L58 30 L54 18 L10 18Z" fill="#ff7bb8"/>${[10, 22, 34, 46].map((x) => `<rect x="${x}" y="18" width="6" height="12" fill="#fff" opacity=".5"/>`).join('')}<rect x="14" y="38" width="16" height="14" fill="#bfe9ff"/><rect x="36" y="40" width="12" height="26" fill="#c2185b"/>` }
const CG = [   // les objectifs du maire, dans l'ordre
  { t: 'Loger 20 habitants', ok: (s) => s.hab >= 20, lv: 1, gift: 200 },
  { t: '20 emplois et l’électricité pour tous', ok: (s) => s.job >= 20 && s.enOk, lv: 2, gift: 300 },
  { t: '60 habitants et un bonheur de 60 %', ok: (s) => s.hab >= 60 && s.joy >= 60, lv: 3, gift: 400 },
  { t: '120 habitants, 60 emplois, électricité pour tous', ok: (s) => s.hab >= 120 && s.job >= 60 && s.enOk, lv: 4, gift: 600 },
  { t: '200 habitants et un bonheur de 70 %', ok: (s) => s.hab >= 200 && s.joy >= 70, lv: 5, gift: 900 },
  { t: '350 habitants : la mégapole !', ok: (s) => s.hab >= 350, lv: 6, gift: 1500 },
]
const CTITLES = ['Conseiller municipal', 'Adjoint au maire', 'Maire du village', 'Maire de la ville', 'Maire de la grande ville', 'Maire de la métropole', 'Maire de la mégapole']
const CS = () => { const g = GU(); g.city2 = g.city2 || { money: 300, size: 5, grid: Array(25).fill(null), lv: 1, goal: 0, days: 0 }; return g.city2 }
function cityStats(c) {
  let hab = 0, job = 0, enP = 0, enN = 0, joy = 50, inc = 0
  for (const t of c.grid) { if (!t) continue; const b = CB[t]; hab += b[2]; job += b[3]; if (b[4] > 0) enP += b[4]; else enN -= b[4]; joy += b[5]; inc += b[6] }
  const enOk = enP >= enN
  if (!enOk) joy -= 20
  if (hab > job * 1.6 + 10) joy -= 10            // trop de chômage
  if (job > hab + 10) joy -= 5                   // des bureaux vides
  joy = Math.max(0, Math.min(100, joy))
  const tax = Math.round(Math.min(hab, job) * 3 * (joy / 70) * (enOk ? 1 : .5)) + inc
  return { hab, job, enP, enN, enOk, joy, tax }
}
function cityGame2(deck) {
  const c = CS()
  vjIntro('city', deck, {
    story: 'Le maire part en voyage et te confie la ville. Chaque contrat réussi rapporte des pièces. À toi de construire : des maisons pour loger, des bureaux pour l’emploi, des éoliennes pour l’électricité, des parcs pour le bonheur. Remplis ses objectifs pour devenir maire à ton tour !',
    prog: (() => { const s = cityStats(c); return h('div', { className: 'vj-prog' }, h('b', {}, CTITLES[Math.min(CTITLES.length - 1, c.goal)]), h('small', {}, `${s.hab} habitants · ${c.money} pièces · ville ${c.size}×${c.size}`),
      h('div', { className: 'vj-goal' }, h('b', {}, 'Objectif du maire'), h('span', {}, CG[c.goal] ? CG[c.goal].t : 'Tous les objectifs sont remplis ! Fais grandir ta ville.'))) })(),
    rules: ['8 contrats : bonne réponse du premier coup = 150 pièces, au 2e essai = 60.', 'Après chaque contrat : construis (choisis un bâtiment, puis touche une case vide), puis passe au jour suivant pour encaisser les impôts.', 'Sans assez d’électricité ou de parcs, le bonheur baisse et les impôts aussi.', 'Pour agrandir la ville : au moins 6 bonnes réponses sur 8 du premier coup.'],
    go: () => cityPlay2(deck),
  })
}
function cityPlay2(deck) {
  stopVoice(); document.getElementById('gm')?.remove()
  const core = vjCore(deck, 'city'); if (!core.gates.length) return guToast('Pas assez de questions dans cette leçon.')
  const c = CS(); if (c.grid.length !== c.size * c.size) c.grid = [...c.grid, ...Array(c.size * c.size - c.grid.length).fill(null)]
  const wrap = h('div', { id: 'gm', className: 'gm vj-city' })
  const hud = h('div', { className: 'gm-hud' }, h('button', { className: 'gm-x', 'aria-label': 'Quitter', onclick: () => quit() }, icoEl('x', 16, 3)), h('div', { className: 'gm-prog' }), h('b', { className: 'gm-score' }, '0'))
  const statsEl = h('div', { className: 'vc-stats' }), goalEl = h('div', { className: 'vc-goal' }), gridEl = h('div', { className: 'vc-grid' }), panel = h('div', { className: 'vc-panel' })
  wrap.append(hud, statsEl, goalEl, gridEl, panel); document.body.append(wrap); document.body.classList.add('gm-on')
  let gate = null, tries = 0, sel = null, earned = 0, alive = true
  const prog = hud.children[1], scoreEl = hud.children[2]
  const drawProg = () => prog.replaceChildren(...core.gates.map((_, i) => h('i', { className: i < core.st.done ? 'ok' : i === core.st.done ? 'cur' : '' })))
  const stat = (lab, v, cls) => h('span', { className: 'vc-st ' + (cls || '') }, h('b', {}, v), h('small', {}, lab))
  function drawStats() {
    const s = cityStats(c)
    statsEl.replaceChildren(stat('pièces', String(c.money), 'coin'), stat('habitants', String(s.hab)), stat('emplois', String(s.job), s.hab > s.job * 1.6 + 10 ? 'warn' : ''), stat('énergie', `${s.enP}/${s.enN}`, s.enOk ? '' : 'warn'), stat('bonheur', s.joy + ' %', s.joy < 45 ? 'warn' : ''))
    const g = CG[c.goal]; goalEl.replaceChildren(h('b', {}, CTITLES[Math.min(CTITLES.length - 1, c.goal)]), h('span', {}, g ? 'Objectif : ' + g.t : 'Tous les objectifs remplis !'))
    scoreEl.textContent = String(core.st.score)
  }
  function drawGrid(newIdx = -1) {
    gridEl.style.setProperty('--n', c.size)
    gridEl.replaceChildren(...c.grid.map((t, i) => h('button', { className: 'vc-tile' + (t ? '' : ' empty') + (i === newIdx ? ' new' : '') + (sel && !t ? ' can' : ''), 'aria-label': t ? CB[t][0] : 'Case vide', onclick: () => place(i) }, t ? h('span', { html: `<svg viewBox="0 0 64 70" aria-hidden="true">${(CB_SVG[t] || CB_SVG.maison)(['#ffd9b8', '#bfe9ff', '#ffe0a6', '#e3d6ff'][i % 4])}</svg>` }) : null)))
  }
  function checkGoal() {
    const g = CG[c.goal]; if (!g) return
    if (g.ok(cityStats(c))) { c.goal++; c.lv = Math.max(c.lv, CG[c.goal - 1].lv + 1); c.money += g.gift; store(); confetti(30); gmSfx('good')
      const newB = Object.entries(CB).filter(([, b]) => b[7] === c.lv).map(([, b]) => b[0])
      popMsg(`Objectif rempli ! +${g.gift} pièces${newB.length ? ' · nouveau : ' + newB.join(', ') : ''}`) ; drawStats() }
  }
  function popMsg(t) { const el = h('div', { className: 'vc-msg' }, t); wrap.append(el); setTimeout(() => el.remove(), 2600) }
  // 1. le contrat (la question)
  function contract() {
    sel = null; tries = 0; drawProg(); drawStats(); drawGrid()
    gate = core.next(); if (!gate) return finish()
    let fig = null; try { fig = gate.d ? drawEl(gate.d) : null } catch {}
    const help = h('div', { className: 'gm-help', hidden: true })
    const opts = h('div', { className: 'gm-opts', 'data-n': String(gate.opts.length), 'data-long': gate.opts.some((o) => String(o).length > 26) ? '1' : '' }, gate.opts.map((o) => { const b = h('button', { className: 'gm-opt vc-opt', onclick: () => answer(b, o, help, opts) }, h('span', {}, o)); if (o === gate.good) b.dataset.good = '1'; return b }))
    panel.replaceChildren(h('p', { className: 'gm-k' }, `Contrat ${core.st.done + 1} sur ${core.st.total} · 150 pièces si juste du premier coup`), h('div', { className: 'gm-qt' }, gate.q), ...(fig ? [h('div', { className: 'gm-fig' }, fig)] : []), opts, help)
    panel.className = 'vc-panel q'; gmSay(gate.q)
  }
  function answer(b, o, help, opts) {
    if (b.disabled) return
    if (o === gate.good) {
      const ok1 = tries === 0, gain = ok1 ? 150 : 60; core.right(gate, ok1); c.money += gain; earned += gain; core.st.score += gain + (ok1 && core.st.combo >= 3 ? 50 : 0); store()
      b.classList.add('ok'); gmSfx('drop'); gmBuzz(30); popMsg(`Contrat signé : +${gain} pièces${ok1 && core.st.combo >= 3 ? ' · combo !' : ''}`)
      setTimeout(build, 700)
    } else {
      tries++; core.wrong(gate); b.disabled = true; b.classList.add('no'); gmSfx('bad')
      const left = [...opts.children].filter((x) => !x.disabled).length
      help.replaceChildren(...(tries >= 2 || left <= 1 ? [h('b', {}, 'L’explication'), h('p', {}, `La bonne réponse : « ${gate.good} ». ${gate.why || ''}`)] : [h('b', {}, 'Contrat refusé, essaie encore'), h('p', {}, 'Relis bien la question.')]))
      help.hidden = false; if (tries >= 2 || left <= 1) [...opts.children].forEach((x) => { if (x.dataset.good === '1') x.classList.add('show') })
    }
  }
  // 2. construire
  function build() {
    drawStats(); drawGrid()
    const avail = Object.entries(CB).filter(([, b]) => b[7] <= c.lv)
    const shop = h('div', { className: 'vc-shop' }, avail.map(([k, b]) => h('button', { className: 'vc-card' + (sel === k ? ' on' : '') + (c.money < b[1] ? ' poor' : ''), onclick: () => { sel = sel === k ? null : k; build() } },
      h('span', { className: 'vc-ic', html: `<svg viewBox="0 0 64 70" aria-hidden="true">${(CB_SVG[k] || CB_SVG.maison)('#ffd9b8')}</svg>` }), h('b', {}, b[0]), h('small', { className: 'vc-price' }, b[1] + ' pièces'),
      h('small', {}, [b[2] && `+${b[2]} hab.`, b[3] && `+${b[3]} empl.`, b[4] > 0 ? `+${b[4]} énergie` : b[4] < 0 ? `${b[4]} énergie` : '', b[5] > 0 ? `+${b[5]} bonheur` : b[5] < 0 ? `${b[5]} bonheur` : '', b[6] && `+${b[6]}/jour`].filter(Boolean).join(' · ')))))
    panel.className = 'vc-panel b'
    panel.replaceChildren(h('p', { className: 'gm-k' }, sel ? `Touche une case vide pour placer : ${CB[sel][0]}` : 'Construis : choisis un bâtiment'), shop,
      h('button', { className: 'iz-cta', onclick: () => nextDay() }, icoEl('right', 16, 2.8), core.left() ? 'Jour suivant' : 'Terminer la journée'))
  }
  function place(i) {
    if (!sel || c.grid[i]) return
    const b = CB[sel]; if (c.money < b[1]) { popMsg('Pas assez de pièces : réussis des contrats !'); gmSfx('bad'); return }
    c.money -= b[1]; c.grid[i] = sel; store(); gmSfx('drop'); gmBuzz(20); core.st.score += 20
    drawGrid(i); checkGoal(); build()
  }
  function nextDay() {
    const s = cityStats(c); c.money += s.tax; c.days++; earned += s.tax; store()
    const events = []; if (!s.enOk) events.push('Panne d’électricité ! Construis des éoliennes.'); if (s.joy < 45) events.push('Les habitants sont mécontents : il faut des parcs.'); if (s.hab > s.job * 1.6 + 10) events.push('Trop de chômage : construis des bureaux.')
    popMsg(`Impôts du jour : +${s.tax} pièces${events.length ? ' · ' + events[0] : ''}`); gmSfx('step')
    checkGoal(); setTimeout(() => alive && contract(), 900)
  }
  function cleanup() { alive = false; musicStop(); stopVoice(); wrap.remove(); document.body.classList.remove('gm-on') }
  function quit() { cleanup(); pickLesson(gmGame('city'), gmBack(deck)) }
  function finish() {
    cleanup()
    const ok = core.st.first >= Math.ceil(core.st.total * .75), grow = ok && c.size < 7
    if (grow) { const n = c.size + 1, g = []; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) g.push(y < c.size && x < c.size ? c.grid[y * c.size + x] : null); c.size = n; c.grid = g }
    store(); const s = cityStats(c)
    core.end({ win: true, title: 'Journée terminée, monsieur le maire !', sub: `${deck.t} · ${core.st.first} sur ${core.st.total} contrats du premier coup · +${earned} pièces`,
      unlock: ok ? { ok: true, t: grow ? `La ville s’agrandit : ${c.size}×${c.size} !` : 'Excellent mandat !', s: grow ? 'Tu as de nouveaux terrains à construire.' : 'Ta ville est déjà à sa taille maximale.' } : { ok: false, need: `Pour agrandir la ville : au moins ${Math.ceil(core.st.total * .75)} contrats réussis du premier coup (tu en as ${core.st.first}).` },
      extra: h('div', { className: 'card' }, h('p', { className: 'kicker' }, `${CTITLES[Math.min(CTITLES.length - 1, c.goal)]} · ${s.hab} habitants · ${c.money} pièces`), h('div', { className: 'vc-grid mini', style: `--n:${c.size}` }, c.grid.map((t, i) => h('span', { className: 'vc-tile' + (t ? '' : ' empty'), html: t ? `<svg viewBox="0 0 64 70" aria-hidden="true">${(CB_SVG[t] || CB_SVG.maison)(['#ffd9b8', '#bfe9ff', '#ffe0a6', '#e3d6ff'][i % 4])}</svg>` : '' })))),
      again: (d) => cityPlay2(d) })
  }
  wrap.__test = { close: cleanup, st: () => ({ ...core.st, money: c.money, panel: panel.className }),
    win: () => { const b = panel.querySelector('[data-good="1"]'); if (b) b.click(); else { const nb = panel.querySelector('.iz-cta'); if (nb) nb.click() } },
    bad: () => { const b = panel.querySelector('.vc-opt:not([data-good="1"]):not(:disabled)'); if (b) b.click() },
    buy: () => { const card = panel.querySelector('.vc-card:not(.poor)'); if (card) { card.click(); const t = document.querySelector('#gm .vc-tile.empty'); if (t) t.click() } } }
  musicStart(); contract()
}
const _g5 = gmGame('city'); if (_g5) _g5.open = (d) => cityGame2(d)
