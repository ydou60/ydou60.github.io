// ═════════ Les 3 autres jeux au niveau d'Izi Monsters ═════════
// Un repaire pour chaque jeu (personnage, carte des niveaux avec étoiles, boutique, collection),
// et UNE seule bourse de pièces partagée par tous les jeux : on gagne partout, on dépense partout.

const izCoins = () => IM().coins || 0
const izPay = (n) => { const s = IM(); if ((s.coins || 0) < n) return false; s.coins -= n; store(); return true }
const izGain = (n) => { IM().coins = (IM().coins || 0) + n; store(); return n }
const izTab = {}
const izStars = (n) => '★'.repeat(n) + '☆'.repeat(3 - n)
const izStarsOf = (first, total) => first === total ? 3 : first >= total * .75 ? 2 : 1
const izGainCard = (coins, line) => h('div', { className: 'iz-gain' }, h('b', {}, `🪙 +${coins} pièces`), line && h('small', {}, line), h('small', {}, `Ta bourse : ${izCoins()} pièces, pour tous les jeux`))

// Le repaire commun : en-tête, personnage, barre de progression, leçon, onglets
function izHub(o) {
  stopVoice(); closeSheet?.(); document.getElementById('gm')?.remove(); document.body.classList.remove('gm-on')
  const tab = izTab[o.id] || o.tabs[0][0], cur = o.tabs.find((t) => t[0] === tab) || o.tabs[0]
  mount(h('div', { className: 'iz im izh', style: `--h1:${o.bg[0]};--h2:${o.bg[1]};--acc:${o.acc}` },
    h('header', { className: 'im-top' }, h('button', { className: 'iz-back2', 'aria-label': 'Retour aux jeux', onclick: () => { o.leave?.(); universePage() } }, icoEl('left', 18, 2.8)), h('h1', {}, o.title), h('span', { className: 'im-coins' }, '🪙 ', h('b', {}, String(izCoins())))),
    h('div', { className: 'im-hero' }, h('div', { className: 'im-glow', style: `--c:${o.acc}` }), o.pet,
      h('div', { className: 'im-id' }, h('b', {}, o.name), h('small', {}, o.line),
        h('div', { className: 'im-xp' }, h('i', { style: `width:${Math.max(4, Math.min(100, o.pct))}%;background:${o.acc}` })), h('small', {}, o.xpText))),
    o.deck && h('p', { className: 'im-lesson' }, '📘 ', h('b', {}, o.deck.t), ' · ', h('button', { onclick: () => { o.leave?.(); pickLesson(gmGame(o.id)) } }, 'changer')),
    h('div', { className: 'im-tabs' }, o.tabs.map(([k, l]) => h('button', { className: tab === k ? 'on' : '', onclick: () => { izTab[o.id] = k; o.leave?.(); o.again() } }, l))),
    cur[2]()))
}
const izWorld = ({ art, kicker, name, stars, open, lockMsg, bg, onPlay, done }) => h('button', { className: 'im-world' + (open ? '' : ' lock'), style: `--a:${bg[0]};--b:${bg[1]}`, onclick: () => open ? onPlay() : guToast(lockMsg) },
  h('span', { className: 'im-wboss', html: art }), h('span', { className: 'im-wt' }, h('small', {}, kicker), h('b', {}, open ? name : '???'), h('em', {}, open ? izStars(stars) + (done ? '  ✓' : '') : '🔒 Verrouillé')),
  open && h('span', { className: 'im-wgo' }, icoEl('play', 16, 0)))
const izItem = ({ art, name, small, on, poor, onClick, shadow }) => h('button', { className: 'im-item' + (on ? ' on' : '') + (poor ? ' poor' : ''), onclick: onClick },
  typeof art === 'string' ? h('span', { className: 'im-ipic' + (shadow ? ' shadow' : ''), html: art }) : h('span', { className: 'im-ipic' + (shadow ? ' shadow' : '') }, art), h('b', {}, name), h('small', {}, small))
// acheter ou équiper : un seul geste pour l'enfant
function izBuy(price, name, ok) {
  if (izCoins() < price) return guToast(`Il te manque ${price - izCoins()} pièces. Gagne des parties !`)
  izPay(price); confetti(30); gmSfx('good'); if (save.sound) speak([`Super ! ${name} est à toi.`]); ok()
}

// ═════════════════ 1. ACADEMY QUEST · l'Académie ═════════════════
RPG_CH.splice(3, 0,
  { t: 'Les sommets du vent', bg: ['#3a7bd5', '#0e2454'], foes: [['Bourrasque', '#bfe9ff', '#3a8fe0'], ['Aigle Moqueur', '#ffd36b', '#c2700a'], ['Yéti Distrait', '#f2fbff', '#7c93ff']], boss: ['Le Géant des Nuages', '#e3f2fd', '#5c6bc0'],
    intro: 'Sur les sommets, le vent emporte les leçons mal apprises. Accroche-toi à ce que tu sais !', win: 'Le vent se calme, les nuages s’écartent. Au loin brille une tour pleine d’étoiles.' },
  { t: 'La tour des étoiles', bg: ['#2a1b6e', '#080420'], foes: [['Comète Pressée', '#ffe08a', '#ff8a1c'], ['Astro-Chat', '#c79bff', '#5b21b6'], ['Robot Rouillé', '#9aa5b1', '#374151']], boss: ['L’Horloge du Temps Perdu', '#ffd60a', '#8a5a00'],
    intro: 'Dans la tour, chaque seconde compte. Réponds vite et juste pour faire tomber l’Horloge du Temps Perdu.', win: 'L’Horloge s’arrête ! Il ne reste qu’un ennemi : le Roi Oubli, dans son château.' })
RPG_CH[2].win = 'Le doute s’est dissipé. Le chemin monte maintenant vers les sommets du vent.'
const AQ_ROBES = [['bleu', 'Robe d’apprenti', '#3b30f0', 0], ['rouge', 'Robe de feu', '#e53935', 120], ['vert', 'Robe de la forêt', '#19a95c', 120], ['rose', 'Robe des fées', '#ff3d9a', 180], ['noir', 'Robe de l’ombre', '#1c1240', 260], ['or', 'Robe royale', '#d4a20a', 500]]
const AQ_PETS = [['hibou', 'Hibou savant', 200], ['dragon', 'Bébé dragon', 350], ['fee', 'Petite fée', 450], ['chat', 'Chat-sorcier', 600]]
function aqPetSvg(id) {
  const P = {
    hibou: '<ellipse cx="40" cy="46" rx="24" ry="26" fill="#8a5a2b"/><ellipse cx="40" cy="52" rx="15" ry="16" fill="#e8c9a0"/><circle cx="31" cy="38" r="9" fill="#fff"/><circle cx="49" cy="38" r="9" fill="#fff"/><circle cx="31" cy="39" r="4.5" fill="#1c1240"/><circle cx="49" cy="39" r="4.5" fill="#1c1240"/><path d="M37 46 L43 46 L40 51Z" fill="#ffb03a"/><path d="M18 22 L26 30 M62 22 L54 30" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/><path d="M28 18 L52 18 L40 6Z" fill="#3b30f0"/>',
    dragon: '<path d="M14 40 Q2 20 20 26Z M66 40 Q78 20 60 26Z" fill="#ffb03a"/><ellipse cx="40" cy="46" rx="24" ry="24" fill="#5fe39b"/><ellipse cx="40" cy="54" rx="14" ry="12" fill="#dcffe4"/><circle cx="31" cy="40" r="6" fill="#fff"/><circle cx="49" cy="40" r="6" fill="#fff"/><circle cx="32" cy="41" r="3.2" fill="#1c1240"/><circle cx="50" cy="41" r="3.2" fill="#1c1240"/><path d="M30 22 L34 30 M50 22 L46 30" stroke="#ffd60a" stroke-width="5" stroke-linecap="round"/><path d="M34 52 Q40 57 46 52" stroke="#1c1240" stroke-width="2.5" fill="none"/>',
    fee: '<ellipse cx="22" cy="36" rx="14" ry="9" fill="#bfe9ff" opacity=".85"/><ellipse cx="58" cy="36" rx="14" ry="9" fill="#bfe9ff" opacity=".85"/><circle cx="40" cy="44" r="18" fill="#ffd9b8"/><path d="M24 40 Q26 22 40 22 Q56 22 56 40 Q48 30 40 32 Q30 32 24 40Z" fill="#ff7bb8"/><circle cx="34" cy="46" r="3" fill="#1c1240"/><circle cx="46" cy="46" r="3" fill="#1c1240"/><path d="M36 53 Q40 56 44 53" stroke="#1c1240" stroke-width="2" fill="none"/><path d="M40 62 L46 76 L34 76Z" fill="#ff7bb8"/><circle cx="62" cy="62" r="4" fill="#ffe08a"/>',
    chat: '<path d="M20 30 L24 10 L36 24Z M60 30 L56 10 L44 24Z" fill="#1c1240"/><ellipse cx="40" cy="46" rx="24" ry="22" fill="#2a2050"/><circle cx="31" cy="42" r="6" fill="#ffd60a"/><circle cx="49" cy="42" r="6" fill="#ffd60a"/><ellipse cx="31" cy="42" rx="2" ry="5" fill="#1c1240"/><ellipse cx="49" cy="42" rx="2" ry="5" fill="#1c1240"/><path d="M37 52 L43 52 L40 55Z" fill="#ff7bb8"/><path d="M22 4 L58 4 L40 -14Z" fill="#7a4fd6" transform="translate(0 16)"/>',
  }
  return `<svg viewBox="0 0 80 80" aria-hidden="true">${P[id] || ''}</svg>`
}
const aqCol = () => { const r = RPG(), x = AQ_ROBES.find((a) => a[0] === r.robe); return x ? x[2] : profileColor() || '#3b30f0' }
function rpgWallet() {      // l'or de l'Académie = la bourse commune
  const r = RPG(), d = Object.getOwnPropertyDescriptor(r, 'gold')
  if (d && d.get) return
  const old = +r.gold || 0; delete r.gold; if (old > 40 || r.wins) izGain(old)
  Object.defineProperty(r, 'gold', { get: () => izCoins(), set: (v) => { IM().coins = Math.max(0, Math.round(v)); }, enumerable: false, configurable: true })
}
let rpgSel = null
function aqAfter(win, ok, first, total, chi) {
  if (!win) return null
  const r = RPG(); r.stars = r.stars || {}; const st = ok ? izStarsOf(first, total) : 1
  r.stars[chi] = Math.max(r.stars[chi] || 0, st); store()
  return h('div', { className: 'iz-gain' }, h('b', {}, izStars(st)), h('small', {}, `${RPG_CH[chi].t} · tes pièces vont dans la bourse commune (${izCoins()} pièces)`))
}
function rpgGame(deck) {          // remplace l'ancien écran : le repaire de l'Académie
  rpgWallet(); const r = RPG(); r.stars = r.stars || {}; r.robes = r.robes || ['bleu']; r.pets = r.pets || []
  const lv = 1 + r.arme * 3 + r.armure * 2, maxLv = 1 + 2 * 3 + 2 * 2
  const pet = h('div', { className: 'im-pet aq-hubhero' }, h('span', { html: aqHero(aqCol(), lv) }), r.pet && h('span', { className: 'aq-hubpet', html: aqPetSvg(r.pet) }))
  const play = (i) => { rpgSel = i; rpgPlay(deck) }
  izHub({
    id: 'academy', title: 'Academy Quest', bg: ['#3a1d6e', '#0d0824'], acc: '#ffd60a', deck, again: () => rpgGame(deck), pet,
    name: 'Ton héros', line: `${rpgMaxHp()} cœurs · ${RPG_GEAR.arme[r.arme][0]} · ${RPG_GEAR.armure[r.armure][0]}`,
    pct: (lv - 1) / (maxLv - 1) * 100, xpText: r.ch >= RPG_CH.length ? 'Légende de l’Académie !' : `Chapitre ${r.ch + 1} sur ${RPG_CH.length} · ${r.potions} potions · ${r.scrolls} parchemins`,
    tabs: [
      ['carte', 'Chapitres', () => h('div', { className: 'im-map' }, RPG_CH.map((c, i) => izWorld({ art: aqFoe(c.boss[1], c.boss[2], true), kicker: `Chapitre ${i + 1} · ${c.t}`, name: c.boss[0], stars: r.stars[i] || (i < r.ch ? 1 : 0), open: i <= r.ch, done: i < r.ch, bg: c.bg, lockMsg: 'Termine d’abord le chapitre ' + i + ' !', onPlay: () => play(i) })))],
      ['boutique', 'Boutique', () => h('div', { className: 'im-shop' },
        [['potion', 'Potion de soin', 30, '+3 cœurs en combat', () => r.potions++, `🧪 ${r.potions}`, '<svg viewBox="0 0 80 80"><path d="M32 10 L48 10 L48 26 Q66 34 62 54 Q58 72 40 72 Q22 72 18 54 Q14 34 32 26Z" fill="#ff3d7f" stroke="#fff" stroke-width="3"/><rect x="30" y="4" width="20" height="9" rx="3" fill="#8a5a2b"/><circle cx="32" cy="48" r="6" fill="#fff" opacity=".6"/></svg>'],
          ['scroll', 'Parchemin bouclier', 40, 'bloque un coup', () => r.scrolls++, `📜 ${r.scrolls}`, '<svg viewBox="0 0 80 80"><rect x="16" y="14" width="48" height="52" rx="6" fill="#f5e6c4" stroke="#8a5a2b" stroke-width="3"/><path d="M40 24 L56 30 Q56 50 40 58 Q24 50 24 30Z" fill="#36c8ff"/></svg>'],
          ...(r.arme < 2 ? [['arme', RPG_GEAR.arme[r.arme + 1][0], [150, 300][r.arme], 'frappe plus fort', () => r.arme++, 'Arme', '<svg viewBox="0 0 80 80"><path d="M20 66 L56 22" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><circle cx="58" cy="20" r="11" fill="#8ee8ff" stroke="#fff" stroke-width="3"/></svg>']] : []),
          ...(r.armure < 2 ? [['armure', RPG_GEAR.armure[r.armure + 1][0], [120, 260][r.armure], '+2 cœurs', () => r.armure++, 'Armure', '<svg viewBox="0 0 80 80"><path d="M40 8 L66 18 Q66 52 40 72 Q14 52 14 18Z" fill="#ffd60a" stroke="#c2700a" stroke-width="4"/><path d="M40 22 L40 58 M26 36 L54 36" stroke="#c2700a" stroke-width="4"/></svg>']] : [])]
          .map(([k, n, p, d, buy, have, art]) => izItem({ art, name: n, small: `🪙 ${p} · ${have}`, poor: izCoins() < p, onClick: () => izBuy(p, n, () => { buy(); store(); rpgGame(deck) }) })))],
      ['robe', 'Garde-robe', () => h('div', {},
        h('p', { className: 'izh-k' }, 'Tenues'),
        h('div', { className: 'im-shop' }, AQ_ROBES.map(([id, n, col, p]) => { const has = r.robes.includes(id), on = (r.robe || 'bleu') === id
          return izItem({ art: aqHero(col, lv), name: n, small: has ? (on ? '✓ Portée' : 'Mettre') : `🪙 ${p}`, on, poor: !has && izCoins() < p, onClick: () => has ? (r.robe = id, store(), rpgGame(deck)) : izBuy(p, n, () => { r.robes.push(id); r.robe = id; store(); rpgGame(deck) }) }) })),
        h('p', { className: 'izh-k' }, 'Compagnons'),
        h('div', { className: 'im-shop' }, AQ_PETS.map(([id, n, p]) => { const has = r.pets.includes(id), on = r.pet === id
          return izItem({ art: aqPetSvg(id), name: n, small: has ? (on ? '✓ Avec toi' : 'Prendre') : `🪙 ${p}`, on, poor: !has && izCoins() < p, onClick: () => has ? (r.pet = on ? '' : id, store(), rpgGame(deck)) : izBuy(p, n, () => { r.pets.push(id); r.pet = id; store(); rpgGame(deck) }) }) })))],
    ],
  })
  if (save.sound && (izTab.academy || 'carte') === 'carte') speak([r.ch >= RPG_CH.length ? 'Bienvenue, légende de l’Académie !' : `Chapitre ${r.ch + 1} : ${RPG_CH[r.ch].t}. Tu es prêt${G('e', '')} ?`])
}
{ const g = gmGame('academy'); if (g) { g.open = (d) => rpgGame(d); g.sub = `Jeu de rôle · ${RPG_CH.length} chapitres` } }

// ═════════════════ 2. SQUISHY LAB · le labo ═════════════════
const SQ_ROOMS = [
  { n: 'Le labo rose', sky: ['#e9dcff', '#fbe3f3', '#ffd6ea'], sp: 1, bg: ['#b07bff', '#5b21b6'] },
  { n: 'La salle des bulles', sky: ['#d6f2ff', '#e6fbff', '#c8ecff'], sp: 1.12, bg: ['#36b8d8', '#0f5f7a'] },
  { n: 'Le jardin suspendu', sky: ['#dcffe4', '#f0fff4', '#c9f5d6'], sp: 1.25, bg: ['#19a95c', '#0a4a2a'] },
  { n: 'La cuisine à slime', sky: ['#fff4cc', '#ffe9d6', '#ffd9b8'], sp: 1.38, bg: ['#ff9d2e', '#8a3b00'] },
  { n: 'La station lunaire', sky: ['#c9c9ff', '#e3dcff', '#b8b0ff'], sp: 1.52, bg: ['#3b30f0', '#120a40'] },
  { n: 'Le labo arc-en-ciel', sky: ['#ffd6f0', '#fff3c4', '#c8f5ff'], sp: 1.7, bg: ['#ff3d9a', '#5b21b6'] },
]
const SQ_PRICE = { lilas: 0, menthe: 120, peche: 200, glacier: 300, galaxie: 450, arc: 700, aucun: 0, noeud: 80, lunettes: 150, couronne: 300, ailes: 500 }
const sqState = () => { const g = GU().sq; g.own = g.own || []; g.stars = g.stars || {}; g.room = g.room || 0; return g }
const sqHas = (o) => o.lv0 <= sqLevel() || sqState().own.includes(o.id)
function sqApplyOwn() { for (const o of [...SQ_LOOKS, ...SQ_ACC]) { if (o.lv0 === undefined) o.lv0 = o.lv; o.lv = sqHas(o) ? 0 : o.lv0 } }
const sqRoom = () => SQ_ROOMS[Math.min(SQ_ROOMS.length - 1, sqState().room || 0)]
const sqRoomOpen = (i) => i === 0 || (sqState().stars[i - 1] || 0) > 0
function sqAfter(first, total) {
  const g = sqState(), i = g.room || 0, st = izStarsOf(first, total), was = g.stars[i] || 0
  g.stars[i] = Math.max(was, st); const coins = izGain(first * 10 + 30 + i * 15)
  return izGainCard(coins, `${SQ_ROOMS[i].n} · ${izStars(st)}${!was && i + 1 < SQ_ROOMS.length ? ` · 🔓 ${SQ_ROOMS[i + 1].n}` : ''}`)
}
function squishyHome(deck) {
  deck = deck || guDeck(); sqApplyOwn()
  const g = sqState(), lv = sqLevel(), m = (g.m || []).length
  const cv = h('canvas', { className: 'sq-preview sqh-cv' }), ctx = cv.getContext('2d')
  const W = 220, H = 200, dpr = Math.min(2, devicePixelRatio || 1); cv.width = W * dpr; cv.height = H * dpr
  const s = sqBody(W / 2, H * .5, 62); let alive = true, last = performance.now()
  const P = (e) => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H } }
  cv.onpointerdown = (e) => { const p = P(e); if (sqIn(s, p.x, p.y)) { s.press = p; sqSnd('squish') } }
  cv.onpointermove = (e) => { const p = P(e); s.look = { x: (p.x - s.x) / 60, y: (p.y - s.y) / 60 }; if (s.press) s.press = p }
  cv.onpointerup = cv.onpointerleave = () => { if (s.press) { s.press = null; s.jig = 1; s.mood = 'happy'; s.moodT = .8; sqSnd('boing') } }
  const loop = (now) => { if (!alive || !cv.isConnected) return; const dt = Math.min(.05, (now - last) / 1000); last = now; sqStep(s, dt)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H); sqDraw(ctx, s, sqLook(), sqAcc(), now / 1000); requestAnimationFrame(loop) }
  requestAnimationFrame(loop)
  // petite image d'un squishy (couleur, accessoire) pour la boutique
  const mini = (look, acc) => { const c = document.createElement('canvas'), k = 2; c.width = 120 * k; c.height = 110 * k; const x = c.getContext('2d'); x.scale(k, k); const b = sqBody(60, 56, 36); sqDraw(x, b, look, acc, 1); return h('img', { src: c.toDataURL(), alt: '' }) }
  const own = (o, set, cur) => { const has = sqHas(o), on = cur === o.id, p = SQ_PRICE[o.id] || 0
    return { has, on, small: has ? (on ? '✓ Choisi' : 'Choisir') : `🪙 ${p} · ou niveau ${o.lv0}`, poor: !has && izCoins() < p,
      onClick: () => has ? (set(o.id), store(), squishyHome(deck)) : izBuy(p, o.name, () => { g.own.push(o.id); set(o.id); store(); squishyHome(deck) }) } }
  izHub({
    id: 'squishy', title: 'Squishy Lab', bg: ['#5b21b6', '#1a0b3a'], acc: '#ff9ad5', deck, again: () => squishyHome(deck), leave: () => { alive = false },
    pet: h('div', { className: 'im-pet sqh-pet' }, cv), name: `Ton squishy · niveau ${lv}`, line: 'Presse-le avec ton doigt !',
    pct: (m % 6) / 6 * 100, xpText: `${m % 6} / 6 notions maîtrisées pour évoluer`,
    tabs: [
      ['carte', 'Salles', () => h('div', { className: 'im-map' }, SQ_ROOMS.map((r, i) => izWorld({ art: `<svg viewBox="0 0 80 80"><defs><linearGradient id="sr${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${r.sky[0]}"/><stop offset="1" stop-color="${r.sky[2]}"/></linearGradient></defs><rect x="4" y="4" width="72" height="72" rx="18" fill="url(#sr${i})"/>${[0, 1, 2].map((k) => `<circle cx="${20 + k * 20}" cy="${30 + (k % 2) * 16}" r="${9 - k}" fill="#fff" opacity=".8" stroke="${r.bg[0]}" stroke-width="2"/>`).join('')}<text x="40" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="${r.bg[1]}" font-family="sans-serif">x${r.sp.toFixed(1)}</text></svg>`,
        kicker: `Salle ${i + 1} · bulles ${i === 0 ? 'tranquilles' : i < 3 ? 'plus rapides' : 'très rapides'}`, name: r.n, stars: g.stars[i] || 0, open: sqRoomOpen(i), bg: r.bg, lockMsg: `Réussis d’abord : ${SQ_ROOMS[i - 1]?.n}`,
        onPlay: () => { g.room = i; store(); alive = false; squishyGame(deck) } })))],
      ['couleurs', 'Couleurs', () => h('div', { className: 'im-shop' }, SQ_LOOKS.map((o) => { const x = own(o, (v) => g.look = v, sqLook().id); return izItem({ art: mini(o, SQ_ACC[0]), name: o.name, ...x }) }))],
      ['acc', 'Accessoires', () => h('div', { className: 'im-shop' }, SQ_ACC.map((o) => { const x = own(o, (v) => g.acc = v, sqAcc().id); return izItem({ art: mini(sqLook(), o), name: o.name, ...x }) }))],
    ],
  })
  if (save.sound && (izTab.squishy || 'carte') === 'carte') speak(['Choisis ta salle, et presse ton squishy !'])
}

// ═════════════════ 3. TURBO MIND · le garage ═════════════════
const RUN_CARS = [['cabrio', 'Cabriolet', null, 0], ['bleu', 'Bolide bleu', ['#2fb4ff', '#1286cc'], 150], ['taxi', 'Taxi jaune', ['#ffd60a', '#c2a000'], 250], ['vert', 'Fusée verte', ['#2fcf7f', '#0f8a52'], 350], ['police', 'Patrouille', ['#f5f7ff', '#1c3faa'], 450], ['violet', 'Néon violet', ['#a26bff', '#5b21b6'], 600], ['or', 'Super-car dorée', ['#ffd60a', '#b8860b'], 900]]
const runCarCol = () => { const x = RUN_CARS.find((c) => c[0] === save.runCar); return x ? x[2] : null }
function runPic(car, outfit, w = 140, hgt = 110) {      // image du véhicule ou du coureur, dessinée une fois
  const c = document.createElement('canvas'), k = 2; c.width = w * k; c.height = hgt * k; const x = c.getContext('2d'); x.scale(k, k)
  const prev = save.runCar
  if (car) { save.runCar = car; drawCar(x, w / 2, hgt - 12, .82, 1.2, !boy(), false, outfit); save.runCar = prev }
  else drawRunner(x, w / 2, hgt - 6, .95, 1.2, !boy(), false, outfit)
  return h('img', { src: c.toDataURL(), alt: '' })
}
function turboAfter(c, l, won, first, total, isBoss) {
  const k = c.id + ':' + (isBoss ? 'boss' : l.id), rs = (save.runStars ||= {})
  const st = won ? izStarsOf(first, total) : 0; rs[k] = Math.max(rs[k] || 0, st)
  const coins = izGain(first * 10 + (won ? 30 : 0) + (won && isBoss ? 60 : 0))
  return izGainCard(coins, won ? izStars(st) : 'Termine le circuit pour gagner des étoiles')
}
function gamePage(c, l0) {           // remplace l'ancien écran : le garage de Turbo Mind
  const th = RUN_THEMES[subjIcon(c)] || RUN_THEMES.book, rs = save.runStars || {}
  const doneOf = (x) => (save.runDone || {})[c.id + ':' + x.id] || []
  const poolOf = (x) => runGates([...(lessonOf(c, x)?.chk || []), ...x.qs])
  const fullOf = (x) => { const ids = poolOf(x).map((g) => g.id); return ids.length && ids.every((id) => doneOf(x).includes(id)) }
  const nm = runMastered(), nextO = RUN_OUTFITS.find((o) => o.need > nm), prevNeed = [...RUN_OUTFITS].reverse().find((o) => o.need <= nm)?.need || 0
  const veh = save.runVehicle === 'car'
  const brief = (x) => {
    const ls = lessonOf(c, x), notes = (ls?.cours || []).filter((sc) => sc.r).length ? ls.cours.filter((sc) => sc.r) : (x.cards || []).map((k) => ({ r: k.a && k.a.replace(/^💡\s*/, '') || `<b>${k.t}</b> : ${k.x}` })).slice(0, 4)
    const pool = poolOf(x); if (!pool.length) return guToast('Pas encore de questions pour ce circuit.')
    document.getElementById('izsheet')?.remove()
    const sh = h('div', { id: 'izsheet', className: 'iz-sheet', onclick: (e) => { if (e.target === sh) { stopVoice(); sh.remove() } } }, h('div', { className: 'iz-sheet-in' },
      h('p', { className: 'kicker' }, 'Briefing · à retenir avant de courir'), h('h2', {}, x.t),
      notes.length ? h('ol', { className: 'brief' }, notes.map((sc) => h('li', { html: sc.r }))) : h('p', {}, 'Relis bien ta leçon avant de courir.'),
      h('button', { className: 'btn ghost', onclick: () => speak(notes.map((sc) => 'À retenir. ' + sc.r)) }, ...ib('vol', 'Écouter le briefing')),
      h('button', { className: 'iz-cta', onclick: () => { stopVoice(); sh.remove(); runGame(c, x, pool, th) } }, icoEl('play', 16, 0), 'C’est parti !')))
    document.body.append(sh)
  }
  const bossGo = () => { const all = shuffle([...c.levels.flatMap((x) => poolOf(x)), ...runGates(c.final || [])]).slice(0, 15); if (!all.length) return guToast('Pas assez de questions.'); runGame(c, { id: 'boss', t: 'Le Grand Prix final' }, all, { ...th, sky: ['#14123a', '#ff3ea5'] }, true) }
  const deck = guDecks().find((d) => d.id === c.id) || { t: c.t, id: c.id, c }
  izHub({
    id: 'turbo', title: 'Turbo Mind', bg: ['#0a3a6e', '#050c24'], acc: '#2fb4ff', deck, again: () => gamePage(c, l0),
    pet: h('div', { className: 'im-pet tm-pet' }, runPic(veh ? save.runCar || 'cabrio' : null, runOutfit().top, 180, 140)),
    name: veh ? (RUN_CARS.find((x) => x[0] === (save.runCar || 'cabrio')) || RUN_CARS[0])[1] : 'Coureur' + G('se', ''), line: `${th.name} · ${nm} notions maîtrisées`,
    pct: nextO ? (nm - prevNeed) / (nextO.need - prevNeed) * 100 : 100, xpText: nextO ? `Encore ${nextO.need - nm} notions pour la tenue « ${nextO.name} »` : 'Toutes les tenues débloquées !',
    tabs: [
      ['carte', 'Circuits', () => h('div', { className: 'im-map' },
        c.levels.map((x, i) => izWorld({ art: `<svg viewBox="0 0 80 80"><rect x="4" y="4" width="72" height="72" rx="18" fill="${th.sky[0]}"/><path d="M14 64 Q24 20 40 40 T66 16" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="1 10"/><path d="M14 64 Q24 20 40 40 T66 16" stroke="#ffd60a" stroke-width="3" fill="none"/><text x="40" y="50" text-anchor="middle" font-size="26" font-weight="900" fill="#fff" font-family="sans-serif">${i + 1}</text></svg>`,
          kicker: `Circuit ${i + 1} · ${poolOf(x).length} portes`, name: x.t, stars: rs[c.id + ':' + x.id] || 0, done: fullOf(x), open: true, bg: th.sky, onPlay: () => brief(x) })),
        izWorld({ art: '<svg viewBox="0 0 80 80"><rect x="4" y="4" width="72" height="72" rx="18" fill="#ff3ea5"/><path d="M24 22 L56 22 L54 40 Q40 52 26 40Z" fill="#ffd60a"/><rect x="36" y="46" width="8" height="10" fill="#ffd60a"/><rect x="28" y="56" width="24" height="6" rx="2" fill="#ffd60a"/></svg>',
          kicker: '15 questions de tout le chapitre, plus vite', name: 'Le Grand Prix final', stars: rs[c.id + ':boss'] || 0, open: c.levels.some(fullOf), bg: ['#14123a', '#ff3ea5'], lockMsg: 'Maîtrise d’abord un circuit (✓) !', onPlay: bossGo }))],
      ['garage', 'Garage', () => h('div', { className: 'im-shop' },
        izItem({ art: runPic(null, runOutfit().top, 120, 100), name: 'À pied', small: !veh ? '✓ Choisi' : 'Choisir', on: !veh, onClick: () => { save.runVehicle = 'run'; store(); gamePage(c, l0) } }),
        RUN_CARS.map(([id, n, col, p]) => { const has = !p || (save.runCars || []).includes(id), on = veh && (save.runCar || 'cabrio') === id
          return izItem({ art: runPic(id, runOutfit().top, 140, 100), name: n, small: has ? (on ? '✓ Au volant' : 'Conduire') : `🪙 ${p}`, on, poor: !has && izCoins() < p,
            onClick: () => has ? (save.runVehicle = 'car', save.runCar = id, store(), gamePage(c, l0)) : izBuy(p, n, () => { (save.runCars ||= []).push(id); save.runVehicle = 'car'; save.runCar = id; store(); gamePage(c, l0) }) }) }))],
      ['pilote', 'Tenues', () => h('div', {}, h('div', { className: 'im-shop' }, RUN_OUTFITS.map((o) => { const ok = nm >= o.need, on = runOutfit().id === o.id
        return izItem({ art: runPic(null, o.top, 120, 100), name: o.name, small: ok ? (on ? '✓ Portée' : 'Mettre') : `${o.need} notions`, on, poor: !ok, shadow: !ok, onClick: () => { if (!ok) return guToast(`Maîtrise ${o.need - nm} notions de plus pour la débloquer.`); save.runOutfit = o.id; store(); gamePage(c, l0) } }) })),
        h('p', { className: 'izh-note' }, 'Les tenues se gagnent en maîtrisant des notions, pas en payant.'),
        h('button', { className: 'chip izh-music', onclick: () => { save.runMusicOff = !save.runMusicOff; store(); gamePage(c, l0) } }, save.runMusicOff ? '🔇 Musique du jeu : coupée' : '🎵 Musique du jeu : activée'))],
    ],
  })
  if (save.sound && (izTab.turbo || 'carte') === 'carte') speak(['Choisis ton circuit !'])
}
