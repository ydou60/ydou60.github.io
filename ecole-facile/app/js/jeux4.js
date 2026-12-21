// ═════════ JEU 7 : IZI MONSTERS · ton monstre grandit avec tes bonnes réponses et affronte les boss de l'école ═════════
// L'enfant adopte un monstre (3 au choix au départ), le fait évoluer (Bébé → Ado → Méga) avec ses bonnes réponses,
// affronte 6 boss rigolos monde après monde, gagne des pièces, achète des accessoires et débloque d'autres monstres.
// Les combats utilisent les questions de la leçon choisie (gmShell : indice, explication, révision espacée).

const IM_MONS = [
  { id: 'flamy', name: 'Flamy', el: 'feu', c: ['#ff6a2c', '#ffb15c', '#ffe3b8'], fx: '#ff8a1c', price: 0, starter: true },
  { id: 'ploufy', name: 'Ploufy', el: 'eau', c: ['#1f8fff', '#7fd0ff', '#d6f2ff'], fx: '#36c8ff', price: 0, starter: true },
  { id: 'feuillu', name: 'Feuillu', el: 'plante', c: ['#19a95c', '#7de39a', '#dcffe4'], fx: '#5fe39b', price: 0, starter: true },
  { id: 'zapix', name: 'Zapix', el: 'éclair', c: ['#f5b800', '#ffe45c', '#fff7c8'], fx: '#ffd60a', price: 350 },
  { id: 'cosmo', name: 'Cosmo', el: 'étoile', c: ['#6b3cff', '#b59bff', '#ece3ff'], fx: '#c79bff', price: 600 },
  { id: 'givrette', name: 'Givrette', el: 'glace', c: ['#36b8d8', '#a8f0ff', '#f0fdff'], fx: '#8ee8ff', price: 900 },
]
const IM_ACC = [
  { id: 'noeud', name: 'Nœud pap’', price: 60 }, { id: 'casquette', name: 'Casquette', price: 90 }, { id: 'lunettes', name: 'Lunettes de star', price: 130 },
  { id: 'casque', name: 'Casque audio', price: 180 }, { id: 'cape', name: 'Cape de héros', price: 250 }, { id: 'couronne', name: 'Couronne', price: 450 },
]
const IM_BOSSES = [
  { id: 'brouillon', name: 'Le Brouillon', world: 'Le marais des ratures', bg: ['#2b4a3a', '#132820'], taunt: 'Grrr… tu ne me rangeras jamais !', n: 8 },
  { id: 'faute', name: 'La Faute d’accord', world: 'Le volcan de l’encre rouge', bg: ['#5a1c1c', '#200a0a'], taunt: 'Hé hé, je vais tout mélanger !', n: 8 },
  { id: 'zero', name: 'Zéro Pointé', world: 'Le glacier des copies blanches', bg: ['#1c3a5a', '#08162a'], taunt: 'Zéro, zéro, ZÉRO !', n: 9 },
  { id: 'oubli', name: 'L’Oubli', world: 'La forêt où tout s’efface', bg: ['#2a2050', '#0e0a24'], taunt: 'Tu as déjà tout oublié… hou hou !', n: 9 },
  { id: 'bavard', name: 'Bla-Bla le Bavard', world: 'La cour de récré infinie', bg: ['#1d4d6e', '#0a1f30'], taunt: 'Bla bla bla, je parle plus fort que toi !', n: 10 },
  { id: 'flemme', name: 'Le Roi Flemme', world: 'Le château du canapé', bg: ['#4a2a6a', '#180a28'], taunt: 'Zzz… pourquoi travailler ? Reste avec moi…', n: 10 },
]
const IM_STAGES = [['Bébé', 0], ['Ado', 160], ['Méga', 480]]
const IM = () => { const g = GU(); g.im = g.im || { mon: null, owned: [], xp: {}, coins: 0, acc: [], wear: {}, stars: {}, wins: 0 }; return g.im }
const imMon = (id) => IM_MONS.find((m) => m.id === id) || IM_MONS[0]
const imStage = (id) => { const x = IM().xp[id] || 0; return IM_STAGES.reduce((s, [, need], i) => (x >= need ? i : s), 0) }
const imWorldOpen = (i) => i === 0 || (IM().stars[IM_BOSSES[i - 1].id] || 0) > 0

// ─── Dessin du monstre (SVG original) : corps en gelée, ventre, yeux brillants, élément sur la tête, évolution, accessoire ───
function imMonSvg(id, stage = 0, wear = '', mood = '') {
  const m = imMon(id), [c1, c2, c3] = m.c, u = 'g' + id + stage + Math.random().toString(36).slice(2, 6)
  const sc = [0.78, 0.9, 1][stage]
  const eyes = mood === 'happy'
    ? `<path d="M70 104 Q80 92 90 104" stroke="#1c1240" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M110 104 Q120 92 130 104" stroke="#1c1240" stroke-width="6" fill="none" stroke-linecap="round"/>`
    : mood === 'hurt'
      ? `<path d="M70 96 L88 104 L70 112" stroke="#1c1240" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M130 96 L112 104 L130 112" stroke="#1c1240" stroke-width="6" fill="none" stroke-linecap="round"/>`
      : `<ellipse cx="80" cy="102" rx="14" ry="17" fill="#fff"/><ellipse cx="120" cy="102" rx="14" ry="17" fill="#fff"/><circle cx="83" cy="105" r="8.5" fill="#1c1240"/><circle cx="123" cy="105" r="8.5" fill="#1c1240"/><circle cx="86" cy="101" r="3.2" fill="#fff"/><circle cx="126" cy="101" r="3.2" fill="#fff"/>`
  const mouth = mood === 'hurt' ? `<path d="M88 134 Q100 126 112 134" stroke="#1c1240" stroke-width="5" fill="none" stroke-linecap="round"/>`
    : `<path d="M84 128 Q100 146 116 128 Z" fill="#7a1840"/><path d="M92 134 Q100 140 108 134 Q100 146 92 134Z" fill="#ff7ba8"/><path d="M106 128 L110 128 L108 134Z" fill="#fff"/>`
  const top = {
    flamy: `<path d="M100 18 C86 34 80 40 84 54 C76 48 74 38 76 32 C64 46 68 62 82 66 L118 66 C132 60 136 44 124 32 C126 42 122 48 116 52 C120 38 112 28 100 18Z" fill="${m.fx}"/><path d="M100 36 C94 46 92 52 96 62 L106 62 C110 52 106 44 100 36Z" fill="#ffe08a"/>`,
    ploufy: `<path d="M100 14 C112 32 120 42 120 52 A20 20 0 0 1 80 52 C80 42 88 32 100 14Z" fill="${c2}" stroke="#fff" stroke-width="3"/><ellipse cx="93" cy="48" rx="4" ry="7" fill="#fff" opacity=".8"/>`,
    feuillu: `<path d="M100 62 C100 46 100 38 100 30" stroke="#0f7a3e" stroke-width="5"/><path d="M100 34 C82 16 64 24 66 40 C80 44 92 42 100 34Z" fill="#5fe39b"/><path d="M100 30 C116 10 138 18 136 34 C120 40 108 38 100 30Z" fill="#2fcf7f"/>`,
    zapix: `<path d="M74 60 L62 26 L80 40 L76 16 L92 52Z" fill="${m.fx}" stroke="#a36b00" stroke-width="2.5"/><path d="M126 60 L138 26 L120 40 L124 16 L108 52Z" fill="${m.fx}" stroke="#a36b00" stroke-width="2.5"/>`,
    cosmo: `<path d="M100 60 L100 30" stroke="${c1}" stroke-width="5"/><path d="M100 10 L106 24 L121 24 L109 33 L114 47 L100 38 L86 47 L91 33 L79 24 L94 24Z" fill="#ffe08a" stroke="#c2700a" stroke-width="2"/>`,
    givrette: `<path d="M80 62 L72 28 L90 54Z M100 58 L100 14 L110 54Z M120 62 L130 28 L112 54Z" fill="#e6fbff" stroke="${c1}" stroke-width="2.5"/>`,
  }[m.id] || ''
  const wings = stage >= 2 ? `<path d="M46 110 C10 70 4 120 22 140 C30 128 40 126 50 128Z" fill="${c3}" stroke="${c1}" stroke-width="3" opacity=".95"/><path d="M154 110 C190 70 196 120 178 140 C170 128 160 126 150 128Z" fill="${c3}" stroke="${c1}" stroke-width="3" opacity=".95"/>` : ''
  const feet = stage >= 1 ? `<ellipse cx="76" cy="182" rx="18" ry="10" fill="${c1}"/><ellipse cx="124" cy="182" rx="18" ry="10" fill="${c1}"/>` : ''
  const mark = stage >= 2 ? `<path d="M100 150 L104 158 L113 158 L106 164 L109 172 L100 167 L91 172 L94 164 L87 158 L96 158Z" fill="${m.fx}" opacity=".9"/>` : ''
  const acc = {
    noeud: `<path d="M100 160 L80 150 L80 172 Z M100 160 L120 150 L120 172Z" fill="#ff3d7f"/><circle cx="100" cy="160" r="6" fill="#c2185b"/>`,
    casquette: `<path d="M62 70 Q100 30 138 70 Z" fill="#ff3d3d"/><path d="M132 68 Q160 66 168 76 L134 76Z" fill="#c21b1b"/><circle cx="100" cy="44" r="5" fill="#fff"/>`,
    lunettes: `<rect x="62" y="90" width="34" height="24" rx="10" fill="#14123a"/><rect x="104" y="90" width="34" height="24" rx="10" fill="#14123a"/><path d="M96 100 L104 100" stroke="#14123a" stroke-width="5"/><path d="M68 96 L80 96" stroke="#fff" stroke-width="3" opacity=".7"/>`,
    casque: `<path d="M50 104 Q50 40 100 40 Q150 40 150 104" stroke="#14123a" stroke-width="9" fill="none"/><rect x="38" y="94" width="22" height="34" rx="10" fill="#ff3d7f"/><rect x="140" y="94" width="22" height="34" rx="10" fill="#ff3d7f"/>`,
    cape: `<path d="M56 140 Q40 196 64 194 L136 194 Q160 196 144 140 Z" fill="#c2185b" opacity=".9"/>`,
    couronne: `<path d="M70 62 L74 30 L88 46 L100 24 L112 46 L126 30 L130 62Z" fill="#ffd60a" stroke="#c2700a" stroke-width="3"/><circle cx="100" cy="36" r="5" fill="#ff3d7f"/><circle cx="80" cy="54" r="4" fill="#36c8ff"/><circle cx="120" cy="54" r="4" fill="#5fe39b"/>`,
  }
  const back = wear === 'cape' ? acc.cape : ''
  const front = wear && wear !== 'cape' ? acc[wear] || '' : ''
  return `<svg viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="${u}" cx="38%" cy="30%" r="75%"><stop offset="0" stop-color="${c3}"/><stop offset=".35" stop-color="${c2}"/><stop offset="1" stop-color="${c1}"/></radialGradient></defs>
<ellipse cx="100" cy="192" rx="${60 * sc}" ry="7" fill="rgba(0,0,0,.28)"/>
<g transform="translate(100 196) scale(${sc}) translate(-100 -196)">
${stage >= 2 ? `<circle cx="100" cy="112" r="92" fill="${m.fx}" opacity=".16"/>` : ''}${back}${wings}${feet}
${wear === 'casquette' || wear === 'couronne' ? '' : top}
<path d="M100 50 C152 50 170 96 168 130 C166 172 136 188 100 188 C64 188 34 172 32 130 C30 96 48 50 100 50Z" fill="url(#${u})" stroke="${c1}" stroke-width="3"/>
<path d="M40 128 C26 126 22 142 34 150" stroke="${c1}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M160 128 C174 126 178 142 166 150" stroke="${c1}" stroke-width="9" fill="none" stroke-linecap="round"/>
<ellipse cx="100" cy="152" rx="40" ry="30" fill="${c3}" opacity=".85"/>${mark}
<ellipse cx="70" cy="70" rx="16" ry="8" fill="#fff" opacity=".5" transform="rotate(-30 70 70)"/>
${eyes}<ellipse cx="66" cy="124" rx="10" ry="6" fill="#ff7ba8" opacity=".55"/><ellipse cx="134" cy="124" rx="10" ry="6" fill="#ff7ba8" opacity=".55"/>${mouth}${front}
</g></svg>`
}

// ─── Les boss : six personnages originaux de « l'école qui fait peur » ───
function imBossSvg(id) {
  const brow = `<path d="M62 74 L92 86" stroke="#1c1240" stroke-width="7" stroke-linecap="round"/><path d="M138 74 L108 86" stroke="#1c1240" stroke-width="7" stroke-linecap="round"/>`
  const eyes = (y = 98) => `<ellipse cx="78" cy="${y}" rx="12" ry="11" fill="#fff"/><ellipse cx="122" cy="${y}" rx="12" ry="11" fill="#fff"/><circle cx="80" cy="${y + 2}" r="6" fill="#d11"/><circle cx="120" cy="${y + 2}" r="6" fill="#d11"/>`
  const grin = (y = 132) => `<path d="M72 ${y} Q100 ${y + 22} 128 ${y} Z" fill="#2a0a14"/><path d="M78 ${y + 1} L84 ${y + 9} L90 ${y + 3} L96 ${y + 11} L104 ${y + 3} L110 ${y + 11} L116 ${y + 3} L122 ${y + 9}" stroke="#fff" stroke-width="3" fill="none"/>`
  const B = {
    brouillon: `<path d="M40 60 L66 40 L92 54 L120 34 L150 50 L170 82 L160 110 L174 140 L150 176 L112 168 L86 184 L52 166 L30 132 L44 104Z" fill="#eef2f4" stroke="#8a9aa6" stroke-width="4"/><path d="M56 70 L84 88 M120 52 L150 74 M50 150 L80 136 M126 160 L158 140 M60 118 Q80 108 70 128" stroke="#a9b6bf" stroke-width="3" fill="none"/><path d="M110 120 Q140 100 150 124 Q132 136 118 128" stroke="#3949ab" stroke-width="3" fill="none"/>${brow}${eyes()}${grin()}`,
    faute: `<path d="M100 30 C130 30 136 52 160 54 C186 58 182 92 168 104 C188 126 172 160 144 160 C136 184 100 190 86 172 C60 186 30 168 40 140 C14 128 20 90 44 88 C34 60 70 34 100 30Z" fill="#e53935" stroke="#8e0000" stroke-width="4"/><circle cx="176" cy="40" r="8" fill="#e53935"/><circle cx="26" cy="64" r="6" fill="#e53935"/><path d="M134 138 L156 160 M156 138 L134 160" stroke="#fff" stroke-width="7" stroke-linecap="round"/>${brow}${eyes()}${grin()}`,
    zero: `<circle cx="100" cy="110" r="76" fill="#7c4dff" stroke="#3b1fa0" stroke-width="5"/><ellipse cx="100" cy="118" rx="30" ry="44" fill="#08162a" stroke="#3b1fa0" stroke-width="4"/><path d="M40 70 L62 54 M160 70 L138 54" stroke="#3b1fa0" stroke-width="6" stroke-linecap="round"/>${eyes(64).replace(/cx="78"/g, 'cx="62"').replace(/cx="80"/g, 'cx="64"').replace(/cx="122"/g, 'cx="138"').replace(/cx="120"/g, 'cx="136"')}<path d="M48 160 Q60 176 72 162 M128 162 Q140 176 152 160" stroke="#fff" stroke-width="4" fill="none"/>`,
    oubli: `<path d="M44 180 L44 92 C44 46 74 26 100 26 C126 26 156 46 156 92 L156 180 L138 164 L120 182 L100 164 L80 182 L62 164Z" fill="#dfe7ff" opacity=".92" stroke="#7c93ff" stroke-width="4"/><path d="M70 96 m-12 0 a12 12 0 1 0 24 0 a7 7 0 1 0 -14 0" stroke="#3949ab" stroke-width="4" fill="none"/><path d="M130 96 m-12 0 a12 12 0 1 0 24 0 a7 7 0 1 0 -14 0" stroke="#3949ab" stroke-width="4" fill="none"/><ellipse cx="100" cy="136" rx="14" ry="18" fill="#3949ab"/><text x="150" y="44" font-size="26" fill="#c9d4ff" font-family="sans-serif">?</text><text x="30" y="70" font-size="20" fill="#c9d4ff" font-family="sans-serif">?</text>`,
    bavard: `<ellipse cx="100" cy="116" rx="74" ry="66" fill="#ff9d2e" stroke="#c2410c" stroke-width="4"/><path d="M60 138 Q100 196 140 138 Z" fill="#5a1300"/><path d="M80 160 Q100 172 120 160 Q100 182 80 160Z" fill="#ff5b7f"/><rect x="150" y="28" width="46" height="32" rx="10" fill="#fff"/><path d="M160 60 L156 72 L170 60Z" fill="#fff"/><text x="157" y="50" font-size="15" font-weight="700" fill="#c2410c" font-family="sans-serif">bla</text>${brow}${eyes(96)}`,
    flemme: `<ellipse cx="100" cy="130" rx="84" ry="58" fill="#9c6bff" stroke="#4a2a8a" stroke-width="4"/><path d="M58 80 L64 40 L82 60 L100 32 L118 60 L136 40 L142 80Z" fill="#ffd60a" stroke="#c2700a" stroke-width="3"/><path d="M64 112 Q78 120 92 112 M108 112 Q122 120 136 112" stroke="#1c1240" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="100" cy="146" rx="16" ry="10" fill="#2a0a3a"/><text x="146" y="78" font-size="22" font-weight="800" fill="#e6dcff" font-family="sans-serif">Z</text><text x="164" y="56" font-size="16" font-weight="800" fill="#e6dcff" font-family="sans-serif">z</text><rect x="20" y="168" width="160" height="22" rx="11" fill="#ff7bb8"/>`,
  }
  return `<svg viewBox="0 0 200 200" aria-hidden="true"><ellipse cx="100" cy="194" rx="70" ry="7" fill="rgba(0,0,0,.35)"/>${B[id] || B.brouillon}</svg>`
}

// ─── Le repaire : ton monstre, la carte des mondes, la boutique, la collection ───
let imTab = 'carte'
function imHome(deck) {
  stopVoice(); closeSheet?.(); document.getElementById('gm')?.remove()
  const s = IM()
  if (!s.mon) return imAdopt(deck)
  const m = imMon(s.mon), st = imStage(s.mon), xp = s.xp[s.mon] || 0, nx = IM_STAGES[st + 1]
  const pct = nx ? Math.round((xp - IM_STAGES[st][1]) / (nx[1] - IM_STAGES[st][1]) * 100) : 100
  const monBox = h('button', { className: 'im-pet', 'aria-label': 'Caresser ' + m.name, html: imMonSvg(s.mon, st, s.wear[s.mon] || '', ''), onclick: () => { monBox.innerHTML = imMonSvg(s.mon, st, s.wear[s.mon] || '', 'happy'); monBox.classList.remove('boing'); void monBox.offsetWidth; monBox.classList.add('boing'); gmSfx('drop'); setTimeout(() => { monBox.innerHTML = imMonSvg(s.mon, st, s.wear[s.mon] || '', '') }, 900) } })
  const tabs = [['carte', 'Combats'], ['boutique', 'Boutique'], ['monstres', 'Monstres']]
  let body
  if (imTab === 'carte') body = h('div', { className: 'im-map' }, IM_BOSSES.map((b, i) => { const open = imWorldOpen(i), stars = s.stars[b.id] || 0
    return h('button', { className: 'im-world' + (open ? '' : ' lock'), style: `--a:${b.bg[0]};--b:${b.bg[1]}`, onclick: () => open ? imBattle(deck, i) : guToast('Bats d’abord ' + IM_BOSSES[i - 1].name + ' !') },
      h('span', { className: 'im-wboss', html: imBossSvg(b.id) }),
      h('span', { className: 'im-wt' }, h('small', {}, `Monde ${i + 1} · ${b.world}`), h('b', {}, open ? b.name : '???'), h('em', {}, open ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '🔒 Verrouillé')),
      open && h('span', { className: 'im-wgo' }, icoEl('play', 16, 0))) }))
  else if (imTab === 'boutique') body = h('div', { className: 'im-shop' }, IM_ACC.map((a) => { const has = s.acc.includes(a.id), on = s.wear[s.mon] === a.id
    return h('button', { className: 'im-item' + (on ? ' on' : '') + (!has && s.coins < a.price ? ' poor' : ''), onclick: () => {
      if (has) { s.wear[s.mon] = on ? '' : a.id; store(); return imHome(deck) }
      if (s.coins < a.price) return guToast(`Il te manque ${a.price - s.coins} pièces. Gagne des combats !`)
      s.coins -= a.price; s.acc.push(a.id); s.wear[s.mon] = a.id; store(); confetti(30); gmSfx('good'); gmSay(`Super ! ${m.name} porte maintenant : ${a.name}.`); imHome(deck) } },
      h('span', { className: 'im-ipic', html: imMonSvg(s.mon, st, a.id, '') }), h('b', {}, a.name), h('small', {}, has ? (on ? '✓ Porté' : 'Mettre') : `🪙 ${a.price}`)) }))
  else body = h('div', { className: 'im-shop' }, IM_MONS.map((x) => { const has = s.owned.includes(x.id), on = s.mon === x.id
    return h('button', { className: 'im-item' + (on ? ' on' : '') + (!has && s.coins < x.price ? ' poor' : ''), onclick: () => {
      if (has) { s.mon = x.id; store(); gmSay(`${x.name} est prêt${x.id === 'givrette' ? 'e' : ''} au combat !`); return imHome(deck) }
      if (x.starter) return guToast('Ce monstre se choisit au tout début.')
      if (s.coins < x.price) return guToast(`Il te manque ${x.price - s.coins} pièces pour ${x.name}.`)
      s.coins -= x.price; s.owned.push(x.id); s.mon = x.id; s.xp[x.id] = s.xp[x.id] || 0; store(); confetti(60); gmSfx('good'); gmSay(`Bienvenue ${x.name} !`); imHome(deck) } },
      h('span', { className: 'im-ipic' + (has || !x.starter ? '' : ' shadow'), html: imMonSvg(x.id, has ? imStage(x.id) : 0, has ? s.wear[x.id] || '' : '', '') }), h('b', {}, x.name), h('small', {}, has ? (on ? '✓ Avec toi' : `${IM_STAGES[imStage(x.id)][0]} · Choisir`) : x.starter ? 'Monstre de départ' : `🪙 ${x.price}`)) }))
  mount(h('div', { className: 'iz im' },
    h('header', { className: 'im-top' }, h('button', { className: 'iz-back2', 'aria-label': 'Retour aux jeux', onclick: () => universePage() }, icoEl('left', 18, 2.8)), h('h1', {}, 'Izi Monsters'), h('span', { className: 'im-coins' }, '🪙 ', h('b', {}, String(s.coins)))),
    h('div', { className: 'im-hero' }, h('div', { className: 'im-glow', style: `--c:${m.fx}` }), monBox,
      h('div', { className: 'im-id' }, h('b', {}, m.name), h('small', {}, `${IM_STAGES[st][0]} · monstre ${m.el}`),
        h('div', { className: 'im-xp' }, h('i', { style: `width:${pct}%;background:${m.fx}` })), h('small', {}, nx ? `Encore ${nx[1] - xp} XP pour devenir ${nx[0]}` : 'Forme Méga atteinte !'))),
    h('p', { className: 'im-lesson' }, '📘 ', h('b', {}, deck.t), ' · ', h('button', { onclick: () => pickLesson(gmGame('monsters')) }, 'changer')),
    h('div', { className: 'im-tabs' }, tabs.map(([k, l]) => h('button', { className: imTab === k ? 'on' : '', onclick: () => { imTab = k; imHome(deck) } }, l))),
    body))
  fillImgs?.(document.getElementById('app'))
  if (save.sound && imTab === 'carte') speak([`${m.name} t’attendait ! Choisis ton combat.`])
}

function imAdopt(deck) {
  const pick = (x) => { const s = IM(); s.mon = x.id; s.owned = [x.id]; s.xp[x.id] = 0; store(); confetti(60); gmSfx('good'); gmSay(`Super choix ! ${x.name} est ton monstre. Bonne réponse après bonne réponse, il va grandir !`); imTab = 'carte'; imHome(deck) }
  mount(h('div', { className: 'iz im im-adopt' },
    h('header', { className: 'im-top' }, h('button', { className: 'iz-back2', 'aria-label': 'Retour aux jeux', onclick: () => universePage() }, icoEl('left', 18, 2.8)), h('h1', {}, 'Choisis ton monstre')),
    h('p', { className: 'iz-sub' }, 'Il grandit à chaque bonne réponse et combat les boss de l’école avec toi.'),
    h('div', { className: 'im-starters' }, IM_MONS.filter((x) => x.starter).map((x, i) => h('button', { className: 'im-starter', style: `--c:${x.fx};--d:${i * .12}s`, onclick: () => pick(x) },
      h('span', { html: imMonSvg(x.id, 0, '', '') }), h('b', {}, x.name), h('small', {}, 'Monstre ' + x.el))))))
  gmSay('Choisis ton monstre !')
}

// ─── Le combat ───
function imBattle(deck, wi) {
  const s = IM(), boss = IM_BOSSES[wi], mon = imMon(s.mon)
  let me, foe, foeHp, meHp, fx, hp = 0, maxHp = 1, life = 5, coins = 0, xp0 = s.xp[s.mon] || 0, st0 = imStage(s.mon), api0
  const draw = (mood = '') => { me.innerHTML = imMonSvg(s.mon, imStage(s.mon), s.wear[s.mon] || '', mood) }
  const drawHp = () => { foeHp.replaceChildren(h('span', { style: `width:${Math.max(0, hp) / maxHp * 100}%` })); meHp.replaceChildren(...Array.from({ length: 5 }, (_, i) => h('i', { className: i < life ? 'on' : '' }))) }
  const shoot = (big) => {
    const a = me.getBoundingClientRect(), b = foe.getBoundingClientRect(), o = h('i', { className: 'im-shot' + (big ? ' big' : ''), style: `--c:${mon.fx};left:${a.left + a.width * .7}px;top:${a.top + a.height * .4}px` })
    document.body.append(o); requestAnimationFrame(() => requestAnimationFrame(() => { o.style.transform = `translate(${b.left + b.width / 2 - a.left - a.width * .7}px,${b.top + b.height / 2 - a.top - a.height * .4}px) scale(${big ? 1.8 : 1})` }))
    setTimeout(() => { o.remove(); gmBurst(foe, [mon.fx, '#fff', mon.c[1]], big ? 22 : 12) }, 420)
  }
  return gmShell(deck, {
    id: 'monsters', n: boss.n,
    rules: [`Chaque bonne réponse : ${mon.name} attaque ${boss.name}.`, '3 bonnes réponses d’affilée = SUPER ATTAQUE et pièces en bonus.', 'Ton monstre gagne de l’XP et évolue. Les pièces achètent accessoires et nouveaux monstres.'],
    intro: () => h('div', { className: 'im-vs' }, h('span', { html: imMonSvg(s.mon, imStage(s.mon), s.wear[s.mon] || '', '') }), h('b', {}, 'VS'), h('span', { html: imBossSvg(boss.id) })),
    kicker: (st) => `${boss.name} · défi ${Math.min(st.done + 1, st.total)} sur ${st.total}`,
    init(api) {
      api0 = api; hp = maxHp = api.total
      api.wrap.style.setProperty('--a', boss.bg[0]); api.wrap.style.setProperty('--b', boss.bg[1])
      me = h('div', { className: 'im-me' }); foe = h('div', { className: 'im-foe', html: imBossSvg(boss.id) }); fx = h('div', { className: 'im-flash' })
      foeHp = h('div', { className: 'im-hpf' }); meHp = h('div', { className: 'im-hpm' })
      api.scene.append(h('div', { className: 'im-ground' }), h('b', { className: 'im-bname' }, boss.name), foeHp, meHp, foe, me, fx)
      draw(); drawHp()
      setTimeout(() => gmPop(api, boss.taunt), 300)
    },
    option: (api, o, k, go) => h('button', { className: 'gm-opt im-opt', style: `--d:${k * .08}s;--c:${mon.fx}`, onclick: (e) => go(e.currentTarget) }, h('span', {}, o)),
    async onGood(api, el, ok1) {
      const sup = ok1 && api.st.combo >= 3
      draw('happy'); me.classList.add('atk'); gmSfx('swoosh'); shoot(sup)
      await gmWait(420); me.classList.remove('atk'); foe.classList.add('hurt'); gmSfx('crash'); gmBuzz(sup ? 80 : 40); fx.className = 'im-flash on' + (sup ? ' sup' : '')
      hp -= 1; const g = (ok1 ? 10 : 4) + (sup ? 10 : 0); coins += g
      s.xp[s.mon] = (s.xp[s.mon] || 0) + (ok1 ? 12 : 5)
      gmFloat(foe, sup ? 'SUPER ATTAQUE !' : '-1', sup ? 'hot' : 'dmg'); gmFloat(me, `+${g} 🪙`, '')
      api.setScore(api.st.score + (ok1 ? 100 : 40) * (sup ? 2 : 1)); drawHp()
      if (imStage(s.mon) > st0) { st0 = imStage(s.mon); gmPop(api, `${mon.name} évolue : ${IM_STAGES[st0][0]} !`, 'big'); confetti(40); gmSay(`Incroyable ! ${mon.name} évolue !`) }
      await gmWait(420); foe.classList.remove('hurt'); fx.className = 'im-flash'; draw()
      if (hp <= 0) { foe.classList.add('poof'); gmSfx('horn'); await gmWait(700) }
    },
    onBad() { foe.classList.add('lunge'); setTimeout(() => { foe.classList.remove('lunge'); me.classList.add('hit'); draw('hurt'); gmFloat(me, 'Aïe !', 'dmg') }, 260); setTimeout(() => { me.classList.remove('hit'); draw() }, 900); life = Math.max(1, life - 1); drawHp() },
    onEnd(api) {
      const st = api.st, stars = st.first === st.total ? 3 : st.first >= st.total * .6 ? 2 : 1
      const bonus = 30 + wi * 15; coins += bonus; s.coins += coins; s.wins++
      const was = s.stars[boss.id] || 0; s.stars[boss.id] = Math.max(was, stars)
      const opened = !was && wi + 1 < IM_BOSSES.length
      return h('div', { className: 'im-end' },
        h('div', { className: 'im-endpet', html: imMonSvg(s.mon, imStage(s.mon), s.wear[s.mon] || '', 'happy') }),
        h('p', {}, h('b', {}, `${boss.name} est vaincu !`), h('br'), `🪙 +${coins} pièces (dont ${bonus} de victoire) · ${mon.name} +${(s.xp[s.mon] || 0) - xp0} XP`),
        opened && h('p', { className: 'im-new' }, `🔓 Nouveau monde : ${IM_BOSSES[wi + 1].world}`))
    },
    endTitle: (st) => st.first === st.total ? 'Victoire parfaite !' : 'Boss vaincu !',
    again: (d) => imBattle(d, wi),
    back: (d) => imHome(d), backLabel: '🏠 Retour au repaire',
  })
}
// La porte d'entrée depuis la liste des jeux
GU_GAMES.unshift({ id: 'monsters', name: 'Izi Monsters', sub: 'Ton monstre contre les boss de l’école', img: 'gu/monsters.jpg', col: '#ff6a2c', big: true, open: (d) => { imTab = 'carte'; imHome(d) } })
// On garde 4 jeux : Izi Monsters, Squishy Lab, Turbo Mind et Academy Quest (Nexus, Smart City et Mind Breakers retirés)
for (const id of ['nexus', 'city', 'mind']) { const i = GU_GAMES.findIndex((g) => g.id === id); if (i >= 0) GU_GAMES.splice(i, 1) }
