// Izi School : l'accueil (cartes de leçons rangées par matière), le choix « matière puis leçon » des jeux,
// le rangement automatique des leçons ajoutées, la barre du bas, et le démarrage de l'appli.

Object.assign(IC, {
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="3"/><path d="M8 11V8a4 4 0 018 0v3"/>',
  pad: '<rect x="2" y="7" width="20" height="11" rx="5.5"/><path d="M7 10.5v4M5 12.5h4"/><circle cx="15.5" cy="11.5" r=".6"/><circle cx="17.5" cy="13.5" r=".6"/>',
  left: '<path d="M15 5l-7 7 7 7"/>', right: '<path d="M9 5l7 7-7 7"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  redo: '<path d="M20 12a8 8 0 11-3-6.2"/><path d="M20 4v5h-5"/>',
})

// ═════════ Les matières ═════════
const MATS = [
  { id: 'maths', label: 'Maths', icon: '½', color: '#ffb03a', bg: '#3a2a1d', card: ['#ff8a3d', '#d9306f'], keys: ['math', 'fraction', 'nombre', 'calcul', 'géométr', 'geometr', 'addition', 'soustraction', 'multipli', 'division', 'angle', 'périmètre', 'perimetre', 'aire', 'décima', 'decima', 'triangle', 'cercle', 'quadrilat', 'polygone', 'proportion', 'équation', 'symétrie', 'pourcentage'] },
  { id: 'francais', label: 'Français', icon: 'Aa', color: '#6fd3ff', bg: '#1a2a40', card: ['#2fb4ff', '#1f4fd1'], keys: ['français', 'francais', 'conjug', 'verbe', 'passé simple', 'passé composé', 'présent', 'imparfait', 'futur', 'grammaire', 'orthographe', 'accord', 'adjectif', 'dictée', 'lecture', 'poésie', 'phrase', 'vocabulaire', 'homophone', 'complément'] },
  { id: 'anglais', label: 'Anglais', icon: 'En', color: '#d7a8ff', bg: '#2e1d40', card: ['#a66cff', '#6a2bd1'], keys: ['anglais', 'english', 'irregular'] },
  { id: 'histgeo', label: 'Histoire-Géo', icon: 'HG', color: '#ffd36b', bg: '#3a3418', card: ['#ffc23f', '#c2700a'], keys: ['histoire', 'géographie', 'geographie', 'antiquité', 'rome', 'égypt', 'moyen âge', 'moyen-âge', 'révolution', 'empire', 'continent', 'paysage', 'préhistoire'] },
  { id: 'svt', label: 'SVT', icon: '✿', color: '#5fe39b', bg: '#16352a', card: ['#2fcf7f', '#127a5a'], keys: ['svt', 'vie et de la terre', 'ténébrion', 'tenebrion', 'animal', 'animaux', 'plante', 'végétal', 'corps humain', 'cellule', 'respiration', 'digestion', 'vivant', 'insecte', 'volcan', 'séisme', 'roche', 'écosystème', 'graine'] },
  { id: 'physique', label: 'Physique-Chimie', icon: 'PC', color: '#8ee8ff', bg: '#15313a', card: ['#36d6e7', '#0f7f9a'], keys: ['physique', 'chimie', 'mélange', 'électri', 'énergie', 'états de la matière', 'la matière'] },
  { id: 'techno', label: 'Techno', icon: 'Te', color: '#ffb7d5', bg: '#3d1a2b', card: ['#ff7bb8', '#c2185b'], keys: ['technologie', 'techno', 'objet technique'] },
  { id: 'espagnol', label: 'Espagnol', icon: 'Es', color: '#ffcf9e', bg: '#3a2516', card: ['#ff9d4d', '#c2410c'], keys: ['espagnol', 'español'] },
  { id: 'allemand', label: 'Allemand', icon: 'De', color: '#e0e0e0', bg: '#2a2a2a', card: ['#9aa5b1', '#4b5563'], keys: ['allemand', 'deutsch'] },
  { id: 'emc', label: 'EMC', icon: 'Ec', color: '#b6c7ff', bg: '#1d2440', card: ['#7c93ff', '#3949ab'], keys: ['emc', 'morale et civique', 'citoyen'] },
]
const CUSTOM_COLS = [['#ffe08a', '#3a3418', ['#ffcf3f', '#d98a00']], ['#ff9ec7', '#3d1a2b', ['#ff7bb8', '#c2185b']], ['#8ee8ff', '#15313a', ['#36d6e7', '#0f7f9a']], ['#c6ff8a', '#26361a', ['#8bd346', '#3f7f12']]]
const OTHER = { id: 'autre', label: 'Autres', icon: '•••', color: '#cfe9e4', bg: '#22343a', card: ['#5f8f89', '#2b4a4f'], keys: [] }
const lsGet = (k, d) => { try { return JSON.parse(localStorage.getItem(APP.id + k) || 'null') ?? d } catch { return d } }
const lsSet = (k, v) => { try { localStorage.setItem(APP.id + k, JSON.stringify(v)) } catch {} }
const customMats = () => lsGet('-matieres', [])
const allMats = () => [...MATS, ...customMats()]
const matById = (id) => allMats().find((m) => m.id === id) || (id === 'autre' ? OTHER : null)
const norm = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
// Trouver la matière d'une leçon : d'abord le choix déjà fait, puis la matière écrite par l'IA, puis les mots du cours
function guessMat(c) {
  const head = norm((c.sub || '').split('·')[0])
  const all = allMats()
  const byLabel = all.find((m) => head && (head.includes(norm(m.label)) || norm(m.label).includes(head.trim())))
  if (byLabel) return byLabel
  const byHead = all.find((m) => (m.keys || []).some((k) => head.includes(norm(k))))
  if (byHead) return byHead
  const txt = norm([c.t, ...(c.levels || []).map((l) => l.t)].join(' '))
  return all.find((m) => (m.keys || []).some((k) => txt.includes(norm(k)))) || null
}
const matOf = (c) => matById(lsGet('-matcours', {})[c.id]) || guessMat(c) || OTHER
function setMat(c, id) { const map = lsGet('-matcours', {}); map[c.id] = id; lsSet('-matcours', map); c.mat = id; if (typeof pushProgress === 'function') pushProgress() }
function newMat(label) {
  label = label.trim().replace(/\s+/g, ' '); if (!label) return null
  label = label[0].toUpperCase() + label.slice(1)
  const ex = allMats().find((m) => norm(m.label) === norm(label)); if (ex) return ex
  const list = customMats(), col = CUSTOM_COLS[list.length % CUSTOM_COLS.length]
  const m = { id: 'm' + Date.now().toString(36), label, icon: label.slice(0, 2), color: col[0], bg: col[1], card: col[2], keys: [norm(label)] }
  list.push(m); lsSet('-matieres', list); return m
}
// la photo d'une leçon : la première photo de son cours, sinon son titre
const photoQ = (c) => { for (const l of c.levels || []) for (const sc of (lessonOf(c, l)?.cours || [])) if (sc.p) return sc.p; return c.t }
const lessonsOf = (matId) => courses().filter((c) => matOf(c).id === matId)
const usedMats = () => { const ids = new Set(courses().map((c) => matOf(c).id)); return [...allMats(), OTHER].filter((m) => ids.has(m.id)) }

// Où en est une leçon
function cardInfo(c) {
  const st = save.stars[c.id] || {}, n = c.levels.length, done = c.levels.filter((l) => st[l.id]).length
  const stars = Math.round(starsOf(c) / Math.max(1, n * 3) * 3)
  const next = c.levels.find((l) => !st[l.id])
  const status = passed(c) ? `Quiz final réussi · ${save.best[c.id]} %` : !next ? 'Étapes finies · le quiz final t’attend' : done ? `Étape ${done + 1} sur ${n} · ${next.t}` : 'Pas encore commencée'
  return { pct: Math.round(done / Math.max(1, n) * 100), stars, next, status, cta: !next ? 'Rejouer cette carte' : done ? 'Continuer' : 'Commencer' }
}

// ═════════ Morceaux communs ═════════
const icoEl = (n, s = 18, sw = 2.4) => h('span', { className: 'iz-ic', html: icon(n, s, sw) })
function navBar(cur) {
  const it = (key, label, ic, go) => h('button', { className: 'iz-nav-it' + (cur === key ? ' on' : ''), onclick: go }, icoEl(ic, 17), label)
  return h('nav', { className: 'iz-nav', 'aria-label': 'Menu' },
    it('home', 'Accueil', 'home', () => { tab = 'cours'; home() }),
    h('button', { className: 'iz-plus' + (cur === 'ajout' ? ' on' : ''), 'aria-label': 'Ajouter une leçon', onclick: () => { tab = 'ajout'; home() } }, icoEl('plus', 22, 3)),
    it('jeux', 'Jeux', 'pad', () => universePage()))
}
function ringBtn(m, on, onclick, extra) {
  const ls = lessonsOf(m.id), pct = ls.length ? Math.round(ls.reduce((a, c) => a + cardInfo(c).pct, 0) / ls.length) : 0
  return h('button', { className: 'iz-ring' + (on ? ' on' : ''), 'aria-pressed': String(on), onclick },
    h('span', { className: 'iz-ring-c', style: `--c:${m.color};background:conic-gradient(${m.color} ${pct}%, rgba(255,255,255,.12) 0)` },
      h('span', { className: 'iz-ring-in' }, m.icon),
      extra !== false && h('span', { className: 'iz-ring-n', style: `border-color:${m.color}` }, String(ls.length))),
    h('span', { className: 'iz-ring-l' }, m.label))
}
function izToast(t) { document.querySelector('.iz-toast')?.remove(); const el = h('div', { className: 'iz-toast', role: 'status' }, icoEl('star', 18), h('span', {}, t)); document.body.append(el); setTimeout(() => el.remove(), 3800) }

// ═════════ L'accueil ═════════
let homeSel = null, homeIdx = 0
function home() {
  closeSheet(); document.getElementById('izsheet')?.remove(); stopVoice?.()
  if (tab === 'ajout') return addPage()
  if (tab === 'notes') return notesPage()
  if (tab === 'defis') return defisPage()
  const mats = usedMats()
  if (!mats.find((m) => m.id === homeSel)) { const cur = courses().find((c) => cardInfo(c).next); homeSel = (cur ? matOf(cur) : mats[0])?.id || null; homeIdx = cur ? Math.max(0, lessonsOf(homeSel).indexOf(cur)) : 0 }
  const m = matById(homeSel) || mats[0], list = m ? lessonsOf(m.id) : []
  homeIdx = list.length ? (homeIdx + list.length) % list.length : 0
  const c = list[homeIdx], info = c && cardInfo(c), n = due().length
  const col = profileColor() || '#ffe08a'
  const go = (d) => { homeIdx += d; home() }
  let x0 = null
  const deck = h('div', { className: 'iz-deck', onpointerdown: (e) => { x0 = e.clientX }, onpointerup: (e) => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40 && list.length > 1) go(dx < 0 ? 1 : -1) } },
    h('div', { className: 'iz-deck-hd' }, h('span', {}, 'MES CARTES · ' + (m ? m.label.toUpperCase() : '')), list.length ? h('b', {}, `${homeIdx + 1} / ${list.length}`) : null),
    c ? h('div', { className: 'iz-stack' },
      list.length > 1 && h('div', { className: 'iz-back r', style: `background:linear-gradient(160deg,${m.card[0]},${m.card[1]})` }, h('span', { className: 'iz-card-ph', 'data-img': photoQ(list[(homeIdx + 1) % list.length]) }), h('span', {}, list[(homeIdx + 1) % list.length].t)),
      list.length > 2 && h('div', { className: 'iz-back l', style: `background:linear-gradient(160deg,${m.card[0]},${m.card[1]})` }, h('span', { className: 'iz-card-ph', 'data-img': photoQ(list[(homeIdx - 1 + list.length) % list.length]) }), h('span', {}, list[(homeIdx - 1 + list.length) % list.length].t)),
      h('button', { className: 'iz-card', style: `background:linear-gradient(160deg,${m.card[0]},${m.card[1]})`, onclick: () => coursePage(c), 'aria-label': 'Ouvrir ' + c.t },
        h('span', { className: 'iz-card-ph', 'data-img': photoQ(c) }),
        h('span', { className: 'iz-card-n' }, 'N° ' + (homeIdx + 1)),
        h('span', { className: 'iz-card-k' }, `${c.levels.length} étape${c.levels.length > 1 ? 's' : ''}`),
        h('span', { className: 'iz-card-art' }, h('i', {}, m.icon)),
        h('span', { className: 'iz-card-foot' },
          h('span', { className: 'iz-stars' }, [0, 1, 2].map((i) => h('span', { className: i < info.stars ? 'on' : '', html: icon('star', 16, 0) }))),
          h('b', {}, c.t), h('small', {}, info.status), h('span', { className: 'iz-bar' }, h('i', { style: `width:${info.pct}%` }))))) : null,
    c && h('div', { className: 'iz-arrows' },
      h('button', { className: 'iz-arr', 'aria-label': 'Leçon précédente', onclick: () => go(-1) }, icoEl('left', 18, 2.8)),
      h('div', { className: 'iz-dots' }, list.map((_, i) => h('i', { className: i === homeIdx ? 'on' : '' }))),
      h('button', { className: 'iz-arr', 'aria-label': 'Leçon suivante', onclick: () => go(1) }, icoEl('right', 18, 2.8))),
    c ? h('button', { className: 'iz-cta', onclick: () => info.next ? startLevel(c, info.next) : coursePage(c) }, icoEl('play', 16, 0), info.cta)
      : h('div', { className: 'iz-empty' }, h('div', { className: 'iz-q' }, '?'), h('b', {}, 'Pas encore de leçon'), h('p', {}, 'Prends ta leçon en photo : elle devient ta première carte.'),
        h('button', { className: 'iz-cta', onclick: () => { tab = 'ajout'; home() } }, icoEl('camera', 18), 'Ajouter une leçon')))
  mount(h('div', { className: 'iz' },
    typeof accountBanner === 'function' ? accountBanner() : null,
    h('header', { className: 'hd iz-hd' },
      h('button', { className: 'iz-av', style: `background:${col}`, 'aria-label': 'Changer d’enfant', onclick: () => whoPage() }, (save.name || '?').slice(0, 1).toUpperCase()),
      h('div', { className: 'iz-hi' }, h('b', {}, save.name ? `Salut ${save.name}` : 'Salut !'),
        h('span', { className: 'iz-lv' }, h('small', {}, `NIV. ${guLevel()}`), h('span', {}, h('i', { style: `width:${guXpIn() / 1.2}%` })))),
      h('button', { className: 'iz-pill fire', onclick: () => { tab = 'defis'; home() }, 'aria-label': `${save.streak} jours de suite` }, icoEl('flame', 14, 0), String(save.streak || 0)),
      h('button', { className: 'iz-pill wat', onclick: () => { tab = 'defis'; home() }, 'aria-label': `${RW().coins} gouttes` }, icoEl('drop', 14, 0), String(RW().coins)),
      h('button', { className: 'iz-lock', 'aria-label': 'Espace parents', onclick: () => parentGate() }, icoEl('lock', 16, 2.4))),
    h('div', { className: 'iz-rings' }, mats.map((x) => ringBtn(x, x.id === m?.id, () => { homeSel = x.id; homeIdx = 0; home() })),
      h('button', { className: 'iz-ring add', onclick: () => { tab = 'ajout'; home() } }, h('span', { className: 'iz-ring-c' }, '+'), h('span', { className: 'iz-ring-l' }, 'Leçon'))),
    h('button', { className: 'iz-allgames', onclick: () => universePage() }, h('span', { className: 'iz-allgames-imgs' }, GU_GAMES.map((g) => h('img', { src: g.img, alt: '' }))), h('span', { className: 'iz-allgames-t' }, h('b', {}, `Mes ${GU_GAMES.length} jeux`), h('small', {}, 'Tous les jeux au même endroit, avec tes leçons')), icoEl('right', 20, 2.8)),
    deck,
    n > 0 && h('button', { className: 'iz-row', onclick: () => run({ title: 'Révision du jour', qs: shuffle(due()).slice(0, 10) }) }, icoEl('brain', 22), h('span', {}, h('b', {}, 'Révision du jour'), h('small', {}, `${Math.min(n, 10)} questions à revoir · 3 min`))),
    h('button', { className: 'iz-row', onclick: () => { tab = 'notes'; home() } }, icoEl('star', 22), h('span', {}, h('b', {}, 'Mes notes'), h('small', {}, 'Ma moyenne et mon bulletin'))),
    settingsBox(),
    navBar('home')))
  window.__izHome = true
}

function settingsBox() {
  return h('details', { className: 'settings iz-set' }, h('summary', {}, icoEl('gear', 18), ' Réglages'),
    h('div', { className: 'genre', style: 'display:flex;gap:8px;align-items:center;margin:10px 0;flex-wrap:wrap' },
      h('span', { style: 'font-weight:800' }, 'Je suis :'),
      ...[['f', 'une fille'], ['g', 'un garçon']].map(([g, l]) => h('button', { className: 'chip' + (G('f', 'g') === g ? ' on' : ''), onclick: () => { save.genre = g; store(); home(); speak(g === 'g' ? 'Coucou mon grand. Je suis là pour toi.' : 'Coucou ma chérie. Je suis là pour toi.') } }, l))),
    typeof PCOLORS !== 'undefined' && h('div', { style: 'display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:10px 0' }, h('span', { style: 'font-weight:800' }, 'Ma couleur :'),
      ...PCOLORS.map((c) => h('button', { className: 'pf-col' + (profileColor() === c ? ' on' : ''), style: `background:${c}`, 'aria-label': 'Couleur', onclick: () => { const list = profils().map((p) => p.id === PROFILE_ID ? { ...p, color: c } : p); setProfils(list); if (PROFILES) { PROFILES.length = 0; PROFILES.push(...list) } applyKidColor(); pushProgress(); home() } }))),
    save.name && h('button', { className: 'chip', onclick: () => { save.name = ''; store(); nameAsk() } }, 'Changer de prénom'),
    h('button', { className: 'chip', onclick: () => { save.sound = !save.sound; store(); home() } }, save.sound ? 'Sons et voix : activés' : 'Sons et voix : coupés'),
    voicePanel())
}
function nameAsk() {
  const box = h('input', { placeholder: 'Ton prénom', maxLength: 20, autocomplete: 'off' })
  mount(h('div', { className: 'pf' }, h('h1', {}, 'Comment tu t’appelles ?'), h('form', { className: 'name', onsubmit: (e) => { e.preventDefault(); save.name = box.value.trim(); store(); home() } }, box, h('button', {}, 'OK'))))
  setTimeout(() => box.focus(), 50)
}

// ═════════ Ranger une leçon ajoutée dans sa matière ═════════
function rangerCours(c, done) {
  const found = guessMat(c)
  if (found) { setMat(c, found.id); return done(found) }
  const input = h('input', { placeholder: 'ex. Histoire, Musique…', maxLength: 24, autocomplete: 'off' })
  const pickM = (m) => { sheet.remove(); setMat(c, m.id); done(m) }
  const sheet = h('div', { className: 'iz-sheet', id: 'izsheet' }, h('div', { className: 'iz-sheet-in' },
    h('div', { className: 'iz-warn' }, h('b', {}, 'Nous n’avons pas réussi à trouver la matière.'), h('p', {}, `Veuillez la choisir manuellement pour « ${c.t} » :`)),
    h('div', { className: 'iz-chips' }, allMats().map((m) => h('button', { style: `--c:${m.color}`, onclick: () => pickM(m) }, m.label))),
    h('form', { className: 'iz-new', onsubmit: (e) => { e.preventDefault(); const m = newMat(input.value); if (m) pickM(m) } },
      h('label', {}, 'Ou crée une nouvelle matière', input), h('button', { className: 'iz-cta sm' }, 'Créer'))))
  document.body.append(sheet)
}
function matPicker(c, after) {         // changer la matière d'une leçon (depuis la page du cours)
  const input = h('input', { placeholder: 'Nouvelle matière', maxLength: 24, autocomplete: 'off' })
  const cur = matOf(c)
  const pickM = (m) => { sheet.remove(); setMat(c, m.id); after() }
  const sheet = h('div', { className: 'iz-sheet', id: 'izsheet', onclick: (e) => { if (e.target === sheet) sheet.remove() } }, h('div', { className: 'iz-sheet-in' },
    h('b', { className: 'iz-sheet-t' }, 'Dans quelle matière ranger cette leçon ?'),
    h('div', { className: 'iz-chips' }, allMats().map((m) => h('button', { className: m.id === cur.id ? 'on' : '', style: `--c:${m.color}`, onclick: () => pickM(m) }, m.label))),
    h('form', { className: 'iz-new', onsubmit: (e) => { e.preventDefault(); const m = newMat(input.value); if (m) pickM(m) } }, h('label', {}, 'Ou crée une matière', input), h('button', { className: 'iz-cta sm' }, 'Créer'))))
  document.body.append(sheet)
}
function afterKeep(c, m) {             // la leçon est rangée : on l'affiche dans sa matière, avec son numéro
  tab = 'cours'; homeSel = m.id; const list = lessonsOf(m.id); homeIdx = Math.max(0, list.indexOf(c)); home()
  izToast(`« ${c.t} » rangée dans ${m.label} · carte n° ${homeIdx + 1}`)
}

// ═════════ Les jeux : 1. le jeu, 2. la matière, 3. la leçon, puis on joue ═════════
function universePage() {
  stopVoice(); closeSheet?.()
  mount(h('div', { className: 'iz' },
    h('header', { className: 'iz-top' }, h('button', { className: 'iz-back2', 'aria-label': 'Retour à l’accueil', onclick: () => { tab = 'cours'; home() } }, icoEl('left', 18, 2.8)), h('h1', {}, 'Mes jeux'), h('button', { className: 'iz-pill wat', onclick: () => { tab = 'defis'; home() } }, icoEl('drop', 14, 0), String(RW().coins))),
    h('p', { className: 'iz-sub' }, 'Choisis ton jeu, puis ta leçon.'),
    h('div', { className: 'iz-xp' }, h('b', {}, `Niveau ${guLevel()}`), h('span', {}, h('i', { style: `width:${guXpIn() / 1.2}%` })), h('small', {}, `${guXpIn()} / 120 XP`)),
    h('div', { className: 'iz-ggrid' }, GU_GAMES.map((g) => h('button', { className: 'iz-gtile' + (g.soon ? ' soon' : ''), style: `--c:${g.col}`, onclick: () => g.soon ? guToast(`${g.name} arrive bientôt.`) : pickLesson(g) },
      h('span', { className: 'iz-gimg' }, h('img', { src: g.img, alt: '', loading: 'lazy' }), g.soon && h('em', {}, 'Bientôt')),
      h('b', {}, g.name), h('small', {}, g.sub)))),
    navBar('jeux')))
  if (save.sound) speak(['Choisis ton jeu.'])
}
let pickSel = null
function pickLesson(g, sel) {
  stopVoice(); closeSheet?.()
  const decks = guDecks(), errDeck = decks.find((d) => d.err)
  if (!decks.filter((d) => !d.err).length) { mount(h('div', { className: 'iz' }, h('button', { className: 'iz-backbtn', onclick: () => universePage() }, icoEl('left', 18, 2.8)), h('div', { className: 'iz-empty' }, h('b', {}, 'Ajoute d’abord une leçon'), h('p', {}, 'Les jeux utilisent tes vraies leçons.'), h('button', { className: 'iz-cta', onclick: () => { tab = 'ajout'; home() } }, 'Ajouter une leçon')), navBar('jeux'))); return }
  const okFor = (d) => !(g.needCourse && !d.c)
  if (!sel) { const last = decks.find((d) => d.id === GU().deck && okFor(d)); sel = last ? (last.err ? { err: true } : { mat: matOf(last.c).id, id: last.id }) : null }
  const mats = usedMats()
  const matId = sel?.mat && mats.find((m) => m.id === sel.mat) ? sel.mat : (mats[0]?.id)
  const list = lessonsOf(matId).filter((c) => decks.find((d) => d.id === c.id))
  const chosenId = sel?.err ? 'err' : (list.find((c) => c.id === sel?.id) || list.find((c) => cardInfo(c).next) || list[0])?.id
  const chosen = decks.find((d) => d.id === chosenId)
  const m = matById(matId)
  const summary = chosen ? (chosen.err ? `Tu vas rejouer tes erreurs (${chosen.qs.length})` : `Tu vas jouer avec : ${m.label} · N° ${list.findIndex((c) => c.id === chosen.id) + 1} ${chosen.t}`) : `Pas encore de leçon en ${m?.label || 'cette matière'}`
  mount(h('div', { className: 'iz iz-pick' },
    h('div', { className: 'iz-banner' }, h('img', { src: g.img, alt: '' }), h('button', { className: 'iz-backbtn', 'aria-label': 'Retour aux jeux', onclick: () => universePage() }, icoEl('left', 18, 2.8)), h('b', {}, g.name)),
    h('p', { className: 'iz-step' }, h('i', {}, '1'), 'Choisis ta matière'),
    h('div', { className: 'iz-rings' }, mats.map((x) => ringBtn(x, !chosen?.err && x.id === matId, () => pickLesson(g, { mat: x.id }), false))),
    h('p', { className: 'iz-step' }, h('i', {}, '2'), 'Choisis ta leçon'),
    h('div', { className: 'iz-list' }, list.map((c, i) => { const on = chosen && !chosen.err && c.id === chosen.id
      return h('button', { className: 'iz-li' + (on ? ' on' : ''), 'aria-pressed': String(on), onclick: () => pickLesson(g, { mat: matId, id: c.id }) },
        h('span', { className: 'iz-li-ph', 'data-img': photoQ(c) }),
        h('span', { className: 'iz-li-n', style: on ? `background:${m.color};color:#0c1a22` : '' }, 'N° ' + (i + 1)),
        h('span', { className: 'iz-li-t' }, h('b', {}, c.t), h('small', {}, cardInfo(c).status)), h('span', { className: 'iz-tick' }, icoEl('check', 14, 3.2))) }),
      !list.length && h('p', { className: 'iz-sub' }, 'Aucune leçon dans cette matière.'),
      errDeck && !g.needCourse && h('button', { className: 'iz-li err' + (chosen?.err ? ' on' : ''), onclick: () => pickLesson(g, { err: true }) },
        h('span', { className: 'iz-li-n' }, icoEl('redo', 16, 2.6)), h('span', { className: 'iz-li-t' }, h('b', {}, 'Mes erreurs à revoir'), h('small', {}, `${errDeck.qs.length} questions ratées, toutes matières`)))),
    h('div', { className: 'iz-go' }, h('p', {}, summary),
      h('button', { className: 'iz-cta', disabled: !chosen, onclick: () => { GU().deck = chosen.id; store(); g.open(chosen) } }, icoEl('play', 16, 0), 'Jouer'))))
}

// ═════════ Démarrage ═════════
;(() => {
  applyKidColor()
  if (APP.api && !jeton()) return welcomePage()
  if (APP.api) refreshCompte().then(() => { if (document.querySelector('.hd') && !document.querySelector('.pay-banner') && accountBanner()) home() })
  if (!PROFILES) {
    if (APP.family) setProfils([{ id: '', name: save.name || 'Mon enfant', classe: save.classe || '6e', genre: save.genre || 'f', color: PCOLORS[1] }])
    else return welcomePage()
  }
  let chosen = false; try { chosen = !!sessionStorage.getItem(APP.id + '-choisi') } catch {}
  if (profils().length > 1 && !chosen) whoPage(); else if (!save.name) nameAsk(); else home()
})()
