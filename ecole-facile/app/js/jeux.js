// Mission Matière : les jeux (Mission Run / Turbo Mind, Gaming Universe, Squishy Lab) et la lecture de fiches par Google
// ═════════ MISSION RUN : le jeu de course où l'on avance en se souvenant de sa leçon ═════════
// Principe : 1. briefing (les « À retenir » de l'étape, lus par la voix) → 2. course : une question, 3 portes, passer par la bonne
// → une erreur met le jeu en pause et explique, puis la notion revient plus loin jusqu'à être réussie → 3. bilan notion par notion.
const RUN_THEMES = {
  flask: { sky: ['#1b1060', '#3b30f0'], road: '#2a1f9c', line: '#ffd60a', side: '#ff3ea5', name: 'Le labo' },
  leaf: { sky: ['#0b3d2a', '#19b36b'], road: '#145c3c', line: '#ffd60a', side: '#9be15d', name: 'La forêt' },
  ruler: { sky: ['#14123a', '#3b30f0'], road: '#1f1b5c', line: '#2fb4ff', side: '#ffd60a', name: 'La ville des formes' },
  hash: { sky: ['#3a0d2e', '#ff3ea5'], road: '#5a1446', line: '#ffd60a', side: '#2fb4ff', name: 'La cité des nombres' },
  pen: { sky: ['#40160a', '#ff4a1c'], road: '#6b2410', line: '#ffd60a', side: '#fff6e5', name: 'La bibliothèque' },
  book: { sky: ['#40160a', '#ff4a1c'], road: '#6b2410', line: '#ffd60a', side: '#fff6e5', name: 'La bibliothèque' },
}
// Transforme les questions d'une étape en « portes » : une question + 2 ou 3 réponses (une seule bonne)
function runGates(qs) {
  const out = []
  for (const q0 of qs) {
    const q = { ...q0 }; if (typeof fixQ === 'function') fixQ(q)
    if (q.t === 'qcm' && q.o?.length >= 2) {
      const wrong = shuffle(q.o.slice(1)).slice(0, 2), opts = shuffle([q.o[0], ...wrong])
      if (opts.every((o) => o.length <= 70)) out.push({ id: q.id, q: q.q, opts, good: q.o[0], why: q.why || '', d: q.d, alt: (q0.alt || []).filter((a) => a.t === 'qcm' && a.o?.length >= 2 && a.o.every((o) => o.length <= 70)) })
    } else if (q.t === 'tri' && q.b?.length >= 2 && q.b.length <= 3) {
      for (const [txt, bi] of q.it.slice(0, 3)) out.push({ id: q.id + ':' + txt, q: `« ${txt} » : ${q.b.join(' ou ')} ?`, opts: shuffle([...q.b]), good: q.b[bi], why: q.why || '', d: q.d && String(q.d).startsWith('quad') ? `quad:${(/\[([A-D]{2})\] et \[([A-D]{2})\]/.exec(txt) || []).slice(1).join('.')}` : q.d })
    } else if (q.t === 'ord' && q.it?.length >= 3) {      // remettre dans l'ordre → « qu'est-ce qui vient juste après… ? »
      for (let i = 0; i < Math.min(q.it.length - 1, 3); i++) { const others = shuffle(q.it.filter((x, j) => j !== i + 1 && j !== i)).slice(0, 2)
        out.push({ id: q.id + ':o' + i, q: `${q.q.replace(/[.?!]$/, '')} : qu’est-ce qui vient juste après « ${q.it[i]} » ?`, opts: shuffle([q.it[i + 1], ...others]), good: q.it[i + 1], why: q.why || '' }) }
    } else if (q.t === 'pair' && q.p?.length >= 3) {
      for (const [l, r] of q.p.slice(0, 2)) out.push({ id: q.id + ':' + l, q: `${l} va avec…`, opts: shuffle(q.p.map((x) => x[1]).slice(0, 3)), good: r, why: q.why || '' })
    }
  }
  return out
}
const RUN_OUTFITS = [   // tenues débloquées en maîtrisant des notions (pas en jouant longtemps)
  { id: 'base', name: 'Classique', need: 0, top: null },
  { id: 'violet', name: 'Violet néon', need: 8, top: ['#8b5cf6', '#6d28d9'] },
  { id: 'vert', name: 'Vert menthe', need: 16, top: ['#19b36b', '#0f8a52'] },
  { id: 'orange', name: 'Orange feu', need: 28, top: ['#ff4a1c', '#c9320f'] },
  { id: 'ciel', name: 'Bleu ciel', need: 40, top: ['#2fb4ff', '#1286cc'] },
  { id: 'or', name: 'Noir et or', need: 60, top: ['#14123a', '#ffd60a'] },
]
const runMastered = () => Object.values(save.runDone || {}).reduce((n, a) => n + a.length, 0)
const runOutfit = () => RUN_OUTFITS.find((o) => o.id === save.runOutfit && runMastered() >= o.need) || RUN_OUTFITS[0]
let runMusic = null
let runAC = null
function runAudio() { if (!save.sound) return null; try { if (!runAC || runAC.state === 'closed') { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; runAC = new A() } runAC.resume?.(); return runAC } catch { return null } }
// Bruitages synthétisés (aucun fichier) : moteur, virage, gouttes, choc, bonne et mauvaise porte, pas de course
const SFX = {
  noise(ac, dur, freq, q, vol, t = ac.currentTime) { const n = ac.createBuffer(1, ac.sampleRate * dur, ac.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
    const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); src.buffer = n; f.type = 'bandpass'; f.frequency.setValueAtTime(freq, t); f.frequency.exponentialRampToValueAtTime(freq * 2.5, t + dur); f.Q.value = q
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); src.connect(f); f.connect(g); g.connect(ac.destination); src.start(t); src.stop(t + dur) },
  tone(ac, f0, f1, dur, type = 'sine', vol = .2, t = ac.currentTime) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur)
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + dur + .02) },
  play(k) { const ac = runAudio(); if (!ac) return; const t = ac.currentTime
    if (k === 'swoosh') SFX.noise(ac, .22, 500, 1.2, .35)
    if (k === 'drop') { SFX.tone(ac, 1320, 1760, .09, 'sine', .18); SFX.tone(ac, 1760, 2350, .12, 'sine', .14, t + .07) }
    if (k === 'crash') { SFX.noise(ac, .35, 120, .8, .9); SFX.tone(ac, 120, 40, .3, 'square', .25) }
    if (k === 'good') [523, 659, 784, 1046].forEach((f, i) => SFX.tone(ac, f, f, .16, 'triangle', .22, t + i * .08))
    if (k === 'bad') { SFX.tone(ac, 330, 160, .45, 'sawtooth', .16); SFX.tone(ac, 220, 110, .45, 'sawtooth', .12, t + .05) }
    if (k === 'step') SFX.noise(ac, .05, 1800, 3, .05)
    if (k === 'horn') { SFX.tone(ac, 392, 392, .25, 'square', .1); SFX.tone(ac, 494, 494, .25, 'square', .08) }
  },
}
let engine = null
function engineStart() { const ac = runAudio(); if (!ac || engine) return
  try { const o = ac.createOscillator(), o2 = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain(); o.type = 'sawtooth'; o2.type = 'square'; f.type = 'lowpass'; f.frequency.value = 380; g.gain.value = .045
    o.connect(f); o2.connect(f); f.connect(g); g.connect(ac.destination); o.start(); o2.start(); engine = { o, o2, g } } catch {} }
function engineSet(v) { if (!engine || !runAC) return; const f = 48 + v * 5; engine.o.frequency.setTargetAtTime(f, runAC.currentTime, .1); engine.o2.frequency.setTargetAtTime(f * .5, runAC.currentTime, .1) }
function engineStop() { if (!engine) return; try { engine.o.stop(); engine.o2.stop() } catch {} engine = null }
function musicStart() {                    // petite musique électro générée en direct (aucun fichier)
  if (!save.sound || save.runMusicOff) return
  try {
    const ac = runAudio(); if (!ac) return
    const master = ac.createGain(); master.gain.value = .06; master.connect(ac.destination)
    const notes = [57, 60, 64, 67, 64, 60, 62, 65], f = (m) => 440 * 2 ** ((m - 69) / 12)
    let step = 0, next = ac.currentTime + .05
    const tick = () => {
      while (next < ac.currentTime + .25) {
        const o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = f(notes[step % 8] + (Math.floor(step / 16) % 2 ? 5 : 0))
        g.gain.setValueAtTime(.0001, next); g.gain.exponentialRampToValueAtTime(1, next + .01); g.gain.exponentialRampToValueAtTime(.0001, next + .2)
        o.connect(g); g.connect(master); o.start(next); o.stop(next + .22)
        if (step % 2 === 0) { const k = ac.createOscillator(), kg = ac.createGain(); k.frequency.setValueAtTime(140, next); k.frequency.exponentialRampToValueAtTime(40, next + .12); kg.gain.setValueAtTime(1.4, next); kg.gain.exponentialRampToValueAtTime(.0001, next + .15); k.connect(kg); kg.connect(master); k.start(next); k.stop(next + .16) }
        next += .22; step++
      }
    }
    const id = setInterval(tick, 80); runMusic = { ac, id, master }
  } catch {}
}
function musicStop() { engineStop(); if (runMusic) { clearInterval(runMusic.id); try { runMusic.master.disconnect() } catch {} runMusic = null } }
function musicDuck(on) { if (runMusic) runMusic.master.gain.value = on ? .015 : .06 }

function gamePage(c, l0) {
  stopVoice(); closeSheet?.()
  const st = save.stars[c.id] || {}
  const l = l0 || c.levels.find((x) => !st[x.id]) || c.levels[0]
  const ls = lessonOf(c, l), th = RUN_THEMES[subjIcon(c)] || RUN_THEMES.book
  const pool = runGates([...(ls?.chk || []), ...l.qs])
  const notes = (ls?.cours || []).filter((sc) => sc.r).length ? ls.cours.filter((sc) => sc.r) : (l.cards || []).map((k) => ({ r: k.a && k.a.replace(/^💡\s*/, '') || `<b>${k.t}</b> : ${k.x}` })).slice(0, 4)
  const doneOf = (x) => (save.runDone || {})[c.id + ':' + x.id] || []
  const fullOf = (x) => { const ids = runGates([...(lessonOf(c, x)?.chk || []), ...x.qs]).map((g) => g.id); return ids.length && ids.every((id) => doneOf(x).includes(id)) }
  const levelPick = h('div', { className: 'chips', style: 'display:flex;gap:6px;overflow-x:auto;padding-bottom:4px' },
    c.levels.map((x, i) => h('button', { className: 'chip' + (x === l ? ' on' : ''), onclick: () => gamePage(c, x) }, (fullOf(x) ? '✓ ' : '') + `${i + 1}. ${x.t}`)))
  const allMastered = c.levels.every(fullOf)
  const boss = h('button', { className: 'runboss', onclick: () => {
    const all = shuffle([...c.levels.flatMap((x) => runGates([...(lessonOf(c, x)?.chk || []), ...x.qs])), ...runGates(c.final || [])]).slice(0, 15)
    runGame(c, { id: 'boss', t: 'Le contrôle final' }, all, { ...th, sky: ['#14123a', '#ff3ea5'] }, true)
  } }, h('span', { html: icon('trophy', 26) }), h('span', {}, h('b', {}, 'Boss : le contrôle final'), h('small', {}, allMastered ? '15 questions de tout le chapitre, plus vite. Comme le jour de l’évaluation !' : 'Conseil : maîtrise d’abord les étapes (✓), puis affronte le boss.')))
  const outfits = h('div', { className: 'card' }, h('p', { className: 'kicker' }, `Ton style · ${runMastered()} notions maîtrisées`),
    h('div', { className: 'outfits' }, RUN_OUTFITS.map((o) => { const ok = runMastered() >= o.need, colr = o.top ? o.top[0] : (boy() ? '#3b30f0' : '#ff3ea5')
      return h('button', { className: 'outfit' + (runOutfit().id === o.id ? ' on' : '') + (ok ? '' : ' lock'), onclick: () => { if (!ok) return; save.runOutfit = o.id; store(); gamePage(c, l) } },
        h('i', { style: `background:${colr}` }), h('span', {}, o.name), h('small', {}, ok ? (runOutfit().id === o.id ? 'Portée' : 'Choisir') : `${o.need} notions`)) })))
  mount(
    h('button', { className: 'back', onclick: () => { stopVoice(); coursePage(c) } }, '‹ ' + c.t),
    h('div', { className: 'runhead', style: `background:linear-gradient(160deg,${th.sky[0]},${th.sky[1]})` },
      h('p', { className: 'kicker', style: 'color:rgba(255,255,255,.75)' }, 'Mission Run · ' + th.name),
      h('h1', { style: 'color:#fff' }, l.t),
      h('p', { style: 'color:rgba(255,255,255,.85);font-weight:700' }, `${pool.length} portes à franchir. Passe par la bonne réponse !`)),
    levelPick,
    boss,
    h('div', { className: 'card' }, h('p', { className: 'kicker' }, 'Briefing · à retenir avant de courir'),
      notes.length ? h('ol', { className: 'brief' }, notes.map((sc) => h('li', { html: sc.r }))) : h('p', {}, 'Relis bien ta leçon avant de courir.'),
      h('button', { className: 'say', onclick: () => speak(notes.map((sc) => 'À retenir. ' + sc.r)) }, ...ib('vol', 'Écouter le briefing'))),
    h('div', { className: 'card' }, h('p', { className: 'kicker' }, 'Comment jouer'),
      h('p', {}, 'Glisse le doigt à gauche ou à droite (ou touche un côté de l’écran) pour changer de couloir. Lis la question en haut, puis fonce dans la porte de la bonne réponse. Évite les barrières, ramasse les gouttes.'),
      h('p', { style: 'color:var(--dim)' }, 'Une erreur te coûte une vie et la notion revient plus loin. Pour gagner, il faut réussir toutes les notions de l’étape.')),
    pool.length ? h('button', { className: 'btn', onclick: () => runGame(c, l, pool, th) }, ...ib('play', 'Je suis prêt' + G('e', '') + ', on court !')) : h('p', {}, 'Pas encore de questions pour cette étape.'),
    h('div', { className: 'card' }, h('p', { className: 'kicker' }, 'Ton véhicule'), h('div', { className: 'outfits', style: 'grid-template-columns:1fr 1fr' },
      [['run', 'À pied', 'Course à pied'], ['car', 'En cabriolet', 'Cheveux au vent']].map(([v, n, d]) => h('button', { className: 'outfit' + ((save.runVehicle || 'run') === v ? ' on' : ''), onclick: () => { save.runVehicle = v; store(); gamePage(c, l) } }, h('span', { style: 'font:400 18px var(--display)' }, n), h('small', {}, d))))),
    outfits,
    h('button', { className: 'chip', onclick: () => { save.runMusicOff = !save.runMusicOff; store(); gamePage(c, l) } }, save.runMusicOff ? 'Musique du jeu : coupée' : 'Musique du jeu : activée'))
  if (save.sound && notes.length) setTimeout(() => speak(['Briefing.', ...notes.map((sc) => 'À retenir. ' + sc.r)]), 300)
}
// Le personnage vu de dos, qui court (fille avec queue de cheval, ou garçon), dessiné en vrai à chaque image
function drawRunner(ctx, x, y, k, ph, girl, hit, outfit) {
  // x, y = sol sous les pieds ; k = taille ; ph = phase de course
  const sw = Math.sin(ph), cw = Math.cos(ph), bob = Math.abs(cw) * 4 * k
  const skin = '#8d5a3b', hair = '#1b1210', top = outfit ? outfit[0] : girl ? '#ff3ea5' : '#3b30f0', top2 = outfit ? outfit[1] : girl ? '#d61f83' : '#2a20c8', pants = '#1e2a5a', bag = '#ffd60a'
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.lineCap = 'round'; ctx.lineJoin = 'round'
  if (hit) ctx.globalAlpha = .55 + .45 * Math.abs(Math.sin(ph * 3))
  // ombre
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 2, 30, 8, 0, 0, 7); ctx.fill()
  const hipY = -62 - bob
  // jambes (une en avant, une pliée derrière), vues de dos
  const leg = (side, lift) => {
    const hx = side * 9, kneeY = hipY + 30 - lift * 10, footY = -6 - lift * 26
    ctx.strokeStyle = pants; ctx.lineWidth = 15; ctx.beginPath(); ctx.moveTo(hx, hipY); ctx.lineTo(hx + side * 2, kneeY); ctx.lineTo(hx + side * 1, footY); ctx.stroke()
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(hx + side, footY + 3, 10, 7 - lift * 2, 0, 0, 7); ctx.fill()
    ctx.fillStyle = '#ff4a1c'; ctx.fillRect(hx + side - 9, footY + 6 - lift * 2, 18, 3)
  }
  const a = Math.max(0, sw), b = Math.max(0, -sw)
  if (a > b) { leg(1, b); leg(-1, a) } else { leg(-1, a); leg(1, b) }
  // bras qui balancent (opposés aux jambes)
  const arm = (side, sv) => { ctx.strokeStyle = top2; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(side * 19, hipY - 40); ctx.lineTo(side * 25, hipY - 20 + sv * 8); ctx.lineTo(side * 22, hipY - 6 + sv * 14); ctx.stroke()
    ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(side * 22, hipY - 4 + sv * 14, 5.5, 0, 7); ctx.fill() }
  arm(-1, sw); arm(1, -sw)
  // buste : sweat à capuche
  ctx.fillStyle = top; ctx.beginPath(); ctx.moveTo(-20, hipY + 4); ctx.lineTo(-22, hipY - 40); ctx.quadraticCurveTo(0, hipY - 52, 22, hipY - 40); ctx.lineTo(20, hipY + 4); ctx.closePath(); ctx.fill()
  ctx.fillStyle = top2; ctx.fillRect(-20, hipY - 2, 40, 6)
  // sac à dos
  ctx.fillStyle = bag; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-14, hipY - 38, 28, 30, 8) : ctx.rect(-14, hipY - 38, 28, 30); ctx.fill()
  ctx.fillStyle = '#e0b800'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-10, hipY - 22, 20, 10, 4) : ctx.rect(-10, hipY - 22, 20, 10); ctx.fill()
  ctx.strokeStyle = '#14123a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-14, hipY - 32); ctx.lineTo(-19, hipY - 40); ctx.moveTo(14, hipY - 32); ctx.lineTo(19, hipY - 40); ctx.stroke()
  // capuche + cou + tête (de dos : surtout les cheveux)
  ctx.fillStyle = top2; ctx.beginPath(); ctx.ellipse(0, hipY - 45, 15, 7, 0, 0, 7); ctx.fill()
  ctx.fillStyle = skin; ctx.fillRect(-5, hipY - 54, 10, 8)
  ctx.beginPath(); ctx.arc(-14, hipY - 66, 4, 0, 7); ctx.arc(14, hipY - 66, 4, 0, 7); ctx.fill()   // oreilles
  ctx.fillStyle = hair; ctx.beginPath(); ctx.arc(0, hipY - 68, 15, 0, 7); ctx.fill()
  if (girl) {   // queue de cheval qui se balance + chouchou
    const sx = Math.sin(ph) * 6
    ctx.fillStyle = '#ffd60a'; ctx.beginPath(); ctx.arc(0, hipY - 78, 4, 0, 7); ctx.fill()
    ctx.fillStyle = hair; ctx.beginPath(); ctx.moveTo(-5, hipY - 78); ctx.quadraticCurveTo(sx + 2, hipY - 98, sx * 1.6 + 2, hipY - 104); ctx.quadraticCurveTo(sx + 9, hipY - 92, 5, hipY - 78); ctx.fill()
  } else { ctx.fillStyle = '#2b1d18'; ctx.beginPath(); ctx.arc(0, hipY - 72, 12, Math.PI, 0); ctx.fill() }
  ctx.restore()
}
// Le même personnage, au volant d'un cabriolet vu de l'arrière (cheveux au vent)
function drawCar(ctx, x, y, k, ph, girl, hit, outfit) {
  const skin = '#8d5a3b', hair = '#1b1210', top = outfit ? outfit[0] : girl ? '#ff3ea5' : '#3b30f0', body = girl ? '#ff4a1c' : '#2fb4ff', body2 = girl ? '#c9320f' : '#1286cc'
  const bob = Math.sin(ph * 2) * 1.5
  ctx.save(); ctx.translate(x, y + bob); ctx.scale(k, k); ctx.lineJoin = 'round'
  if (hit) ctx.globalAlpha = .55 + .45 * Math.abs(Math.sin(ph * 3))
  ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(0, 2, 70, 11, 0, 0, 7); ctx.fill()
  // pot d'échappement + fumée
  ctx.fillStyle = '#555'; ctx.fillRect(28, -16, 12, 6)
  for (let i = 0; i < 3; i++) { const t = ((ph * .35 + i / 3) % 1); ctx.fillStyle = `rgba(255,255,255,${.35 * (1 - t)})`; ctx.beginPath(); ctx.arc(36 + t * 8, -12 + t * 18, 5 + t * 10, 0, 7); ctx.fill() }
  // roues
  ctx.fillStyle = '#111'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-66, -26, 22, 28, 6) : ctx.rect(-66, -26, 22, 28); ctx.roundRect ? ctx.roundRect(44, -26, 22, 28, 6) : ctx.rect(44, -26, 22, 28); ctx.fill()
  // personnage : épaules, tête, cheveux au vent
  ctx.fillStyle = top; ctx.beginPath(); ctx.ellipse(0, -78, 26, 16, 0, Math.PI, 0); ctx.fill()
  ctx.fillStyle = skin; ctx.fillRect(-5, -98, 10, 8); ctx.beginPath(); ctx.arc(-14, -106, 4, 0, 7); ctx.arc(14, -106, 4, 0, 7); ctx.fill()
  ctx.fillStyle = hair; ctx.beginPath(); ctx.arc(0, -108, 15, 0, 7); ctx.fill()
  if (girl) { const w = Math.sin(ph * 2.2) * 5; ctx.fillStyle = '#ffd60a'; ctx.beginPath(); ctx.arc(0, -118, 4, 0, 7); ctx.fill()
    ctx.fillStyle = hair; ctx.beginPath(); ctx.moveTo(-5, -118); ctx.quadraticCurveTo(w - 14, -132, w - 26, -128); ctx.quadraticCurveTo(w - 14, -122, 5, -116); ctx.fill() }
  else { ctx.fillStyle = '#2b1d18'; ctx.beginPath(); ctx.arc(0, -112, 12, Math.PI, 0); ctx.fill() }
  // carrosserie
  const gr = ctx.createLinearGradient(0, -78, 0, -10); gr.addColorStop(0, body); gr.addColorStop(1, body2)
  ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(-62, -14); ctx.lineTo(-64, -52); ctx.quadraticCurveTo(-60, -76, -36, -78); ctx.lineTo(36, -78); ctx.quadraticCurveTo(60, -76, 64, -52); ctx.lineTo(62, -14); ctx.closePath(); ctx.fill()
  // pare-brise vu de dos + appuie-tête
  ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-40, -78); ctx.lineTo(-34, -96); ctx.lineTo(34, -96); ctx.lineTo(40, -78); ctx.stroke()
  ctx.fillStyle = '#14123a'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-12, -88, 24, 12, 5) : ctx.rect(-12, -88, 24, 12); ctx.fill()
  // feux arrière, plaque, reflet
  ctx.fillStyle = '#ff2a4a'; ctx.shadowColor = '#ff2a4a'; ctx.shadowBlur = 14; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-58, -52, 22, 9, 4) : ctx.rect(-58, -52, 22, 9); ctx.roundRect ? ctx.roundRect(36, -52, 22, 9, 4) : ctx.rect(36, -52, 22, 9); ctx.fill(); ctx.shadowBlur = 0
  ctx.fillStyle = '#fff'; ctx.fillRect(-18, -36, 36, 12); ctx.fillStyle = '#14123a'; ctx.font = '900 9px Nunito, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('MISSION', 0, -27)
  ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(-54, -70, 108, 4)
  ctx.restore()
}
function runGame(c, l, pool, th, isBoss) {
  stopVoice(); musicStart(); if (save.runVehicle === 'car') { engineStart(); setTimeout(() => SFX.play('horn'), 300) }
  const wrap = h('div', { id: 'run' }), cv = h('canvas'), ctx = cv.getContext('2d')
  const hud = h('div', { className: 'run-hud' }), qbox = h('div', { className: 'run-q' }), lanesBox = h('div', { className: 'run-lanes' })
  const lifeEl = h('span'), scoreEl = h('span'), masterEl = h('i')
  const dots = h('div', { className: 'run-dots' }), cdown = h('div', { className: 'run-cd' })
  const pauseBtn = h('button', { className: 'run-x', 'aria-label': 'Pause', onclick: () => { if (paused) return; paused = true; musicDuck(true)
    const box = h('div', { className: 'run-err run-pause' }, h('h2', {}, 'Pause'), h('p', {}, 'Prends ton temps pour réfléchir. La question est toujours en haut.'),
      h('button', { className: 'btn', onclick: () => { box.remove(); paused = false; musicDuck(false); last = performance.now() } }, 'Reprendre'),
      h('button', { className: 'btn ghost', onclick: () => { box.remove(); end(true) } }, 'Quitter la course'))
    wrap.append(box) } }, 'II')
  hud.append(h('button', { className: 'run-x', 'aria-label': 'Quitter', onclick: () => end(true) }, '✕'), pauseBtn, dots, lifeEl, scoreEl); wrap.append(cdown)
  wrap.append(cv, hud, qbox, lanesBox); document.body.append(wrap)
  let W, H, DPR
  const fit = () => { DPR = Math.min(2, devicePixelRatio || 1); W = wrap.clientWidth; H = wrap.clientHeight; cv.width = W * DPR; cv.height = H * DPR; cv.style.width = W + 'px'; cv.style.height = H + 'px' }
  fit(); addEventListener('resize', fit)
  // état de la partie
  const queue = shuffle(pool), need = new Set(pool.map((g) => g.id)), done = new Set(), missed = new Map()
  let lane = 1, laneX = 1, lives = 3, score = 0, combo = 1, speed = isBoss ? 9 : 7.5, stepN = 0, dist = 0, paused = false, over = false, t0 = performance.now(), last = t0
  let gate = null, objs = [], slowT = 0, flash = null
  const total = need.size
  const setHud = () => { lifeEl.textContent = '♥'.repeat(lives) + '♡'.repeat(Math.max(0, 3 - lives)); scoreEl.textContent = String(score); masterEl.style.width = (done.size / total * 100) + '%'
    dots.replaceChildren(...[...need].map((id, i) => h('i', { className: done.has(id) ? 'ok' : missed.has(id) && !done.has(id) ? 'ko' : i === done.size ? 'cur' : '' }))) }
  const nextGate = () => {
    if (!queue.length) return win()
    const g = queue.shift()
    gate = { g, z: 95, hit: false }
    qbox.replaceChildren(h('div', {}, h('p', { className: 'kicker' }, `Notion ${done.size + 1} / ${total}`), h('div', {}, g.q)), ...(g.d ? [h('div', { className: 'run-fig', html: drawSvg(g.d) })] : []))
    lanesBox.replaceChildren(...(g.opts.length === 2 ? [h('span', { className: 'lane-l' }, g.opts[0]), h('span', { className: 'lane-l off' }, '—'), h('span', { className: 'lane-l', style: 'border-color:#ff3ea5;color:#ff8fcb;background:rgba(255,62,165,.22)' }, g.opts[1])] : g.opts.map((o) => h('span', { className: 'lane-l' }, o))))
    if (save.sound) speak(g.q)
    // gouttes et barrières entre deux portes (jamais sur le chemin de la bonne réponse)
    for (let z = 30; z < 90; z += 9) if (Math.random() < .55) objs.push({ k: Math.random() < .25 ? 'bar' : 'drop', lane: Math.floor(Math.random() * 3), z })
  }
  const laneOf = (g, i) => g.opts.length === 2 ? [0, 2][i] : i
  const passGate = () => {
    const g = gate.g, idx = g.opts.length === 2 ? (lane === 0 ? 0 : lane === 2 ? 1 : -1) : lane
    const ok = idx >= 0 && g.opts[idx] === g.good
    gate.hit = true
    if (ok) {
      done.add(g.id.split(':')[0] === g.id ? g.id : g.id); score += 100 * combo; combo = Math.min(5, combo + 1); speed = Math.min(isBoss ? 14 : 12, speed + .3)
      SFX.play('good'); flash = { c: '#19b36b', t: .35 }; if (typeof confetti === 'function') confetti(6)
      setHud(); setTimeout(nextGate, 350)
    } else {
      lives--; combo = 1; missed.set(g.id, g); SFX.play('bad'); flash = { c: '#ff4a1c', t: .5 }; setHud()
      const a = g.alt?.length ? pick(g.alt) : null    // la notion revient un peu plus loin, si possible posée autrement
      queue.splice(Math.min(2, queue.length), 0, a ? { ...g, q: a.q, good: a.o[0], why: a.why || g.why, opts: shuffle([a.o[0], ...shuffle(a.o.slice(1)).slice(0, 2)]) } : { ...g, opts: shuffle(g.opts) })
      paused = true; musicDuck(true)
      const box = h('div', { className: 'run-err' }, h('p', { className: 'kicker', style: 'color:rgba(255,255,255,.8)' }, idx < 0 ? 'Tu n’as choisi aucune porte' : 'Pas encore…'),
        h('h2', {}, 'La bonne réponse : ' + g.good), g.why && h('p', {}, g.why),
        h('button', { className: 'btn', onclick: () => { box.remove(); stopVoice(); musicDuck(false); if (lives <= 0) return lose(); paused = false; last = performance.now(); nextGate() } }, lives > 0 ? 'J’ai compris, je repars' : 'Voir mon bilan'))
      wrap.append(box)
      speak(['La bonne réponse : ' + g.good, g.why].filter(Boolean))
    }
  }
  const proj = (z) => { const f = 18, p = f / (f + z); return p }
  const draw = (dt) => {
    const s = DPR; ctx.setTransform(s, 0, 0, s, 0, 0)
    const hy = H * .34, by = H * .96
    const g1 = ctx.createLinearGradient(0, 0, 0, hy); g1.addColorStop(0, th.sky[0]); g1.addColorStop(1, th.sky[1]); ctx.fillStyle = g1; ctx.fillRect(0, 0, W, hy + 2)
    // soleil / décor
    ctx.fillStyle = '#fff'; for (let i = 0; i < 40; i++) { const sx = (i * 97.3) % W, sy = (i * 53.7) % (hy * .8); ctx.globalAlpha = .25 + .5 * Math.abs(Math.sin(i + dist * .05)); ctx.fillRect(sx, sy, 2, 2) } ctx.globalAlpha = 1
    ctx.fillStyle = th.side; ctx.globalAlpha = .95; ctx.beginPath(); ctx.arc(W * .5, hy, H * .09, Math.PI, 0); ctx.fill(); ctx.globalAlpha = 1
    // silhouette de la ville au loin, avec des fenêtres allumées
    for (let i = 0; i < 14; i++) { const bw = W / 11, bx = ((i * bw * 1.07 - dist * .6) % (W + bw * 2) + W + bw * 2) % (W + bw * 2) - bw, bh = hy * (.18 + ((i * 37) % 23) / 60)
      ctx.fillStyle = i % 2 ? '#120f3a' : '#1a1650'; ctx.fillRect(bx, hy - bh, bw * .9, bh)
      ctx.fillStyle = th.line; for (let wy = hy - bh + 6; wy < hy - 6; wy += 10) for (let wx = bx + 5; wx < bx + bw * .9 - 5; wx += 9) if (((wx * 7 + wy * 3 + i) | 0) % 5 === 0) ctx.fillRect(wx, wy, 3, 4) }
    ctx.fillStyle = '#0d0b26'; ctx.fillRect(0, hy, W, H - hy)
    const P = (z) => { const p = proj(z); return { y: hy + (by - hy) * p, w: W * .62 * p } }
    // route
    const top = P(120), bot = P(0)
    const rg = ctx.createLinearGradient(0, top.y, 0, bot.y); rg.addColorStop(0, '#0d0b26'); rg.addColorStop(1, th.road)
    ctx.fillStyle = rg; ctx.beginPath(); ctx.moveTo(W / 2 - top.w, top.y); ctx.lineTo(W / 2 + top.w, top.y); ctx.lineTo(W / 2 + bot.w, bot.y); ctx.lineTo(W / 2 - bot.w, bot.y); ctx.fill()
    ctx.strokeStyle = th.side; ctx.lineWidth = 4; ctx.shadowColor = th.side; ctx.shadowBlur = 16
    ctx.beginPath(); ctx.moveTo(W / 2 - top.w, top.y); ctx.lineTo(W / 2 - bot.w, bot.y); ctx.moveTo(W / 2 + top.w, top.y); ctx.lineTo(W / 2 + bot.w, bot.y); ctx.stroke(); ctx.shadowBlur = 0
    // bandes qui défilent (sensation de vitesse)
    for (let k = 0; k < 24; k++) {
      const z = ((k * 6 - dist % 6) + 120) % 120, a = P(z), b = P(z + 2.5)
      for (const sx of [-1 / 3, 1 / 3]) { ctx.strokeStyle = th.line; ctx.globalAlpha = .55; ctx.lineWidth = Math.max(1, 6 * proj(z)); ctx.beginPath(); ctx.moveTo(W / 2 + sx * 2 * a.w, a.y); ctx.lineTo(W / 2 + sx * 2 * b.w, b.y); ctx.stroke() }
      if (k % 3 === 0) { const side = P(z), ph = 90 * proj(z); ctx.globalAlpha = 1   // lampadaires néon
        for (const sd of [-1, 1]) { const lx0 = W / 2 + sd * (side.w + ph * .3); ctx.strokeStyle = '#2b2766'; ctx.lineWidth = Math.max(1, ph * .06); ctx.beginPath(); ctx.moveTo(lx0, side.y); ctx.lineTo(lx0, side.y - ph * 1.5); ctx.lineTo(lx0 - sd * ph * .3, side.y - ph * 1.5); ctx.stroke()
          ctx.fillStyle = th.line; ctx.shadowColor = th.line; ctx.shadowBlur = 12; ctx.beginPath(); ctx.arc(lx0 - sd * ph * .3, side.y - ph * 1.45, Math.max(1.5, ph * .09), 0, 7); ctx.fill(); ctx.shadowBlur = 0 } }
    }
    ctx.globalAlpha = 1
    const lx = (i, z) => { const p = P(z); return W / 2 + (i - 1) * (2 * p.w / 3) }
    // repères : chaque couloir prend la couleur de sa réponse jusqu'à la porte
    if (gate && !gate.hit) {
      const cols = ['#ffd60a', '#ff3ea5', '#2fb4ff']
      gate.g.opts.forEach((o, i) => {
        const L = laneOf(gate.g, i), z1 = Math.max(0, gate.z), a = P(0), b = P(z1)
        const xl = (pp, j) => W / 2 + (j - 1.5) * (2 * pp.w / 3)
        ctx.fillStyle = cols[i]; ctx.globalAlpha = L === lane ? .32 : .14
        ctx.beginPath(); ctx.moveTo(xl(a, L) + 3, a.y); ctx.lineTo(xl(a, L + 1) - 3, a.y); ctx.lineTo(xl(b, L + 1), b.y); ctx.lineTo(xl(b, L), b.y); ctx.fill(); ctx.globalAlpha = 1
      })
      const secs = gate.z / (speed * (slowT > 0 ? .5 : 1))
      cdown.textContent = secs < 3.2 ? String(Math.ceil(secs)) : ''; cdown.className = 'run-cd' + (secs < 3.2 ? ' on' : '')
    } else cdown.className = 'run-cd'
    // objets (gouttes, barrières) du plus loin au plus près
    for (const o of objs.sort((a, b) => b.z - a.z)) {
      const p = P(o.z), x = lx(o.lane, o.z), sz = 70 * proj(o.z)
      if (o.k === 'drop') { ctx.fillStyle = '#2fb4ff'; ctx.beginPath(); ctx.moveTo(x, p.y - sz * 1.4); ctx.quadraticCurveTo(x + sz * .7, p.y - sz * .5, x, p.y - sz * .1); ctx.quadraticCurveTo(x - sz * .7, p.y - sz * .5, x, p.y - sz * 1.4); ctx.fill() }
      else { ctx.fillStyle = '#ff4a1c'; ctx.fillRect(x - sz, p.y - sz * .7, sz * 2, sz * .55); ctx.fillStyle = '#fff'; for (let j = -1; j <= 1; j += 2) ctx.fillRect(x + j * sz * .5 - sz * .15, p.y - sz * .7, sz * .3, sz * .55) }
    }
    // la porte : 2 ou 3 panneaux avec les réponses
    if (gate && !gate.hit) {
      const p = P(gate.z), pz = proj(gate.z), gw = 2 * p.w / 3 * .9, gh = 190 * pz
      gate.g.opts.forEach((o, i) => {
        const x = lx(laneOf(gate.g, i), gate.z)
        const col = ['#ffd60a', '#ff3ea5', '#2fb4ff'][i]
        ctx.shadowColor = col; ctx.shadowBlur = 24 * pz; ctx.fillStyle = col; ctx.globalAlpha = .92
        ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x - gw / 2, p.y - gh, gw, gh, 18 * pz) : ctx.rect(x - gw / 2, p.y - gh, gw, gh); ctx.fill(); ctx.shadowBlur = 0; ctx.globalAlpha = 1
        ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x - gw / 2 + 6 * pz, p.y - gh + 6 * pz, gw - 12 * pz, gh * .22, 12 * pz) : ctx.rect(x - gw / 2, p.y - gh, gw, gh * .2); ctx.fill()
        const fs = Math.max(9, 30 * pz); ctx.fillStyle = i === 0 ? '#14123a' : '#fff'; ctx.font = `900 ${fs}px Nunito, system-ui, sans-serif`; ctx.textAlign = 'center'
        const words = o.split(' '), lines = []; let cur = ''
        for (const w of words) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > gw * .86 && cur) { lines.push(cur); cur = w } else cur = t }
        lines.push(cur)
        lines.slice(0, 4).forEach((ln, j) => ctx.fillText(ln, x, p.y - gh / 2 - (Math.min(lines.length, 4) - 1) * fs * .55 + j * fs * 1.1 + fs * .35))
      })
    }
    // le coureur
    laneX += (lane - laneX) * Math.min(1, dt * 14)
    const px = W / 2 + (laneX - 1) * (2 * bot.w / 3) * (save.runVehicle === 'car' ? .6 : .78)
    if (gate && !gate.hit) { const i = gate.g.opts.length === 2 ? (lane === 0 ? 0 : lane === 2 ? 1 : -1) : lane
      ctx.strokeStyle = i < 0 ? 'rgba(255,255,255,.5)' : ['#ffd60a', '#ff3ea5', '#2fb4ff'][i]; ctx.lineWidth = 5; ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 18
      ctx.beginPath(); ctx.ellipse(px, H * .905, 44, 13, 0, 0, 7); ctx.stroke(); ctx.shadowBlur = 0 }
    (save.runVehicle === 'car' ? drawCar : drawRunner)(ctx, px, H * .9, Math.min(1.25, H / 640) * (save.runVehicle === 'car' ? .85 : 1), dist * 1.6, !boy(), flash && flash.c === '#ff4a1c', runOutfit().top)
    if (save.runVehicle === 'car') engineSet(speed * (slowT > 0 ? .5 : 1) * (paused ? 0 : 1)); else if (!paused && Math.floor(dist * 1.6 / Math.PI) !== stepN) { stepN = Math.floor(dist * 1.6 / Math.PI); SFX.play('step') }
    if (flash) { ctx.fillStyle = flash.c; ctx.globalAlpha = Math.max(0, flash.t); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; flash.t -= dt * 1.5; if (flash.t <= 0) flash = null }
    // surligne la réponse du couloir choisi
    ;[...lanesBox.children].forEach((e, i) => e.classList.toggle('on', i === lane && !e.classList.contains('off')))
  }
  const loop = (now) => {
    if (over) return
    const dt = Math.min(.05, (now - last) / 1000); last = now
    if (!paused) {
      const v = speed * (slowT > 0 ? .5 : 1); dist += v * dt; slowT -= dt
      if (gate && !gate.hit) { gate.z -= v * dt; if (gate.z <= 1.5) passGate() }
      for (const o of objs) o.z -= v * dt
      for (const o of objs) if (!o.used && o.z <= 2 && o.z > -2 && o.lane === lane) { o.used = true; if (o.k === 'drop') { score += 10; SFX.play('drop') } else { combo = 1; speed = Math.max(7, speed - 1.5); flash = { c: '#ffffff', t: .25 }; SFX.play('crash') } setHud() }
      objs = objs.filter((o) => o.z > -3)
    }
    draw(dt); requestAnimationFrame(loop)
  }
  // commandes : glisser, toucher un côté, flèches
  let sx = null
  const move = (d) => { if (!paused) { const nl = Math.max(0, Math.min(2, lane + d)); if (nl !== lane) SFX.play('swoosh'); lane = nl } }
  wrap.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX }, { passive: true })
  wrap.addEventListener('touchend', (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 30) move(dx > 0 ? 1 : -1); else if (!e.target.closest('button')) move(e.changedTouches[0].clientX < W / 2 ? -1 : 1); sx = null })
  wrap.addEventListener('mousedown', (e) => { if (!e.target.closest('button') && !('ontouchstart' in window)) move(e.clientX < W / 2 ? -1 : 1) })
  const key = (e) => { if (e.key === 'ArrowLeft') move(-1); if (e.key === 'ArrowRight') move(1) }
  addEventListener('keydown', key)
  const end = (quit) => { over = true; stopVoice(); musicStop(); removeEventListener('keydown', key); removeEventListener('resize', fit); wrap.remove(); if (quit) gamePage(c, l) }
  const report = (won) => {
    const ok = pool.filter((g) => done.has(g.id) && !missed.has(g.id)), again = [...missed.values()]
    const best = (save.runBest ||= {}), k = c.id + ':' + l.id, rec = score > (best[k] || 0); if (rec) best[k] = score
    const before = runMastered()
    if (!isBoss) { const rd = (save.runDone ||= {}), prev = new Set(rd[k] || []); done.forEach((id) => prev.add(id)); rd[k] = [...prev] }
    else { const rd = (save.runDone ||= {}); for (const g of pool) if (done.has(g.id)) { const lk = c.levels.find((x) => runGates([...(lessonOf(c, x)?.chk || []), ...x.qs]).some((y) => y.id === g.id)); if (lk) { const kk = c.id + ':' + lk.id; rd[kk] = [...new Set([...(rd[kk] || []), g.id])] } } }
    const firstOk = pool.filter((g) => done.has(g.id) && !missed.has(g.id)).length, n20 = Math.round(firstOk / total * 20)
    let gain = null; if (won && typeof earn === 'function') try { gain = earn(n20, 'run:' + k, isBoss, firstOk === total) } catch {}
    const unlocked = RUN_OUTFITS.filter((o) => o.need > before && o.need <= runMastered())
    store()
    end(false)
    mount(
      h('div', { className: 'runhead', style: `background:linear-gradient(160deg,${th.sky[0]},${th.sky[1]})` },
        h('p', { className: 'kicker', style: 'color:rgba(255,255,255,.75)' }, won ? 'Étape maîtrisée' : 'Plus de vies'),
        h('h1', { style: 'color:#fff' }, won ? 'Bravo, mission réussie !' : 'Presque ! On recommence ?'),
        h('p', { style: 'color:#fff;font:400 40px var(--display);margin-top:8px' }, String(score)), h('p', { style: 'color:rgba(255,255,255,.8);font-weight:800' }, (rec ? 'Nouveau record !' : `Ton record : ${best[k]}`) + ` · note ${n20}/20`)),
      unlocked.length > 0 && h('div', { className: 'card', style: 'background:var(--yel)' }, h('p', { className: 'kicker' }, 'Nouvelle tenue débloquée'), h('h2', {}, unlocked.map((o) => o.name).join(', ')), h('p', {}, 'Choisis-la dans « Ton style » avant ta prochaine course.')),
      h('div', { className: 'card' }, h('p', { className: 'kicker' }, `Tu maîtrises · ${done.size} / ${total}`),
        h('div', { className: 'run-bar' }, h('i', { style: `width:${done.size / total * 100}%` }))),
      again.length > 0 && h('div', { className: 'card' }, h('p', { className: 'kicker', style: 'color:var(--red)' }, 'À revoir'),
        ...again.map((g) => h('div', { className: 'run-rev' }, h('b', {}, g.q), h('p', {}, 'Réponse : ' + g.good), g.why && h('p', { style: 'color:var(--dim)' }, g.why)))),
      h('button', { className: 'btn', onclick: () => gamePage(c, l) }, ...ib('play', won ? 'Rejouer pour battre mon record' : 'Rejouer')),
      again.length > 0 && h('button', { className: 'btn ghost', onclick: () => startLevel(c, l) }, ...ib('bookopen', 'Revoir la leçon')),
      h('button', { className: 'btn ghost', onclick: () => coursePage(c) }, 'Retour au cours'))
    if (save.sound) speak(won ? ['Bravo, mission réussie !'] : ['Plus de vies. Regarde bien les notions à revoir, puis recommence.'])
  }
  const win = () => report(true), lose = () => report(false)
  wrap.append(h('div', { className: 'run-tip' }, '← Glisse ou touche un côté pour changer de couloir →')); setTimeout(() => wrap.querySelector('.run-tip')?.remove(), 4500)
  setHud(); nextGate(); requestAnimationFrame((n) => { last = n; loop(n) })
}

// ═════════ GAMING UNIVERSE : le socle commun des 6 jeux ═════════
// Les jeux sont permanents. Seul le contenu change : il vient toujours des devoirs (cours, fiches ajoutées, erreurs à revoir).
const GU = () => (save.gu = save.gu || { xp: 0, deck: null, sq: { m: [], look: 'lilas', acc: 'aucun', games: 0 } })
const guLevel = () => Math.floor((GU().xp || 0) / 120) + 1
const guXpIn = () => (GU().xp || 0) % 120
// Les « paquets de devoirs » : un par cours, plus les erreurs à revoir
function guDecks() {
  const out = courses().map((c) => ({ id: c.id, t: c.t, c, qs: [...c.levels.flatMap((l) => [...(lessonOf(c, l)?.chk || []), ...l.qs]), ...(c.final || [])] }))
  const d = due(); if (d.length) out.unshift({ id: 'err', t: 'Mes erreurs à revoir', qs: d, err: true })
  return out.filter((x) => x.qs.length)
}
const guDeck = () => { const ds = guDecks(); return ds.find((d) => d.id === GU().deck) || ds.find((d) => !d.err) || ds[0] }
const GU_GAMES = [
  { id: 'squishy', name: 'Squishy Lab', sub: 'Le laboratoire des squishies', img: 'gu/squishy.jpg', col: '#c79bff', open: (d) => squishyHome(d) },
  { id: 'turbo', name: 'Turbo Mind', sub: 'La course des génies', img: 'gu/turbo.jpg', col: '#2fb4ff', open: (d) => d.c ? gamePage(d.c) : guToast('Choisis un cours pour la course (pas « Mes erreurs »).') },
  { id: 'nexus', name: 'Nexus', sub: 'Les portes des mondes oubliés', img: 'gu/nexus.jpg', col: '#ffd60a', soon: true },
  { id: 'academy', name: 'Academy Quest', sub: 'L’académie des héros', img: 'gu/academy.jpg', col: '#3b30f0', soon: true },
  { id: 'city', name: 'Smart City', sub: 'Construis ta ville', img: 'gu/city.jpg', col: '#19b36b', soon: true },
  { id: 'mind', name: 'Mind Breakers', sub: 'Le monde des énigmes', img: 'gu/mind.jpg', col: '#ff8a1c', soon: true },
]
function guToast(t) { const el = h('div', { className: 'gu-toast' }, t); document.body.append(el); setTimeout(() => el.remove(), 2600) }

function universePage() {
  stopVoice(); closeSheet?.()
  const decks = guDecks(), deck = guDeck()
  if (!deck) { mount(h('button', { className: 'back', onclick: () => home() }, '‹ Accueil'), h('div', { className: 'card' }, h('p', {}, 'Ajoute d’abord un cours : les jeux utilisent tes devoirs.'))); return }
  mount(h('div', { className: 'gu' },
    h('button', { className: 'back gu-back', onclick: () => home() }, '‹ Accueil'),
    h('p', { className: 'gu-kick' }, 'Gaming Universe'),
    h('h1', { className: 'gu-title' }, 'L’univers du savoir'),
    h('div', { className: 'gu-xp' }, h('b', {}, `Niveau ${guLevel()}`), h('div', { className: 'gu-bar' }, h('i', { style: `width:${guXpIn() / 1.2}%` })), h('small', {}, `${guXpIn()} / 120 XP`)),
    h('div', { className: 'gu-step' }, h('span', {}, '1'), h('b', {}, 'Choisis ton devoir')),
    h('div', { className: 'gu-decks' }, decks.map((d) => h('button', { className: 'gu-deck' + (d.id === deck.id ? ' on' : '') + (d.err ? ' err' : ''), onclick: () => { GU().deck = d.id; store(); universePage() } },
      h('b', {}, d.t), h('small', {}, (() => { const n = d.qs.filter((q) => runGates([q]).length).length; return d.err ? `${n} notions à retravailler` : `${n} défis` })())))),
    h('div', { className: 'gu-step' }, h('span', {}, '2'), h('b', {}, 'Choisis ton jeu')),
    h('p', { className: 'gu-note' }, `Tous les jeux utilisent : « ${deck.t} »`),
    h('div', { className: 'gu-portals' }, GU_GAMES.map((g) => h('button', { className: 'gu-portal' + (g.soon ? ' soon' : ''), style: `--c:${g.col}`, onclick: () => g.soon ? guToast(`${g.name} arrive bientôt : il est en construction.`) : g.open(deck) },
      h('img', { src: g.img, alt: '', loading: 'lazy' }),
      h('span', { className: 'gu-pname' }, h('b', {}, g.name), h('small', {}, g.soon ? 'En construction · bientôt' : g.sub)))))))
  if (save.sound) speak([`Choisis ton devoir, puis ton jeu.`])
}

// ═════════ JEU 1 : SQUISHY LAB ═════════
const SQ_LOOKS = [
  { id: 'lilas', name: 'Lilas', lv: 1, c: ['#fbf3ff', '#cda4ff', '#8f5be6'] },
  { id: 'menthe', name: 'Menthe', lv: 2, c: ['#f0fff8', '#8de8c3', '#2fae80'] },
  { id: 'peche', name: 'Pêche', lv: 3, c: ['#fff6ef', '#ffbd94', '#f07a4a'] },
  { id: 'glacier', name: 'Glacier', lv: 4, c: ['#f2fbff', '#9fd9ff', '#3a8fe0'] },
  { id: 'galaxie', name: 'Galaxie', lv: 5, c: ['#fde6ff', '#b07bff', '#3b2a9e'], stars: true },
  { id: 'arc', name: 'Arc-en-ciel', lv: 6, c: ['#fffbe6', '#ff9ad5', '#7b6bff'], rainbow: true },
]
const SQ_ACC = [{ id: 'aucun', name: 'Rien', lv: 1 }, { id: 'noeud', name: 'Nœud', lv: 2 }, { id: 'lunettes', name: 'Lunettes', lv: 3 }, { id: 'couronne', name: 'Couronne', lv: 4 }, { id: 'ailes', name: 'Ailes', lv: 5 }]
const sqLevel = () => 1 + Math.floor((GU().sq.m || []).length / 6)
const sqLook = () => SQ_LOOKS.find((l) => l.id === GU().sq.look && l.lv <= sqLevel()) || SQ_LOOKS[0]
const sqAcc = () => SQ_ACC.find((a) => a.id === GU().sq.acc && a.lv <= sqLevel()) || SQ_ACC[0]

// Le squishy : un corps mou (24 points reliés par des ressorts) qui se déforme sous le doigt
function sqBody(x, y, R) { return { x, y, R, pts: Array.from({ length: 28 }, () => ({ r: R, v: 0 })), press: null, amt: 0, str: null, mood: 'idle', moodT: 0, look: { x: 0, y: 0 }, blink: 0, jig: 0 } }
function sqStep(s, dt) {
  const n = s.pts.length
  s.amt += ((s.press ? 1 : 0) - s.amt) * Math.min(1, dt * 9)
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2, p = s.pts[i]
    let tgt = s.R * (1 + s.jig * Math.sin(a * 3 + performance.now() / 90) * .06)
    if (s.press) { const pa = Math.atan2(s.press.y - s.y, s.press.x - s.x), c = Math.cos(a - pa); tgt += c > 0 ? -s.R * .42 * s.amt * c * c : s.R * .14 * s.amt }
    else if (s.amt > .02) tgt += s.R * .08 * s.amt
    if (s.str) { const sa = Math.atan2(s.str.y, s.str.x), len = Math.min(s.R * 1.3, Math.hypot(s.str.x, s.str.y)), c = Math.cos(a - sa); tgt += c > 0 ? len * c ** 4 : -len * .08 }
    p.v += (tgt - p.r) * .28; p.v *= .8; p.r += p.v
  }
  s.jig *= .96; if (s.moodT > 0 && (s.moodT -= dt) <= 0) s.mood = 'idle'
  s.blink = (s.blink + dt) % 4
}
function sqPoint(s, i) { const n = s.pts.length, a = i / n * Math.PI * 2, r = s.pts[i % n].r; let y = s.y + Math.sin(a) * r * .86; const fl = s.y + s.R * .72; if (y > fl) y = fl + (y - fl) * .25; return [s.x + Math.cos(a) * r, y] }
function sqDraw(ctx, s, look, acc, t) {
  const L = look || SQ_LOOKS[0], n = s.pts.length, R = s.R
  ctx.save()
  ctx.fillStyle = 'rgba(80,40,140,.18)'; ctx.beginPath(); ctx.ellipse(s.x, s.y + R * .8, R * (1.05 + s.amt * .2), R * .14, 0, 0, 7); ctx.fill()
  if (acc.id === 'ailes') for (const sd of [-1, 1]) { const f = Math.sin(t * 6) * .25; ctx.save(); ctx.translate(s.x + sd * R * .75, s.y - R * .2); ctx.rotate(sd * (.5 + f)); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.strokeStyle = '#d9c4ff'; ctx.lineWidth = 3
    ctx.beginPath(); ctx.ellipse(sd * R * .35, -R * .1, R * .45, R * .22, sd * -.3, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(sd * R * .25, R * .12, R * .3, R * .15, sd * -.6, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore() }
  const grad = () => { const g = ctx.createRadialGradient(s.x - R * .35, s.y - R * .45, R * .1, s.x, s.y, R * 1.25); g.addColorStop(0, L.c[0]); g.addColorStop(.45, L.c[1]); g.addColorStop(1, L.c[2]); return g }
  // oreilles
  for (const ia of [Math.round(n * .63), Math.round(n * .87)]) { const [ex, ey] = sqPoint(s, ia); ctx.fillStyle = grad(); ctx.beginPath(); ctx.arc(ex, ey + R * .05, R * .26, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,170,210,.55)'; ctx.beginPath(); ctx.arc(ex, ey + R * .07, R * .13, 0, 7); ctx.fill() }
  // corps en gelée
  const body = new Path2D(); let p0 = sqPoint(s, 0), pl = sqPoint(s, n - 1); body.moveTo((p0[0] + pl[0]) / 2, (p0[1] + pl[1]) / 2)
  for (let i = 0; i < n; i++) { const a = sqPoint(s, i), b = sqPoint(s, i + 1); body.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2) }
  body.closePath(); ctx.save(); ctx.shadowColor = L.c[1]; ctx.shadowBlur = 30; ctx.fillStyle = grad(); ctx.fill(body); ctx.restore()
  ctx.save(); ctx.clip(body)
  if (L.rainbow) { const g = ctx.createLinearGradient(s.x - R, 0, s.x + R, 0); ['#ff8ad8', '#ffd36b', '#8dffc2', '#7ec8ff', '#b78bff'].forEach((c, i) => g.addColorStop(i / 4, c)); ctx.globalAlpha = .35; ctx.fillStyle = g; ctx.fillRect(s.x - R * 1.5, s.y - R * 1.5, R * 3, R * 3); ctx.globalAlpha = 1 }
  for (let i = 0; i < (L.stars ? 26 : 12); i++) { const a = i * 2.39, rr = R * (.2 + (i * 37 % 70) / 100); ctx.fillStyle = `rgba(255,255,255,${.35 + .35 * Math.sin(t * 2 + i)})`; ctx.beginPath(); ctx.arc(s.x + Math.cos(a) * rr * .9, s.y + Math.sin(a) * rr * .7, L.stars ? 1.6 : 2.2, 0, 7); ctx.fill() }
  ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.ellipse(s.x - R * .42, s.y - R * .5, R * .28, R * .14, -.6, 0, 7); ctx.fill()
  ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.beginPath(); ctx.arc(s.x + R * .55, s.y + R * .25, R * .12, 0, 7); ctx.fill()
  ctx.restore()
  ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 2; ctx.stroke(body)
  // visage
  const sq = s.amt, fy = s.y - R * .02 + sq * R * .08, ex = R * .32, mood = s.mood
  const lx = Math.max(-1, Math.min(1, s.look.x)) * R * .05, ly = Math.max(-1, Math.min(1, s.look.y)) * R * .04
  ctx.fillStyle = 'rgba(255,120,170,.45)'; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s.x + sd * R * .52, fy + R * .22, R * .13, R * .07, 0, 0, 7); ctx.fill() }
  ctx.strokeStyle = '#2a1650'; ctx.fillStyle = '#2a1650'; ctx.lineWidth = R * .07; ctx.lineCap = 'round'
  for (const sd of [-1, 1]) {
    const cx = s.x + sd * ex, cy = fy
    if (sq > .45 || mood === 'happy') { ctx.beginPath(); if (mood === 'happy') ctx.arc(cx, cy + R * .04, R * .1, Math.PI * 1.1, Math.PI * 1.9); else { ctx.moveTo(cx - sd * R * .1, cy - R * .08); ctx.lineTo(cx + sd * R * .04, cy); ctx.lineTo(cx - sd * R * .1, cy + R * .08) } ctx.stroke() }
    else if (mood === 'dizzy') { ctx.lineWidth = R * .04; ctx.beginPath(); for (let k = 0; k < 18; k++) { const a = k * .7 + t * 6 * sd, r = k * .007 * R; ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r) } ctx.stroke(); ctx.lineWidth = R * .07 }
    else if (s.blink > 3.85) { ctx.beginPath(); ctx.moveTo(cx - R * .1, cy); ctx.lineTo(cx + R * .1, cy); ctx.stroke() }
    else { ctx.beginPath(); ctx.ellipse(cx + lx, cy + ly, R * .11, R * .14, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx + lx - R * .035, cy + ly - R * .05, R * .045, 0, 7); ctx.arc(cx + lx + R * .04, cy + ly + R * .04, R * .02, 0, 7); ctx.fill(); ctx.fillStyle = '#2a1650' }
  }
  const my = fy + R * .26
  if (sq > .45 || mood === 'wow') { ctx.beginPath(); ctx.ellipse(s.x, my, R * .08, R * .1, 0, 0, 7); ctx.fill() }
  else if (mood === 'dizzy' || mood === 'sad') { ctx.lineWidth = R * .05; ctx.beginPath(); ctx.moveTo(s.x - R * .12, my + R * .04); ctx.quadraticCurveTo(s.x - R * .04, my - R * .06, s.x, my + R * .02); ctx.quadraticCurveTo(s.x + R * .06, my + R * .08, s.x + R * .12, my - R * .02); ctx.stroke() }
  else { ctx.beginPath(); ctx.moveTo(s.x - R * .14, my - R * .03); ctx.quadraticCurveTo(s.x, my + R * .2, s.x + R * .14, my - R * .03); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#ff6f9c'; ctx.beginPath(); ctx.ellipse(s.x, my + R * .07, R * .06, R * .035, 0, 0, 7); ctx.fill() }
  // accessoires
  const [tx, ty] = sqPoint(s, Math.round(n * .75))
  if (acc.id === 'noeud') { const [bx, by] = sqPoint(s, Math.round(n * .66)); ctx.fillStyle = '#ff4fa3'; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + sd * R * .26, by - R * .14); ctx.lineTo(bx + sd * R * .26, by + R * .14); ctx.fill() } ctx.beginPath(); ctx.arc(bx, by, R * .07, 0, 7); ctx.fill() }
  if (acc.id === 'lunettes') { ctx.strokeStyle = '#ff3ea5'; ctx.lineWidth = R * .045; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(s.x + sd * ex, fy, R * .19, 0, 7); ctx.stroke() } ctx.beginPath(); ctx.moveTo(s.x - ex + R * .19, fy); ctx.lineTo(s.x + ex - R * .19, fy); ctx.stroke() }
  if (acc.id === 'couronne') { ctx.fillStyle = '#ffd23f'; ctx.strokeStyle = '#e0a800'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(tx - R * .3, ty - R * .02); ctx.lineTo(tx - R * .3, ty - R * .3); ctx.lineTo(tx - R * .15, ty - R * .15); ctx.lineTo(tx, ty - R * .38); ctx.lineTo(tx + R * .15, ty - R * .15); ctx.lineTo(tx + R * .3, ty - R * .3); ctx.lineTo(tx + R * .3, ty - R * .02); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#ff4fa3'; ctx.beginPath(); ctx.arc(tx, ty - R * .14, R * .05, 0, 7); ctx.fill() }
  ctx.restore()
}
const sqIn = (s, x, y) => Math.hypot(x - s.x, (y - s.y) / .86) < s.R * 1.1
// Petits sons du labo (générés en direct)
function sqSnd(k) { const ac = runAudio(); if (!ac) return; const t = ac.currentTime
  if (k === 'squish') { SFX.noise(ac, .18, 380, 1.5, .22); SFX.tone(ac, 320, 170, .2, 'sine', .14) }
  if (k === 'pop') SFX.tone(ac, 700, 1500, .09, 'sine', .2)
  if (k === 'boing') { SFX.tone(ac, 180, 520, .18, 'sine', .2); SFX.tone(ac, 520, 260, .25, 'sine', .14, t + .16) }
  if (k === 'charge') SFX.tone(ac, 300, 900, .5, 'triangle', .08)
  if (k === 'magic') [784, 988, 1175, 1568].forEach((f, i) => SFX.tone(ac, f, f * 1.01, .22, 'sine', .15, t + i * .06))
  if (k === 'wave') { SFX.noise(ac, .5, 900, .6, .3); SFX.tone(ac, 220, 880, .4, 'sawtooth', .06) }
  if (k === 'oops') { SFX.tone(ac, 420, 240, .3, 'triangle', .18) }
}

function squishyHome(deck) {
  stopVoice(); closeSheet?.()
  deck = deck || guDeck(); const g = GU().sq, lv = sqLevel(), m = (g.m || []).length
  const cv = h('canvas', { className: 'sq-preview' }), ctx = cv.getContext('2d')
  const W = 320, H = 230, dpr = Math.min(2, devicePixelRatio || 1); cv.width = W * dpr; cv.height = H * dpr
  const s = sqBody(W / 2, H * .52, 70); let alive = true, last = performance.now()
  const P = (e) => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H } }
  cv.onpointerdown = (e) => { const p = P(e); if (sqIn(s, p.x, p.y)) { s.press = p; sqSnd('squish') } }
  cv.onpointermove = (e) => { const p = P(e); s.look = { x: (p.x - s.x) / 60, y: (p.y - s.y) / 60 }; if (s.press) s.press = p }
  cv.onpointerup = cv.onpointerleave = () => { if (s.press) { s.press = null; s.jig = 1; s.mood = 'happy'; s.moodT = .8; sqSnd('boing') } }
  const loop = (now) => { if (!alive || !cv.isConnected) return; const dt = Math.min(.05, (now - last) / 1000); last = now; sqStep(s, dt)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H); sqDraw(ctx, s, sqLook(), sqAcc(), now / 1000); requestAnimationFrame(loop) }
  requestAnimationFrame(loop)
  const pick = (arr, cur, set) => h('div', { className: 'sq-picks' }, arr.map((o) => h('button', { className: 'sq-pick' + (cur === o.id ? ' on' : '') + (o.lv > lv ? ' lock' : ''), onclick: () => { if (o.lv > lv) return guToast(`Débloqué au niveau ${o.lv} de ton squishy.`); set(o.id); store(); squishyHome(deck) } },
    o.c ? h('i', { style: `background:radial-gradient(circle at 35% 30%,${o.c[0]},${o.c[1]} 50%,${o.c[2]})` }) : null, h('span', {}, o.name), h('small', {}, o.lv > lv ? `Niveau ${o.lv}` : cur === o.id ? 'Choisi' : 'Choisir'))))
  mount(h('div', { className: 'sq-home' },
    h('button', { className: 'back', onclick: () => { alive = false; universePage() } }, '‹ Gaming Universe'),
    h('img', { className: 'sq-banner', src: 'gu/squishy.jpg', alt: 'Squishy Lab' }),
    h('div', { className: 'card sq-me' }, cv, h('p', { className: 'sq-tip' }, 'Presse-le avec ton doigt !'),
      h('div', { className: 'gu-xp' }, h('b', {}, `Squishy niveau ${lv}`), h('div', { className: 'gu-bar' }, h('i', { style: `width:${(m % 6) / 6 * 100}%` })), h('small', {}, `${m % 6} / 6 notions pour évoluer`))),
    h('div', { className: 'card' }, h('p', { className: 'kicker' }, 'Mission du jour'), h('h2', {}, deck.t),
      h('p', {}, 'Tire ton squishy comme un lance-pierre et vise la bulle de la bonne réponse. Les bulles bougent, des plateformes te font rebondir : enchaîne les bonnes réponses pour faire des combos !'),
      h('button', { className: 'btn', onclick: () => { alive = false; squishyGame(deck) } }, ...ib('play', 'Lancer la mission · 8 défis'))),
    h('div', { className: 'card' }, h('p', { className: 'kicker' }, 'Salle des évolutions · couleurs'), pick(SQ_LOOKS, sqLook().id, (v) => GU().sq.look = v),
      h('p', { className: 'kicker', style: 'margin-top:14px' }, 'Accessoires'), pick(SQ_ACC, sqAcc().id, (v) => GU().sq.acc = v),
      h('p', { style: 'color:var(--dim);font-size:14px' }, 'Ton squishy évolue quand tu maîtrises de nouvelles notions (bonne réponse du premier coup), pas quand tu joues longtemps.')),
    h('div', { className: 'card' }, h('p', { className: 'kicker' }, 'Comment jouer'),
      h('ul', { className: 'sq-rooms' },
        h('li', {}, h('b', {}, 'Lis la question '), '(la voix la lit aussi, avec le dessin de ta leçon quand il y en a un).'),
        h('li', {}, h('b', {}, 'Tire le squishy vers le bas : '), 'il s’étire, et des petits points te montrent où il va aller.'),
        h('li', {}, h('b', {}, 'Lâche : '), 'il vole, rebondit sur les murs et les plateformes. Touche la bulle de la bonne réponse !'),
        h('li', {}, h('b', {}, 'Une erreur ? '), 'Un indice, puis l’explication. La question revient à la fin pour la réussir.')))))
}

function squishyGame(deck) {
  stopVoice()
  // Les défis : d'abord les notions à revoir, puis les nouvelles. Chaque défi = une question du devoir, transformée en bulles-réponses.
  const t0 = today(), prio = (q) => { const c = save.cards[q.id]; return !c ? 1 : c.due <= t0 ? (c.box === 0 ? 0 : .5) : 2 + c.box }
  const gates = []
  for (const q of shuffle(deck.qs).sort((a, b) => prio(a) - prio(b))) { for (const g of shuffle(runGates([q])).slice(0, 1)) gates.push(g); if (gates.length >= 8) break }
  if (!gates.length) return guToast('Pas assez de questions dans ce devoir.')
  const look = sqLook(), acc = sqAcc()
  const wrap = h('div', { id: 'sqlab' }), cv = h('canvas'), ctx = cv.getContext('2d'), ui = h('div', { className: 'sq-ui' })
  const dots = h('div', { className: 'sq-dots' }), scoreEl = h('span', { className: 'sq-xp' }, '0'), qbox = h('div', { className: 'sq-q' })
  wrap.append(cv, ui, h('div', { className: 'sq-hud' }, h('button', { className: 'sq-x', onclick: () => quit() }, '✕'), dots, scoreEl), qbox)
  document.body.append(wrap)
  let W = 0, H = 0, dpr = 1, lab = null
  const fit = () => { W = innerWidth; H = innerHeight; dpr = Math.min(2, devicePixelRatio || 1); cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; lab = drawLab(); base = { x: W / 2, y: H - 132 } }
  let base = { x: 0, y: 0 }
  // ── Le décor du labo, dessiné une fois ──
  function drawLab() {
    const c = document.createElement('canvas'); c.width = W * dpr; c.height = H * dpr; const g = c.getContext('2d'); g.scale(dpr, dpr)
    let gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#e9dcff'); gr.addColorStop(.6, '#fbe3f3'); gr.addColorStop(1, '#ffd6ea'); g.fillStyle = gr; g.fillRect(0, 0, W, H)
    // grande fenêtre en arche avec îles flottantes
    const wx = W * .14, ww = W * .72, wy = H * .2, wh = H * .42
    g.save(); g.beginPath(); g.moveTo(wx, wy + wh); g.lineTo(wx, wy + ww / 2); g.arc(wx + ww / 2, wy + ww / 2, ww / 2, Math.PI, 0); g.lineTo(wx + ww, wy + wh); g.closePath(); g.clip()
    gr = g.createLinearGradient(0, wy, 0, wy + wh); gr.addColorStop(0, '#9fd2ff'); gr.addColorStop(1, '#ffe2f4'); g.fillStyle = gr; g.fillRect(wx, wy, ww, wh)
    for (const [ix, iy, s] of [[.3, .45, 1], [.72, .3, .7], [.6, .7, .5]]) { const x = wx + ww * ix, y = wy + wh * iy; g.fillStyle = '#8fd17a'; g.beginPath(); g.ellipse(x, y, 40 * s, 12 * s, 0, 0, 7); g.fill(); g.fillStyle = '#b48a6a'; g.beginPath(); g.moveTo(x - 36 * s, y); g.lineTo(x, y + 34 * s); g.lineTo(x + 36 * s, y); g.fill(); g.fillStyle = 'rgba(255,255,255,.8)'; g.fillRect(x - 2, y + 4 * s, 3, 26 * s) }
    g.fillStyle = 'rgba(255,255,255,.9)'; for (const [cx, cy] of [[.25, .18], [.7, .55], [.45, .82]]) { g.beginPath(); g.arc(wx + ww * cx, wy + wh * cy, 14, 0, 7); g.arc(wx + ww * cx + 16, wy + wh * cy - 6, 18, 0, 7); g.arc(wx + ww * cx + 34, wy + wh * cy, 13, 0, 7); g.fill() }
    g.restore(); g.strokeStyle = '#fff'; g.lineWidth = 10; g.beginPath(); g.moveTo(wx, wy + wh); g.lineTo(wx, wy + ww / 2); g.arc(wx + ww / 2, wy + ww / 2, ww / 2, Math.PI, 0); g.lineTo(wx + ww, wy + wh); g.stroke()
    g.lineWidth = 5; g.beginPath(); g.moveTo(wx + ww / 2, wy); g.lineTo(wx + ww / 2, wy + wh); g.moveTo(wx, wy + ww / 2 + 10); g.lineTo(wx + ww, wy + ww / 2 + 10); g.stroke()
    // tuyaux lumineux
    g.lineCap = 'round'; for (const [x, col] of [[10, '#c79bff'], [W - 10, '#ff9ad5']]) { g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 16; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H * .7); g.stroke(); g.strokeStyle = col; g.lineWidth = 8; g.stroke() }
    // plantes suspendues
    for (const [x, sd] of [[W * .08, 1], [W * .92, -1]]) for (let k = 0; k < 7; k++) { g.fillStyle = k % 2 ? '#5fbf7a' : '#7fd68f'; g.save(); g.translate(x + sd * k * 4, 40 + k * 24); g.rotate(sd * (.6 + k * .1)); g.beginPath(); g.ellipse(0, 0, 14, 6, 0, 0, 7); g.fill(); g.restore() }
    // étagères avec fioles
    const sy = H * .66
    for (const [x0, x1] of [[0, W * .3], [W * .7, W]]) { g.fillStyle = '#fff'; g.fillRect(x0, sy, x1 - x0, 9); g.fillStyle = 'rgba(160,110,220,.25)'; g.fillRect(x0, sy + 9, x1 - x0, 5) }
    // table
    const ty = H - 98; gr = g.createLinearGradient(0, ty, 0, H); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.2, '#f6e9ff'); gr.addColorStop(1, '#e8d4ff'); g.fillStyle = gr; g.beginPath(); g.roundRect ? g.roundRect(-20, ty, W + 40, 200, 26) : g.rect(-20, ty, W + 40, 200); g.fill()
    g.fillStyle = 'rgba(255,255,255,.8)'; g.fillRect(20, ty + 8, W - 40, 3)
    return c
  }
  fit(); addEventListener('resize', fit)
  const flasks = [[.06, '#ff7ac4', 26], [.18, '#7ad7ff', 34], [.82, '#ffd23f', 30], [.93, '#8de8c3', 24]]
  const fans = [sqBody(0, 0, 20), sqBody(0, 0, 18)], fanLooks = [SQ_LOOKS[1], SQ_LOOKS[2]]
  const s = sqBody(W / 2, H - 132, 34)
  const fx = [], rings = [], pops = []
  const burst = (x, y, n, cols) => { for (let i = 0; i < n; i++) { const a = Math.random() * 7, v = 120 + Math.random() * 380; fx.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120, life: 1, col: cols[i % cols.length], r: 3 + Math.random() * 6, star: Math.random() < .35 }) } }
  let alive = true, last = performance.now(), gi = 0, done = 0, first = 0, xp = 0, score = 0, combo = 0, tries = 0
  const queue = [...gates], total = gates.length, again = new Set(), mastered = []
  let gate = null, bubbles = [], block = null, pull = null, fly = null, wait = 0, hintT = 0
  const say = (t) => { if (save.sound) speak(Array.isArray(t) ? t : [t]) }
  const drawDots = () => dots.replaceChildren(...Array.from({ length: total }, (_, k) => h('i', { className: k < done ? 'on' : k === done ? 'cur' : '' })))
  function wrapTxt(t, maxW, font) { ctx.font = font; const words = String(t).split(' '), out = []; let cur = ''
    for (const w of words) { const tt = cur ? cur + ' ' + w : w; if (ctx.measureText(tt).width > maxW && cur) { out.push(cur); cur = w } else cur = tt } if (cur) out.push(cur); return out }
  function next() {
    ui.querySelectorAll('.sq-hint').forEach((e) => e.remove()); tries = 0; fly = null; pull = null
    if (!queue.length) return finish()
    gate = queue.shift(); gi++
    let fig = null; try { fig = gate.d ? drawEl(gate.d) : null } catch {}
    qbox.replaceChildren(h('p', { className: 'sq-room' }, `Défi ${Math.min(done + 1, total)} · ${combo >= 2 ? `combo x${combo}` : 'vise juste !'}`), h('div', { className: 'sq-qt' }, gate.q), ...(fig ? [h('div', { className: 'sq-fig' }, fig)] : []),
      h('p', { className: 'sq-how' }, 'Tire le squishy vers le bas, vise la bonne bulle et lâche !'))
    const qb = qbox.getBoundingClientRect().bottom, n = gate.opts.length, top = qb + 16, longA = n === 3 && gate.opts.some((o) => String(o).length > 34)
    const bot = longA ? H - 225 : Math.max(H * .6, Math.min(H - 250, top + 150))
    const r = longA ? Math.max(48, Math.min(82, W * .23, (bot - top) / 3.7)) : Math.max(44, Math.min(68, (W - 28) / n / 2 - 5, (bot - top) / 2 - 2))
    bubbles = gate.opts.map((o, k) => { let font = '', lines = []
      for (let fs = 17; fs >= 10; fs--) { font = `900 ${fs}px Nunito, sans-serif`; lines = wrapTxt(o, r * 1.5, font); ctx.font = font
        if (lines.length * fs * 1.15 <= r * 1.55 && lines.every((l) => ctx.measureText(l).width <= r * 1.62)) break }
      const cx = longA ? W * [.27, .73, .5][k] : W * (k + .5) / n, cy = longA ? [top + r, top + r * 1.45, top + r * 3.05][k] : Math.max(top + r, Math.min(bot - r, (top + bot) / 2 + (n === 3 ? (k === 1 ? -(bot - top) * .18 : (bot - top) * .1) : 0)))
      return { txt: o, good: o === gate.good, x0: cx, x: cx, y: cy, r, font, lines, ph: Math.random() * 7, amp: longA ? 4 : Math.min(8 + done * 5, W / n / 2 - r - 6), sp: .9 + Math.random() * .6, st: 'idle', t: 0 } })
    block = done >= 3 ? { y: (bot + base.y - 60) / 2 + 10, w: Math.min(130, W * .32), x: W / 2, sp: 1 + done * .12 } : null
    wait = 0; s.x = base.x; s.y = base.y
    say([gate.q, 'Les bulles :', ...gate.opts])
  }
  function hint(n) { const t = n >= 2 && gate.why ? `Regarde bien : ${gate.why}` : n >= 2 ? `La bonne réponse est : ${gate.good}.` : 'Pas grave ! Relis bien la question, et vise une autre bulle.'
    ui.querySelectorAll('.sq-hint').forEach((e) => e.remove()); const el = h('div', { className: 'sq-hint' }, h('b', {}, n >= 2 ? 'L’explication' : 'Un indice'), h('p', {}, t)); ui.append(el); setTimeout(() => el.remove(), 6500); say(t) }
  function hitGood(b) {
    b.st = 'pop'; sqSnd('pop'); sqSnd('wave'); setTimeout(() => sqSnd('magic'), 120); burst(b.x, b.y, 50, [look.c[1], '#ffd23f', '#fff', '#ff8ad8']); rings.push({ x: b.x, y: b.y, r: b.r, life: 1 })
    const ok1 = tries === 0, id = String(gate.id).split(':')[0]
    if (ok1) { first++; combo++; xp += 15; if (!mastered.includes(id)) mastered.push(id) } else { combo = 0; if (!again.has(gate.id)) { again.add(gate.id); queue.push({ ...gate, opts: shuffle(gate.opts) }) } }
    srs(id, ok1); if (ok1) GU().xp = (GU().xp || 0) + 15; store()
    const pts = ok1 ? 100 * Math.max(1, combo) : 30; score += pts; scoreEl.textContent = String(score)
    pops.push({ x: b.x, y: b.y - b.r, t: 1, txt: ok1 ? (combo >= 2 ? `+${pts} · combo x${combo} !` : `+${pts}`) : 'Bien rattrapé !' })
    for (const f of fans) { f.mood = 'happy'; f.moodT = 1.6; f.jig = 1.4; f.hop = 1 }
    s.mood = 'happy'; s.moodT = 1.4; done++; drawDots(); wait = 1.3
  }
  function hitBad(b) { b.st = 'bad'; b.t = 0; tries++; combo = 0; sqSnd('oops'); navigator.vibrate?.(60); s.mood = 'dizzy'; s.moodT = 1.3; for (const f of fans) { f.mood = 'sad'; f.moodT = 1.4 } hint(tries) }
  // ── Le lance-pierre ──
  const P = (e) => ({ x: e.clientX, y: e.clientY })
  cv.onpointerdown = (e) => { const p = P(e); if (fly || wait > 0 || !gate) return; if (p.y > H * .5) { pull = { x0: p.x, y0: p.y, dx: 0, dy: 0 }; sqSnd('squish') } }
  const onMove = (e) => { if (!pull) return; const p = P(e); let dx = p.x - pull.x0, dy = p.y - pull.y0; const L = Math.hypot(dx, dy), M = 120; if (L > M) { dx *= M / L; dy *= M / L } pull.dx = dx; pull.dy = dy }
  const onUp = () => { if (!pull) return; const { dx, dy } = pull; pull = null; s.str = null
    if (Math.hypot(dx, dy) < 18) { s.jig = 1; return }
    fly = { vx: -dx * 8.2, vy: -dy * 8.2, t: 0 }; s.jig = 1.3; sqSnd('boing') }
  addEventListener('pointermove', onMove); addEventListener('pointerup', onUp); addEventListener('pointercancel', onUp)
  const G = 520
  // ── La boucle de jeu ──
  const loop = (now) => {
    if (!alive) return
    const dt = Math.min(.033, (now - last) / 1000), t = now / 1000; last = now
    if (wait > 0 && (wait -= dt) <= 0) next()
    for (const b of bubbles) { b.t += dt; if (b.st === 'idle' || b.st === 'bad') b.x = b.x0 + Math.sin(t * b.sp + b.ph) * b.amp }
    if (block) block.x = W / 2 + Math.sin(t * block.sp) * (W / 2 - block.w / 2 - 14)
    // vol du squishy
    if (fly) {
      const steps = 3; for (let k = 0; k < steps && fly; k++) { const d = dt / steps
        fly.vy += G * d; s.x += fly.vx * d; s.y += fly.vy * d; fly.t += d
        if (s.x < 20 + s.R) { s.x = 20 + s.R; fly.vx = Math.abs(fly.vx) * .8; sqSnd('boing') } if (s.x > W - 20 - s.R) { s.x = W - 20 - s.R; fly.vx = -Math.abs(fly.vx) * .8; sqSnd('boing') }
        if (block && Math.abs(s.y - block.y) < s.R + 8 && Math.abs(s.x - block.x) < block.w / 2 + s.R * .6) { fly.vy = -fly.vy * .7; s.y = block.y + Math.sign(s.y - block.y || 1) * (s.R + 9); sqSnd('boing'); burst(s.x, block.y, 8, ['#9fd9ff', '#fff']) }
        for (const b of bubbles) if (b.st === 'idle' && Math.hypot(s.x - b.x, s.y - b.y) < b.r + s.R * .8) { if (b.good) hitGood(b); else hitBad(b); fly = null; setTimeout(() => { s.x = base.x; s.y = base.y; s.jig = 1 }, 350); break }
        if (fly && (s.y > H + 80 || s.y < -120 || fly.t > 4)) { fly = null; s.x = base.x; s.y = base.y; s.jig = 1 }
      }
      if (fly) s.str = { x: fly.vx * .03, y: fly.vy * .03 }
    } else if (pull) { s.x = base.x + pull.dx; s.y = base.y + pull.dy; s.press = null; s.str = { x: -pull.dx * .25, y: -pull.dy * .25 } }
    else if (!wait) s.str = null
    sqStep(s, dt); fans.forEach((f) => { sqStep(f, dt); f.hop = Math.max(0, (f.hop || 0) - dt * 2) })
    // dessin
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.drawImage(lab, 0, 0, W, H)
    // fioles qui bouillonnent sur les étagères
    const sy = H * .66
    for (const [fxp, col, hh] of flasks) { const x = W * fxp; ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.beginPath(); ctx.moveTo(x - 6, sy - hh); ctx.lineTo(x - 6, sy - hh * .55); ctx.lineTo(x - 15, sy); ctx.lineTo(x + 15, sy); ctx.lineTo(x + 6, sy - hh * .55); ctx.lineTo(x + 6, sy - hh); ctx.closePath(); ctx.fill()
      ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - 10, sy - hh * .3); ctx.lineTo(x - 15, sy); ctx.lineTo(x + 15, sy); ctx.lineTo(x + 10, sy - hh * .3); ctx.closePath(); ctx.fill()
      for (let k = 0; k < 3; k++) { const ph = (t * .8 + k / 3 + fxp) % 1; ctx.fillStyle = `rgba(255,255,255,${.8 - ph * .8})`; ctx.beginPath(); ctx.arc(x + Math.sin(ph * 9 + k) * 3, sy - hh * .2 - ph * hh * 1.4, 2 + k, 0, 7); ctx.fill() } }
    // les squishies spectateurs
    fans[0].x = W * .2; fans[0].y = sy - 22 - (fans[0].hop || 0) * 30 * Math.abs(Math.sin(t * 9)); fans[1].x = W * .8; fans[1].y = sy - 20 - (fans[1].hop || 0) * 30 * Math.abs(Math.sin(t * 9 + 1))
    fans.forEach((f, k) => { f.look = { x: (s.x - f.x) / 80, y: (s.y - f.y) / 80 }; sqDraw(ctx, f, fanLooks[k], SQ_ACC[0], t) })
    // la plateforme mobile
    if (block) { const bx = block.x - block.w / 2, by = block.y - 8, g = ctx.createLinearGradient(0, by, 0, by + 16); g.addColorStop(0, '#d6f0ff'); g.addColorStop(1, '#6fb8f0'); ctx.fillStyle = g; ctx.shadowColor = '#6fb8f0'; ctx.shadowBlur = 14
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(bx, by, block.w, 16, 8) : ctx.rect(bx, by, block.w, 16); ctx.fill(); ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fillRect(bx + 10, by + 3, block.w - 20, 3) }
    // les bulles-réponses
    for (const b of bubbles) { if (b.st === 'pop') continue
      const wob = b.st === 'bad' ? Math.sin(b.t * 40) * Math.max(0, 1 - b.t * 2) * 6 : 0, x = b.x + wob, y = b.y + Math.sin(t * 2 + b.ph) * 4
      const g = ctx.createRadialGradient(x - b.r * .35, y - b.r * .4, b.r * .1, x, y, b.r)
      if (b.st === 'bad') { g.addColorStop(0, '#fff'); g.addColorStop(1, 'rgba(160,150,170,.55)') } else { g.addColorStop(0, 'rgba(255,255,255,.98)'); g.addColorStop(.55, 'rgba(255,255,255,.6)'); g.addColorStop(.85, 'rgba(205,164,255,.5)'); g.addColorStop(1, 'rgba(255,140,210,.7)') }
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, b.r, 0, 7); ctx.fill(); ctx.strokeStyle = b.st === 'bad' ? 'rgba(120,100,140,.5)' : 'rgba(255,255,255,.95)'; ctx.lineWidth = 3; ctx.stroke()
      ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.ellipse(x - b.r * .4, y - b.r * .5, b.r * .22, b.r * .1, -.6, 0, 7); ctx.fill()
      ctx.fillStyle = b.st === 'bad' ? '#8a7a99' : '#2a1650'; ctx.font = b.font; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const lh = parseInt(b.font.split(' ')[1]) * 1.15
      b.lines.forEach((ln, k) => ctx.fillText(ln, x, y + (k - (b.lines.length - 1) / 2) * lh))
      if (b.st === 'bad') { ctx.strokeStyle = '#ff4a6a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x - 12, y - b.r - 4); ctx.lineTo(x + 12, y - b.r + 20); ctx.moveTo(x + 12, y - b.r - 4); ctx.lineTo(x - 12, y - b.r + 20); ctx.stroke() } }
    // le lance-pierre (deux sucres d'orge) + élastique
    const ly = base.y + 10, lx1 = base.x - 52, lx2 = base.x + 52
    const post = (x) => { ctx.lineCap = 'round'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(x, H - 92); ctx.lineTo(x, ly - 30); ctx.stroke(); ctx.strokeStyle = '#ff4fa3'; ctx.lineWidth = 14; ctx.setLineDash([8, 10]); ctx.lineDashOffset = 0; ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.arc(x, ly - 32, 9, 0, 7); ctx.fill() }
    post(lx1)
    const near = Math.hypot(s.x - base.x, s.y - base.y) < 140; const band = (fromX) => { ctx.strokeStyle = 'rgba(143,91,230,.85)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(fromX, ly - 32); ctx.lineTo(near ? s.x : base.x, near ? s.y + 6 : ly - 18); ctx.stroke() }
    band(lx1)
    // trajectoire prévue
    if (pull && Math.hypot(pull.dx, pull.dy) > 18) { let x = s.x, y = s.y, vx = -pull.dx * 8.2, vy = -pull.dy * 8.2; for (let k = 0; k < 16; k++) { for (let j = 0; j < 4; j++) { vy += G * .012; x += vx * .012; y += vy * .012; if (x < 20 || x > W - 20) vx = -vx } ctx.fillStyle = `rgba(143,91,230,${.75 - k * .045})`; ctx.beginPath(); ctx.arc(x, y, 5 - k * .2, 0, 7); ctx.fill() } }
    sqDraw(ctx, s, look, acc, t)
    band(lx2); post(lx2)
    if (!pull && !fly && !wait && gate) { const k = (t * .9) % 1; ctx.fillStyle = `rgba(91,42,158,${.9 - k * .6})`; ctx.font = '900 15px Nunito, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('↓ Tire et lâche ↓', base.x, H - 38 + k * 8) }
    for (let k = rings.length - 1; k >= 0; k--) { const r = rings[k]; r.life -= dt * 1.3; r.r += dt * 420; if (r.life <= 0) { rings.splice(k, 1); continue } ctx.strokeStyle = `rgba(255,255,255,${Math.min(1, r.life)})`; ctx.lineWidth = 8 * r.life; ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, 7); ctx.stroke() }
    for (let k = fx.length - 1; k >= 0; k--) { const f = fx[k]; f.life -= dt * 1.1; f.vy += 520 * dt; f.x += f.vx * dt; f.y += f.vy * dt; if (f.life <= 0) { fx.splice(k, 1); continue } ctx.globalAlpha = Math.min(1, f.life * 1.5); ctx.fillStyle = f.col
      if (f.star) { ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.life * 6); ctx.beginPath(); for (let j = 0; j < 10; j++) { const rr = j % 2 ? f.r * .45 : f.r * 1.2; ctx.lineTo(Math.cos(j * Math.PI / 5) * rr, Math.sin(j * Math.PI / 5) * rr) } ctx.fill(); ctx.restore() } else { ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill() } ctx.globalAlpha = 1 }
    for (let k = pops.length - 1; k >= 0; k--) { const p = pops[k]; p.t -= dt * .8; if (p.t <= 0) { pops.splice(k, 1); continue } ctx.globalAlpha = Math.min(1, p.t * 2); ctx.font = '900 24px Nunito, sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 6; ctx.strokeStyle = '#fff'; const y = p.y - (1 - p.t) * 60; ctx.strokeText(p.txt, p.x, y); ctx.fillStyle = '#ff3ea5'; ctx.fillText(p.txt, p.x, y); ctx.globalAlpha = 1 }
    requestAnimationFrame(loop)
  }
  function cleanup() { alive = false; stopVoice(); removeEventListener('pointermove', onMove); removeEventListener('pointerup', onUp); removeEventListener('pointercancel', onUp); removeEventListener('resize', fit); wrap.remove() }
  function quit() { cleanup(); squishyHome(deck) }
  function finish() {
    const n20 = Math.round(20 * first / total), lv0 = sqLevel()
    const g = GU().sq; g.games = (g.games || 0) + 1; for (const id of mastered) if (!g.m.includes(id)) g.m.push(id)
    const rw = earn(n20, 'squishy:' + deck.id, false, first === total); g.best = Math.max(g.best || 0, score); store()
    const lv1 = sqLevel(); cleanup(); confetti(40); beep([523, 659, 784, 1047])
    const missed = gates.filter((c) => again.has(c.id))
    mount(h('div', { className: 'sq-home' },
      h('div', { className: 'card sq-end' }, h('p', { className: 'kicker' }, 'Mission terminée'), h('h1', {}, `${score} points`), h('p', {}, `${first} / ${total} du premier coup · record : ${g.best}`),
        h('p', {}, `+${xp} XP · ${rw.coins ? `+${rw.coins} gouttes 💧` : 'gouttes déjà gagnées cette semaine pour ce devoir'}`),
        lv1 > lv0 && h('p', { className: 'sq-evo' }, `Ton squishy évolue : niveau ${lv1} ! De nouvelles couleurs et accessoires sont débloqués.`),
        ...rw.bonusMsgs.map((m) => h('p', {}, m))),
      missed.length ? h('div', { className: 'card' }, h('p', { className: 'kicker' }, 'À retravailler (elles reviendront dans tes jeux)'), h('ul', {}, missed.map((c) => h('li', {}, h('b', {}, c.q), h('p', {}, 'Réponse : ' + c.good), c.why ? h('p', { style: 'color:var(--dim)' }, c.why) : null)))) : null,
      h('button', { className: 'btn', onclick: () => squishyGame(deck) }, ...ib('play', 'Nouvelle mission')),
      h('button', { className: 'btn ghost', onclick: () => squishyHome(deck) }, 'Mon squishy'),
      h('button', { className: 'btn ghost', onclick: () => universePage() }, 'Changer de jeu')))
    if (save.sound) speak([first === total ? 'Parfait ! Tout du premier coup !' : `Mission terminée. ${first} sur ${total} du premier coup.`])
  }
  wrap.__test = { close: () => cleanup(), win: () => { const b = bubbles.find((x) => x.good && x.st === 'idle'); if (b) hitGood(b) }, bad: () => { const b = bubbles.find((x) => !x.good && x.st === 'idle'); if (b) hitBad(b) }, st: () => ({ qb: qbox.getBoundingClientRect().bottom, H, W, bubbles: bubbles.map((b) => ({ x: b.x0, y: b.y, r: b.r, amp: b.amp, lines: b.lines.length, wide: Math.max(...b.lines.map((l) => { ctx.font = b.font; return ctx.measureText(l).width })) })), q: gate?.q, n: gate?.opts.length }) }
  drawDots(); next(); requestAnimationFrame(loop)
}

// ═════════ Ajouter un cours sans Claude : la fiche est lue par Google (même clé que la voix) ═════════
const GEM_TEXT_MODELS = ['gemini-3.5-flash', 'gemini-flash-latest', 'gemini-2.5-flash', 'gemini-3.5-flash-lite', 'gemini-flash-lite-latest']
const blob64 = (b) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.onerror = rej; r.readAsDataURL(b) })
async function gemAsk(prompt, opt = {}, json) {
  if (APP.api) {                                    // version commerciale : notre serveur fait l'appel, avec la clé gardée chez lui
    const images = []
    for (const im of opt.images || []) images.push({ type: im.type || 'image/jpeg', data: await blob64(im) })
    let r
    try { r = await fetch(APP.api + '/ia', { method: 'POST', signal: opt.signal, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + gemKeyJeton() }, body: JSON.stringify({ prompt, images, json: !!json, type: opt.type || '' }) }) }
    catch (e) { throw { code: e?.name === 'AbortError' ? 'cancelled' : 'reseau' } }
    const j = await r.json().catch(() => ({}))
    if (r.ok) return j.texte
    if (r.status === 402) { setTimeout(() => typeof paywallPage === 'function' && paywallPage(), 1500); throw { code: 'abonnement' } }
    throw { code: j.erreur === 'limite_lecons' ? 'limite_lecons' : r.status === 429 ? 'rate_limited' : r.status === 401 ? 'session_expired' : 'refused', message: j.message }
  }
  if (!gemKey()) throw { code: 'sampling_disabled' }
  const parts = []
  for (const im of opt.images || []) parts.push({ inline_data: { mime_type: im.type || 'image/jpeg', data: await blob64(im) } })
  parts.push({ text: prompt })
  let lim = 0
  for (const m of [save.gemTextModel, ...GEM_TEXT_MODELS].filter((x, i, a) => x && a.indexOf(x) === i)) {
    let r
    try { r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, { method: 'POST', signal: opt.signal, headers: { 'Content-Type': 'application/json', 'x-goog-api-key': gemKey() },
      body: JSON.stringify({ contents: [{ role: 'user', parts }], generationConfig: { temperature: .4, ...(json ? { responseMimeType: 'application/json' } : {}) } }) }) }
    catch (e) { if (e?.name === 'AbortError') throw { code: 'cancelled' }; continue }
    if (!r.ok) { if (r.status === 429) lim++; continue }
    const j = await r.json(), txt = (j.candidates?.[0]?.content?.parts || []).map((p) => p.text || '').join('')
    if (!txt) continue
    if (save.gemTextModel !== m) { save.gemTextModel = m; store() }
    return txt
  }
  throw { code: lim ? 'rate_limited' : 'refused' }
}
const gemSample = Object.assign((prompt, opt) => gemAsk(prompt, opt).then((text) => ({ text })), {
  json: async (prompt, opt) => { const t = await gemAsk(prompt, opt, true); try { return JSON.parse(t.replace(/^```(json)?|```$/g, '').trim()) } catch { throw { code: 'invalid_json' } } },
  limits: async () => ({ images: { maxCount: 8 } }),
})

// ═════════ La page d'un cours : ses étapes puis son quiz final ═════════
function coursePage(c) {
  closeSheet()
  const st = save.stars[c.id] || {}
  const nextId = (c.levels.find((l) => !st[l.id]) || {}).id
  const nodes = []
  let mission = null
  for (const l of c.levels) {
    if (l.m && l.m !== mission) { mission = l.m; nodes.push(h('h3', {}, l.m)) }
    const s = st[l.id] || 0
    nodes.push(h('button', { className: 'lvl' + (l.id === nextId ? ' next' : ''), onclick: () => startLevel(c, l) },
      h('span', { className: 'em num' }, String(c.levels.indexOf(l) + 1)), h('span', { className: 'tt' }, l.t, h('small', {}, l.s)),
      h('span', { className: 'st' }, s ? '★'.repeat(s) + '☆'.repeat(3 - s) : l.id === nextId ? h('span', { html: icon('play', 18) }) : '')))
  }
  const best = save.best[c.id]
  const delBtn = h('button', { className: 'del', onclick: (e) => confirmDelete(e.currentTarget, c, () => coursePage(c)) }, '🗑 Supprimer ce cours')
  mount(
    h('button', { className: 'back', onclick: home }, '‹ Mes cours'),
    h('div', { className: 'chead' }, h('span', { className: 'cv-ic', html: icon(subjIcon(c), 30, 2) }), h('p', { className: 'kicker' }, c.sub), h('h1', {}, c.t), h('div', { className: 'cv-bar' }, h('i', { style: `width:${Math.round(c.levels.filter((l) => st[l.id]).length / c.levels.length * 100)}%` }))),
    h('div', { className: 'mission' }, !c.levels[0].m && h('h3', {}, 'Les étapes'), nodes,
      h('button', { className: 'btn', onclick: () => gamePage(c) }, ...ib('play', 'Jouer à Mission Run')),
      c.levels.some((l) => lessonOf(c, l)) && h('button', { className: 'btn ghost', onclick: () => bookPage(c) }, '📚 Relire tout le cours'),
      h('h3', {}, 'Le quiz final'),
      h('button', { className: 'lvl boss', onclick: () => startExam(c) },
        h('span', { className: 'em', html: icon('trophy', 26) }),
        h('span', { className: 'tt' }, 'Quiz final', h('small', {}, `Questions au hasard · réussi à ${PASS} %` + (best != null ? ` · ton record : ${best} %` : ''))),
        h('span', { className: 'st' }, passed(c) ? '✅' : '▶'))),
    c !== BUILTIN_C && h('p', { className: 'center', style: 'color:var(--dim);font-size:15px' }, c.cloud ? '☁️ Cours mémorisé en ligne et sur cet appareil' : '📱 Cours mémorisé sur cet appareil'),
    delBtn)
}

