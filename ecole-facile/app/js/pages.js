// Mission Matière : cours, quiz, types de questions, ajout de cours, démarrage
// ═════════ Le vrai cours : 1. Cours  2. Je vérifie  3. Je m'entraîne ═════════

// ═════════ Vraies photos (même service que Coach Warrior) ═════════
const PHOTO_URL = 'https://warrior-push.warrior-push.workers.dev/img?q='
const IMGC = (() => { try { return JSON.parse(localStorage.getItem('mmImg') || '{}') } catch { return {} } })()
async function imgFor(q) {
  q = String(q || '').trim().toLowerCase().slice(0, 80); if (!q) return null
  const c = IMGC[q]; if (c?.list?.length && Date.now() - c.at < 20 * 864e5) return c.list[0]
  try { const r = await fetch(PHOTO_URL + encodeURIComponent(q)); const j = r.ok ? await r.json() : null
    if (j?.list?.length) { IMGC[q] = { at: Date.now(), list: j.list }; try { localStorage.setItem('mmImg', JSON.stringify(IMGC)) } catch {} return j.list[0] } } catch {}
  return null
}
function fillImgs(root) {
  (root || document).querySelectorAll('[data-img]:not([data-done])').forEach(async (el) => {
    el.dataset.done = 1; const im = await imgFor(el.dataset.img); if (!im) { if (!el.childNodes.length) el.remove(); return }   // s'il y a un emoji de secours, on le garde
    const i = new Image(); i.alt = ''; i.referrerPolicy = 'no-referrer'
    i.onload = () => { el.style.backgroundImage = `url("${im.t || im.u}")`; el.classList.add('ok') }; i.onerror = () => { if (!el.childNodes.length) el.remove() }; i.src = im.t || im.u
    if (im.by) el.title = 'Photo : ' + im.by
  })
}
new MutationObserver(() => fillImgs()).observe(document.getElementById('app') || document.body, { childList: true, subtree: true })
const lessonOf = (c, l) => LESSONS[c.id]?.[l.id]
const phaseBar = (n) => h('div', { className: 'phases' }, ...['Cours', 'Je vérifie', 'Je m’entraîne'].map((t, i) => h('span', { className: i === n ? 'on' : i < n ? 'ok' : '' }, (i < n ? '✓ ' : (i + 1) + '. ') + t)))
const secTexts = (sc) => [sc.t, sc.x, sc.ex ? 'Exemple. ' + sc.ex : '', sc.r ? 'À retenir. ' + sc.r : ''].filter(Boolean)
const secEl = (sc) => h('div', { className: 'sec' },
  sc.p && h('div', { className: 'lphoto', 'data-img': sc.p }),
  sc.d && drawEl(sc.d), h('h2', {}, sc.t), h('p', { html: sc.x }),
  sc.ex && h('div', { className: 'exbox' }, h('b', { className: 'h' }, 'Exemple'), h('span', { html: sc.ex })),
  sc.r && h('div', { className: 'retbox' }, h('b', { className: 'h' }, 'À retenir'), h('span', { html: sc.r })))
function showSection(sc, back) {           // revoir un passage du cours depuis une question
  closeSheet(); stopVoice()
  const sheet = h('div', { id: 'sheet' }, h('div', { style: 'max-height:80vh;overflow:auto' }, secEl(sc),
    h('button', { className: 'say', onclick: () => speak(secTexts(sc)) }, ...ib('vol', 'Écouter')),
    h('button', { className: 'btn', onclick: () => { stopVoice(); back() } }, 'J’ai relu, je continue ➜')))
  document.body.append(sheet)
  if (save.sound) speak(secTexts(sc))
}
function bookPage(c) {                      // tout le cours, comme un manuel
  stopVoice()
  const parts = []
  for (const l of c.levels) {
    const ls = lessonOf(c, l); if (!ls) continue
    parts.push(h('h1', { style: 'margin-top:22px' }, `${l.e} ${l.t}`), ...ls.cours.map((sc) => h('div', { className: 'card lesson book' }, secEl(sc), h('button', { className: 'say', onclick: () => speak(secTexts(sc)) }, 'Écouter'))))
  }
  mount(h('button', { className: 'back', onclick: () => { stopVoice(); coursePage(c) } }, '‹ Retour au cours'),
    h('div', {}, h('h1', {}, `${c.t}`), h('p', { style: 'color:var(--dim)' }, 'Tout le cours, à relire tranquillement avant l’évaluation.')), ...parts,
    h('button', { className: 'btn', onclick: () => { stopVoice(); coursePage(c) } }, 'J’ai tout relu ✔'))
  scrollTo(0, 0)
}
function startLevelClassic(c, l) {   // cours ajoutés sans leçon détaillée : fiches puis quiz
  let i = 0
  const play = () => { talk([['douce', 'À toi maintenant.'], ['douce', 'Prends tout ton temps, je suis juste là.']]); run({ title: l.t, course: c, lvl: l.id, qs: l.qs, teach: l.teach }) }
  const NEXT = [[['douce', 'Très bien.']], [['douce', 'Tu suis bien, c’est parfait.']], [['douce', 'On continue, tout doucement.']], [['fiere', 'Tu comprends bien.']]]
  const doneLv = Object.values(save.stars[c.id] || {}).filter(Boolean).length
  talk(pick([
    [['douce', `On y va ensemble${nm()}.`], ['douce', 'Tu vas voir, c’est très intéressant.']],
    [['douce', 'Installe-toi bien.'], ['douce', 'Ton cerveau, c’est comme un muscle : plus tu t’entraînes, plus il devient fort.']],
    [['douce', 'Une petite étape à la fois.'], ['fiere', 'C’est comme ça qu’on réussit.']],
    ...(doneLv ? [[['fiere', `Tu as déjà réussi ${doneLv} étape${doneLv > 1 ? 's' : ''} de ce cours.`], ['douce', 'Tu sais que tu en es capable.']]] : []),
    ...(save.streak > 1 ? [[['douce', `${save.streak} jours de suite que tu révises.`], ['fiere', 'Je suis fière de ta régularité.']]] : []),
  ]))
  const show = () => {
    const card = l.cards[i]
    mount(
      h('div', { className: 'top' }, h('button', { className: 'x', onclick: () => coursePage(c) }, '‹ Retour'),
        h('div', { className: 'bar' }, h('i', { style: `width:${(i + 1) / l.cards.length * 100}%;background:var(--pink)` })), h('span', { className: 'dr' }, '📖')),
      h('div', { className: 'card lesson' },
        card.w ? jar(() => ({ etat: card.w })) : (card.d && drawEl(card.d)) || (card.p ? h('div', { className: 'lphoto cardph', 'data-img': card.p }, h('span', { className: 'cardph-e' }, card.e)) : h('div', { className: 'big' }, card.e)),
        h('h2', {}, card.t), h('p', { html: card.x }), card.a && h('div', { className: 'tip' }, card.a), sayBtn([card.t, card.x], true)),
      h('button', { className: 'btn', onclick: () => { if (++i < l.cards.length) { if (i % 2 === 0) talk(pick(NEXT)); show() } else play() } }, i + 1 < l.cards.length ? 'J’ai compris ➜' : 'À moi de jouer ! 🎮'),
      i > 0 && h('button', { className: 'btn ghost', onclick: () => { i--; show() } }, '‹ Fiche précédente'),
      (save.stars[c.id] || {})[l.id] ? h('button', { className: 'btn ghost', onclick: play }, 'Passer la leçon') : null)
    if (save.sound) setTimeout(() => speak([card.t, card.x]), 250)   // la voix lit la fiche
  }
  l.cards.length ? show() : play()
}

// ═════════ Quiz final : tirage au hasard, formulations qui changent, réussi à 90 % ═════════
function startLevel(c, l) {
  try { izHintFrom(c) } catch {} 
  save.lastC = { id: c.id, lvl: l.id, at: Date.now() }; store()
  const ls = lessonOf(c, l)
  if (!ls) return startLevelClassic(c, l)
  save.seen = save.seen || {}
  const key = c.id + ':' + l.id, seenBefore = Boolean(save.seen[key])
  let i = 0
  const practice = () => {
    talk([['douce', 'Bravo, tu as bien compris le cours.'], ['douce', 'Maintenant, on s’entraîne. Prends tout ton temps.']])
    run({ title: l.t, course: c, lvl: l.id, qs: l.qs, teach: l.teach, phase: 2 })
  }
  const check = () => {
    save.seen[key] = 1; store(); stopVoice()
    talk([['douce', 'Le cours est terminé.'], ['douce', 'Je vais te poser quelques questions pour vérifier que tu as bien compris.']])
    run({ title: 'Je vérifie que j’ai compris', course: c, lvl: l.id, qs: ls.chk, phase: 1, check: ls.cours, after: practice })
  }
  const show = () => {
    const sc = ls.cours[i]
    stopVoice()
    mount(
      h('div', { className: 'top' }, h('button', { className: 'x', onclick: () => { stopVoice(); coursePage(c) } }, '‹ Retour'),
        h('div', { className: 'bar' }, h('i', { style: `width:${(i + 1) / ls.cours.length * 100}%;background:var(--pink)` })), h('span', { className: 'dr' }, `${i + 1}/${ls.cours.length}`)),
      phaseBar(0),
      h('div', { className: 'card lesson' }, secEl(sc), h('button', { className: 'say', onclick: () => speak(secTexts(sc)) }, ...ib('vol', 'Réécouter'))),
      h('button', { className: 'btn', onclick: () => { if (++i < ls.cours.length) show(); else check() } }, i + 1 < ls.cours.length ? 'J’ai compris, la suite ➜' : 'J’ai compris le cours ✔'),
      i > 0 && h('button', { className: 'btn ghost', onclick: () => { i--; show() } }, '‹ Partie précédente'),
      seenBefore && h('button', { className: 'btn ghost', onclick: check }, 'Je connais déjà ce cours ➜ Je vérifie'))
    scrollTo(0, 0)
    if (save.sound) setTimeout(() => speak(secTexts(sc)), 250)
  }
  show()
}

// ═════════ Ancienne mini-leçon (cours sans leçon détaillée) ═════════
function variant(q) {
  const vs = [q, ...(q.alt || [])]
  let i = Math.floor(Math.random() * vs.length)
  if (vs.length > 1 && i === save.lastV[q.id]) i = (i + 1) % vs.length
  save.lastV[q.id] = i
  return { ...vs[i], id: q.id }
}
function examQs(c) {
  const fin = c.final || []
  const pool = fin.length >= 15 ? fin : [...fin, ...levelQs(c)]
  return shuffle(pool).slice(0, EXAM_SIZE).map(variant)
}
function startExam(c) {
  const qs = examQs(c)
  mount(
    h('button', { className: 'back', onclick: () => coursePage(c) }, '‹ Retour au cours'),
    h('div', { className: 'card center' },
      h('div', { className: 'big' }, '🏆'), h('h2', {}, 'Quiz final'),
      h('p', {}, `${qs.length} questions tirées au hasard dans tout le cours.`),
      h('p', { html: `Pour réussir : <b>${PASS} %</b> de bonnes réponses, soit <b>${Math.ceil(qs.length * PASS / 100)} sur ${qs.length}</b>.` }),
      h('p', {}, 'Ici, chaque question ne passe qu’une fois. Prends ton temps, il n’y a pas de chrono.'),
      h('div', { className: 'tip' }, 'Tu peux le refaire autant de fois que tu veux : les questions changent à chaque essai.')),
    h('button', { className: 'btn ghost', onclick: () => talk([['douce', 'Avant de commencer, ferme les yeux deux secondes.'], ['douce', 'Respire profondément.'], ['douce', 'Imagine-toi le jour de ton évaluation : tu lis les questions, et tu connais les réponses.'], ['fiere', 'Maintenant, dis dans ta tête : je suis capable.'], ['douce', 'Parce que c’est vrai. Allez, on y va, ensemble.']]) }, 'Se préparer avec la coach (30 s)'),
    h('button', { className: 'btn', onclick: () => { talk([['douce', 'C’est parti, tout doucement.'], ['douce', 'Lis bien chaque question. Tu as tout ton temps, je suis avec toi.']]); run({ title: 'Quiz final', course: c, qs, exam: true }) } }, 'C’est parti ! 🚀'))
}

// ═════════ Partie : en étape, une question ratée revient ; au quiz final, elle compte faux ═════════
let S
function run({ title, course, lvl, qs, teach, exam, phase, check, after }) {
  S = { title, course, lvl, teach, exam, phase, check, after, queue: [...qs], total: qs.length, done: 0, errors: 0, first: 0, n: 0, missed: [], seen: new Set() }
  next()
}
const quit = () => S.course ? coursePage(S.course) : home()
function next() {
  closeSheet()
  stopVoice()     // on passe à la question suivante : la voix s'arrête
  if (!S.queue.length) return S.after ? S.after() : S.exam ? finishExam() : finish()
  const q = S.queue.shift()
  S.n++
  const area = h('div', { className: 'card' })
  mount(
    h('div', { className: 'top' }, h('button', { className: 'x', onclick: quit }, '‹ Retour'),
      h('div', { className: 'bar' }, h('i', { style: `width:${(S.exam ? S.n - 1 : S.done) / S.total * 100}%` })),
      h('span', { className: 'dr' }, S.exam ? `${S.n}/${S.total}` : `💧 ${RW().coins}`)),
    S.phase != null && phaseBar(S.phase),
    area,
    S.lvl && S.course && h('button', { className: 'btn ghost', onclick: () => startLevel(S.course, S.course.levels.find((l) => l.id === S.lvl)) }, ...ib('bookopen', 'Revoir la leçon')),
    h('button', { className: 'reportq', onclick: () => reportQ(q) }, '⚑ Signaler une erreur dans cette question'))
  fixQ(q)
  area.append(h('div', { className: 'q' }, q.q), h('p', { className: 'how', style: 'margin:6px 0 8px;color:var(--dim);font-weight:700' }, howTxt(q)),
    h('div', {}, h('button', { className: 'say', onclick: () => speak(readQ(q)) }, ...ib('vol', 'Écouter')), explainBtn(q)))
  if (q.d && !q.w) { const el = drawEl(q.d); if (el) area.append(el) }
  else if (!q.w) { const r = rappelOf(q); if (r) area.append(r) }
  TYPES[q.t](q, area, (ok, extra) => answer(q, ok, extra))
  if (save.sound) setTimeout(() => { if (S && S.queue && document.querySelector('.q')?.textContent === q.q) speak(readQ(q)) }, 60)
  const nq = S.queue[0]; if (nq && gemOn()) setTimeout(() => { try { fixQ(nq); gemClip(gx(clean(nq.q)), gx(sayText(nq.q))).catch(() => {}); gemClip(gx(clean(howTxt(nq))), gx(sayText(howTxt(nq)))).catch(() => {}) } catch {} }, 2500)   // la voix lit l'énoncé, explique comment répondre et lit les réponses
}
// ═════════ Des énoncés plus clairs, avec leur dessin ═════════
const QFIX = {
  'Dans le quadrilatère ABCD, range chaque paire de côtés.': ['Regarde le quadrilatère ABCD. Pour chaque paire de côtés, dis s’ils sont consécutifs, c’est-à-dire qu’ils se touchent, ou opposés, c’est-à-dire face à face.', 'quad'],
  'Dans ABCD, quel côté est opposé à [AD] ?': ['Regarde le quadrilatère ABCD. Quel côté est opposé à [AD], c’est-à-dire face à lui sans le toucher ?', 'quad:DA'],
  'Dans ABCD, quelles sont les diagonales ?': ['Regarde le quadrilatère ABCD. Quelles sont ses diagonales, les segments qui relient deux sommets opposés ?', 'quad'],
  'Dans ABCD, [AB] et [BC] sont…': ['Regarde les côtés [AB] et [BC] en rose sur le quadrilatère ABCD. Ils sont…', 'quad:AB.BC'],
  'Dans ABCD, [AB] et [CD] sont…': ['Regarde les côtés [AB] et [CD] en rose sur le quadrilatère ABCD. Ils sont…', 'quad:AB.CD'],
  'Dans ABCD, [BC] et [CD] sont…': ['Regarde les côtés [BC] et [CD] en rose sur le quadrilatère ABCD. Ils sont…', 'quad:BC.CD'],
  'Dans ABCD, quel côté est opposé à [AB] ?': ['Regarde le quadrilatère ABCD. Quel côté est opposé à [AB], c’est-à-dire face à lui sans le toucher ?', 'quad:AB'],
  'ABCD est un losange et AB = 5 cm. Combien mesure CD ?': [null, 'losange'],
  'ABCD est un losange avec AB = 3 cm. Son périmètre est…': ['ABCD est un losange avec AB = 3 cm. Son périmètre, c’est la longueur du tour. Il mesure…', 'losange'],
  'ABCD est un rectangle avec AB = 7 cm et BC = 3 cm. Combien mesure AD ?': [null, 'rectangle'],
  'ABCD est un rectangle avec AB = 6 cm. Combien mesure CD ?': [null, 'rectangle'],
  'Rectangle ABCD avec AB = 4 cm et BC = 6 cm. Combien mesure CD ?': [null, 'rectangle'],
  'Rectangle ABCD avec AB = 4 cm et BC = 6 cm. Combien mesure DA ?': [null, 'rectangle'],
  'Une figure a 4 côtés codés égaux et aucun angle droit codé. C’est…': ['Regarde le codage de cette figure : 4 petits traits pareils, et aucun petit carré. Cette figure est…', 'codage:losange'],
  'Une figure a 4 angles droits codés et des côtés de longueurs différentes. C’est…': ['Regarde le codage de cette figure : 4 petits carrés, mais des traits différents sur les côtés. Cette figure est…', 'codage:rect'],
  'Une figure a 4 angles droits et 4 côtés égaux codés. Quelles cases coches-tu ?': ['Regarde le codage : 4 angles droits et 4 côtés égaux. Dans le tableau, quelles cases coches-tu ?', 'codage:carre'],
  'Range chaque figure selon son codage.': ['Pour chaque description de codage, choisis le nom de la figure.', null],
  'ABC est isocèle en A. Comment s’appelle A ?': ['Regarde le triangle ABC, isocèle en A. Comment s’appelle le point A ?', 'tri-isocele:A'],
  'ABC est rectangle en B. Quelle est son hypoténuse ?': ['Regarde le triangle ABC, rectangle en B. Quelle est son hypoténuse, le côté en face de l’angle droit ?', 'tri-rectangle:B'],
  'ABC est rectangle en A. Quelle est l’hypoténuse ?': ['Regarde le triangle ABC, rectangle en A. Quelle est son hypoténuse, le côté en face de l’angle droit ?', 'tri-rectangle:A'],
  'Pour le triangle ABC isocèle en A, relie.': ['Regarde le triangle ABC isocèle en A. Relie chaque élément à son nom.', 'tri-isocele:A'],
  'Range chaque mot dans la bonne boîte.': ['Pour chaque phrase, dis si elle parle d’un sommet ou d’un côté, ou bien d’une diagonale.', 'polygone:5:ABCDE:diagonale'],
  'Range chaque description dans la bonne boîte.': ['Pour chaque phrase, dis si elle décrit un triangle isocèle ou un triangle équilatéral.', null],
  'Range chaque mot dans sa colonne.': ['Pour chaque mot, dis si c’est un nom, un verbe ou un mot invariable.', null],
  'Range ces mots du groupe Vert.': ['Pour chaque mot du groupe Vert, dis si c’est un nom, un verbe ou un mot invariable.', null],
  'Noms ou verbes ?': ['Pour chaque mot, dis si c’est un nom ou un verbe.', null],
  'Noms, adjectifs ou verbes ?': ['Pour chaque mot, dis si c’est un nom, un adjectif ou un verbe.', null],
  'Range chaque verbe dans son groupe.': ['Pour chaque verbe, dis s’il est du 1er, du 2e ou du 3e groupe.', null],
  'Futur ou conditionnel ?': ['Pour chaque verbe conjugué, dis s’il est au futur ou au conditionnel.', null],
  'Être ou avoir au passé composé ?': ['Pour chaque verbe, dis s’il se conjugue avec être ou avec avoir au passé composé.', null],
  'Divisible par 2 ou non ?': ['Pour chaque nombre, dis s’il est divisible par 2 ou non.', null],
  'Naturelle ou synthétique ?': ['Pour chaque matière, dis si elle est naturelle ou synthétique.', 'nature-synth'],
  'Conducteur ou isolant ?': ['Pour chaque objet, dis s’il est conducteur ou isolant de l’électricité.', 'circuit:on'],
  'Faut-il chauffer ou refroidir ?': ['Pour chaque changement d’état, dis s’il faut chauffer ou refroidir.', 'triangle-etats'],
  'Dans quel état est cette eau ?': ['Pour chaque exemple, dis si l’eau est solide, liquide ou gazeuse.', null],
  'Attention aux pièges ! Quel état ?': ['Attention aux pièges ! Pour chaque exemple, dis dans quel état est l’eau.', null],
  'Range du plus GRAND au plus petit': ['Range ces unités de masse, de la plus grande à la plus petite.', 'tableau-masse'],
  'Relie les volumes égaux': ['Relie chaque volume au volume qui lui est égal.', null],
}
function fixQ(q) {
  const f = QFIX[q.q]; if (!f) return
  if (f[0]) q.q = f[0]
  if (f[1] && !q.d) q.d = f[1]
}
// Filet de sécurité : une question qui parle de quelque chose que l'élève ne voit pas (tableau, colonne, document…)
// affiche le passage de la leçon qui va avec, avec son dessin. Ainsi l'élève a toujours de quoi répondre.
const UNSEEN = /tableau|colonne|document|sch[ée]ma|\bimage|photo|graphique|ci-dessus|ci-dessous|\bdans le texte|l[’']extrait|groupe (rouge|jaune|vert|violet|bleu|orange|rose)|groupes? de couleur|(?:^|\s)(ce|cette|ces) (mot|mots|phrase|phrases|nombre|texte|figure|dessin|carte|frise|document|exercice|tableau|liste)\b|exercice n|n° ?\d/i
function rappelOf(q) {
  if (!S?.course || !UNSEEN.test(q.q)) return null
  const ls = S.lvl && lessonOf(S.course, S.course.levels.find((l) => l.id === S.lvl) || {})
  const pool = [...(ls?.cours || []).map((sc) => ({ t: sc.t, x: sc.x, d: sc.d })), ...S.course.levels.flatMap((l) => (l.cards || []).map((k) => ({ t: k.t, x: k.x, d: k.d })))]
  if (!pool.length) return null
  const words = (s) => new Set(clean(s).toLowerCase().split(/[^a-zà-ÿœ']+/).filter((w) => w.length > 3))
  const qw = words(q.q + ' ' + (q.o || []).join(' '))
  const best = (Number.isInteger(q.sec) && S.check?.[q.sec]) ? { t: S.check[q.sec].t, x: S.check[q.sec].x, d: S.check[q.sec].d } :
    pool.map((p) => ({ p, n: [...words(p.t + ' ' + p.x)].filter((w) => qw.has(w)).length })).sort((a, b) => b.n - a.n)[0].p
  const el = h('details', { className: 'rappel', open: true }, h('summary', {}, '📖 Le passage de la leçon pour t’aider'),
    best.d ? drawEl(best.d) : null, h('p', { html: best.x }))
  return el
}

// Signaler une question fausse ou pas claire : le parent la corrige ensuite dans son espace
function reportQ(q) {
  document.getElementById('izsheet')?.remove()
  const send = (why) => {
    save.reports = (save.reports || []).filter((r) => r.id !== q.id).concat({ id: q.id, q: clean(q.q), why, c: S?.course?.id || courseOfQ(q.id)?.id || '', at: Date.now() }).slice(-50); store()
    sh.querySelector('.iz-sheet-in').replaceChildren(h('div', { className: 'empty-ic' }, '🙏'), h('h2', { style: 'text-align:center' }, 'Merci !'), h('p', { style: 'text-align:center;color:var(--dim)' }, 'Tes parents verront ta remarque et pourront corriger la question.'), h('button', { className: 'btn', onclick: () => sh.remove() }, 'Continuer'))
  }
  const sh = h('div', { id: 'izsheet', className: 'iz-sheet', onclick: (e) => { if (e.target === sh) sh.remove() } },
    h('div', { className: 'iz-sheet-in' }, h('h2', {}, 'Qu’est-ce qui ne va pas ?'), h('p', { style: 'color:var(--dim);margin:-6px 0 0' }, clean(q.q)),
      ['La bonne réponse est fausse', 'La question n’est pas claire', 'Il manque une image ou un exemple', 'Il y a une faute'].map((w) => h('button', { className: 'btn ghost', onclick: () => send(w) }, w)),
      h('button', { className: 'iz-sheet-x', onclick: () => sh.remove() }, 'Annuler')))
  document.body.append(sh)
}
const courseOfQ = (id) => courses().find((c) => [...c.levels.flatMap((l) => l.qs), ...(c.final || [])].some((x) => x.id === id || (x.alt || []).some((a) => a.id === id)))

// Comment répondre : la voix l'explique avant chaque exercice
function howTxt(q) {
  if (q.t === 'tri') return 'Une étiquette s’affiche en rose. Appuie sur la bonne réponse en dessous. Il y a plusieurs étiquettes, une par une.'
  if (q.t === 'pair') return 'Touche d’abord une case à gauche, puis la case qui va avec à droite.'
  if (q.t === 'ord') return 'Touche les étiquettes dans le bon ordre : d’abord la première, puis la suivante.'
  if (q.t === 'labo') return 'Fais glisser le curseur pour chauffer ou refroidir l’eau, puis appuie sur Valider.'
  if (q.t === 'qcm' && canWrite(q)) {
    const m = save.qmode || 'choix'
    if (m === 'clavier') return 'Écris ta réponse dans la case, puis appuie sur Valider.'
    if (m === 'doigt') return 'Écris ta réponse avec ton doigt, puis appuie sur Voir la correction.'
  }
  return 'Lis bien toutes les réponses, puis appuie sur la bonne.'
}
// Explique-moi : le rappel du cours qui aide à répondre (sans donner la réponse)
const words = (t) => new Set(plain(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').split(/[^a-z0-9]+/).filter((w) => w.length > 3))
function helpFor(q) {
  const ls = S?.course && S.lvl && LESSONS[S.course.id]?.[S.lvl]
  let sec = null
  if (ls) {
    if (S.check && q.sec != null) sec = ls.cours[q.sec]
    else { const qw = words(q.q + ' ' + (q.o ? q.o[0] : '')); let best = -1; for (const sc of ls.cours) { const sw = words(sc.t + ' ' + sc.x + ' ' + (sc.r || '')); let n = 0; qw.forEach((w) => { if (sw.has(w)) n++ }); if (n > best) { best = n; sec = sc } } }
  }
  return { hint: q.hint || '', sec }
}
function explainBtn(q) {
  if (S.exam) return null
  return h('button', { className: 'say', style: 'margin-left:6px', onclick: (e) => {
    const { hint, sec } = helpFor(q), box = h('div', { className: 'hintbox', style: 'margin:10px 0' })
    const lines = []
    if (sec?.r) { box.append(h('div', {}, h('b', {}, 'Rappel du cours : '), h('span', { html: sec.r }))); lines.push('À retenir. ' + sec.r) }
    if (hint) { box.append(h('div', { style: 'margin-top:6px' }, '' + hint)); lines.push(hint) }
    if (!lines.length) { box.append(h('div', {}, 'Relis bien la question, mot par mot. Tu peux aussi revoir la leçon avec le bouton en bas.')); lines.push('Relis bien la question, mot par mot. Tu peux aussi revoir la leçon avec le bouton en bas.') }
    e.currentTarget.replaceWith(box); speak(lines)
  } }, ...ib('help', 'Explique-moi'))
}
function readQ(q) {
  const opts = q.t === 'qcm' ? [...document.querySelectorAll('.opt')].map((b) => b.textContent).filter(Boolean) : []
  return [q.q, howTxt(q), ...(opts.length ? ['Les réponses possibles :', ...opts] : [])]
}

function answer(q, ok, extra) {
  if (!S.seen.has(q.id)) { S.seen.add(q.id); if (!S.check) srs(q.id, ok); if (ok) S.first++ }
  S.retry = S.retry || new Set()
  if (ok) { S.streak = (S.streak || 0) + 1; S.errRow = 0; navigator.vibrate?.(25) } else { S.streak = 0; S.errRow = (S.errRow || 0) + 1 }
  setTimeout(() => { cheer(ok, q); if (!ok) S.retry.add(q.id) }, 350)
  if (ok) { S.done++; if (!S.check) save.drops += 10; beep([660, 880]); confetti(8) }
  else {
    S.errors++; beep([220])
    if (S.exam) S.missed.push({ q: q.q, extra, why: q.why })
    else S.queue.splice(Math.min(3, S.queue.length), 0, q)
  }
  store()
  document.querySelector('.bar i').style.width = (S.exam ? S.n : S.done) / S.total * 100 + '%'
  const sheet = h('div', { id: 'sheet', className: ok ? '' : 'no' }, h('div', {},
    h('h2', {}, ok ? pick(BRAVO) : pick(OUPS)),
    !ok && extra ? h('p', { style: 'font-weight:900' }, extra) : null,
    q.why && h('p', {}, q.why),
    !ok && !S.exam ? h('p', {}, 'Je te la reposerai tout à l’heure. 😉') : null,
    !ok && S.check && q.sec != null && S.check[q.sec] ? h('button', { className: 'btn ghost', onclick: () => showSection(S.check[q.sec], next) }, 'Revoir ce passage du cours') : null,
    h('button', { className: 'btn', onclick: next }, 'Continuer')))
  document.body.append(sheet)
  sheet.querySelector('.btn').focus({ preventScroll: true })
}
function closeSheet() { document.getElementById('sheet')?.remove() }
function dayDone() {
  const t = today()
  if (save.last !== t) { save.streak = save.last === t - 1 ? save.streak + 1 : 1; save.last = t }
}

function finish() {
  const stars = S.errors === 0 ? 3 : S.errors <= 2 ? 2 : 1
  const c = S.course
  if (c && S.lvl) { save.stars[c.id] = save.stars[c.id] || {}; save.stars[c.id][S.lvl] = Math.max(save.stars[c.id][S.lvl] || 0, stars) }
  const note = half(S.first / S.total * 10)
  addNote(S.title, note, 10)
  const res = earn(note * 2, (c ? c.id : 'rev') + ':' + (S.lvl || 'rev'), false, S.errors === 0 && !!S.lvl)
  dayDone(); store(); beep([523, 659, 784, 1047]); confetti(30)
  setTimeout(() => talk(stars === 3 ? [['douce', 'Zéro erreur…'], ['fiere', `C’est parfait${nm()}. Je suis tellement fière de toi.`]]
    : stars === 2 ? [['douce', 'Bravo, l’étape est terminée.'], ['fiere', 'Tu progresses vraiment bien.'], ['douce', 'Encore un petit effort, et ce sera parfait.']]
    : [['douce', 'Tu as terminé l’étape.'], ['douce', 'Chaque étape te rend plus forte.'], ['fiere', 'Je suis fière de toi, continue.']]), 700)
  const allDone = c && c.levels.every((l) => (save.stars[c.id] || {})[l.id])
  mount(
    h('div', { className: 'card center' },
      h('div', { html: MASCOT(), style: 'width:110px;align-self:center' }),
      h('h1', {}, stars === 3 ? 'Parfait !' : stars === 2 ? 'Bravo !' : 'Mission réussie !'),
      h('div', { className: 'stars' }, '⭐'.repeat(stars) + '☆'.repeat(3 - stars)),
      h('div', { className: 'grade' }, 'Ta note', h('b', {}, `${fr(note)}/10`)),
      rwLine(res),
      h('p', { style: 'color:var(--dim);font-size:15px' }, `${S.first} réponse${S.first > 1 ? 's' : ''} juste${S.first > 1 ? 's' : ''} du premier coup sur ${S.total}`),
      h('p', {}, S.errors === 0 ? 'Aucune erreur : tu maîtrises !' : `Tu as fini par réussir les ${S.total} questions. Les erreurs t’ont fait apprendre : c’est exactement comme ça qu’on retient.`),
      S.errors > 0 && S.lvl ? h('p', {}, 'Rejoue plus tard pour gagner les 3 étoiles.') : null),
    S.teach && h('div', { className: 'card' }, h('h3', {}, 'Défi bonus : deviens la prof'), h('p', {}, S.teach), h('div', { className: 'tip' }, 'Expliquer à quelqu’un, c’est la meilleure façon de retenir.')),
    allDone && h('button', { className: 'btn', onclick: () => startExam(c) }, 'Vers le quiz final 🏆'),
    h('button', { className: 'btn' + (allDone ? ' ghost' : ''), onclick: quit }, 'Continuer la mission ➜'))
}

function finishExam() {
  const c = S.course, pct = Math.round(S.done / S.total * 100), ok = S.done / S.total * 100 >= PASS
  save.best[c.id] = Math.max(save.best[c.id] || 0, pct)
  const note = half(S.done / S.total * 20)
  addNote('Quiz final', note, 20)
  const res = earn(note, 'exam:' + c.id, true, false)
  dayDone(); store()
  if (ok) { beep([523, 659, 784, 1047]); confetti(40) }
  setTimeout(() => talk(ok ? [['douce', 'Tu as réussi le quiz final…'], ['fiere', `Je suis tellement fière de toi${nm()}. Tu connais ton cours.`]]
    : [['douce', 'Tu y es presque, ma chérie.'], ['douce', 'On regarde ensemble les points à revoir, tranquillement.'], ['fiere', 'La prochaine fois, ce sera la bonne. J’en suis sûre.']]), 700)
  mount(
    h('div', { className: 'card center' },
      h('div', { html: MASCOT(ok ? '' : 'think'), style: 'width:110px;align-self:center' }),
      h('h1', {}, ok ? 'Quiz réussi ! 🏅' : 'Pas encore réussi'),
      h('div', { className: 'pct ' + (ok ? 'pass' : 'fail') }, `${fr(note)}/20`),
      rwLine(res),
      h('p', { style: 'font-weight:900' }, `${pct} % de réussite`),
      h('p', {}, `${S.done} bonnes réponses sur ${S.total}. Il en faut ${Math.ceil(S.total * PASS / 100)} pour réussir.`),
      h('p', {}, ok ? 'Tu connais ton cours. Tu peux être fière de toi !' : 'Tu y es presque. Revois les points ci-dessous, puis retente : les questions seront posées autrement.')),
    S.missed.length > 0 && h('div', { className: 'card' }, h('h3', {}, 'À revoir'),
      h('ol', { className: 'missed' }, S.missed.map((m) => h('li', {}, m.q, h('small', {}, [m.extra, m.why].filter(Boolean).join(' '))))) ),
    h('button', { className: 'btn', onclick: () => startExam(c) }, ok ? 'Refaire le quiz (nouvelles questions)' : 'Réessayer (questions différentes)'),
    sampleFn && h('button', { className: 'btn ghost', onclick: (e) => renewFinal(c, e.currentTarget) }, 'Faire inventer de nouvelles questions'),
    h('button', { className: 'btn ghost', onclick: () => coursePage(c) }, 'Retour au cours'))
}

// ═════════ Les types de questions ═════════
// ═════════ Écrire la réponse : au clavier (corrigé tout seul) ou au doigt (on compare avec la correction) ═════════
const canWrite = (q) => q.t === 'qcm' && !q.w && q.o?.[0] && !/^(vrai|faux|oui|non)$/i.test(q.o[0].trim()) && q.o[0].length <= 32 && q.o[0].split(/\s+/).length <= 5
const normA = (t) => String(t).toLowerCase().replace(/[’`]/g, "'").replace(/\s*([',])\s*/g, '$1').replace(/[.!?;:«»"]/g, ' ').replace(/\s+/g, ' ').trim()
const noAcc = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
const noDet = (t) => t.replace(/^(le |la |les |l'|un |une |des |du |de la |de l')/, '')
function checkTyped(typed, good) {
  const a = normA(String(typed).replace(/(\d)\s*\.\s*(\d)/g, '$1,$2')), b = normA(good)
  const forms = [b, noDet(b), b.replace(/^([\d ,]+)\s*[a-zµ²³°%]+$/, '$1').trim()]
  if (forms.includes(a) || forms.includes(noDet(a))) return 'ok'
  if (forms.map(noAcc).includes(noAcc(a)) || forms.map(noAcc).includes(noAcc(noDet(a)))) return 'accent'
  return 'no'
}
function writeTyped(q, area, done) {
  const box = h('input', { className: 'wbox', placeholder: 'Écris ta réponse ici…', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'off', spellcheck: false, enterkeyhint: 'done' })
  const go = h('button', { className: 'btn', style: 'margin-top:10px', onclick: () => {
    if (!box.value.trim()) { box.focus(); return }
    const r = checkTyped(box.value, q.o[0]); box.disabled = true; go.disabled = true; hint.hidden = true
    box.classList.add(r === 'ok' ? 'good' : 'bad')
    done(r === 'ok', r === 'accent' ? `Presque ! Regarde bien les accents : ${q.o[0]}` : `La bonne réponse : ${q.o[0]}`)
  } }, 'Valider ✔')
  box.addEventListener('keydown', (e) => { if (e.key === 'Enter') go.click() })
  const hint = h('button', { className: 'hint', hidden: Boolean(S.exam), onclick: () => {
    hint.replaceWith(h('div', { className: 'hintbox' }, '' + (q.hint ? q.hint + ' ' : '') + `Ça commence par « ${q.o[0].trim().slice(0, 2)}… »`))
  } }, ...ib('bulb', 'Un indice ?'))
  area.append(box, go, hint)
  setTimeout(() => box.focus({ preventScroll: true }), 300)
}
function writeFinger(q, area, done) {
  const cv = h('canvas', { className: 'pad' }); let ctx, drawing = false, any = false
  const fit = () => { const r = cv.getBoundingClientRect(), k = devicePixelRatio || 1; cv.width = r.width * k; cv.height = r.height * k; ctx = cv.getContext('2d'); ctx.scale(k, k); ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#4a1942' }
  const pt = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] }
  cv.addEventListener('pointerdown', (e) => { if (!ctx) fit(); drawing = true; any = true; cv.setPointerCapture(e.pointerId); const [x, y] = pt(e); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + .1, y + .1); ctx.stroke() })
  cv.addEventListener('pointermove', (e) => { if (!drawing) return; const [x, y] = pt(e); ctx.lineTo(x, y); ctx.stroke() })
  const stop = () => { drawing = false }; cv.addEventListener('pointerup', stop); cv.addEventListener('pointercancel', stop)
  const clear = h('button', { className: 'btn ghost', onclick: () => { if (ctx) ctx.clearRect(0, 0, cv.width, cv.height); any = false } }, 'Effacer')
  const see = h('button', { className: 'btn', onclick: () => {
    if (!any) { see.textContent = 'Écris d’abord ta réponse'; setTimeout(() => { see.textContent = 'Voir la correction 👀' }, 1500); return }
    cv.style.pointerEvents = 'none'; clear.remove(); see.remove()
    area.append(h('p', { className: 'center', style: 'margin:8px 0 0;font-weight:700' }, 'La bonne réponse :'), h('div', { className: 'ans' }, q.o[0]),
      h('p', { className: 'center', style: 'color:var(--dim);margin:4px 0 8px' }, 'Compare bien, lettre par lettre. Sois honnête !'),
      h('div', { className: 'row2' },
        h('button', { className: 'btn', onclick: (e) => { e.currentTarget.parentNode.remove(); done(true) } }, 'J’avais juste'),
        h('button', { className: 'btn ghost', onclick: (e) => { e.currentTarget.parentNode.remove(); done(false, `La bonne réponse : ${q.o[0]}`) } }, 'Je me suis trompé' + G('e', ''))))
  } }, 'Voir la correction 👀')
  area.append(cv, h('div', { className: 'row2', style: 'margin-top:10px' }, clear, see))
  requestAnimationFrame(fit)
}
const TYPES = {
  qcm(q, area, done) {
    if (canWrite(q)) {
      const mode = save.qmode || 'choix', box = h('div')
      const modes = h('div', { className: 'modes' }, ...[['choix', 'Choisir'], ['clavier', 'Écrire'], ['doigt', 'Au doigt']].map(([m, l]) =>
        h('button', { className: m === mode ? 'on' : '', onclick: () => { save.qmode = m; store(); modes.remove(); box.remove(); TYPES.qcm(q, area, done); const hw = document.querySelector('.how'); if (hw) hw.textContent = howTxt(q) } }, l)))
      area.append(modes, box)
      if (mode === 'clavier') return writeTyped(q, box, done)
      if (mode === 'doigt') return writeFinger(q, box, done)
      return TYPES.qcmChoose(q, box, done)
    }
    return TYPES.qcmChoose(q, area, done)
  },
  qcmChoose(q, area, done) {
    let tilt = 0
    if (q.w === 'tilt') {
      area.append(jar(() => ({ etat: 'liquide', tilt })),
        h('div', { className: 'slider' }, '↶', h('input', { type: 'range', id: 'penche', min: -38, max: 38, value: 0, 'aria-label': 'Pencher le verre', oninput: (e) => { tilt = +e.target.value } }), '↷'))
    } else if (q.w) area.append(jar(() => ({ etat: q.w })))
    const opts = h('div', { className: 'opts' })
    const btns = shuffle(q.o).map((o) => h('button', { className: 'opt', onclick: () => {
      btns.forEach((b) => { b.disabled = true; if (b.textContent === q.o[0]) b.classList.add('good') })
      const ok = o === q.o[0]
      if (!ok) btns.find((b) => b.textContent === o).classList.add('bad')
      hint.hidden = true
      done(ok, `La bonne réponse : ${q.o[0]}`)
    } }, o))
    opts.append(...btns)
    const hint = h('button', { className: 'hint', hidden: Boolean(S.exam), onclick: () => {       // coup de pouce : une astuce + une mauvaise réponse en moins
      const wrong = btns.filter((b) => b.textContent !== q.o[0] && !b.disabled)
      if (wrong.length > 1) { wrong[0].disabled = true; wrong[0].classList.add('off') }
      hint.replaceWith(h('div', { className: 'hintbox' }, '' + (q.hint || 'J’ai enlevé une mauvaise réponse.')))
    } }, ...ib('bulb', 'Un indice ?'))
    area.append(opts, hint)
  },

  tri(q, area, done) {
    const items = shuffle(q.it); let i = 0, errs = []
    const item = h('div', { className: 'item' }), dots = h('div', { className: 'dots' })
    const btns = q.b.map((b, bi) => h('button', { className: 'opt', onclick: () => {
      const [label, good] = items[i]
      if (bi === good) { btns[bi].classList.add('good'); beep([740]) }
      else { btns[bi].classList.add('bad'); btns[good].classList.add('good'); errs.push(`${label} ➜ ${q.b[good]}`) }
      btns.forEach((x) => { x.disabled = true })
      setTimeout(() => {
        btns.forEach((x) => { x.disabled = false; x.classList.remove('good', 'bad') })
        if (++i < items.length) draw()
        else { btns.forEach((x) => { x.disabled = true }); item.textContent = '✔️'; done(!errs.length, 'À retenir : ' + errs.join(' · ')) }
      }, bi === good ? 450 : 1300)
    } }, b))
    const draw = () => { item.textContent = items[i][0]; dots.textContent = `${i + 1} / ${items.length}`
      const m = /\[([A-D]{2})\] et \[([A-D]{2})\]/.exec(items[i][0]), box = area.querySelector('.drawbox')   // surligne les côtés de l'étiquette sur la figure
      if (m && box && String(q.d).startsWith('quad')) box.innerHTML = drawSvg(`quad:${m[1]}.${m[2]}`) }
    draw()
    area.append(item, dots, h('div', { className: 'buckets' }, btns))
  },

  ord(q, area, done) {
    let n = 0, errs = 0
    const slots = q.it.map((_, k) => h('div', { className: 'slot' }, h('i', {}, k + 1)))
    const chips = shuffle(q.it).map((t) => h('button', { className: 'opt', onclick: (e) => {
      const b = e.currentTarget
      if (t === q.it[n]) {
        slots[n].append(t); slots[n].classList.add('full'); b.remove(); beep([600 + n * 60]); n++
        if (n === q.it.length) done(!errs, 'Le bon ordre : ' + q.it.join(' ➜ '))
      } else { errs++; b.classList.remove('bad'); void b.offsetWidth; b.classList.add('bad'); beep([220]) }
    } }, t))
    area.append(h('p', {}, 'Touche les étiquettes dans le bon ordre.'), h('div', { className: 'slots' }, slots), h('div', { className: 'chips' }, chips))
  },

  pair(q, area, done) {
    let sel = null, left = q.p.length, errs = 0
    const mk = (text, key, side) => h('button', { className: 'opt', onclick: (e) => {
      const b = e.currentTarget
      if (side === 0) { sel?.b.classList.remove('sel'); sel = { key, b }; b.classList.add('sel'); return }
      if (!sel) return
      if (sel.key === key) {
        for (const x of [sel.b, b]) { x.classList.remove('sel'); x.classList.add('good'); x.disabled = true }
        sel = null; beep([700])
        if (--left === 0) done(!errs, q.p.map((p) => `${p[0]} = ${p[1]}`).join(' · '))
      } else { errs++; b.classList.remove('bad'); void b.offsetWidth; b.classList.add('bad'); beep([220]) }
    } }, text)
    area.append(h('p', {}, 'Touche une case à gauche, puis sa moitié à droite.'), h('div', { className: 'pairs' },
      h('div', { className: 'col' }, shuffle(q.p).map((p) => mk(p[0], p[0], 0))),
      h('div', { className: 'col' }, shuffle(q.p).map((p) => mk(p[1], p[0], 1)))))
  },

  labo(q, area, done) {
    let temp = q.target === 'liquide' ? -15 : 20
    const etat = () => temp <= 0 ? 'solide' : temp >= 100 ? 'gaz' : 'liquide'
    const NOM = { solide: 'solide (glace)', liquide: '💧 liquide', gaz: 'gaz (vapeur)' }
    const label = h('div', { className: 'temp' })
    const draw = () => { label.textContent = `${temp} °C · ${NOM[etat()]}` }
    const slider = h('input', { type: 'range', id: 'thermo', min: -20, max: 120, value: temp, 'aria-label': 'Température', oninput: (e) => { temp = +e.target.value; draw() } })
    draw()
    const ok = h('button', { className: 'btn', onclick: () => { ok.disabled = slider.disabled = true; done(etat() === q.target, `À ${temp} °C, l’eau est à l’état ${NOM[etat()]}.`) } }, 'Valider ✔️')
    area.append(jar(() => ({ etat: etat() })), label, h('div', { className: 'slider' }, '❄️', slider, '🔥'), ok)
  },
}

// ═════════ Ajouter un cours : Claude lit la leçon et prépare fiches + quiz ═════════
let sampleFn = null, imgLimits = null
const ready = (window.claude?.use ? window.claude.use('sample') : Promise.resolve(null)).then(async (s) => {
  sampleFn = s || (gemKey() ? gemSample : null)
  if (!s && sampleFn) imgLimits = { maxCount: 8 }
  if (s) imgLimits = (await s.limits().catch(() => null))?.images || null
}).catch(() => {})

const draft = { text: '', files: [] }       // ce que l'élève a déposé, gardé si elle change d'onglet
const ERR = {
  limite_lecons: 'Tu as ajouté 30 leçons ce mois-ci, le maximum de l’abonnement. Le compteur repart le 1er du mois. Tes leçons déjà ajoutées restent disponibles.',
  abonnement: 'Ton essai gratuit est terminé : choisis une formule pour continuer à ajouter des leçons.',
  reseau: 'Pas de connexion internet. Vérifie le wifi ou la 4G, puis réessaie.',
  not_granted: 'Claude n’a pas été autorisé pour cette page. Recharge la page et accepte la demande pour ajouter un cours.',
  sampling_disabled: 'Claude n’est pas disponible pour ce compte.',
  rate_limited: 'Trop de demandes pour l’instant, ou limite d’utilisation atteinte. Réessaie un peu plus tard.',
  session_expired: 'Ta session a expiré. Reconnecte-toi puis réessaie.',
  image_rejected: 'Une des photos n’a pas pu être lue. Essaie avec une autre photo (JPEG ou PNG).',
  images_unavailable: 'Les photos ne peuvent pas être envoyées ici. Colle plutôt le texte du cours.',
  refused: 'Claude n’a pas pu traiter ce contenu. Essaie avec un autre texte.',
  prompt_too_large: 'Le cours est trop long. Ajoute-le en deux fois (un chapitre à la fois).',
  invalid_json: 'La préparation a été interrompue. Réessaie ; si ça recommence, ajoute un cours plus court.',
  cancelled: 'Préparation arrêtée.',
}
const QFORMAT = `Types de questions autorisés (objets JSON) :
- {"type":"qcm","q":"question","bonne":"la bonne réponse","fausses":["2 ou 3 mauvaises réponses"],"pourquoi":"explication en 1 ou 2 phrases","indice":"petit indice sans donner la réponse"}
- {"type":"tri","q":"consigne","boites":["2 ou 3 catégories"],"elements":[["élément",0],["élément",1]],"pourquoi":"..."}  (4 à 6 éléments ; le nombre est l'index de la bonne catégorie)
- {"type":"ordre","q":"consigne","elements":["dans","le","bon","ordre"],"pourquoi":"..."}  (3 à 5 éléments)
- {"type":"paires","q":"consigne","paires":[["gauche","droite"],["gauche","droite"],["gauche","droite"]],"pourquoi":"..."}  (3 paires)
Règles pour les questions : une seule bonne réponse, sans ambiguïté ; des mauvaises réponses plausibles (les erreurs que font souvent les élèves) mais clairement fausses ; réponses courtes ; texte brut, sans HTML, sans LaTeX, sans Markdown.
TRÈS IMPORTANT : pendant les questions, l'élève NE VOIT PAS la photo du cours. Chaque question doit se comprendre toute seule. Ne parle JAMAIS d'un tableau, d'une colonne, d'une couleur, d'un groupe de couleur, d'un document, d'une page, d'un numéro d'exercice, d'une image, d'un texte ou d'une figure que l'élève ne voit pas (« Combien y a-t-il de colonnes ? », « Quel mot est dans le groupe vert ? » sont INTERDITS). Mets dans la question toutes les informations nécessaires, ou un dessin de la liste. N'écris pas « ce mot », « cette phrase », « ce nombre » sans les écrire dans la question.
Dessins : chaque question peut avoir un champ "dessin" (un nom de la liste des dessins). Mets-en un quand il aide à comprendre la question SANS donner la réponse (par exemple la figure de l'exercice en géométrie). Sinon, laisse "dessin":"".`

const promptCours = (classe, text, hasImg) => `Tu es un professeur expert des méthodes d'apprentissage validées par la recherche (petites étapes, récupération en mémoire, explication immédiate, exemples concrets, astuces mnémotechniques). Tu prépares une leçon-jeu pour une élève de ${classe} qui a du mal à apprendre.

Transforme le COURS ci-dessous${hasImg ? ' et les photos jointes (ce sont des pages du cours)' : ''} en leçon-jeu.

Règles :
- Utilise UNIQUEMENT ce qui est dans le cours. N'ajoute aucune notion qui n'y est pas. Garde le vocabulaire exact du cours.
- Tutoie l'élève. Phrases très courtes. Mots simples. Ton chaleureux.
- Découpe le cours en 2 à 5 étapes, de la plus simple à la plus difficile.
- Chaque étape : 2 à 4 fiches (UNE seule idée par fiche, 1 à 3 phrases, un exemple concret de la vie de tous les jours quand c'est possible, et une astuce pour retenir quand c'est utile), puis 5 à 7 questions de types variés (surtout des qcm) qui portent seulement sur les fiches de l'étape.
- Dans le texte des fiches, entoure les mots-clés avec **deux étoiles**. Pas de HTML, pas de LaTeX.
- "defi" : une consigne du type « Explique à quelqu'un… » pour que l'élève réexplique l'étape avec ses mots.
- DESSINS : l'élève retient beaucoup mieux avec des dessins. Mets un "dessin" sur le PLUS DE FICHES POSSIBLE (presque toutes) et sur les questions où la figure aide (surtout en géométrie : la figure de l'exercice, avec les mêmes lettres que le cours). Choisis seulement dans cette liste (respecte exactement l'écriture, paramètres séparés par « : ») : ${DRAW_LIST}

${QFORMAT}

Réponds uniquement avec un objet JSON de cette forme :
{"titre":"titre court du cours","emoji":"un emoji","matiere":"la matière, ex. Mathématiques","etapes":[{"emoji":"un emoji","titre":"titre court","sousTitre":"quelques mots","defi":"...","fiches":[{"emoji":"un ou deux emojis","titre":"...","texte":"...","astuce":"... ou chaîne vide","photo":"2 à 4 mots EN ANGLAIS pour trouver une vraie photo qui illustre la fiche (ex. pizza slices, roman soldiers), ou chaîne vide","dessin":"nom du dessin ou chaîne vide"}],"questions":[ ... ]}]}

COURS :
${text || '(le cours est dans les photos jointes)'}`

const promptFinal = (classe, digest, avoid) => `Tu es un professeur expert. Voici le contenu d'un cours pour une élève de ${classe} qui a du mal à apprendre. Prépare son QUIZ FINAL.

Choisis les 12 notions les plus importantes du cours. Pour CHAQUE notion, écris 3 variantes de question qui vérifient la même notion mais posées de façons vraiment différentes : par exemple de la définition vers le mot, du mot vers la définition, un exemple concret, un vrai ou faux, une phrase à compléter. Change aussi les mauvaises réponses d'une variante à l'autre.
Utilise UNIQUEMENT le contenu du cours. Tutoie l'élève, phrases courtes.${avoid ? '\nInvente des questions NOUVELLES, différentes de celles-ci : ' + avoid : ''}

${QFORMAT}

Réponds uniquement avec un objet JSON de cette forme :
{"notions":[{"variantes":[question, question, question]}]}

CONTENU DU COURS :
${digest}`

// Tout ce qui vient de Claude est nettoyé et vérifié avant d'entrer dans le jeu.
const str = (x, n = 300) => typeof x === 'string' || typeof x === 'number' ? String(x).trim().slice(0, n) : ''
const uniq = (a) => [...new Set(a)]
function normQ(r, id) { const q = normQ0(r, id); if (q && typeof r.dessin === 'string' && drawOk(r.dessin.slice(0, 60))) q.d = r.dessin.slice(0, 60); return q }
function normQ0(r, id) {
  if (!r || typeof r !== 'object') return null
  const q = str(r.q), why = str(r.pourquoi, 400)
  if (!q) return null
  if (r.type === 'qcm') {
    const good = str(r.bonne, 120)
    const bad = uniq((Array.isArray(r.fausses) ? r.fausses : []).map((x) => str(x, 120))).filter((x) => x && x !== good).slice(0, 3)
    return good && bad.length ? { id, t: 'qcm', q, o: [good, ...bad], why, hint: str(r.indice, 200) } : null
  }
  if (r.type === 'tri') {
    const b = (Array.isArray(r.boites) ? r.boites : []).map((x) => str(x, 40)).filter(Boolean).slice(0, 3)
    const seen = new Set()
    const it = (Array.isArray(r.elements) ? r.elements : []).map((e) => Array.isArray(e) ? [str(e[0], 60), Number(e[1])] : null)
      .filter((e) => e && e[0] && Number.isInteger(e[1]) && e[1] >= 0 && e[1] < b.length && !seen.has(e[0]) && seen.add(e[0])).slice(0, 6)
    return b.length >= 2 && it.length >= 3 ? { id, t: 'tri', q, b, it, why } : null
  }
  if (r.type === 'ordre') {
    const it = uniq((Array.isArray(r.elements) ? r.elements : []).map((x) => str(x, 60)).filter(Boolean)).slice(0, 6)
    return it.length >= 3 ? { id, t: 'ord', q, it, why } : null
  }
  if (r.type === 'paires') {
    const L = new Set(), R = new Set()
    const p = (Array.isArray(r.paires) ? r.paires : []).map((e) => Array.isArray(e) ? [str(e[0], 50), str(e[1], 50)] : null)
      .filter((e) => e && e[0] && e[1] && !L.has(e[0]) && !R.has(e[1]) && L.add(e[0]) && R.add(e[1])).slice(0, 4)
    return p.length >= 2 ? { id, t: 'pair', q, p, why } : null
  }
  return null
}
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n+/g, '<br>')
function normCourse(r, id) {
  const levels = (Array.isArray(r?.etapes) ? r.etapes : []).slice(0, 6).map((e, li) => ({
    id: 'l' + li, e: str(e?.emoji, 8) || '📘', t: str(e?.titre, 60) || `Étape ${li + 1}`, s: str(e?.sousTitre, 80), teach: str(e?.defi, 300),
    cards: (Array.isArray(e?.fiches) ? e.fiches : []).slice(0, 5).map((f) => ({ p: str(f?.photo, 60), e: str(f?.emoji, 12) || '💡', t: str(f?.titre, 80), x: rich(str(f?.texte, 700)), a: str(f?.astuce, 250) && '' + str(f.astuce, 250), d: typeof f?.dessin === 'string' && drawOk(f.dessin.slice(0, 60)) ? f.dessin.slice(0, 60) : undefined })).filter((f) => f.x),
    qs: (Array.isArray(e?.questions) ? e.questions : []).slice(0, 9).map((q, qi) => normQ(q, `${id}-${li}-${qi}`)).filter(Boolean),
  })).filter((l) => l.qs.length >= 2)
  if (!levels.length) return null
  return { id, e: str(r.emoji, 8) || '📘', t: str(r.titre, 70) || 'Mon cours', sub: [str(r.matiere, 40), save.classe].filter(Boolean).join(' · '), levels, final: [] }
}
function normFinal(r, id) {
  return (Array.isArray(r?.notions) ? r.notions : []).slice(0, 20).map((n, i) => {
    const vs = (Array.isArray(n?.variantes) ? n.variantes : []).map((v) => normQ(v, `${id}-f${i}`)).filter(Boolean)
    return vs.length ? { ...vs[0], alt: vs.slice(1) } : null
  }).filter(Boolean)
}
// Le résumé du cours qu'on redonne à Claude pour écrire le quiz final.
const digestOf = (c) => c.levels.map((l) => `## ${l.t}\n` + l.cards.map((k) => `- ${k.t} : ${plain(k.x)} ${k.a || ''}`).join('\n') + '\n' + l.qs.map((q) => `- ${q.why || ''}`).join('\n')).join('\n\n').slice(0, 30000)

// Lecture des fichiers déposés. Tout finit en texte ou en images que Claude peut lire :
// photos et captures (HEIC, BMP… redessinés en JPEG), PDF (texte, ou pages en images si c'est un scan),
// Word / PowerPoint / LibreOffice / Excel (.docx .pptx .odt .odp .xlsx .ods), HTML, RTF et tout fichier texte.
const addScript = (src) => new Promise((ok, ko) => document.head.append(h('script', { src, onload: ok, onerror: ko })))
async function loadPdfJs() {
  if (window.pdfjsLib) return
  await addScript('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js')
  await addScript('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js')
}
const OK_IMG = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
const IMG_EXT = /\.(jpe?g|png|gif|webp|heic|heif|bmp|tiff?|avif|svg)$/
async function toJpeg(blob) {
  const url = URL.createObjectURL(blob)
  try {
    const img = new Image(); img.src = url; await img.decode()
    const k = Math.min(1, 2400 / Math.max(img.naturalWidth, img.naturalHeight))
    const cv = h('canvas', { width: Math.round(img.naturalWidth * k), height: Math.round(img.naturalHeight * k) })
    const x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, cv.width, cv.height); x.drawImage(img, 0, 0, cv.width, cv.height)
    return await new Promise((r) => cv.toBlob(r, 'image/jpeg', .88))
  } finally { URL.revokeObjectURL(url) }
}
const xmlText = (xml) => xml.replace(/<\/(w:p|a:p|text:p|text:h|si)>/g, '\n').replace(/<[^>]+>/g, '')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&')
async function readOffice(f, name, images) {
  if (!window.JSZip) await addScript('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js')
  const zip = await JSZip.loadAsync(await f.arrayBuffer()), names = Object.keys(zip.files)
  const num = (s) => Number(s.match(/(\d+)\.xml$/)[1])
  const parts = name.endsWith('.docx') ? ['word/document.xml']
    : name.endsWith('.pptx') ? names.filter((n) => /^ppt\/slides\/slide\d+\.xml$/.test(n)).sort((a, b) => num(a) - num(b))
    : name.endsWith('.xlsx') ? ['xl/sharedStrings.xml'] : ['content.xml']
  let t = ''
  for (const p of parts) if (zip.file(p)) t += xmlText(await zip.file(p).async('string')) + '\n'
  if (t.trim().length < 200) {       // document fait surtout d'images (pages scannées collées dans Word, diapos en image)
    for (const n of names.filter((n) => /(media|Pictures)\/[^/]+\.(png|jpe?g|gif)$/i.test(n)).sort().slice(0, 24)) {
      images.push(new Blob([await zip.file(n).async('arraybuffer')], { type: /png$/i.test(n) ? 'image/png' : /gif$/i.test(n) ? 'image/gif' : 'image/jpeg' }))
    }
  }
  return t
}
async function readFiles(files) {
  let text = ''; const images = [], skipped = []
  for (const f of files) {
    const name = f.name.toLowerCase(), before = text.length + images.length
    try {
      if (f.type.startsWith('image/') || IMG_EXT.test(name)) images.push(OK_IMG.includes(f.type) && f.size < 15e6 ? f : await toJpeg(f))
      else if (f.type === 'application/pdf' || name.endsWith('.pdf')) {
        await loadPdfJs()
        const doc = await pdfjsLib.getDocument({ data: await f.arrayBuffer() }).promise
        let t = ''
        for (let p = 1; p <= Math.min(doc.numPages, 40); p++) t += (await (await doc.getPage(p)).getTextContent()).items.map((i) => i.str).join(' ') + '\n'
        if (t.trim().length > 60 * Math.min(doc.numPages, 40)) text += t + '\n'
        else for (let p = 1; p <= Math.min(doc.numPages, 24); p++) {       // PDF scanné ou fait de photos : chaque page devient une image
          const page = await doc.getPage(p), vp = page.getViewport({ scale: 1.6 })
          const cv = h('canvas', { width: vp.width, height: vp.height })
          await page.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise
          images.push(await new Promise((r) => cv.toBlob(r, 'image/jpeg', .85)))
        }
      } else if (/\.(docx|pptx|xlsx|odt|odp|ods)$/.test(name)) text += await readOffice(f, name, images)
      else if (f.type === 'text/html' || /\.html?$/.test(name)) {
        const d = new DOMParser().parseFromString(await f.text(), 'text/html')
        d.querySelectorAll('script,style,svg').forEach((n) => n.remove())
        text += d.body.textContent.replace(/\s+/g, ' ') + '\n'
      } else {
        let t = await f.text()
        if (name.endsWith('.rtf')) t = t.replace(/\\'[0-9a-f]{2}/g, '').replace(/\\[a-z]+-?\d* ?/g, '').replace(/[{}]/g, '')
        const junk = [...t].filter((ch) => { const k = ch.charCodeAt(0); return k < 9 || k === 0xFFFD }).length
        if (junk < t.length / 50) text += t + '\n'       // sinon c'est un fichier binaire illisible
      }
    } catch {}
    if (text.length + images.length === before) skipped.push(f.name)
  }
  return { text, images, skipped }
}
const PROMPT_PAGES = 'Ces images sont des pages d’un cours d’école (photos de cahier, captures d’écran ou pages scannées). Recopie fidèlement tout le texte du cours, dans l’ordre, y compris les titres, définitions, formules et légendes de schémas. Décris en une phrase chaque schéma important. N’ajoute rien d’autre.'

function addPage() {
  const ta = h('textarea', { id: 'cours-texte', placeholder: 'Colle ici le texte de la leçon…', value: draft.text, oninput: (e) => { draft.text = e.target.value } })
  const list = h('ul', { className: 'files' })
  const drawFiles = () => list.replaceChildren(...draft.files.map((f, i) => h('li', {}, f.type.startsWith('image/') ? '🖼️' : '📄', h('span', {}, f.name),
    h('button', { className: 'del', 'aria-label': 'Retirer ' + f.name, onclick: () => { draft.files.splice(i, 1); drawFiles() } }, '✕'))))
  drawFiles()
  const input = h('input', { type: 'file', id: 'cours-fichiers', multiple: true, onchange: (e) => { draft.files.push(...e.target.files); e.target.value = ''; drawFiles() } })
  const classe = h('select', { id: 'classe', onchange: (e) => { save.classe = e.target.value; store() } },
    ['CP', 'CE1', 'CE2', 'CM1', 'CM2', '6e', '5e', '4e', '3e'].map((c) => h('option', { value: c, selected: c === save.classe }, c)))
  const status = h('div', { className: 'status', hidden: true })
  const go = h('button', { className: 'btn', onclick: () => generate(go, status) }, 'Préparer mon cours')
  mount(
    h('div', { className: 'hello' }, h('div', { html: MASCOT() }), h('div', { className: 'bubble' }, h('h2', {}, 'Un nouveau cours ?'), h('p', {}, 'Prends ta leçon en photo : je la transforme en fiches, en quiz et en jeux.'))),
    tabs(),
    h('button', { className: 'back', onclick: () => { tab = 'cours'; home() } }, '‹ Retour à mes cours'),
    !APP.family && h('p', { className: 'kicker', style: 'margin:4px 0 10px' }, `Leçons ajoutées ce mois-ci : ${APP.api && typeof COMPTE !== 'undefined' && COMPTE ? COMPTE.lecons.utilisees : fichesUsed()} / ${FICHES_MAX}`),
    h('label', { className: 'drop' }, 'Ajouter des photos ou des fichiers', h('small', {}, 'Photos du cahier, captures d’écran, PDF, Word, PowerPoint, texte… plusieurs à la fois'), input),
    list,
    h('label', { className: 'field' }, 'Ou colle le texte du cours', ta),
    h('label', { className: 'field' }, 'Ta classe', classe),
    go, status,
    h('p', { style: 'color:var(--dim);font-size:15px' }, 'La préparation prend environ une minute (Google lit ta fiche avec la clé de l’espace parents). Le cours ajouté reste sur cet appareil et apparaît aussitôt dans tous les jeux.'))
  ready.then(() => {
    if (!sampleFn && go.isConnected) {
      go.disabled = true; status.hidden = false; status.classList.add('err')
      status.textContent = 'Pour ajouter un cours ici, mets d’abord ta clé Google dans l’espace parents (« Réglages avancés »). Les cours déjà présents fonctionnent sans ça.'
    }
  })
}

let ctl = null
async function generate(go, status) {
  const say = (t, err) => { status.hidden = false; status.classList.toggle('err', Boolean(err)); status.replaceChildren(...(err ? [t] : [h('div', { className: 'spin' }, '💧'), h('div', {}, t), h('button', { className: 'del', onclick: () => ctl?.abort() }, 'Arrêter')])) }
  await ready
  if (!sampleFn && gemKey()) { sampleFn = gemSample; imgLimits = { maxCount: 8 } }
  if (!sampleFn) return say('Pour ajouter un cours, mets d’abord ta clé Google dans l’espace parents (« Réglages avancés »).', true)
  if (!draft.text.trim() && !draft.files.length) return say('Ajoute d’abord une photo, un fichier ou le texte de ta leçon.', true)
  if (!APP.family && !APP.api && fichesLeft() <= 0) return say(`Tu as ajouté ${FICHES_MAX} leçons ce mois-ci, le maximum de l’abonnement. Le compteur repart à zéro le 1er du mois prochain. Toutes tes leçons déjà ajoutées restent disponibles.`, true)
  go.disabled = true
  ctl = new AbortController()
  try {
    say('Je lis ta leçon…')
    const read = await readFiles(draft.files)
    if (read.skipped.length) { go.disabled = false; return say(`Je n’ai pas réussi à lire : ${read.skipped.join(', ')}. Enregistre ce fichier en PDF ou prends-le en photo, puis réessaie.`, true) }
    let images = read.images, pages = ''
    const max = imgLimits?.maxCount || 0
    if (images.length && !max) { if (!(draft.text + read.text).trim()) throw { code: 'images_unavailable' }; images = [] }
    if (images.length > max) {       // trop de pages pour un seul envoi : Claude les recopie par paquets, puis prépare le cours à partir du texte
      const n = Math.min(images.length, max * 8)
      for (let i = 0; i < n; i += max) {
        say(`Je lis tes pages… (${Math.min(i + max, n)} sur ${n})`)
        pages += (await sampleFn(PROMPT_PAGES, { images: images.slice(i, i + max), signal: ctl.signal })).text + '\n'
      }
      images = []
    }
    read.images = images
    const text = (draft.text + '\n' + read.text + '\n' + pages).trim().slice(0, 60000)
    if (!text && !images.length) throw { code: 'image_rejected' }
    const id = 'c' + Date.now().toString(36)
    say('Je prépare tes fiches et tes quiz… (environ une minute)')
    const raw = await sampleFn.json(promptCours(save.classe, text, read.images.length > 0), { type: 'lecon',
      signal: ctl.signal, images: read.images.length ? read.images : undefined,
      onText: ({ text: t }) => say(`J’écris tes fiches et tes quiz… ${'✏️'.repeat(1 + Math.floor(t.length / 1500) % 5)}`),
    })
    const course = normCourse(raw, id)
    if (course) fichesCount()
    if (!course) throw { code: 'invalid_json' }
    try {       // le quiz final à variantes ; s'il échoue, le quiz final pioche dans les questions des étapes
      say('Je prépare ton quiz final…')
      course.final = normFinal(await sampleFn.json(promptFinal(save.classe, digestOf(course)), { signal: ctl.signal }), id)
    } catch (e) { if (e?.code === 'cancelled') throw e }
    confetti(30); beep([523, 659, 784, 1047])
    preview(course)
  } catch (e) {
    say(ERR[e?.code] || 'Un problème est survenu pendant la préparation. Réessaie dans un instant.', true)
  } finally { go.disabled = false }
}

// Le cours est prêt : on le mémorise ou on le jette.
function preview(c) {
  const nq = levelQs(c).length + c.final.reduce((n, q) => n + 1 + q.alt.length, 0)
  const note = h('p', { className: 'center', style: 'color:var(--no);font-weight:900', hidden: true })
  const keep = h('button', { className: 'btn', onclick: async () => {
    keep.disabled = true; keep.textContent = 'Je mémorise…'
    if (await keepCourse(c)) { draft.text = ''; draft.files = []; rangerCours(c, (m) => afterKeep(c, m)) }
    else { custom = custom.filter((x) => x !== c); keep.disabled = false; keep.textContent = 'Mémoriser ce cours'; note.hidden = false; note.textContent = 'Plus de place pour mémoriser ce cours. Supprime un ancien cours puis réessaie.' }
  } }, 'Mémoriser ce cours')
  mount(
    h('div', { className: 'card center' },
      h('div', { className: 'big' }, c.e), h('h2', {}, 'Ton cours est prêt !'), h('h1', {}, c.t), h('p', { style: 'color:var(--dim)' }, c.sub),
      h('p', {}, `${c.levels.length} étape${c.levels.length > 1 ? 's' : ''} · ${c.levels.reduce((n, l) => n + l.cards.length, 0)} fiches · ${nq} questions`)),
    h('div', { className: 'mission' }, c.levels.map((l) => h('div', { className: 'lvl' }, h('span', { className: 'em' }, l.e), h('span', { className: 'tt' }, l.t, h('small', {}, l.s))))),
    keep, note,
    h('button', { className: 'btn ghost', onclick: () => home() }, 'Ne pas le garder'),
    h('p', { className: 'center', style: 'color:var(--dim);font-size:15px' }, '« Ne pas le garder » te ramène à ta leçon : tu pourras relancer la préparation.'))
}

// « Faire inventer de nouvelles questions » : Claude réécrit tout le quiz final du cours.
async function renewFinal(c, btn) {
  btn.disabled = true; btn.textContent = '💧 J’invente de nouvelles questions… (environ une minute)'
  try {
    const avoid = (c.final || []).slice(0, 12).map((q) => q.q).join(' | ').slice(0, 1500)
    const fresh = normFinal(await sampleFn.json(promptFinal(c === BUILTIN_C ? '6e' : save.classe, digestOf(c), avoid), { cache: false }), c.id + Date.now().toString(36))
    if (fresh.length < 8) throw { code: 'invalid_json' }
    c.final = fresh
    if (c !== BUILTIN_C) keepCourse(c)
    startExam(c)
  } catch (e) {
    btn.disabled = false; btn.textContent = ERR[e?.code] || 'Ça n’a pas marché. Touche pour réessayer.'
  }
}


// ═════════ Plafond : 30 leçons ajoutées par mois et par famille (tous les enfants ensemble) ═════════
const FICHES_MAX = 30
const fichesKey = () => { const d = new Date(); return `${APP.id}-fiches-${d.getFullYear()}-${d.getMonth() + 1}` }
const fichesUsed = () => { try { return +localStorage.getItem(fichesKey()) || 0 } catch { return 0 } }
const fichesLeft = () => Math.max(0, FICHES_MAX - fichesUsed())
function fichesCount() { try { localStorage.setItem(fichesKey(), String(fichesUsed() + 1)) } catch {} }
// ═════════ Profils enfants (jusqu'à 3 par famille) et premier lancement ═════════
const CLASSES = ['CP', 'CE1', 'CE2', 'CM1', 'CM2', '6e', '5e', '4e', '3e']
const PCOLORS = ['#3b30f0', '#ff3ea5', '#19b36b', '#ff8a1c', '#8b5cf6', '#2fb4ff']
const MAX_KIDS = 3
const profils = () => PROFILES || []
const setProfils = (list) => { try { localStorage.setItem(APP.id + '-profils', JSON.stringify(list)) } catch {} }
const profileColor = () => profils().find((p) => p.id === PROFILE_ID)?.color || ''
function useProfile(id) { try { localStorage.setItem(APP.id + '-profil', id); sessionStorage.setItem(APP.id + '-choisi', '1') } catch {} if (id === PROFILE_ID && PROFILES) home(); else location.reload() }
function addProfile(kid, list) {
  const id = list.length ? 'p' + Date.now().toString(36) : ''
  const k = APP.key + (id ? '-' + id : '')
  let base = {}; try { base = JSON.parse(localStorage.getItem(k) || '{}') } catch {}
  Object.assign(base, { name: kid.name, classe: kid.classe, genre: kid.genre }); if (kid.pin) base.parent = Object.assign(base.parent || {}, { pin: kid.pin })
  try { localStorage.setItem(k, JSON.stringify(base)) } catch {}
  list.push({ id, name: kid.name, classe: kid.classe, genre: kid.genre, color: kid.color || PCOLORS[list.length % PCOLORS.length] })
  return list
}
const avatarEl = (p, size = 64) => h('span', { className: 'pf-av', style: `background:${p.color};width:${size}px;height:${size}px;font-size:${size * .42}px` }, (p.name || '?').slice(0, 1).toUpperCase())
// « Qui révise aujourd'hui ? »
function whoPage() {
  stopVoice?.()
  const list = profils()
  mount(h('div', { className: 'pf' },
    h('div', { className: 'pf-brand' }, h('span', { className: 'pf-logo' }, 'iz'), h('b', {}, APP.name)),
    h('h1', {}, 'Qui révise aujourd’hui ?'),
    h('div', { className: 'pf-grid' }, list.map((p) => h('button', { className: 'pf-kid' + (p.id === PROFILE_ID ? ' on' : ''), onclick: () => useProfile(p.id) }, avatarEl(p, 76), h('b', {}, p.name), h('small', {}, p.classe))),
      list.length < MAX_KIDS ? h('button', { className: 'pf-kid add', onclick: () => kidForm(() => whoPage()) }, h('span', { className: 'pf-av plus' }, '+'), h('b', {}, 'Ajouter'), h('small', {}, `${MAX_KIDS - list.length} place${MAX_KIDS - list.length > 1 ? 's' : ''}`)) : null)))
}
// Ajouter un enfant
function kidForm(done, first) {
  const kid = { name: '', classe: '6e', genre: 'f', color: PCOLORS[profils().length % PCOLORS.length] }
  const name = h('input', { placeholder: 'Son prénom', maxLength: 20, autocomplete: 'off', oninput: () => { kid.name = name.value.trim(); go.disabled = !kid.name } })
  const chips = (arr, key, lab) => h('div', { className: 'pf-chips' }, arr.map((v) => h('button', { className: 'chip' + (kid[key] === (Array.isArray(v) ? v[0] : v) ? ' on' : ''), onclick: (e) => { kid[key] = Array.isArray(v) ? v[0] : v; e.currentTarget.parentNode.querySelectorAll('.chip').forEach((c) => c.classList.remove('on')); e.currentTarget.classList.add('on') } }, lab ? lab(v) : v)))
  const go = h('button', { className: 'btn', disabled: true, onclick: () => { if (!kid.name) return; setProfils(addProfile(kid, profils().slice())); if (APP.api) syncAll(); if (PROFILES) { PROFILES.length = 0; PROFILES.push(...JSON.parse(localStorage.getItem(APP.id + '-profils'))) } done(kid) } }, first ? 'Continuer' : 'Ajouter cet enfant')
  mount(h('div', { className: 'pf' },
    !first && h('button', { className: 'back', onclick: () => whoPage() }, '‹ Retour'),
    h('p', { className: 'kicker' }, first ? 'Étape 1 sur 2' : 'Nouvel enfant'), h('h1', {}, 'Qui va réviser ?'),
    h('div', { className: 'card' },
      h('label', { className: 'field' }, 'Prénom', name),
      h('p', { className: 'pf-lab' }, 'Classe'), chips(CLASSES, 'classe'),
      h('p', { className: 'pf-lab' }, 'L’appli lui parle comme à…'), chips([['f', 'une fille'], ['g', 'un garçon']], 'genre', (v) => v[1]),
      h('p', { className: 'pf-lab' }, 'Sa couleur'), h('div', { className: 'pf-chips' }, PCOLORS.map((c) => h('button', { className: 'pf-col' + (kid.color === c ? ' on' : ''), style: `background:${c}`, 'aria-label': 'Couleur', onclick: (e) => { kid.color = c; e.currentTarget.parentNode.querySelectorAll('.pf-col').forEach((x) => x.classList.remove('on')); e.currentTarget.classList.add('on') } })))),
    go))
  setTimeout(() => name.focus(), 50)
}
// Premier lancement (version commerciale) : bienvenue → enfant → code parents
function welcomePage() {
  mount(h('div', { className: 'pf pf-welcome' },
    h('div', { className: 'pf-brand' }, h('span', { className: 'pf-logo' }, 'iz'), h('b', {}, APP.name)),
    h('img', { className: 'pf-hero', src: 'gu/squishy.jpg', alt: '' }),
    h('h1', {}, 'La leçon de ton enfant devient un jeu.'),
    h('ul', { className: 'pf-steps' },
      h('li', {}, h('b', {}, '1'), h('span', {}, 'Tu prends sa leçon en photo.')),
      h('li', {}, h('b', {}, '2'), h('span', {}, 'L’appli en fait un cours clair, lu à voix haute.')),
      h('li', {}, h('b', {}, '3'), h('span', {}, 'Il révise en jouant, et tu suis ses progrès.'))),
    h('button', { className: 'btn', onclick: () => APP.api ? authPage('inscription') : kidForm(() => pinStep(), true) }, 'Commencer gratuitement'),
    APP.api && h('button', { className: 'btn ghost', onclick: () => authPage('connexion') }, 'J’ai déjà un compte'),
    h('p', { className: 'pf-small' }, '7 jours gratuits · Jusqu’à 3 enfants · Sans engagement'),
    !APP.family && h('p', { className: 'pf-small', html: 'En continuant, tu acceptes les <a href="../cgv.html">conditions</a> et la <a href="../confidentialite.html">politique de confidentialité</a>.' })))
}
function pinStep() {
  let code = ''
  const dots = h('div', { className: 'pf-dots' }), msg = h('p', { className: 'pf-small' }, 'Ce code protège l’espace parents (réglages, récompenses, suivi). Ne le donne pas à ton enfant.')
  const draw = () => dots.replaceChildren(...[0, 1, 2, 3].map((i) => h('i', { className: i < code.length ? 'on' : '' })))
  const finish = async () => { const list = profils().length ? profils() : JSON.parse(localStorage.getItem(APP.id + '-profils') || '[]')
    for (const p of list) { const k = APP.key + (p.id ? '-' + p.id : ''); try { const o = JSON.parse(localStorage.getItem(k) || '{}'); o.parent = Object.assign(o.parent || {}, { pin: code }); localStorage.setItem(k, JSON.stringify(o)) } catch {} }
    try { localStorage.setItem(APP.id + '-pin', code) } catch {} if (APP.api) await syncAll(); useProfile(list[0]?.id || '') }
  const key = (d) => { if (d === '⌫') code = code.slice(0, -1); else if (code.length < 4) code += d; draw(); if (code.length === 4) setTimeout(finish, 250) }
  mount(h('div', { className: 'pf' }, h('p', { className: 'kicker' }, 'Étape 2 sur 2'), h('h1', {}, 'Choisis ton code parents'), dots, msg,
    h('div', { className: 'pf-pad' }, ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map((d) => d ? h('button', { onclick: () => key(d) }, d) : h('span')))))
  draw()
}
