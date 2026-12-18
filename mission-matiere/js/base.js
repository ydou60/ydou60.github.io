// Mission Matière : base (sauvegarde, outils, voix, dessins, récompenses, accueil)

/* ═════════ LES DESSINS : une bibliothèque de dessins (SVG) qu'on appelle par leur nom ═════════
   Une fiche ou une question peut avoir d: 'nom' ou d: 'nom:param:param'. Ex. 'polygone:5:ABCDE:diagonales',
   'tri-rectangle:B', 'fraction:3:4'. Les dessins sont écrits ici, jamais par l'IA : la page reste sûre. */
const DC = { ink: '#4a1942', pink: '#ef6fae', soft: '#ffd9ea', line: '#f3cfe0', water: '#3da5e8', ice: '#9ad8f5', sun: '#ffc93c',
  ok: '#1f9d6b', mint: '#d9f6e9', lil: '#e7ddfa', lil2: '#c9b6f0', paper: '#fffaf3', grey: '#c7ccd6', brown: '#b9773b' }
const svgWrap = (vb, inner, label) => `<svg viewBox="${vb}" role="img" aria-label="${label}" class="draw">${inner}</svg>`
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-family="Fredoka, Trebuchet MS, sans-serif" font-weight="700" font-size="${o.size || 20}" fill="${o.fill || DC.ink}">${s}</text>`
const L = (x1, y1, x2, y2, c = DC.ink, w = 5, dash = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const LA = (x1, y1, x2, y2, c, w, anim) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round">${anim}</line>`
const PULSE = '<animate attributeName="stroke-opacity" values="1;.3;1" dur="1.6s" repeatCount="indefinite"/>'
const arrow = (x1, y1, x2, y2, c = DC.pink, w = 5) => {
  const a = Math.atan2(y2 - y1, x2 - x1), k = 13
  return L(x1, y1, x2 - Math.cos(a) * 6, y2 - Math.sin(a) * 6, c, w) +
    `<polygon points="${x2},${y2} ${x2 - Math.cos(a - .5) * k},${y2 - Math.sin(a - .5) * k} ${x2 - Math.cos(a + .5) * k},${y2 - Math.sin(a + .5) * k}" fill="${c}"/>`
}

// ── Géométrie : un polygone avec ses noms, ses côtés surlignés, ses codages
function geo({ pts, lab = [], fill = DC.soft, hlSides = [], diags = [], hlDiags = [], ticks = {}, right = null, dots = false, lens = {}, hlDots = [] }) {
  const n = pts.length, cx = pts.reduce((s, p) => s + p[0], 0) / n, cy = pts.reduce((s, p) => s + p[1], 0) / n
  let s = `<polygon points="${pts.map((p) => p.join(',')).join(' ')}" fill="${fill}" stroke="none"/>`
  for (const [i, j] of diags) s += L(...pts[i], ...pts[j], DC.lil2, 4, '10 8')
  for (const [i, j] of hlDiags) s += `<line x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${pts[j][0]}" y2="${pts[j][1]}" stroke="${DC.pink}" stroke-width="7" stroke-linecap="round" stroke-dasharray="12 8"><animate attributeName="stroke-dashoffset" values="0;-40" dur="1.2s" repeatCount="indefinite"/></line>`
  for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n]; s += hlSides.includes(i) ? LA(...a, ...b, DC.pink, 9, PULSE) : L(...a, ...b, DC.ink, 5) }
  for (const [k, cnt] of Object.entries(ticks)) {          // petits traits = côtés de même longueur
    const a = pts[+k], b = pts[(+k + 1) % n], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2
    const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len
    for (let t = 0; t < cnt; t++) { const o = (t - (cnt - 1) / 2) * 9; s += L(mx + ux * o - uy * 11, my + uy * o + ux * 11, mx + ux * o + uy * 11, my + uy * o - ux * 11, DC.ink, 4) }
  }
  if (right !== null) {                                    // angle droit : un petit carré
    const v = pts[right], a = pts[(right + n - 1) % n], b = pts[(right + 1) % n], r = 18
    const u1 = [(a[0] - v[0]) / Math.hypot(a[0] - v[0], a[1] - v[1]), (a[1] - v[1]) / Math.hypot(a[0] - v[0], a[1] - v[1])]
    const u2 = [(b[0] - v[0]) / Math.hypot(b[0] - v[0], b[1] - v[1]), (b[1] - v[1]) / Math.hypot(b[0] - v[0], b[1] - v[1])]
    s += `<polyline points="${v[0] + u1[0] * r},${v[1] + u1[1] * r} ${v[0] + (u1[0] + u2[0]) * r},${v[1] + (u1[1] + u2[1]) * r} ${v[0] + u2[0] * r},${v[1] + u2[1] * r}" fill="none" stroke="${DC.ink}" stroke-width="4"/>`
  }
  for (const [k, txt] of Object.entries(lens)) {
    const a = pts[+k], b = pts[(+k + 1) % n], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, d = Math.hypot(mx - cx, my - cy) || 1
    s += T(mx + (mx - cx) / d * 24, my + (my - cy) / d * 24 + 7, txt, { fill: DC.pink, size: 19 })
  }
  pts.forEach((p, i) => {
    if (dots || hlDots.includes(i)) s += `<circle cx="${p[0]}" cy="${p[1]}" r="${hlDots.includes(i) ? 10 : 7}" fill="${DC.pink}" stroke="${DC.ink}" stroke-width="3"><animate attributeName="r" values="7;11;7" dur="1.4s" begin="${i * .2}s" repeatCount="indefinite"/></circle>`
    if (lab[i]) { const d = Math.hypot(p[0] - cx, p[1] - cy) || 1; s += T(p[0] + (p[0] - cx) / d * 26, p[1] + (p[1] - cy) / d * 26 + 8, lab[i], { size: 24 }) }
  })
  return s
}
const regular = (n, cx = 160, cy = 112, r = 82) => Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [+(cx + r * Math.cos(a)).toFixed(1), +(cy + r * Math.sin(a)).toFixed(1)] })
const allDiags = (n) => { const d = []; for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) if (!(i === 0 && j === n - 1)) d.push([i, j]); return d }
const NAMES = { 3: 'triangle', 4: 'quadrilatère', 5: 'pentagone', 6: 'hexagone', 7: 'heptagone', 8: 'octogone' }
const letters = (s, n) => (s && s.length >= n ? s : 'ABCDEFGH').slice(0, n).split('')
// Place les 3 lettres d'un triangle : celle demandée au sommet « principal », les autres dans l'ordre.
const triLabels = (v = 'A') => { const rest = ['A', 'B', 'C'].filter((x) => x !== v); return [rest[0], v, rest[1]] }

// ── Petits personnages et objets réutilisés
const beetle = (x, y, k = 1, c = '#2b1d2a') => `<g transform="translate(${x} ${y}) scale(${k})"><g><animateTransform attributeName="transform" type="translate" values="0 0;0 -4;0 0" dur="1.2s" repeatCount="indefinite"/>
  ${[-1, 1].map((sx) => [-14, 0, 14].map((dy) => L(0, dy, sx * 34, dy + (dy < 0 ? -10 : dy > 0 ? 12 : 0), c, 4)).join('')).join('')}
  ${L(-6, -40, -16, -58, c, 3)}${L(6, -40, 16, -58, c, 3)}
  <ellipse cx="0" cy="-34" rx="11" ry="9" fill="${c}"/><ellipse cx="0" cy="-20" rx="16" ry="8" fill="${c}"/>
  <ellipse cx="0" cy="10" rx="22" ry="30" fill="${c}"/>${L(0, -12, 0, 38, '#5d4a5c', 2)}
  <ellipse cx="-8" cy="0" rx="4" ry="10" fill="#6b5a6a" opacity=".6"/></g></g>`
const larva = (x, y, k = 1, segs = 9) => { let s = `<g transform="translate(${x} ${y}) scale(${k})"><g><animateTransform attributeName="transform" type="rotate" values="-3 60 0;3 60 0;-3 60 0" dur="1.6s" repeatCount="indefinite"/>`
  for (let i = segs - 1; i >= 0; i--) s += `<ellipse cx="${i * 16}" cy="0" rx="11" ry="12" fill="${i === 0 ? '#8a4b1f' : '#d99a4e'}" stroke="#8a4b1f" stroke-width="2"/>`
  s += L(4, 10, 0, 18, '#8a4b1f', 2) + L(18, 10, 16, 18, '#8a4b1f', 2) + L(32, 10, 32, 18, '#8a4b1f', 2)
  return s + `<circle cx="-4" cy="-3" r="2" fill="#2b1d2a"/></g></g>` }
const pupa = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-40 10 Q-44 -30 -10 -34 Q30 -36 42 -6 Q48 18 20 22 Q-20 30 -40 10 Z" fill="#f4e6c8" stroke="#a8875a" stroke-width="3"/>
  ${[-22, -6, 10, 26].map((dx) => L(dx, -32, dx + 4, 22, '#c9ab7c', 2)).join('')}<path d="M-38 6 Q-30 -6 -24 8" fill="none" stroke="#a8875a" stroke-width="3"/></g>`
const eggs = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${[[0, 0], [26, -8], [50, 4], [16, 20], [42, 26]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="11" ry="7" fill="#fffdf2" stroke="#b9a37a" stroke-width="2.5" transform="rotate(-20 ${a} ${b})"/>`).join('')}</g>`
const thermo = (x, y, level) => `<g transform="translate(${x} ${y})"><rect x="-14" y="0" width="28" height="160" rx="14" fill="#fff" stroke="${DC.ink}" stroke-width="5"/>
  <rect x="-6" y="${160 - level}" width="12" height="${level + 6}" fill="${DC.pink}"><animate attributeName="y" from="150" to="${160 - level}" dur="2s" fill="freeze"/><animate attributeName="height" from="16" to="${level + 6}" dur="2s" fill="freeze"/></rect><circle cx="0" cy="176" r="24" fill="${DC.pink}" stroke="${DC.ink}" stroke-width="5"/>
  ${[30, 60, 90, 120].map((t) => L(14, t, 24, t, DC.ink, 3)).join('')}</g>`
const cloudShape = (x, y, k = 1, c = '#fff') => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 40 Q-10 10 20 8 Q30 -20 62 -8 Q84 -26 108 -4 Q140 -6 136 24 Q156 34 140 50 Z" fill="${c}" stroke="${DC.ink}" stroke-width="4" stroke-linejoin="round"/>`

const D = {
  // ═════ Géométrie ═════
  polygone(n = 5, labs = '', mode = '') {
    n = Math.max(3, Math.min(8, +n || 5)); const pts = regular(n)
    const o = { pts, lab: letters(labs, n) }
    if (mode === 'sommets') o.dots = true
    if (mode === 'cotes') o.hlSides = [...Array(n).keys()]
    if (mode === 'cote') o.hlSides = [0]
    if (mode === 'diagonales') o.hlDiags = allDiags(n)
    if (mode === 'diagonale') { o.hlDiags = [[0, 2]]; o.diags = [] }
    return svgWrap('0 0 320 225', geo(o), `Un ${NAMES[n] || 'polygone'} ${o.lab.join('')}`)
  },
  'polygones-trio'() {
    const one = (n, cx) => geo({ pts: regular(n, cx, 92, 52) }) + T(cx, 186, NAMES[n], { size: 18 }) + T(cx, 210, n + ' côtés', { size: 16, fill: DC.pink })
    return svgWrap('0 0 420 220', one(3, 70) + one(5, 210) + one(6, 350), 'Un triangle, un pentagone et un hexagone')
  },
  triangle(labs = 'ABC') { return svgWrap('0 0 320 220', geo({ pts: [[120, 38], [55, 180], [275, 176]], lab: letters(labs, 3) }), 'Un triangle') },
  'tri-isocele'(v = 'A', mode = '') {
    const lab = triLabels(v), pts = [[70, 186], [160, 34], [250, 186]]
    return svgWrap('0 0 320 225', geo({ pts, lab, ticks: { 0: 1, 1: 1 }, hlSides: mode === 'base' ? [2] : [], hlDots: mode === 'sommet' ? [1] : [] }), `Un triangle isocèle en ${v}`)
  },
  'tri-equilateral'(labs = 'ABC') { return svgWrap('0 0 320 225', geo({ pts: [[73, 186], [160, 36], [247, 186]], lab: letters(labs, 3), ticks: { 0: 1, 1: 1, 2: 1 } }), 'Un triangle équilatéral') },
  'tri-rectangle'(v = 'B', mode = '') {
    const lab = triLabels(v), pts = [[80, 40], [80, 185], [270, 185]]
    return svgWrap('0 0 320 225', geo({ pts, lab, right: 1, hlSides: mode === 'hyp' ? [2] : [] }), `Un triangle rectangle en ${v}`)
  },
  'tri-rect-isocele'(v = 'A', mode = '') {
    const lab = triLabels(v), pts = [[95, 45], [95, 185], [235, 185]]
    return svgWrap('0 0 320 225', geo({ pts, lab, right: 1, ticks: { 0: 1, 1: 1 }, hlSides: mode === 'hyp' ? [2] : [] }), `Un triangle rectangle isocèle en ${v}`)
  },
  'tri-cotes'(a = 5, b = 4, c = 2) {            // a, b, c en cm : on essaie de tracer le triangle
    const s = [+a, +b, +c].sort((x, y) => y - x), [M, s1, s2] = s, k = 220 / M, x0 = 50, y0 = 175, X = x0 + M * k
    let g = L(x0, y0, X, y0, DC.ink, 6) + T((x0 + X) / 2, y0 + 32, M + ' cm', { fill: DC.pink })
    if (s1 + s2 > M) {
      const px = (s1 * s1 - s2 * s2 + M * M) / (2 * M), py = Math.sqrt(Math.max(0, s1 * s1 - px * px))
      const A = [x0 + px * k, y0 - py * k]
      g = geo({ pts: [[x0, y0], A, [X, y0]], lens: { 0: s1 + ' cm', 1: s2 + ' cm', 2: M + ' cm' }, fill: DC.mint })
      return svgWrap('0 0 320 225', g, `Triangle de côtés ${M}, ${s1} et ${s2} cm : on peut le tracer`)
    }
    const ang = .55, e1 = [x0 + Math.cos(ang) * s1 * k, y0 - Math.sin(ang) * s1 * k], e2 = [X - Math.cos(ang) * s2 * k, y0 - Math.sin(ang) * s2 * k]
    g += L(x0, y0, ...e1, DC.pink, 6) + L(X, y0, ...e2, DC.pink, 6) + T(e1[0] - 30, e1[1] + 10, s1 + ' cm', { fill: DC.pink }) + T(e2[0] + 34, e2[1] + 10, s2 + ' cm', { fill: DC.pink })
    g += T((e1[0] + e2[0]) / 2 + 20, Math.min(e1[1], e2[1]) - 38, '✗ ils ne se touchent pas', { size: 16, fill: '#d9534f' })
    return svgWrap('0 0 320 225', g, `Côtés ${M}, ${s1} et ${s2} cm : on ne peut pas tracer le triangle`)
  },
  quad(hl = '') {                    // quadrilatère quelconque ABCD, comme sur la feuille de cours ; hl = côtés à surligner, ex. AB.BC
    const SIDES = ['AB', 'BC', 'CD', 'DA'], hs = String(hl).toUpperCase().split(/[.,]/).map((x) => SIDES.indexOf(x) >= 0 ? SIDES.indexOf(x) : SIDES.indexOf(x.split('').reverse().join(''))).filter((i) => i >= 0)
    return svgWrap('0 0 320 220', geo({ pts: [[60, 180], [100, 50], [250, 30], [275, 185]], lab: letters('ABCD', 4), hlSides: hs, dots: true }), 'Un quadrilatère ABCD')
  },
  codage(k = 'carre') {              // une figure codée sans lettres : on la reconnaît seulement au codage
    const P = { carre: [[95, 35], [225, 35], [225, 165], [95, 165]], rect: [[40, 55], [280, 55], [280, 160], [40, 160]], losange: [[160, 25], [265, 105], [160, 185], [55, 105]] }[k] || [[95, 35], [225, 35], [225, 165], [95, 165]]
    const tk = k === 'rect' ? { 0: 2, 1: 1, 2: 2, 3: 1 } : { 0: 1, 1: 1, 2: 1, 3: 1 }
    let out = geo({ pts: P, ticks: tk, right: k === 'losange' ? null : 0 })
    if (k !== 'losange') for (const i of [1, 2, 3]) { const v = P[i], a = P[(i + 3) % 4], b = P[(i + 1) % 4], r = 18, n1 = Math.hypot(a[0] - v[0], a[1] - v[1]), n2 = Math.hypot(b[0] - v[0], b[1] - v[1]), u1 = [(a[0] - v[0]) / n1, (a[1] - v[1]) / n1], u2 = [(b[0] - v[0]) / n2, (b[1] - v[1]) / n2]
      out += `<polyline points="${v[0] + u1[0] * r},${v[1] + u1[1] * r} ${v[0] + (u1[0] + u2[0]) * r},${v[1] + (u1[1] + u2[1]) * r} ${v[0] + u2[0] * r},${v[1] + u2[1] * r}" fill="none" stroke="${DC.ink}" stroke-width="4"/>` }
    return svgWrap('0 0 320 210', out, 'Une figure codée')
  },
  carre() { return svgWrap('0 0 320 220', geo({ pts: [[85, 35], [235, 35], [235, 185], [85, 185]], lab: letters('ABCD', 4), ticks: { 0: 1, 1: 1, 2: 1, 3: 1 }, right: 0 }), 'Un carré ABCD') },
  rectangle() { return svgWrap('0 0 320 220', geo({ pts: [[45, 55], [275, 55], [275, 170], [45, 170]], lab: letters('ABCD', 4), ticks: { 0: 2, 1: 1, 2: 2, 3: 1 }, right: 0 }), 'Un rectangle ABCD') },
  losange() { return svgWrap('0 0 320 225', geo({ pts: [[160, 40], [262, 115], [160, 190], [58, 115]], lab: letters('ABCD', 4), ticks: { 0: 1, 1: 1, 2: 1, 3: 1 } }), 'Un losange ABCD') },
  parallelogramme() { return svgWrap('0 0 320 220', geo({ pts: [[95, 45], [285, 45], [225, 175], [35, 175]], lab: letters('ABCD', 4), ticks: { 0: 2, 1: 1, 2: 2, 3: 1 } }), 'Un parallélogramme ABCD') },
  cercle() {
    return svgWrap('0 0 320 230', `<circle cx="160" cy="112" r="88" fill="${DC.soft}" stroke="${DC.ink}" stroke-width="5"/>${L(72, 112, 248, 112, DC.lil2, 5, '10 8')}${L(160, 112, 222, 50, DC.pink, 6)}
      <circle cx="160" cy="112" r="6" fill="${DC.ink}"/>${T(160, 140, 'O (centre)', { size: 17 })}${T(214, 76, 'rayon', { size: 17, fill: DC.pink, a: 'start' })}${T(160, 225, 'diamètre (pointillés)', { size: 16, fill: '#8a6384' })}`, 'Un cercle de centre O avec un rayon et un diamètre')
  },
  paralleles() { return svgWrap('0 0 320 180', L(20, 60, 300, 40) + L(20, 140, 300, 120) + T(300, 30, '(d)', { size: 18, a: 'end' }) + T(300, 112, '(d′)', { size: 18, a: 'end' }), 'Deux droites parallèles') },
  perpendiculaires() { return svgWrap('0 0 320 220', L(30, 160, 290, 160) + L(150, 20, 150, 200) + `<polyline points="150,138 172,138 172,160" fill="none" stroke="${DC.pink}" stroke-width="4"/>` + T(285, 150, '(d)', { size: 18, a: 'end' }) + T(160, 34, '(d′)', { size: 18, a: 'start' }), 'Deux droites perpendiculaires') },
  angle(kind = 'droit') {
    const deg = kind === 'aigu' ? 45 : kind === 'obtus' ? 130 : kind === 'plat' ? 180 : 90, r = 160, a = -deg * Math.PI / 180
    const end = [90 + Math.cos(a) * r, 180 + Math.sin(a) * r]
    let s = L(90, 180, 290, 180) + L(90, 180, ...end)
    s += kind === 'droit' ? `<polyline points="90,156 114,156 114,180" fill="none" stroke="${DC.pink}" stroke-width="4"/>` : `<path d="M140 180 A50 50 0 0 0 ${90 + Math.cos(a) * 50} ${180 + Math.sin(a) * 50}" fill="none" stroke="${DC.pink}" stroke-width="5"/>`
    return svgWrap(kind === 'obtus' ? '-40 0 340 210' : '0 0 320 210', s + T(80, 205, 'O', { size: 18 }), `Un angle ${kind}`)
  },
  segment() { return svgWrap('0 0 320 120', L(50, 60, 270, 60) + L(50, 48, 50, 72) + L(270, 48, 270, 72) + T(50, 100, 'A') + T(270, 100, 'B') + T(160, 40, '[AB]', { fill: DC.pink }), 'Le segment [AB]') },
  droite() { return svgWrap('0 0 320 120', L(10, 60, 310, 60) + `<circle cx="100" cy="60" r="6" fill="${DC.ink}"/><circle cx="220" cy="60" r="6" fill="${DC.ink}"/>` + T(100, 96, 'A') + T(220, 96, 'B') + T(160, 36, '(AB)', { fill: DC.pink }), 'La droite (AB)') },
  'demi-droite'() { return svgWrap('0 0 320 120', L(60, 60, 310, 60) + L(60, 48, 60, 72) + `<circle cx="200" cy="60" r="6" fill="${DC.ink}"/>` + T(60, 96, 'A') + T(200, 96, 'B') + T(160, 36, '[AB)', { fill: DC.pink }), 'La demi-droite [AB)') },
  cube() {
    const s = `<polygon points="70,80 130,40 260,40 200,80" fill="#f1ddf7" stroke="${DC.ink}" stroke-width="5" stroke-linejoin="round"/><polygon points="200,80 260,40 260,170 200,210" fill="#d9c8f5" stroke="${DC.ink}" stroke-width="5" stroke-linejoin="round"/>
      ${L(130, 40, 130, 170, DC.ink, 3, '9 8')}${L(130, 170, 260, 170, DC.ink, 3, '9 8')}${L(130, 170, 70, 210, DC.ink, 3, '9 8')}<rect x="70" y="80" width="130" height="130" fill="${DC.lil}" stroke="${DC.ink}" stroke-width="5"/>`
    return svgWrap('0 0 320 225', s, 'Un cube en perspective : les arêtes cachées sont en pointillés')
  },
  pave() {
    const s = `<polygon points="40,90 100,45 290,45 230,90" fill="#f1ddf7" stroke="${DC.ink}" stroke-width="5" stroke-linejoin="round"/><polygon points="230,90 290,45 290,150 230,195" fill="#d9c8f5" stroke="${DC.ink}" stroke-width="5" stroke-linejoin="round"/>
      ${L(100, 45, 100, 150, DC.ink, 3, '9 8')}${L(100, 150, 290, 150, DC.ink, 3, '9 8')}${L(100, 150, 40, 195, DC.ink, 3, '9 8')}<rect x="40" y="90" width="190" height="105" fill="${DC.lil}" stroke="${DC.ink}" stroke-width="5"/>
      ${T(135, 222, 'longueur', { size: 16, fill: DC.pink })}${T(20, 148, 'hauteur', { size: 16, fill: DC.pink, a: 'middle' })}`
    return svgWrap('0 0 320 230', s, 'Un pavé droit en perspective')
  },
  cylindre() { return svgWrap('0 0 320 230', `<rect x="90" y="45" width="140" height="140" fill="${DC.lil}"/><ellipse cx="160" cy="185" rx="70" ry="22" fill="${DC.lil}" stroke="${DC.ink}" stroke-width="5"/><rect x="92" y="45" width="136" height="138" fill="${DC.lil}"/>${L(90, 45, 90, 185)}${L(230, 45, 230, 185)}<ellipse cx="160" cy="45" rx="70" ry="22" fill="#f1ddf7" stroke="${DC.ink}" stroke-width="5"/>`, 'Un cylindre') },
  pyramide() { return svgWrap('0 0 320 225', `<polygon points="60,180 200,200 160,40" fill="${DC.lil}" stroke="${DC.ink}" stroke-width="5" stroke-linejoin="round"/><polygon points="200,200 270,160 160,40" fill="#d9c8f5" stroke="${DC.ink}" stroke-width="5" stroke-linejoin="round"/>${L(60, 180, 130, 145, DC.ink, 3, '9 8')}${L(130, 145, 270, 160, DC.ink, 3, '9 8')}${L(130, 145, 160, 40, DC.ink, 3, '9 8')}`, 'Une pyramide') },
  cone() { return svgWrap('0 0 320 225', `<polygon points="90,180 230,180 160,30" fill="${DC.lil}" stroke="${DC.ink}" stroke-width="5" stroke-linejoin="round"/><ellipse cx="160" cy="180" rx="70" ry="20" fill="${DC.lil}" stroke="${DC.ink}" stroke-width="5"/>`, 'Un cône') },
  sphere() { return svgWrap('0 0 320 225', `<circle cx="160" cy="112" r="90" fill="${DC.lil}" stroke="${DC.ink}" stroke-width="5"/><ellipse cx="160" cy="112" rx="90" ry="26" fill="none" stroke="${DC.ink}" stroke-width="3" stroke-dasharray="9 8"/>`, 'Une boule (sphère)') },
  fraction(a = 1, b = 4) {
    b = Math.max(1, Math.min(12, +b || 4)); a = Math.max(0, Math.min(b, +a || 0))
    let s = ''
    for (let i = 0; i < b; i++) {
      const a1 = -Math.PI / 2 + i * 2 * Math.PI / b, a2 = a1 + 2 * Math.PI / b, r = 88
      s += b === 1 ? `<circle cx="160" cy="110" r="${r}" fill="${i < a ? DC.pink : '#fff'}" stroke="${DC.ink}" stroke-width="4"/>`
        : `<path d="M160 110 L${160 + r * Math.cos(a1)} ${110 + r * Math.sin(a1)} A${r} ${r} 0 0 1 ${160 + r * Math.cos(a2)} ${110 + r * Math.sin(a2)} Z" fill="${i < a ? DC.pink : '#fff'}" stroke="${DC.ink}" stroke-width="4"/>`
    }
    return svgWrap('0 0 320 225', s + T(160, 222, `${a}/${b}`, { size: 22 }), `Un disque partagé en ${b} parts, ${a} colorées`)
  },

  // ═════ Physique-chimie ═════
  'nature-synth'() { return svgWrap('0 0 320 200', `<rect x="58" y="110" width="22" height="60" fill="#8a4b1f"/><circle cx="69" cy="88" r="48" fill="#7cc576" stroke="${DC.ink}" stroke-width="4"/>${T(70, 194, 'naturelle', { size: 18 })}
    <rect x="215" y="40" width="26" height="20" rx="4" fill="${DC.pink}" stroke="${DC.ink}" stroke-width="3"/><path d="M200 70 Q200 60 215 58 H241 Q256 60 256 70 V170 Q256 178 248 178 H208 Q200 178 200 170 Z" fill="${DC.ice}" stroke="${DC.ink}" stroke-width="4"/>${T(228, 194, 'synthétique', { size: 18 })}`, 'Un arbre (naturel) et une bouteille en plastique (synthétique)') },
  'macro-micro'() { return svgWrap('0 0 320 200', `<ellipse cx="80" cy="95" rx="55" ry="32" fill="#fff" stroke="${DC.ink}" stroke-width="5"/><circle cx="80" cy="95" r="20" fill="${DC.water}"/><circle cx="80" cy="95" r="9" fill="${DC.ink}"/>${T(80, 170, 'à l’œil nu', { size: 18 })}
    <circle cx="225" cy="85" r="48" fill="${DC.mint}" stroke="${DC.ink}" stroke-width="6"/>${L(258, 120, 296, 160, DC.ink, 12)}${[[210, 70], [235, 68], [222, 92], [246, 96], [205, 100], [230, 112]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${DC.pink}"/>`).join('')}${T(225, 185, 'l’infiniment petit', { size: 18 })}`, 'Un œil (macroscopique) et une loupe sur de toutes petites billes (microscopique)') },
  'balance-cuisine'() { return svgWrap('0 0 320 210', `<ellipse cx="160" cy="70" rx="110" ry="16" fill="${DC.lil}" stroke="${DC.ink}" stroke-width="5"/><rect x="150" y="84" width="20" height="30" fill="${DC.grey}" stroke="${DC.ink}" stroke-width="4"/>
    <rect x="50" y="112" width="220" height="80" rx="18" fill="${DC.pink}" stroke="${DC.ink}" stroke-width="5"/><rect x="100" y="132" width="120" height="42" rx="8" fill="${DC.mint}" stroke="${DC.ink}" stroke-width="4"/>${T(160, 162, '1,000 kg', { size: 22 })}
    <circle cx="130" cy="40" r="26" fill="#ff7b6b" stroke="${DC.ink}" stroke-width="4"/><circle cx="185" cy="40" r="26" fill="#ff7b6b" stroke="${DC.ink}" stroke-width="4"/>`, 'Une balance qui affiche 1,000 kg') },
  'cube-1dm3'() {
    const s = `<polygon points="60,80 120,40 250,40 190,80" fill="#f1ddf7" stroke="${DC.ink}" stroke-width="5" stroke-linejoin="round"/><polygon points="190,80 250,40 250,170 190,210" fill="#d9c8f5" stroke="${DC.ink}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="60" y="80" width="130" height="130" fill="${DC.lil}" stroke="${DC.ink}" stroke-width="5"/><rect x="62" y="140" width="126" height="68" fill="${DC.water}" opacity=".6"><animate attributeName="y" from="208" to="140" dur="2.5s" fill="freeze"/><animate attributeName="height" from="0" to="68" dur="2.5s" fill="freeze"/></rect>
      ${T(125, 232, '10 cm', { fill: DC.pink })}${T(30, 150, '10 cm', { fill: DC.pink })}${T(250, 212, '10 cm', { fill: DC.pink })}${T(285, 110, '= 1 L', { size: 26 })}`
    return svgWrap('0 0 320 240', s, 'Un cube de 10 cm de côté, soit 1 dm³, contient 1 litre')
  },
  // ═════════ Dessins des leçons (conjugaison, nombres, dictée, géométrie, matière) ═════════
  etats3() {   // solide / liquide / gaz côte à côte
    const dots = Array.from({ length: 14 }, (_, i) => `<circle cx="${245 + (i * 37) % 70}" cy="${40 + (i * 23) % 70}" r="5" fill="${DC.water}"/>`).join('')
    return svgWrap('0 0 340 160', `<rect x="20" y="55" width="70" height="60" rx="8" fill="${DC.ice}" stroke="${DC.ink}" stroke-width="3"/>` + T(55, 145, 'Solide', { size: 16 }) +
      `<path d="M130 40v70a10 10 0 0 0 10 10h50a10 10 0 0 0 10-10V40" fill="none" stroke="${DC.ink}" stroke-width="3"/><path d="M132 75h66v35a8 8 0 0 1-8 8h-50a8 8 0 0 1-8-8z" fill="${DC.water}" opacity=".75"/>` + T(165, 145, 'Liquide', { size: 16 }) +
      `<rect x="235" y="30" width="85" height="90" rx="8" fill="#fff" stroke="${DC.ink}" stroke-width="3"/>${dots}` + T(277, 145, 'Gaz', { size: 16 }), 'Solide, liquide et gaz')
  },
  'verbe'(rad = 'chant', ter = 'ons') {
    const w1 = 22 + rad.length * 17, w2 = 22 + ter.length * 17, x0 = (340 - w1 - w2 - 6) / 2
    return svgWrap('0 0 340 140', T(170, 28, 'nous', { size: 20, fill: '#6b6890' }) +
      `<rect x="${x0}" y="45" width="${w1}" height="54" rx="12" fill="#3b30f0"/>` + T(x0 + w1 / 2, 82, rad, { size: 28, fill: '#fff' }) +
      `<rect x="${x0 + w1 + 6}" y="45" width="${w2}" height="54" rx="12" fill="#ff3ea5"/>` + T(x0 + w1 + 6 + w2 / 2, 82, ter, { size: 28, fill: '#fff' }) +
      T(x0 + w1 / 2, 126, 'radical', { size: 16, fill: '#3b30f0' }) + T(x0 + w1 + 6 + w2 / 2, 126, 'terminaison', { size: 16, fill: '#ff3ea5' }), 'Le radical et la terminaison')
  },
  groupes() {
    const col = (x, t, c, vs) => `<rect x="${x}" y="8" width="104" height="40" rx="10" fill="${c}"/>` + T(x + 52, 34, t, { size: 16, fill: '#fff' }) + vs.map((v, i) => T(x + 52, 76 + i * 26, v, { size: 16 })).join('')
    return svgWrap('0 0 340 160', col(4, '1er groupe', '#3b30f0', ['chanter', 'jouer', 'manger']) + col(118, '2e groupe', '#ff3ea5', ['finir', 'choisir', 'grandir']) + col(232, '3e groupe', '#ff4a1c', ['prendre', 'voir', 'aller']), 'Les trois groupes de verbes')
  },
  compose(aux = 'ai', pp = 'chanté') {
    return svgWrap('0 0 340 140', T(60, 82, 'j’', { size: 30 }) + `<rect x="80" y="45" width="90" height="56" rx="12" fill="#ffd60a"/>` + T(125, 82, aux, { size: 28 }) + `<rect x="180" y="45" width="140" height="56" rx="12" fill="#3b30f0"/>` + T(250, 82, pp, { size: 26, fill: '#fff' }) +
      T(125, 128, 'auxiliaire', { size: 15, fill: '#a68700' }) + T(250, 128, 'participe passé', { size: 15, fill: '#3b30f0' }), 'Auxiliaire et participe passé')
  },
  frise(k = 'present') {   // la flèche du temps : passé · maintenant · futur
    let mark = ''
    if (k === 'present') mark = `<circle cx="170" cy="70" r="13" fill="#ff3ea5"/>` + T(170, 40, 'je chante', { size: 17, fill: '#ff3ea5' })
    if (k === 'imparfait') mark = `<rect x="40" y="58" width="100" height="24" rx="12" fill="#2fb4ff" opacity=".85"/>` + T(90, 40, 'le décor, l’habitude', { size: 15, fill: '#1286cc' })
    if (k === 'passe-simple') mark = `<path d="M102 46 88 72h12l-6 22 20-30h-12l8-18z" fill="#ff4a1c"/>` + T(100, 38, 'action soudaine', { size: 15, fill: '#ff4a1c' })
    if (k === 'futur') mark = `<circle cx="265" cy="70" r="13" fill="#19b36b"/>` + T(265, 40, 'je chanterai', { size: 16, fill: '#19b36b' })
    if (k === 'conditionnel') mark = `<path d="M240 74a14 14 0 0 1 4-27 18 18 0 0 1 34 3 12 12 0 0 1 0 24z" fill="#c9b6f0"/>` + T(262, 36, 'si… j’aimerais', { size: 15, fill: '#6d28d9' })
    if (k === 'compose') mark = `<circle cx="100" cy="70" r="11" fill="#ffd60a"/>` + arrow(110, 62, 158, 62, '#ffd60a', 4) + T(110, 40, 'j’ai chanté', { size: 16, fill: '#a68700' })
    return svgWrap('0 0 340 125', arrow(15, 70, 325, 70, DC.ink, 5) + L(170, 58, 170, 82, DC.ink, 4) + T(60, 108, 'passé', { size: 15, fill: '#6b6890' }) + T(170, 108, 'maintenant', { size: 15, fill: '#6b6890' }) + T(285, 108, 'futur', { size: 15, fill: '#6b6890' }) + mark, 'La flèche du temps')
  },
  conjtab(k = 'present-er') {
    const D2 = { 'present-er': ['chanter · présent', 'chant', ['e', 'es', 'e', 'ons', 'ez', 'ent']], 'imparfait': ['finir · imparfait', 'finiss', ['ais', 'ais', 'ait', 'ions', 'iez', 'aient']], 'ps-er': ['arriver · passé simple', 'arriv', ['ai', 'as', 'a', 'âmes', 'âtes', 'èrent']],
      'futur': ['chanter · futur', 'chanter', ['ai', 'as', 'a', 'ons', 'ez', 'ont']], 'ps-autres': ['finir · passé simple', 'fin', ['is', 'is', 'it', 'îmes', 'îtes', 'irent']], 'etre': ['être · présent', '', ['suis', 'es', 'est', 'sommes', 'êtes', 'sont']] }[k] || ['', '', []]
    const P = ['je', 'tu', 'il', 'nous', 'vous', 'ils']
    return svgWrap('0 0 340 200', T(170, 22, D2[0], { size: 16, fill: '#3b30f0' }) + P.map((p, i) => { const x = i < 3 ? 20 : 180, y = 56 + (i % 3) * 48
      return `<rect x="${x}" y="${y - 26}" width="148" height="38" rx="10" fill="#f4f1fb"/>` + T(x + 10, y, p, { size: 15, a: 'start', fill: '#6b6890' }) + `<text x="${x + 52}" y="${y}" font-family="Fredoka, sans-serif" font-weight="700" font-size="17"><tspan fill="#14123a">${D2[1]}</tspan><tspan fill="#ff3ea5">${D2[2][i]}</tspan></text>` }).join(''), 'Tableau de conjugaison')
  },
  imperatif() {
    return svgWrap('0 0 340 140', `<path d="M40 20h260a16 16 0 0 1 16 16v50a16 16 0 0 1-16 16H120l-30 26 6-26H40a16 16 0 0 1-16-16V36a16 16 0 0 1 16-16z" fill="#ffd60a"/>` + T(170, 58, 'Range ta chambre !', { size: 24 }) + T(170, 86, 'pas de sujet · un ordre', { size: 14, fill: '#6b5b00' }), 'Un ordre à l’impératif')
  },
  'e-er'() {
    return svgWrap('0 0 340 150', `<rect x="10" y="15" width="150" height="120" rx="16" fill="#e9fbf2"/>` + T(85, 48, 'j’ai mang<tspan fill="#19b36b">é</tspan>', { size: 20 }) + T(85, 80, '→ j’ai vendu', { size: 17, fill: '#19b36b' }) + T(85, 112, 'é', { size: 30, fill: '#19b36b' }) +
      `<rect x="180" y="15" width="150" height="120" rx="16" fill="#fff0f7"/>` + T(255, 48, 'je vais mang<tspan fill="#ff3ea5">er</tspan>', { size: 18 }) + T(255, 80, '→ je vais vendre', { size: 16, fill: '#ff3ea5' }) + T(255, 112, 'er', { size: 30, fill: '#ff3ea5' }), 'É ou er : le test de vendre')
  },
  participes() {
    const c = [['-é', 'chanté', '#3b30f0'], ['-i', 'fini', '#ff3ea5'], ['-u', 'vu', '#19b36b'], ['-is', 'pris', '#ff4a1c'], ['-it', 'dit', '#2fb4ff'], ['-t', 'fait', '#a68700']]
    return svgWrap('0 0 340 150', c.map(([e, w, col], i) => { const x = 10 + (i % 3) * 110, y = 14 + Math.floor(i / 3) * 66; return `<rect x="${x}" y="${y}" width="100" height="56" rx="12" fill="${col}"/>` + T(x + 50, y + 25, e, { size: 20, fill: '#fff' }) + T(x + 50, y + 47, w, { size: 15, fill: '#fff' }) }).join(''), 'Les terminaisons des participes passés')
  },
  'etre-avoir'() {
    return svgWrap('0 0 340 160', `<rect x="10" y="10" width="155" height="140" rx="16" fill="#ffd60a"/>` + T(87, 40, 'être', { size: 24 }) + ['aller · venir', 'partir · arriver', 'tomber · rester', 'naître · mourir'].map((t, i) => T(87, 70 + i * 22, t, { size: 14 })).join('') +
      `<rect x="175" y="10" width="155" height="140" rx="16" fill="#3b30f0"/>` + T(252, 40, 'avoir', { size: 24, fill: '#fff' }) + T(252, 80, 'tous les autres', { size: 15, fill: '#fff' }) + T(252, 104, 'j’ai mangé', { size: 15, fill: '#fff' }) + T(252, 126, 'j’ai fini', { size: 15, fill: '#fff' }), 'Être ou avoir')
  },
  rangs(n = '4052,37') {
    const H = ['M', 'C', 'D', 'U', ',', 'd', 'c', 'm'], parts = n.split(','), ent = parts[0].padStart(4, ' '), dec = (parts[1] || '').padEnd(3, ' '), dg = [...ent, ',', ...dec]
    const cols = ['#3b30f0', '#3b30f0', '#3b30f0', '#3b30f0', '#14123a', '#ff3ea5', '#ff3ea5', '#ff3ea5']
    return svgWrap('0 0 340 130', H.map((h0, i) => { const x = 8 + i * 41; return h0 === ',' ? T(x + 18, 90, ',', { size: 34 }) : `<rect x="${x}" y="14" width="36" height="34" rx="8" fill="${cols[i]}"/>` + T(x + 18, 38, h0, { size: 17, fill: '#fff' }) + `<rect x="${x}" y="58" width="36" height="44" rx="8" fill="#f4f1fb"/>` + T(x + 18, 90, dg[i].trim(), { size: 24 }) }).join('') +
      T(90, 124, 'partie entière', { size: 13, fill: '#3b30f0' }) + T(270, 124, 'dixièmes · centièmes · millièmes', { size: 11, fill: '#ff3ea5' }), 'Le tableau des rangs')
  },
  chiffres() {
    return svgWrap('0 0 340 140', [...'0123456789'].map((d, i) => `<rect x="${8 + i * 32.6}" y="10" width="28" height="36" rx="7" fill="#f4f1fb"/>` + T(22 + i * 32.6, 36, d, { size: 19 })).join('') + T(170, 70, '10 chiffres', { size: 14, fill: '#6b6890' }) +
      `<rect x="70" y="82" width="200" height="48" rx="12" fill="#3b30f0"/>` + T(170, 115, '2 024,5', { size: 28, fill: '#fff' }), 'Chiffres et nombre')
  },
  dixiemes(a = 3) {
    return svgWrap('0 0 340 120', Array.from({ length: 10 }, (_, i) => `<rect x="${20 + i * 30}" y="20" width="28" height="50" fill="${i < a ? '#ff3ea5' : '#f4f1fb'}" stroke="#fff" stroke-width="2"/>`).join('') + T(170, 96, `1 unité = 10 dixièmes · ici ${a} dixièmes = 0,${a}`, { size: 15 }), 'Les dixièmes')
  },
  compare(a = '2,5', b = '2,39') {
    const row = (y, s, hl) => [...s].map((ch, i) => `<rect x="${90 + i * 38}" y="${y}" width="34" height="42" rx="8" fill="${i === hl ? '#ffd60a' : '#f4f1fb'}"/>` + T(107 + i * 38, y + 30, ch, { size: 24 })).join('')
    const aa = a.split(',')[0] + ',' + (a.split(',')[1] || '').padEnd(2, '0')
    return svgWrap('0 0 340 150', row(14, aa, 2) + row(70, b, 2) + T(170, 140, '5 dixièmes > 3 dixièmes', { size: 16, fill: '#ff3ea5' }), 'Comparer deux décimaux')
  },
  'droite-num'(a = 7, b = 8, v = 7.38) {
    const X = (t) => 30 + (t - a) / (b - a) * 280
    return svgWrap('0 0 340 120', arrow(15, 70, 330, 70, DC.ink, 4) + Array.from({ length: 11 }, (_, i) => L(30 + i * 28, i % 5 ? 62 : 56, 30 + i * 28, i % 5 ? 78 : 84, DC.ink, i % 5 ? 2 : 4)).join('') +
      T(30, 104, String(a), { size: 18 }) + T(310, 104, String(b), { size: 18 }) + `<circle cx="${X(v)}" cy="70" r="9" fill="#ff3ea5"/>` + T(X(v), 40, String(v).replace('.', ','), { size: 18, fill: '#ff3ea5' }), 'Une demi-droite graduée')
  },
  arrondi() {
    return svgWrap('0 0 340 130', arrow(15, 70, 330, 70, DC.ink, 4) + L(40, 56, 40, 84, DC.ink, 4) + L(300, 56, 300, 84, DC.ink, 4) + L(170, 60, 170, 80, DC.ink, 2) + T(40, 106, '12,7', { size: 17 }) + T(300, 106, '12,8', { size: 18, fill: '#19b36b' }) + T(170, 104, '12,75', { size: 13, fill: '#6b6890' }) +
      `<circle cx="248" cy="70" r="9" fill="#ff3ea5"/>` + T(248, 40, '12,76', { size: 17, fill: '#ff3ea5' }) + arrow(258, 48, 292, 58, '#19b36b', 3) + T(170, 128, 'plus près de 12,8', { size: 14, fill: '#19b36b' }), 'Arrondir au dixième')
  },
  'fraction-eq'() {
    const bar = (y, n, k, t) => Array.from({ length: n }, (_, i) => `<rect x="${40 + i * 240 / n}" y="${y}" width="${240 / n}" height="30" fill="${i < k ? '#3b30f0' : '#f4f1fb'}" stroke="#fff" stroke-width="2"/>`).join('') + T(310, y + 22, t, { size: 17 })
    return svgWrap('0 0 340 150', bar(10, 2, 1, '1/2') + bar(55, 4, 2, '2/4') + bar(100, 10, 5, '5/10') + T(20, 76, '=', { size: 22 }), 'Fractions égales')
  },
  'fraction-qte'(a = 3, b = 4, n = 20) {
    const per = n / b
    return svgWrap('0 0 340 150', Array.from({ length: b }, (_, g) => `<rect x="${8 + g * 82}" y="10" width="76" height="96" rx="12" fill="${g < a ? '#fff0f7' : '#f4f1fb'}"/>` + Array.from({ length: per }, (_, i) => `<circle cx="${26 + g * 82 + (i % 3) * 20}" cy="${32 + Math.floor(i / 3) * 24}" r="8" fill="${g < a ? '#ff3ea5' : '#c7ccd6'}"/>`).join('')).join('') +
      T(170, 136, `${n} ÷ ${b} = ${per}, puis ${per} × ${a} = ${per * a}`, { size: 16 }), 'Une fraction d’une quantité')
  },
  operations() {
    const o = [['+', 'somme', '#3b30f0'], ['−', 'différence', '#ff3ea5'], ['×', 'produit', '#ff4a1c'], ['÷', 'quotient', '#19b36b']]
    return svgWrap('0 0 340 120', o.map(([s0, n, c], i) => `<rect x="${6 + i * 83}" y="10" width="78" height="100" rx="14" fill="${c}"/>` + T(45 + i * 83, 62, s0, { size: 40, fill: '#fff' }) + T(45 + i * 83, 96, n, { size: 13, fill: '#fff' })).join(''), 'Le vocabulaire des opérations')
  },
  virgule() {
    return svgWrap('0 0 340 140', T(60, 50, '3,47 × 100', { size: 20, a: 'start' }) + `<text x="60" y="105" font-family="Fredoka, sans-serif" font-weight="700" font-size="34" fill="#14123a">3<tspan fill="#ff3ea5">,</tspan>47</text>` +
      `<path d="M95 112q20 22 42 0M137 112q20 22 42 0" fill="none" stroke="#ff3ea5" stroke-width="3"/>` + T(270, 105, '= 347', { size: 34, fill: '#3b30f0' }) + T(170, 136, 'la virgule avance de 2 rangs', { size: 14, fill: '#ff3ea5' }), 'Multiplier par 100')
  },
  'mult-dec'() {
    return svgWrap('0 0 340 150', T(170, 36, '2,4 × 1,3', { size: 26 }) + T(170, 76, '24 × 13 = 312', { size: 22, fill: '#3b30f0' }) + T(170, 118, '→ 3,12', { size: 28, fill: '#ff3ea5' }) + T(170, 142, '1 + 1 = 2 chiffres après la virgule', { size: 13, fill: '#6b6890' }), 'Multiplier deux décimaux')
  },
  priorites() {
    return svgWrap('0 0 340 150', T(170, 46, '5 + 3 × 4', { size: 34 }) + `<path d="M150 58q32 22 64 0" fill="none" stroke="#ff3ea5" stroke-width="4"/>` + T(182, 96, '① 3 × 4 = 12', { size: 18, fill: '#ff3ea5' }) + T(170, 132, '② 5 + 12 = 17', { size: 22, fill: '#3b30f0' }), 'Les priorités de calcul')
  },
  division(n = 47, d = 5) {
    const q = Math.floor(n / d), r = n % d
    return svgWrap('0 0 340 160', Array.from({ length: d }, (_, g) => `<rect x="${6 + g * 58}" y="10" width="52" height="92" rx="10" fill="#f4f1fb"/>` + Array.from({ length: q }, (_, i) => `<circle cx="${20 + g * 58 + (i % 3) * 12}" cy="${26 + Math.floor(i / 3) * 16}" r="5" fill="#3b30f0"/>`).join('')).join('') +
      Array.from({ length: r }, (_, i) => `<circle cx="${304 + i * 14}" cy="56" r="5" fill="#ff3ea5"/>`).join('') + T(170, 132, `${n} = ${d} × ${q} + ${r}`, { size: 22 }) + T(170, 154, `quotient ${q} · reste ${r}`, { size: 13, fill: '#ff3ea5' }), 'La division euclidienne')
  },
  divisibilite() {
    const c = [['÷ 2', 'finit par 0, 2, 4, 6, 8', '#3b30f0'], ['÷ 5', 'finit par 0 ou 5', '#ff3ea5'], ['÷ 3', 'somme des chiffres : table de 3', '#19b36b']]
    return svgWrap('0 0 340 160', c.map(([a, b, col], i) => `<rect x="8" y="${8 + i * 50}" width="324" height="44" rx="12" fill="${col}"/>` + T(46, 38 + i * 50, a, { size: 20, fill: '#fff' }) + T(84, 37 + i * 50, b, { size: 14, fill: '#fff', a: 'start' })).join(''), 'Les critères de divisibilité')
  },
  propor() {
    return svgWrap('0 0 340 150', ['cahiers', 'prix (€)'].map((t, r) => `<rect x="6" y="${20 + r * 52}" width="90" height="44" rx="10" fill="#3b30f0"/>` + T(51, 48 + r * 52, t, { size: 14, fill: '#fff' }) + [[1, '1,5'], [2, '3'], [5, '7,5'], [10, '15']].map((v, i) => `<rect x="${102 + i * 58}" y="${20 + r * 52}" width="54" height="44" rx="10" fill="#f4f1fb"/>` + T(129 + i * 58, 48 + r * 52, String(v[r]), { size: 17 })).join('')).join('') +
      arrow(320, 46, 320, 92, '#ff3ea5', 3) + T(300, 140, '× 1,5', { size: 18, fill: '#ff3ea5' }), 'Un tableau de proportionnalité')
  },
  unite() {
    return svgWrap('0 0 340 150', Array.from({ length: 4 }, (_, i) => `<rect x="${10 + i * 34}" y="20" width="28" height="44" rx="6" fill="#ffd60a"/>`).join('') + T(80, 92, '4 places = 28 €', { size: 15 }) + arrow(160, 42, 205, 42, '#ff3ea5', 4) + T(182, 30, '÷ 4', { size: 14, fill: '#ff3ea5' }) +
      `<rect x="215" y="20" width="28" height="44" rx="6" fill="#ffd60a"/>` + T(270, 92, '1 place = 7 €', { size: 15, fill: '#3b30f0' }) + T(170, 136, '7 places : 7 × 7 = 49 €', { size: 18, fill: '#19b36b' }), 'Le passage à l’unité')
  },
  pourcent(n = 25) {
    return svgWrap('0 0 340 170', Array.from({ length: 100 }, (_, i) => `<rect x="${20 + (i % 10) * 13}" y="${14 + Math.floor(i / 10) * 13}" width="11" height="11" rx="2" fill="${i < n ? '#ff3ea5' : '#f4f1fb'}"/>`).join('') + T(250, 80, `${n} %`, { size: 40, fill: '#ff3ea5' }) + T(250, 110, `${n} sur 100`, { size: 16 }) + T(250, 134, n == 25 ? '= le quart' : n == 50 ? '= la moitié' : '', { size: 15, fill: '#6b6890' }), 'Un pourcentage')
  },
  symetrie() {
    const half = `<path d="M170 30C120 10 70 30 80 70c5 25 40 30 90 20z" fill="#ff3ea5"/><path d="M170 95C125 100 95 125 110 145c15 15 45 0 60-30z" fill="#ffd60a"/>`
    return svgWrap('0 0 340 170', half + `<g transform="translate(340 0) scale(-1 1)">${half}</g>` + L(170, 6, 170, 165, '#3b30f0', 4, '8 8') + T(300, 160, 'axe', { size: 15, fill: '#3b30f0' }), 'Une figure symétrique')
  },
  mediatrice() {
    return svgWrap('0 0 340 170', L(60, 100, 280, 100, DC.ink, 5) + `<circle cx="60" cy="100" r="6" fill="${DC.ink}"/><circle cx="280" cy="100" r="6" fill="${DC.ink}"/>` + T(50, 128, 'A', { size: 18 }) + T(290, 128, 'B', { size: 18 }) +
      L(170, 10, 170, 165, '#ff3ea5', 5) + `<polyline points="170,86 184,86 184,100" fill="none" stroke="#ff3ea5" stroke-width="3"/>` + `<circle cx="170" cy="100" r="6" fill="#ffd60a"/>` + T(120, 86, 'milieu', { size: 14, fill: '#a68700' }) + T(250, 30, 'médiatrice', { size: 16, fill: '#ff3ea5' }), 'La médiatrice d’un segment')
  },
  axes() {
    return svgWrap('0 0 340 170', `<rect x="105" y="20" width="130" height="130" fill="#ffd9ea" stroke="${DC.ink}" stroke-width="4"/>` + [[170, 8, 170, 162], [93, 85, 247, 85], [95, 10, 245, 160], [245, 10, 95, 160]].map(([a, b, c, d]) => L(a, b, c, d, '#3b30f0', 3, '7 6')).join('') + T(290, 90, '4 axes', { size: 18, fill: '#3b30f0' }), 'Les axes de symétrie du carré')
  },
  aire(L0 = 6, l0 = 4) {
    return svgWrap('0 0 340 170', Array.from({ length: L0 * l0 }, (_, i) => `<rect x="${50 + (i % L0) * 32}" y="${14 + Math.floor(i / L0) * 32}" width="30" height="30" rx="4" fill="${i % 2 ? '#ffd60a' : '#ffe680'}"/>`).join('') +
      T(146, 160, `${L0} × ${l0} = ${L0 * l0} carreaux de 1 cm²`, { size: 16 }), 'L’aire d’un rectangle')
  },
  'tableau-long'() { const u = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm']; return svgWrap('0 0 340 110', u.map((x, i) => `<rect x="${6 + i * 47}" y="20" width="42" height="44" rx="8" fill="${i === 3 ? '#3b30f0' : '#f4f1fb'}"/>` + T(27 + i * 47, 49, x, { size: 16, fill: i === 3 ? '#fff' : DC.ink })).join('') + arrow(30, 88, 310, 88, '#ff3ea5', 4) + T(170, 108, '× 10 à chaque case', { size: 15, fill: '#ff3ea5' }), 'Le tableau de conversion des longueurs') },
  horloge(h1 = 8, m1 = 50) {
    const clock = (cx, h0, m0, c) => { const a1 = (h0 % 12 + m0 / 60) / 12 * 2 * Math.PI, a2 = m0 / 60 * 2 * Math.PI
      return `<circle cx="${cx}" cy="70" r="52" fill="#fff" stroke="${c}" stroke-width="5"/>` + Array.from({ length: 12 }, (_, i) => { const a = i / 12 * 2 * Math.PI; return L(cx + Math.sin(a) * 44, 70 - Math.cos(a) * 44, cx + Math.sin(a) * 48, 70 - Math.cos(a) * 48, DC.ink, 2) }).join('') +
        L(cx, 70, cx + Math.sin(a1) * 26, 70 - Math.cos(a1) * 26, DC.ink, 5) + L(cx, 70, cx + Math.sin(a2) * 40, 70 - Math.cos(a2) * 40, c, 3) + T(cx, 145, `${h0} h ${String(m0).padStart(2, '0')}`, { size: 17 }) }
    return svgWrap('0 0 340 160', clock(70, h1, m1, '#3b30f0') + clock(270, 10, 20, '#ff3ea5') + arrow(132, 70, 208, 70, '#19b36b', 4) + T(170, 56, '1 h 30', { size: 18, fill: '#19b36b' }), 'Calculer une durée')
  },
  dictee(k = 'methode') {
    if (k === 'methode') { const s0 = [['1', 'Je lis', '#3b30f0'], ['2', 'Je cache', '#ff3ea5'], ['3', 'J’écris', '#ffd60a'], ['4', 'Je vérifie', '#19b36b']]
      return svgWrap('0 0 340 120', s0.map(([n, t, c], i) => `<rect x="${6 + i * 83}" y="14" width="78" height="92" rx="14" fill="${c}"/>` + T(45 + i * 83, 52, n, { size: 30, fill: i === 2 ? DC.ink : '#fff' }) + T(45 + i * 83, 86, t, { size: 14, fill: i === 2 ? DC.ink : '#fff' })).join(''), 'La méthode pour apprendre une dictée') }
    if (k === 'sortes') { const s0 = [['Nom', 'un guerrier', '#3b30f0'], ['Adjectif', 'calme', '#ff3ea5'], ['Verbe', 'protéger', '#ff4a1c'], ['Invariable', 'malgré', '#19b36b']]
      return svgWrap('0 0 340 120', s0.map(([n, t, c], i) => `<rect x="${6 + i * 83}" y="14" width="78" height="92" rx="14" fill="${c}"/>` + T(45 + i * 83, 50, n, { size: 14, fill: '#fff' }) + T(45 + i * 83, 82, t, { size: 13, fill: '#fff' })).join(''), 'Les sortes de mots') }
    const W = { rouge: [['#ff4a1c', ['un guerrier', 'un seigneur', 'la loyauté', 'la fidélité', 'strict', 'protéger', 'au service de']]], vert: [['#19b36b', ['une armure', 'le katana', 'un archer', 'le château', 's’entraîner', 'combattre', 'chaque']]], violet: [['#8b5cf6', ['le courage', 'une promesse', 'le danger', 'calme', 'essentielle', 'respecter', 'malgré']]] }[k] || [['#3b30f0', []]]
    const [col, ws] = W[0]
    return svgWrap('0 0 340 160', ws.map((w, i) => { const x = 10 + (i % 3) * 110, y = 12 + Math.floor(i / 3) * 48; return `<rect x="${x}" y="${y}" width="102" height="40" rx="20" fill="${col}"/>` + T(x + 51, y + 26, w, { size: 13, fill: '#fff' }) }).join(''), 'Les mots de la dictée')
  },
  'tableau-masse'() { const u = ['kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg']; return svgWrap('0 0 340 110', u.map((x, i) => `<rect x="${6 + i * 47}" y="20" width="42" height="44" rx="8" fill="${i === 0 || i === 3 ? DC.soft : '#fff'}" stroke="${DC.ink}" stroke-width="3"/>` + T(27 + i * 47, 49, x, { size: 17 })).join('') + arrow(30, 88, 310, 88, DC.pink, 4) + T(170, 108, '× 10 à chaque case', { size: 15, fill: DC.pink }), 'Le tableau de conversion des masses') },
  'becher-balance'() { return svgWrap('0 0 320 230', `<rect x="40" y="170" width="240" height="44" rx="12" fill="#d9b8d0" stroke="${DC.ink}" stroke-width="5"/><rect x="120" y="180" width="80" height="24" rx="5" fill="${DC.mint}" stroke="${DC.ink}" stroke-width="3"/>${T(160, 199, '10 g', { size: 17 })}
    <path d="M105 40 V168 H215 V40" fill="#fff" stroke="${DC.ink}" stroke-width="6"/><rect x="108" y="110" width="104" height="56" fill="${DC.water}" opacity=".7"/>${L(195, 70, 215, 70, DC.ink, 3)}${L(200, 110, 215, 110, DC.ink, 3)}${L(195, 140, 215, 140, DC.ink, 3)}${T(255, 116, '10 mL', { size: 18, fill: DC.pink })}`, 'Un bécher avec 10 mL d’eau sur une balance qui affiche 10 g') },
  'formule-rho'() { return svgWrap('0 0 320 180', T(85, 108, 'ρ =', { size: 56 }) + T(205, 70, 'm', { size: 48, fill: DC.pink }) + L(165, 90, 245, 90, DC.ink, 6) + T(205, 150, 'V', { size: 48, fill: DC.water }) + T(272, 70, 'masse', { size: 15, a: 'start', fill: DC.pink }) + T(272, 140, 'volume', { size: 15, a: 'start', fill: DC.water }), 'La formule ρ = m / V') },
  'balance-sel-sucre'() { return svgWrap('0 0 320 210', `<polygon points="135,200 185,200 175,182 145,182" fill="${DC.pink}" stroke="${DC.ink}" stroke-width="4"/><rect x="155" y="60" width="10" height="124" fill="#d9b8d0" stroke="${DC.ink}" stroke-width="3"/>
    <g><animateTransform attributeName="transform" type="rotate" values="-10.8 160 71;-10.8 160 71;0 160 71" keyTimes="0;.3;1" dur="2s" fill="freeze"/>${L(50, 92, 270, 50, DC.ink, 8)}<circle cx="160" cy="71" r="8" fill="${DC.pink}" stroke="${DC.ink}" stroke-width="3"/>
    ${L(50, 92, 28, 140, DC.ink, 2.5)}${L(50, 92, 72, 140, DC.ink, 2.5)}${L(270, 50, 248, 98, DC.ink, 2.5)}${L(270, 50, 292, 98, DC.ink, 2.5)}
    <path d="M20 140 H80 Q50 158 20 140 Z" fill="${DC.lil}" stroke="${DC.ink}" stroke-width="3"/><path d="M240 98 H300 Q270 116 240 98 Z" fill="${DC.lil}" stroke="${DC.ink}" stroke-width="3"/>
    <rect x="36" y="112" width="28" height="27" fill="#f3f0f5" stroke="${DC.ink}" stroke-width="3"/><rect x="256" y="70" width="28" height="27" fill="#fff4d6" stroke="${DC.ink}" stroke-width="3"/></g>${T(50, 185, 'sel', { size: 18 })}${T(270, 140, 'sucre', { size: 18 })}`, 'Une balance qui penche du côté du sel') },
  cuillere() { return svgWrap('0 0 320 220', `<path d="M70 50 Q80 35 70 20 M110 50 Q120 35 110 20" fill="none" stroke="${DC.lil2}" stroke-width="5" stroke-linecap="round"/><path d="M190 120 Q232 120 232 150 Q232 180 190 180" fill="none" stroke="${DC.ink}" stroke-width="12"/>
    <path d="M30 80 H200 V185 Q200 210 175 210 H55 Q30 210 30 185 Z" fill="${DC.pink}" stroke="${DC.ink}" stroke-width="5"/><ellipse cx="115" cy="84" rx="85" ry="12" fill="#8d5a3b" stroke="${DC.ink}" stroke-width="4"/>
    ${L(135, 84, 290, 14, DC.ink, 14)}${L(135, 84, 290, 14, DC.grey, 7)}<g><animate attributeName="opacity" values=".2;1;.2" dur="1.5s" repeatCount="indefinite"/>${arrow(165, 56, 205, 38, '#e86a1c', 4)}${arrow(215, 34, 255, 16, DC.pink, 4)}</g>${T(115, 150, 'chaud !', { size: 18, fill: '#fff' })}`, 'Une cuillère en métal dans un chocolat chaud : la chaleur monte jusqu’au manche') },
  'podium-glacons'() { const b = (x, h, c, n, m) => `<rect x="${x}" y="${200 - h}" width="90" height="${h}" fill="${c}" stroke="${DC.ink}" stroke-width="4"><animate attributeName="y" from="200" to="${200 - h}" dur="1.2s" fill="freeze"/><animate attributeName="height" from="0" to="${h}" dur="1.2s" fill="freeze"/></rect>${T(x + 45, 200 - h + 34, n, { size: 26 })}${T(x + 45, 200 - h - 12, m, { size: 16 })}`
    return svgWrap('0 0 320 210', b(20, 90, DC.lil, '2', 'Bois') + b(115, 130, DC.sun, '1', 'Aluminium') + b(210, 60, DC.mint, '3', 'Tissu'), 'Le podium des glaçons : 1 aluminium, 2 bois, 3 tissu') },
  circuit(state = 'on') {
    const on = state !== 'off'
    return svgWrap('0 -32 320 252', `${on ? `${L(160, -24, 160, -10, DC.sun, 5)}${L(128, -6, 118, -16, DC.sun, 5)}${L(192, -6, 202, -16, DC.sun, 5)}` : ''}
      <path d="M40 80 V30 H138 M182 30 H280 V170 H200 M120 170 H40 V120" fill="none" stroke="${DC.ink}" stroke-width="5"/><rect x="22" y="80" width="36" height="40" rx="5" fill="${DC.pink}" stroke="${DC.ink}" stroke-width="4"/>
      <circle cx="160" cy="20" r="24" fill="${on ? DC.sun : '#ede7ec'}" stroke="${DC.ink}" stroke-width="4">${on ? '<animate attributeName="fill" values="#ffc93c;#fff3b0;#ffc93c" dur="1.4s" repeatCount="indefinite"/>' : ''}</circle><rect x="150" y="42" width="20" height="12" fill="${DC.grey}" stroke="${DC.ink}" stroke-width="3"/>
      ${on ? `<rect x="118" y="160" width="84" height="22" rx="8" fill="${DC.grey}" stroke="${DC.ink}" stroke-width="4"/>${T(160, 210, 'métal', { size: 17 })}` : `<rect x="114" y="160" width="92" height="22" rx="4" fill="#8edcc0" stroke="${DC.ink}" stroke-width="4"/>${T(160, 210, 'plastique', { size: 17 })}`}`,
      on ? 'Un circuit avec du métal : l’ampoule s’allume' : 'Un circuit avec du plastique : l’ampoule reste éteinte')
  },
  transvase() { return svgWrap('0 0 320 170', `<polygon points="20,20 90,20 82,150 28,150" fill="#fff" stroke="${DC.ink}" stroke-width="5"/><polygon points="25,75 86,75 82,148 28,148" fill="${DC.water}" opacity=".7"><animate attributeName="opacity" values=".7;.7;0;0;.7" keyTimes="0;.2;.5;.9;1" dur="4s" repeatCount="indefinite"/></polygon>
    <path d="M105 80 Q150 30 195 80" fill="none" stroke="${DC.pink}" stroke-width="6"/><polygon points="186,64 204,86 182,92" fill="${DC.pink}"/>
    <path d="M205 95 H315 Q310 160 260 160 Q210 160 205 95 Z" fill="#fff" stroke="${DC.ink}" stroke-width="5"/><path d="M209 125 H311 Q300 157 260 157 Q220 157 209 125 Z" fill="${DC.water}" opacity="0"><animate attributeName="opacity" values="0;0;.7;.7;0" keyTimes="0;.2;.5;.9;1" dur="4s" repeatCount="indefinite"/></path>`, 'De l’eau versée d’un verre dans un bol prend la forme du bol') },
  'triangle-etats'() {
    const n = (x, y, t, c) => `<rect x="${x - 55}" y="${y - 22}" width="110" height="44" rx="14" fill="${c}" stroke="${DC.ink}" stroke-width="4"/>${T(x, y + 7, t, { size: 20 })}`
    return svgWrap('0 0 400 270', arrow(170, 70, 85, 195, '#e86a1c') + arrow(112, 202, 195, 82, DC.water) + arrow(230, 70, 315, 195, '#e86a1c') + arrow(288, 202, 205, 82, DC.water) + arrow(130, 218, 270, 218, '#e86a1c') + arrow(270, 244, 130, 244, DC.water) +
      n(200, 45, 'Solide', DC.lil) + n(72, 228, 'Liquide', DC.mint) + n(328, 228, 'Gaz', DC.soft) +
      T(88, 120, 'fusion', { size: 15, fill: '#e86a1c' }) + T(176, 170, 'solidification', { size: 14, fill: DC.water }) + T(314, 120, 'sublimation', { size: 15, fill: '#e86a1c' }) + T(236, 138, 'condensation', { size: 14, fill: DC.water }) +
      T(200, 210, 'vaporisation', { size: 14, fill: '#e86a1c' }) + T(200, 266, 'liquéfaction', { size: 14, fill: DC.water }), 'Les six changements d’état entre solide, liquide et gaz')
  },
  flaque() { return svgWrap('0 0 320 170', `<circle cx="260" cy="40" r="26" fill="${DC.sun}" stroke="${DC.ink}" stroke-width="4"/>${[90, 150, 210].map((x) => `<path d="M${x} 120 Q${x + 12} 100 ${x} 80 Q${x - 12} 60 ${x} 40" fill="none" stroke="${DC.lil2}" stroke-width="5" stroke-dasharray="8 8" stroke-linecap="round"><animate attributeName="stroke-dashoffset" values="0;32" dur="1s" repeatCount="indefinite"/></path>`).join('')}<ellipse cx="150" cy="140" rx="130" ry="20" fill="${DC.water}" stroke="${DC.ink}" stroke-width="4"/>`, 'Une flaque au soleil : la vapeur part seulement de la surface') },
  casserole() { return svgWrap('0 0 320 190', `${[110, 160, 210].map((x) => `<path d="M${x} 30 Q${x + 10} 15 ${x} 0" fill="none" stroke="${DC.lil2}" stroke-width="5"><animateTransform attributeName="transform" type="translate" values="0 6;0 -6;0 6" dur="1.8s" repeatCount="indefinite"/></path>`).join('')}<rect x="20" y="48" width="50" height="10" rx="5" fill="${DC.ink}"/><rect x="250" y="48" width="50" height="10" rx="5" fill="${DC.ink}"/>
    <path d="M60 40 H260 V130 Q260 145 245 145 H75 Q60 145 60 130 Z" fill="${DC.water}" stroke="${DC.ink}" stroke-width="5"/>${[[95, 120, 8], [140, 90, 10], [190, 115, 7], [225, 85, 9], [165, 65, 6], [110, 70, 6]].map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${DC.ink}" stroke-width="2"><animate attributeName="cy" values="135;48" dur="${1.4 + i * .25}s" begin="${i * .3}s" repeatCount="indefinite"/></circle>`).join('')}
    ${[120, 160, 200].map((x) => `<path d="M${x - 14} 185 L${x} 156 L${x + 14} 185 Z" fill="#f2994a" stroke="#b0186a" stroke-width="3"/>`).join('')}`, 'Une casserole sur le feu : des bulles dans tout le liquide') },
  thermometres() { return svgWrap('0 0 320 230', thermo(90, 10, 40) + T(150, 120, '0 °C', { size: 26, fill: DC.water, a: 'start' }) + `<rect x="30" y="170" width="34" height="34" rx="6" fill="${DC.ice}" stroke="${DC.ink}" stroke-width="3"/>` + thermo(230, 10, 150) + T(250, 60, '100 °C', { size: 22, fill: DC.pink, a: 'start' }), 'Deux thermomètres : 0 °C quand la glace fond, 100 °C quand l’eau bout') },
  nuage() { return svgWrap('0 0 320 180', cloudShape(80, 50, 1.2, '#fff') + [[120, 90], [170, 80], [210, 96], [150, 108]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${DC.water}"/>`).join('') + [[140, 72], [195, 70]].map(([x, y]) => L(x - 8, y, x + 8, y, DC.ice, 3) + L(x, y - 8, x, y + 8, DC.ice, 3) + L(x - 6, y - 6, x + 6, y + 6, DC.ice, 3) + L(x - 6, y + 6, x + 6, y - 6, DC.ice, 3)).join('') + T(160, 170, 'gouttelettes + cristaux de glace', { size: 16 }), 'Un nuage contient des gouttelettes d’eau et des cristaux de glace') },
  'cycle-eau'() {
    return svgWrap('0 0 340 230', `<rect width="340" height="230" rx="18" fill="#eaf4ff"/><circle cx="45" cy="40" r="22" fill="${DC.sun}" stroke="${DC.ink}" stroke-width="4"/>
      <polygon points="220,190 280,70 340,190" fill="${DC.lil2}" stroke="${DC.ink}" stroke-width="4"/><polygon points="280,70 266,96 280,92 294,96" fill="#fff" stroke="${DC.ink}" stroke-width="3"/>
      <path d="M120 230 V190 Q200 175 340 185 V230 Z" fill="#bfe8c8" stroke="${DC.ink}" stroke-width="4"/><path d="M0 230 V190 Q40 180 80 192 Q110 200 140 190 V230 Z" fill="${DC.water}" stroke="${DC.ink}" stroke-width="4"/>
      <path d="M270 190 Q220 205 180 200 Q150 198 135 210" fill="none" stroke="${DC.water}" stroke-width="10" stroke-linecap="round"/>
      ${arrow(50, 180, 50, 125, DC.pink, 4)}${arrow(85, 180, 85, 125, DC.pink, 4)}${cloudShape(105, 35, .55)}${arrow(195, 55, 225, 50, '#9b6be0', 4)}${cloudShape(225, 15, .55, '#e1e4ee')}${L(250, 62, 244, 80, DC.water, 4)}${L(268, 62, 262, 80, DC.water, 4)}
      <circle cx="0" cy="0" r="8" fill="${DC.water}" stroke="${DC.ink}" stroke-width="2"><animateMotion dur="8s" repeatCount="indefinite" path="M60 190 L60 110 Q100 60 140 60 L240 45 L256 85 L290 150 L270 190 Q200 205 140 205 Z"/></circle>${T(68, 115, '1', { size: 18 })}${T(150, 98, '2', { size: 18 })}${T(210, 42, '3', { size: 18 })}${T(300, 66, '4', { size: 18 })}${T(310, 140, '5', { size: 18 })}${T(190, 222, '6', { size: 18 })}`, 'Le cycle de l’eau : évaporation, nuages, vent, pluie et neige, fonte, rivières vers la mer')
  },

  // ═════ SVT : le ténébrion ═════
  oeuf() { return svgWrap('0 0 320 160', `<rect x="10" y="70" width="300" height="80" rx="20" fill="#f6efe2"/>${eggs(110, 100, 1.6)}`, 'Des œufs de ténébrion') },
  larve() { return svgWrap('0 0 320 120', larva(60, 60, 1.3), 'Une larve de ténébrion (ver de farine)') },
  nymphe() { return svgWrap('0 0 320 140', pupa(160, 75, 1.6) + T(160, 135, 'immobile · ne mange pas', { size: 16, fill: '#8a6384' }), 'Une nymphe de ténébrion, immobile') },
  adulte() { return svgWrap('0 0 320 170', beetle(160, 95, 1.6), 'Un ténébrion adulte') },
  'cycle-tenebrion'() {
    return svgWrap('0 0 340 260', eggs(45, 55, .9) + T(70, 105, 'Œuf', { size: 17 }) + larva(215, 50, .55) + T(255, 105, 'Larve', { size: 17 }) + pupa(255, 175, .75) + T(255, 230, 'Nymphe', { size: 17 }) + beetle(75, 180, .8) + T(75, 245, 'Adulte', { size: 17 }) +
      arrow(120, 55, 190, 55) + arrow(270, 115, 270, 145) + arrow(200, 185, 135, 185) + arrow(60, 140, 60, 115), 'Le cycle du ténébrion : œuf, larve, nymphe, adulte')
  },
  croissance() { return svgWrap('0 0 320 190', larva(30, 50, .55, 7) + T(70, 90, '1 mois', { size: 16 }) + larva(140, 50, 1, 9) + T(205, 90, '4 mois', { size: 16 }) + `<rect x="20" y="120" width="290" height="40" rx="6" fill="#fff4d6" stroke="${DC.ink}" stroke-width="3"/>` + Array.from({ length: 15 }, (_, i) => L(30 + i * 19.3, 120, 30 + i * 19.3, i % 5 ? 132 : 140, DC.ink, 2)).join('') + T(165, 182, 'plus grande et plus lourde', { size: 16, fill: DC.pink }), 'Une petite larve à 1 mois et une grande larve à 4 mois') },
  mue() { return svgWrap('0 0 320 120', `<g opacity=".55">${Array.from({ length: 9 }, (_, i) => `<ellipse cx="${190 + i * 14}" cy="60" rx="10" ry="11" fill="none" stroke="#a8875a" stroke-width="2" stroke-dasharray="4 4"/>`).join('')}</g>` + larva(40, 60, 1, 9) + T(250, 100, 'l’ancienne peau', { size: 15, fill: '#8a6384' }) + T(100, 100, 'peau neuve, souple', { size: 15, fill: DC.pink }), 'La larve sort de son ancienne peau : c’est la mue') },
  'graph-croissance'() { const bar = (x, h, c, t) => `<rect x="${x}" y="${170 - h}" width="40" height="${h}" fill="${c}" stroke="${DC.ink}" stroke-width="3"/>${T(x + 20, 162 - h, t, { size: 14 })}`
    return svgWrap('0 0 320 210', L(20, 170, 305, 170, DC.ink, 3) + bar(40, 48, DC.soft, '1,2 g') + bar(90, 124, DC.pink, '3,1 g') + bar(180, 28, DC.mint, '0,7 cm') + bar(230, 120, '#7cc576', '3,0 cm') +
      T(90, 192, 'masse', { size: 16 }) + T(230, 192, 'taille', { size: 16 }) + T(160, 208, 'clair : 1 mois · foncé : 4 mois', { size: 13, fill: '#8a6384' }), 'Masse et taille de 10 vers de farine à 1 mois et à 4 mois') },
  'larve-regle'() { return svgWrap('0 0 320 150', larva(40, 50, .9, 9) + `<rect x="20" y="85" width="290" height="40" rx="6" fill="#fff4d6" stroke="${DC.ink}" stroke-width="3"/>` + Array.from({ length: 31 }, (_, i) => L(30 + i * 9, 85, 30 + i * 9, i % 10 ? 93 : 103, DC.ink, 2)).join('') + T(30, 120, '0', { size: 13 }) + T(120, 120, '1', { size: 13 }) + T(210, 120, '2', { size: 13 }) + T(300, 120, '3 cm', { size: 13 }) + L(255, 70, 255, 128, DC.pink, 4) + T(255, 145, '2,5 cm', { size: 15, fill: DC.pink }), 'Une larve posée sur une règle, repère à 2,5 cm') },
  metamorphose() { return svgWrap('0 0 340 150', larva(10, 70, .55, 7) + arrow(92, 70, 122, 70) + pupa(175, 70, .8) + arrow(220, 70, 250, 70) + beetle(295, 80, .75) + T(40, 135, 'larve', { size: 15 }) + T(175, 135, 'nymphe', { size: 15 }) + T(295, 135, 'adulte', { size: 15 }), 'La métamorphose : la larve devient nymphe puis adulte') },
  accouplement() { return svgWrap('0 0 320 170', beetle(100, 100, 1) + beetle(220, 100, 1) + `<path d="M160 50 C150 32 128 40 136 58 L160 80 L184 58 C192 40 170 32 160 50 Z" fill="${DC.pink}"/>` + T(100, 165, 'mâle', { size: 16 }) + T(220, 165, 'femelle', { size: 16 }), 'Un ténébrion mâle et une femelle') },
  fecondation() { return svgWrap('0 0 340 150', `<g><animateTransform attributeName="transform" type="translate" values="-10 0;14 0;-10 0" dur="1.6s" repeatCount="indefinite"/><ellipse cx="40" cy="70" rx="12" ry="9" fill="${DC.water}"/><path d="M28 70 Q15 60 5 72 Q-5 84 -12 74" fill="none" stroke="${DC.water}" stroke-width="3"/></g>` + T(40, 120, 'spermatozoïde', { size: 13 }) + T(70, 78, '+', { size: 28 }) +
      `<circle cx="125" cy="70" r="34" fill="${DC.soft}" stroke="${DC.ink}" stroke-width="4"/><circle cx="125" cy="70" r="10" fill="${DC.pink}"/>` + T(125, 128, 'ovule', { size: 14 }) + arrow(170, 70, 215, 70) +
      `<ellipse cx="270" cy="70" rx="40" ry="28" fill="#fffdf2" stroke="#b9a37a" stroke-width="4"/>` + T(270, 128, 'œuf', { size: 14 }), 'Un spermatozoïde et un ovule s’unissent : ils forment un œuf') },
}
// Liste des dessins pour l'IA quand on ajoute un nouveau cours (nom : à quoi il sert).
const DRAW_LIST = `polygone:N:LETTRES:MODE (N = 3 à 8 côtés ; LETTRES = noms des sommets dans l'ordre, ex. ABCDE ; MODE facultatif = sommets | cotes | cote | diagonales | diagonale) · polygones-trio (triangle, pentagone, hexagone côte à côte) · triangle:ABC · tri-isocele:A (isocèle en A ; ajouter :base pour surligner la base ou :sommet pour le sommet principal) · tri-equilateral · tri-rectangle:B (rectangle en B ; ajouter :hyp pour surligner l'hypoténuse) · tri-rect-isocele:A (:hyp possible) · tri-cotes:5:4:2 (essai de tracé d'un triangle avec ces 3 longueurs en cm) · carre · rectangle · losange · parallelogramme · cercle · paralleles · perpendiculaires · angle:droit|aigu|obtus|plat · segment · droite · demi-droite · cube · pave (pavé droit) · cylindre · pyramide · cone · sphere · fraction:A:B (disque partagé en B parts dont A colorées) · nature-synth · macro-micro · balance-cuisine · cube-1dm3 · tableau-masse · becher-balance · formule-rho · balance-sel-sucre · cuillere (chaleur dans une cuillère) · podium-glacons · circuit:on|off (ampoule allumée ou éteinte) · transvase (liquide qui prend la forme du récipient) · triangle-etats (changements d'état) · flaque (évaporation) · casserole (ébullition) · thermometres (0 °C et 100 °C) · nuage · cycle-eau · oeuf · larve · nymphe · adulte (insecte) · cycle-tenebrion (œuf, larve, nymphe, adulte) · croissance · mue · larve-regle · metamorphose · accouplement · fecondation`
function drawSvg(key) {
  if (typeof key !== 'string') return ''
  const [name, ...args] = key.split(':')
  const f = D[name]
  if (!f) return ''
  try { return f(...args.map((a) => a.replace(/[^A-Za-z0-9,.\-éèàùç′]/g, '').slice(0, 12))) } catch { return '' }
}
const drawOk = (key) => Boolean(drawSvg(key))
const drawEl = (key) => {
  const s = drawSvg(key); if (!s) return null
  const el = h('div', { className: 'drawbox', html: s })
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { const v = el.querySelector('svg'); try { v.pauseAnimations(); v.setCurrentTime(30) } catch {} }
  return el
}

// ═════════ Les dessins ajoutés aux cours (cours intégré et cours déjà ajoutés) ═════════
// cards : un dessin par fiche, dans l'ordre (null = garder l'emoji) · qs : par numéro de question · final : [question, variante 1, variante 2]
const PATCH = {
  matiere: {
    cards: { a: [null, 'nature-synth', 'macro-micro', null], b: ['balance-cuisine', 'pave', 'cube-1dm3', 'tableau-masse'], c: ['becher-balance', 'formule-rho', null, 'balance-sel-sucre'],
      d: ['cuillere', null, 'podium-glacons', 'circuit:on'], e: ['transvase'], f: ['triangle-etats', 'triangle-etats', 'triangle-etats'], g: ['flaque', 'casserole', 'thermometres'],
      h: [null, null, null, 'nuage'], i: ['cycle-eau', 'cycle-eau', 'cycle-eau'] },
    qs: { c4: 'becher-balance', d2: 'cuillere', d6: 'circuit:on', g1: 'flaque', g2: 'casserole', i4: 'cycle-eau' },
  },
  cmwhylm1g: {       // Polygones et triangles
    cards: { l0: ['polygone:5:ABCDE', 'polygone:5:ABCDE:sommets', 'polygone:5:ABCDE:cotes', 'polygone:5:ABCDE:diagonales'], l1: ['triangle', 'polygone:5:ACDBE', 'polygone:6'],
      l2: ['triangle', 'tri-isocele:A:base', 'tri-equilateral'], l3: ['tri-rectangle:B', 'tri-rectangle:B:hyp', 'tri-rect-isocele:A:hyp'], l4: ['tri-cotes:5:4:2', 'tri-cotes:5:4:2', 'tri-cotes:4:6:1'] },
    qs: { '0-0': 'polygone:5:ABCDE:sommets', '0-1': 'polygone:5:ABCDE:cote', '0-2': 'polygone:5:ABCDE:diagonale', '0-3': 'polygone:5:ABCDE', '1-0': 'polygone:5', '1-1': 'polygone:6', '1-2': 'triangle',
      '1-3': 'polygone:5:ACDBE', '2-0': 'tri-isocele:A', '2-1': 'tri-equilateral', '2-2': 'tri-isocele:A:sommet', '2-3': 'tri-isocele:A:base', '3-0': 'tri-rectangle:B', '3-1': 'tri-rectangle:B:hyp',
      '3-2': 'tri-rectangle:B', '3-3': 'tri-rect-isocele:A', '3-4': 'tri-rect-isocele:A' },
    final: { f2: ['polygone:5:ABCDE:sommets'], f3: ['polygone:5:ABCDE:cote'], f4: ['polygone:5:ABCDE:diagonale'], f6: ['triangle'], f7: ['polygone:5'], f8: ['tri-isocele:A'],
      f9: ['tri-isocele:A:sommet', 'tri-isocele:A:base'], f10: ['tri-rectangle:B', 'tri-rectangle:B'], f11: ['tri-rect-isocele:A', 'tri-rect-isocele:A'] },
    fix(c) {         // l'exemple « impossible » du cours était en fait possible : on met un vrai exemple impossible
      const k = c.levels.find((l) => l.id === 'l4')?.cards[2]
      if (k && /8 cm/.test(k.x)) Object.assign(k, { x: 'AB = 4 cm, AC = 6 cm et BC = 1 cm. Le plus grand côté est <b>AC</b> : 6 n’est <b>pas inférieur</b> à 4 + 1 = 5. On <b>ne peut pas</b> tracer le triangle : les deux petits côtés ne se rejoignent pas.', a: '💡 Additionne les deux petits côtés, puis compare avec le plus grand.' })
    },
  },
  cmwhycyyt: {       // Le développement du ténébrion meunier
    cards: { l0: ['oeuf', 'larve', 'nymphe', 'adulte'], l1: ['croissance', 'mue', 'mue', 'graph-croissance'], l2: ['larve-regle', 'metamorphose', 'accouplement', 'fecondation'] },
    qs: { '0-1': 'larve', '0-2': 'nymphe', '0-3': 'oeuf', '1-1': 'mue', '1-4': 'graph-croissance', '2-1': 'metamorphose', '2-4': 'accouplement' },
    final: { f1: ['larve', 'larve', 'larve'], f2: ['nymphe', 'nymphe', 'nymphe'], f3: ['oeuf', 'oeuf'], f4: [null, null, 'graph-croissance'], f5: ['mue', 'mue', 'mue'], f8: ['metamorphose', 'metamorphose'] },
    fix(c) {
      const l0 = c.levels.find((l) => l.id === 'l0')
      if (l0 && !l0.cards.some((k) => k.d === 'cycle-tenebrion')) l0.cards.push({ e: '🔄', t: 'Le cycle complet', x: '<b>Œuf</b> ➜ <b>larve</b> ➜ <b>nymphe</b> ➜ <b>adulte</b>. Puis un mâle et une femelle adultes forment de nouveaux œufs, et tout recommence !', a: '💡 O-L-N-A : le tour complet de la vie du ténébrion.', d: 'cycle-tenebrion' })
    },
  },
}
function patchCourse(c) {
  if (!c || c._p) return c
  const P = PATCH[c.id]
  if (P) {
    for (const l of c.levels || []) (P.cards?.[l.id] || []).forEach((d, i) => { if (d && l.cards[i] && !l.cards[i].d) l.cards[i].d = d })
    for (const l of c.levels || []) for (const q of l.qs || []) { const k = q.id.startsWith(c.id + '-') ? q.id.slice(c.id.length + 1) : q.id; if (P.qs?.[k] && !q.d) q.d = P.qs[k] }
    for (const q of c.final || []) { const k = q.id.slice(c.id.length + 1), ds = P.final?.[k] || []; if (ds[0] && !q.d) q.d = ds[0]; (q.alt || []).forEach((a, i) => { if (ds[i + 1] && !a.d) a.d = ds[i + 1] }) }
    P.fix?.(c)
  }
  c._p = true
  return c
}

/* ═════════ LE COURS : « La matière dans tous ses états », 6e, chapitre 2 ═════════
   Questions : t = qcm (o[0] est la bonne réponse) | tri | ord | pair | labo */
const LEVELS = [
  { id: 'a', m: 'Pour commencer', e: '🌍', t: 'C’est quoi, la matière ?', s: 'Naturelle, synthétique, grande, minuscule',
    teach: 'Explique à quelqu’un la différence entre une matière naturelle et une matière synthétique, avec un exemple.',
    cards: [
      { e: '🌍', t: 'La matière est partout', x: 'La <b>matière</b>, c’est tout ce qui nous entoure : les objets et tout ce qui les compose. Ta chaise, l’eau, l’air…' },
      { e: '🌳 🏭', t: 'Deux familles', x: '<b>Naturelle</b> : elle existe dans la nature (bois, eau, roche).<br><b>Synthétique</b> : elle est fabriquée par l’être humain (plastique, nylon).', a: '💡 Synthétique = fabriquée en usine 🏭' },
      { e: '👀 🔬', t: 'Deux façons de regarder', x: '<b>Macroscopique</b> : ce qu’on voit à l’œil nu.<br><b>Microscopique</b> : l’infiniment petit, invisible à l’œil nu.', a: '💡 MICROscopique, comme MICROscope : c’est tout petit !' },
      { e: '⚖️ 📦', t: 'Sa carte d’identité', x: 'La matière se caractérise par sa <b>masse</b> ⚖️ et son <b>volume</b> 📦.' },
    ],
    qs: [
      { id: 'a1', t: 'tri', q: 'Naturelle ou synthétique ?', b: ['🌳 Naturelle', '🏭 Synthétique'], it: [['Bois 🪵', 0], ['Plastique 🧴', 1], ['Eau 💧', 0], ['Nylon 🧵', 1], ['Roche 🪨', 0]], why: 'Naturelle = elle existe dans la nature. Synthétique = fabriquée par l’être humain.' },
      { id: 'a2', t: 'qcm', q: '« Macroscopique », ça veut dire…', o: ['👀 Visible à l’œil nu', '🔬 Infiniment petit', '🏭 Fabriqué en usine'], why: 'Macroscopique = tout ce qu’on voit à l’œil nu : une table, un verre d’eau, un nuage.', hint: 'MACRO veut dire « grand ».' },
      { id: 'a3', t: 'qcm', q: 'Le monde microscopique, c’est…', o: ['🔬 L’infiniment petit, invisible à l’œil nu', '👀 Ce qu’on voit à l’œil nu', '🪐 Les planètes'], why: 'Microscopique = l’infiniment petit. On ne le voit pas à l’œil nu.', hint: 'Pense au MICROscope.' },
      { id: 'a4', t: 'qcm', q: 'La matière se caractérise par…', o: ['⚖️ sa masse et 📦 son volume', '🎨 sa couleur et son odeur', '💶 son prix et sa taille'], why: 'À retenir : la matière se caractérise par sa MASSE et son VOLUME.' },
      { id: 'a5', t: 'qcm', q: 'Vrai ou faux : « Le plastique est une matière naturelle. »', o: ['❌ Faux', '✅ Vrai'], why: 'Le plastique est fabriqué par l’être humain : c’est une matière synthétique.' },
    ] },

  { id: 'b', m: 'Mission 1 · Classer la matière', e: '⚖️', t: 'Masse et volume', s: 'kg, litres et conversions',
    teach: 'Explique la différence entre la masse et le volume avec une bouteille d’eau.',
    cards: [
      { e: '⚖️', t: 'La masse', x: 'La <b>masse</b>, c’est la <b>quantité de matière</b> dans un objet. Elle se mesure en <b>kilogrammes (kg)</b> avec une <b>balance</b>.', a: '1 kg = 1 000 g · 1 t = 1 000 kg' },
      { e: '📦', t: 'Le volume', x: 'Le <b>volume</b>, c’est <b>l’espace qu’occupe</b> un objet (la place qu’il prend). Il se mesure en <b>m³</b> ou en <b>litres (L)</b>.' },
      { e: '🧃', t: 'Les égalités magiques', x: '<b>1 dm³ = 1 L</b> (une brique de lait)<br><b>1 cm³ = 1 mL</b> (un dé à jouer)<br><b>1 m³ = 1 000 L</b> (un gros cube d’1 mètre)', a: '💡 dm³ ↔ L · cm³ ↔ mL : ils vont par deux !' },
      { e: '➡️', t: 'Le tableau de conversion', x: '<b>kg · hg · dag · g · dg · cg · mg</b><br>À chaque case vers la droite, on <b>multiplie par 10</b>.' },
    ],
    qs: [
      { id: 'b1', t: 'qcm', q: 'La masse, c’est…', o: ['La quantité de matière', 'La place occupée', 'La température'], why: 'Masse = quantité de matière dans un objet. Plus la masse est grande, plus il y a de matière.' },
      { id: 'b2', t: 'qcm', q: 'La masse se mesure…', o: ['⚖️ en kg, avec une balance', '🥛 en litres, avec un verre doseur', '🌡️ en °C, avec un thermomètre'], why: 'À retenir : la masse se mesure en kilogrammes (kg) avec une balance.' },
      { id: 'b3', t: 'qcm', q: 'Le volume, c’est…', o: ['L’espace qu’occupe un objet', 'La quantité de matière', 'Le poids sur la balance'], why: 'Volume = la place que prend l’objet. Il se mesure en m³ ou en litres.' },
      { id: 'b4', t: 'qcm', q: '1 kg = … g', o: ['1 000 g', '100 g', '10 g'], why: 'De kg à g, il y a 3 cases dans le tableau : × 10 × 10 × 10 = × 1 000.', hint: 'kg → hg → dag → g : compte les cases.' },
      { id: 'b5', t: 'pair', q: 'Relie les volumes égaux', p: [['1 dm³', '1 L'], ['1 cm³', '1 mL'], ['1 m³', '1 000 L']], why: '1 dm³ = 1 L · 1 cm³ = 1 mL · 1 m³ = 1 000 L.' },
      { id: 'b6', t: 'qcm', q: '1 tonne (t) = …', o: ['1 000 kg', '100 kg', '1 000 g'], why: '1 t = 1 000 kg. Une petite voiture pèse environ 1 tonne.' },
      { id: 'b7', t: 'ord', q: 'Range du plus GRAND au plus petit', it: ['kg', 'hg', 'dag', 'g'], why: 'kg · hg · dag · g : c’est l’ordre du tableau de conversion.' },
    ] },

  { id: 'c', m: 'Mission 1 · Classer la matière', e: '🧪', t: 'La masse volumique', s: 'La formule ρ = m / V',
    teach: 'Explique comment reconnaître le sel du sucre sans les goûter.',
    cards: [
      { e: '🧪', t: 'L’expérience de la balance', x: 'On pose le bécher vide et on <b>fait le 0</b> : on <b>tare</b> la balance. Puis on verse de l’eau et on lit la masse.<br><b>10 mL d’eau pèsent 10 g.</b>', a: 'Donc 1 L d’eau pèse 1 kg !' },
      { e: 'ρ', t: 'La masse volumique', x: 'On la note <b>ρ</b> (on dit « rhô »).<br><b>ρ = m / V</b><br>m = la masse · V = le volume.', a: '💡 m est en haut comme une Montagne, V est en bas comme une Vallée.' },
      { e: '🪪', t: 'Une carte d’identité', x: 'La masse volumique est la <b>carte d’identité</b> d’une matière : elle <b>ne change pas</b> pour une même matière.<br>Pour l’eau : <b>ρ = 1 kg/L</b> = 1 000 kg/m³.' },
      { e: '🕵️', t: 'Sel ou sucre ?', x: 'On prend le <b>même volume</b> des deux poudres et on les pèse.<br>🧂 Sel : 2 160 kg/m³ · 🍬 Sucre : 1 588 kg/m³.<br>Le bécher <b>le plus lourd</b> contient le <b>sel</b>.' },
    ],
    qs: [
      { id: 'c1', t: 'qcm', q: 'Combien pèse 1 L d’eau ?', o: ['1 kg', '1 g', '10 kg'], why: '10 mL d’eau pèsent 10 g, donc 1 L d’eau pèse 1 kg.', hint: 'Pense à une bouteille d’eau d’1 litre.' },
      { id: 'c2', t: 'qcm', q: 'Quelle est la formule de la masse volumique ?', o: ['ρ = m / V', 'ρ = V / m', 'ρ = m × V'], why: 'ρ = m / V : la masse divisée par le volume.', hint: 'La Montagne (m) en haut, la Vallée (V) en bas.' },
      { id: 'c3', t: 'qcm', q: 'La lettre ρ se dit…', o: ['rhô', 'lambda', 'pé'], why: 'ρ se dit « rhô ». C’est une lettre grecque.' },
      { id: 'c4', t: 'qcm', q: 'Avant de verser l’eau, on « fait le 0 » : on … la balance.', o: ['tare', 'chauffe', 'penche'], why: 'Tarer = remettre la balance à 0 avec le bécher vide, pour ne peser que l’eau.' },
      { id: 'c5', t: 'qcm', q: 'Même volume de sel et de sucre. Le bécher le plus LOURD contient…', o: ['🧂 le sel', '🍬 le sucre', 'on ne peut pas savoir'], why: 'Le sel a une masse volumique plus grande (2 160) que le sucre (1 588). À volume égal, il est plus lourd.' },
      { id: 'c6', t: 'qcm', q: 'Vrai ou faux : « La masse volumique change pour une même matière. »', o: ['❌ Faux', '✅ Vrai'], why: 'C’est la carte d’identité de la matière : elle ne change pas pour une même matière.' },
      { id: 'c7', t: 'qcm', q: 'La masse volumique de l’eau, c’est…', o: ['1 kg/L', '10 kg/L', '100 kg/L'], why: 'Pour l’eau, ρ = 1 kg/L (ou 1 000 kg/m³).' },
      { id: 'c8', t: 'ord', q: 'Range de la masse volumique la plus PETITE à la plus grande', it: ['🧊 Glace', '🍬 Sucre', '🧂 Sel'], why: 'ρ(glace) < ρ(sucre) < ρ(sel). La glace flotte : elle est moins dense que l’eau.' },
      { id: 'c9', t: 'qcm', q: 'Un objet a une masse de 6 kg et un volume de 2 L. Sa masse volumique ?', o: ['3 kg/L', '12 kg/L', '8 kg/L'], why: 'ρ = m / V = 6 ÷ 2 = 3 kg/L.', hint: 'ρ = m / V : on divise.' },
    ] },

  { id: 'd', m: 'Mission 1 · Classer la matière', e: '🔥', t: 'Chaleur et courant', s: 'Conducteurs et isolants',
    teach: 'Explique pourquoi une cuillère en métal devient chaude dans un chocolat chaud.',
    cards: [
      { e: '🥄', t: 'La conductivité thermique', x: 'C’est la capacité d’un matériau à <b>propager la chaleur</b>. On la note <b>λ</b> (« lambda »).<br>Exemple : une cuillère en métal dans un chocolat chaud devient chaude jusqu’au manche.' },
      { e: '🚶', t: 'Le détail important', x: 'La <b>chaleur voyage</b>, mais <b>la matière ne se déplace pas</b> !' },
      { e: '🏁', t: 'La course des glaçons', x: 'Le glaçon fond le plus vite sur le matériau qui conduit le <b>mieux</b> la chaleur.<br>🥇 Aluminium · 🥈 Bois · 🥉 Tissu', a: 'λ(tissu) < λ(bois) < λ(aluminium)' },
      { e: '⚡', t: 'La conductivité électrique', x: 'C’est la capacité à <b>propager le courant</b>.<br><b>Conducteur</b> : le courant passe bien (les métaux).<br><b>Isolant</b> : le courant passe mal (le plastique).', a: 'Les métaux sont de bons conducteurs électriques ET thermiques.' },
    ],
    qs: [
      { id: 'd1', t: 'qcm', q: 'La conductivité thermique, c’est la capacité à propager…', o: ['🔥 la chaleur', '⚡ le courant', '💧 l’eau'], why: 'Thermique = chaleur (comme un thermomètre).', hint: 'THERMique, comme THERMomètre.' },
      { id: 'd2', t: 'qcm', q: 'Vrai ou faux : « Quand la chaleur se propage, la matière se déplace. »', o: ['❌ Faux', '✅ Vrai'], why: 'La chaleur voyage, mais la matière, elle, ne se déplace pas.' },
      { id: 'd3', t: 'qcm', q: 'Le glaçon fond le plus vite sur…', o: ['l’aluminium', 'le bois', 'le tissu'], why: 'L’aluminium a la plus grande conductivité thermique : il apporte vite la chaleur au glaçon.' },
      { id: 'd4', t: 'ord', q: 'Le podium des glaçons : du plus RAPIDE au plus lent', it: ['Aluminium', 'Bois', 'Tissu'], why: 'Le glaçon fond d’abord sur l’aluminium, puis le bois, puis le tissu.' },
      { id: 'd5', t: 'tri', q: 'Conducteur ou isolant ?', b: ['✅ Conducteur', '🛑 Isolant'], it: [['Cuillère en métal 🥄', 0], ['Plastique 🧴', 1], ['Aluminium', 0], ['Tissu 🧣', 1], ['Fer 🔩', 0]], why: 'Les métaux conduisent bien. Le plastique et le tissu conduisent mal : ce sont des isolants.' },
      { id: 'd6', t: 'qcm', q: 'Un matériau qui laisse bien passer le courant est…', o: ['un conducteur', 'un isolant', 'un aimant'], why: 'Conducteur = conductivité élevée, le courant passe bien.' },
      { id: 'd7', t: 'qcm', q: 'Les métaux sont de bons conducteurs…', o: ['électriques ET thermiques', 'seulement électriques', 'ni l’un ni l’autre'], why: 'À retenir : les métaux conduisent bien le courant ET la chaleur.' },
      { id: 'd8', t: 'qcm', q: 'La lettre λ se dit…', o: ['lambda', 'rhô', 'delta'], why: 'λ = lambda, pour la conductivité thermique. ρ = rhô, pour la masse volumique.' },
    ] },

  { id: 'e', m: 'Mission 2 · Les 3 états', e: '🧊', t: 'Solide, liquide, gaz', s: 'Forme propre et volume propre',
    teach: 'Explique pourquoi l’eau prend la forme du verre mais pas le glaçon.',
    cards: [
      { e: '🥛', t: 'Le test du récipient', x: 'On change la matière de récipient et on regarde.<br><b>Forme propre</b> : elle garde sa forme.<br><b>Volume propre</b> : elle garde son volume (la place qu’elle prend).' },
      { w: 'solide', t: '🧊 Le solide', x: 'Forme propre : <b>OUI</b> · Volume propre : <b>OUI</b><br>Un glaçon reste un glaçon, peu importe le verre.' },
      { w: 'liquide', t: '💧 Le liquide', x: 'Forme propre : <b>NON</b> · Volume propre : <b>OUI</b><br>Il s’écoule, prend la forme du récipient, et sa surface est <b>toujours horizontale</b>.' },
      { w: 'gaz', t: '💨 Le gaz', x: 'Forme propre : <b>NON</b> · Volume propre : <b>NON</b><br>Il <b>occupe tout l’espace</b>. On peut le comprimer ou le détendre.', a: '✨ Il existe un 4e état, plus rare : le plasma (comme dans les éclairs).' },
    ],
    qs: [
      { id: 'e1', t: 'qcm', w: 'solide', q: 'Un solide a-t-il une forme propre ?', o: ['Oui, et un volume propre aussi', 'Non, il prend la forme du récipient', 'Oui, mais pas de volume propre'], why: 'Solide : forme propre OUI, volume propre OUI.' },
      { id: 'e2', t: 'qcm', w: 'liquide', q: 'Un liquide a-t-il une forme propre ?', o: ['Non, il prend la forme du récipient', 'Oui, il garde toujours sa forme', 'Non, et il n’a pas de volume non plus'], why: 'Liquide : forme propre NON, mais volume propre OUI.' },
      { id: 'e3', t: 'qcm', w: 'gaz', q: 'Quel état occupe tout l’espace disponible ?', o: ['💨 Le gaz', '💧 Le liquide', '🧊 Le solide'], why: 'Le gaz n’a ni forme propre ni volume propre : il occupe tout l’espace.' },
      { id: 'e4', t: 'qcm', w: 'tilt', q: 'Penche le verre avec le curseur. La surface de l’eau est…', o: ['toujours horizontale', 'penchée comme le verre', 'verticale'], why: 'La surface libre d’un liquide est toujours horizontale, même quand on penche le récipient.' },
      { id: 'e5', t: 'pair', q: 'Relie chaque état à sa description', p: [['🧊 Solide', 'forme OUI · volume OUI'], ['💧 Liquide', 'forme NON · volume OUI'], ['💨 Gaz', 'forme NON · volume NON']], why: 'Solide : OUI OUI · Liquide : NON OUI · Gaz : NON NON.' },
      { id: 'e6', t: 'qcm', q: 'Quel état peut-on comprimer ?', o: ['💨 Le gaz', '🧊 Le solide', '💧 Le liquide'], why: 'Le gaz peut être comprimé ou détendu (comme l’air dans une pompe à vélo).' },
      { id: 'e7', t: 'qcm', q: 'Comment s’appelle le 4e état de la matière ?', o: ['✨ Le plasma', 'Le magma', 'La vapeur'], why: 'Le plasma est un 4e état plus rare. On le trouve dans les éclairs.' },
      { id: 'e8', t: 'qcm', q: '« Volume propre », ça veut dire que la matière…', o: ['garde son volume quand on change de récipient', 'garde sa forme quand on change de récipient', 'est très propre'], why: 'Volume propre = elle prend toujours la même place, quel que soit le récipient.' },
    ] },

  { id: 'f', m: 'Mission 3 · Les changements d’état', e: '🔄', t: 'Les 6 changements d’état', s: 'Fusion, vaporisation…',
    teach: 'Cite les 3 changements d’état quand on chauffe, en partant d’un glaçon.',
    cards: [
      { e: '🧊➜💧➜💨', t: 'La matière change d’état', x: 'La matière peut passer d’un état à un autre, comme un glaçon qui fond.' },
      { e: '🔥', t: 'Quand on chauffe', x: 'Solide ➜ liquide : <b>fusion</b><br>Liquide ➜ gaz : <b>vaporisation</b><br>Solide ➜ gaz : <b>sublimation</b>', a: '💡 FUsion : ça FOnd · VAPorisation : ça devient VAPeur' },
      { e: '❄️', t: 'Quand on refroidit', x: 'Liquide ➜ solide : <b>solidification</b><br>Gaz ➜ liquide : <b>liquéfaction</b><br>Gaz ➜ solide : <b>condensation</b>', a: '💡 Le nom dit l’arrivée : SOLIDification ➜ SOLIDE · LIQUÉfaction ➜ LIQUide' },
    ],
    qs: [
      { id: 'f1', t: 'qcm', q: '🧊 ➜ 💧  Solide ➜ liquide, c’est la…', o: ['fusion', 'solidification', 'vaporisation'], why: 'Fusion : le solide fond et devient liquide.', hint: 'FUsion : ça FOnd.' },
      { id: 'f2', t: 'qcm', q: '💨 ➜ 💧  Gaz ➜ liquide, c’est la…', o: ['liquéfaction', 'fusion', 'sublimation'], why: 'LIQUÉfaction : on arrive à l’état LIQUide.', hint: 'Le nom dit l’état d’arrivée.' },
      { id: 'f3', t: 'qcm', q: '💧 ➜ 💨  Liquide ➜ gaz, c’est la…', o: ['vaporisation', 'liquéfaction', 'solidification'], why: 'VAPorisation : le liquide devient VAPeur (gaz).', hint: 'Pense à la VAPeur.' },
      { id: 'f4', t: 'qcm', q: '💧 ➜ 🧊  Liquide ➜ solide, c’est la…', o: ['solidification', 'fusion', 'condensation'], why: 'SOLIDification : on arrive à l’état SOLIDE.', hint: 'Le nom dit l’état d’arrivée.' },
      { id: 'f5', t: 'pair', q: 'Relie : quand on CHAUFFE', p: [['Solide ➜ liquide', 'fusion'], ['Liquide ➜ gaz', 'vaporisation'], ['Solide ➜ gaz', 'sublimation']], why: 'En chauffant : fusion, vaporisation, sublimation.' },
      { id: 'f6', t: 'pair', q: 'Relie : quand on REFROIDIT', p: [['Liquide ➜ solide', 'solidification'], ['Gaz ➜ liquide', 'liquéfaction'], ['Gaz ➜ solide', 'condensation']], why: 'En refroidissant : solidification, liquéfaction, condensation.' },
      { id: 'f7', t: 'tri', q: 'Faut-il chauffer ou refroidir ?', b: ['🔥 On chauffe', '❄️ On refroidit'], it: [['Fusion', 0], ['Solidification', 1], ['Vaporisation', 0], ['Liquéfaction', 1], ['Sublimation', 0]], why: 'On chauffe pour fusion, vaporisation, sublimation. On refroidit pour les trois autres.' },
      { id: 'f8', t: 'qcm', q: '🧊 ➜ 💨  Solide ➜ gaz directement, c’est la…', o: ['sublimation', 'vaporisation', 'fusion'], why: 'Sublimation : le solide devient gaz sans passer par le liquide.' },
    ] },

  { id: 'g', m: 'Mission 3 · Les changements d’état', e: '🌡️', t: 'Bulles et thermomètre', s: 'Évaporation, ébullition, 0 °C et 100 °C',
    teach: 'Explique pourquoi ta boisson reste à la même température tant que le glaçon fond.',
    cards: [
      { e: '☀️', t: 'L’évaporation', x: 'Le liquide devient gaz <b>seulement à sa surface</b>.<br>Exemple : une flaque qui sèche au soleil.' },
      { e: '♨️', t: 'L’ébullition', x: 'Le liquide devient gaz <b>dans tout le liquide</b>, quand il atteint une certaine température.<br>Exemple : les grosses bulles dans la casserole.', a: 'Les deux sont des vaporisations (liquide ➜ gaz).' },
      { e: '🌡️', t: 'Le thermomètre ne bouge plus !', x: 'Pendant un changement d’état, la température d’un corps pur <b>reste constante</b>.<br>La glace fond à <b>0 °C</b>. L’eau bout à <b>100 °C</b>.' },
    ],
    qs: [
      { id: 'g1', t: 'qcm', q: 'Une flaque qui sèche au soleil, c’est…', o: ['☀️ l’évaporation', '♨️ l’ébullition', '🧊 la fusion'], why: 'L’évaporation se fait doucement, seulement à la surface du liquide.' },
      { id: 'g2', t: 'qcm', q: 'De grosses bulles dans la casserole, c’est…', o: ['♨️ l’ébullition', '☀️ l’évaporation', '❄️ la solidification'], why: 'À l’ébullition, le liquide devient gaz dans tout le liquide : d’où les bulles.', hint: 'ÉBULLition… comme BULLes !' },
      { id: 'g3', t: 'qcm', q: 'L’évaporation se produit…', o: ['seulement à la surface du liquide', 'dans tout le liquide', 'au fond du récipient'], why: 'Évaporation = à la surface. Ébullition = dans tout le liquide.' },
      { id: 'g4', t: 'labo', q: 'Au labo ! Chauffe ou refroidis pour transformer l’eau en GLACE.', target: 'solide', why: 'L’eau devient solide (glace) à 0 °C et en dessous.' },
      { id: 'g5', t: 'qcm', q: 'À quelle température l’eau bout-elle ?', o: ['100 °C', '0 °C', '50 °C'], why: 'L’eau bout à 100 °C et devient vapeur.' },
      { id: 'g6', t: 'labo', q: 'Au labo ! Fais bouillir l’eau : transforme-la en VAPEUR.', target: 'gaz', why: 'À 100 °C, l’eau bout et devient gazeuse (vapeur d’eau).' },
      { id: 'g7', t: 'qcm', q: 'Pendant que la glace fond, le thermomètre…', o: ['reste à 0 °C', 'monte petit à petit', 'descend'], why: 'Pendant un changement d’état, la température d’un corps pur reste constante : 0 °C pendant toute la fonte.' },
      { id: 'g8', t: 'labo', q: 'Au labo ! Mets l’eau à l’état LIQUIDE.', target: 'liquide', why: 'L’eau est liquide entre 0 °C et 100 °C.' },
      { id: 'g9', t: 'qcm', q: 'Pendant toute l’ébullition de l’eau, le thermomètre…', o: ['reste à 100 °C', 'monte jusqu’à 200 °C', 'retombe à 0 °C'], why: 'Température constante pendant le changement d’état : 100 °C tant que l’eau bout.' },
    ] },

  { id: 'h', m: 'Mission 4 · L’eau dans tous ses états', e: '💧', t: 'L’eau est partout', s: 'Neige, pluie, buée, vapeur…',
    teach: 'Explique pourquoi le nuage n’est pas de la vapeur d’eau.',
    cards: [
      { e: '🧊', t: 'L’eau à l’état solide', x: '<b>Neige, glacier, grêle, iceberg, givre, verglas.</b>' },
      { e: '💧', t: 'L’eau à l’état liquide', x: '<b>Rivière, pluie, lac, mer, rosée…</b><br>Attention aux pièges : la <b>buée</b>, le <b>brouillard</b> et la <b>brume</b> sont de minuscules gouttes : c’est <b>liquide</b> !' },
      { e: '💨', t: 'L’eau à l’état gazeux', x: 'C’est la <b>vapeur d’eau</b>. Elle est <b>invisible</b> !', a: '💡 Si tu la vois (buée, brouillard, nuage), ce n’est PAS de la vapeur.' },
      { e: '☁️', t: 'Et le nuage ?', x: 'Le nuage contient des <b>gouttelettes d’eau</b> (liquide) ET de petits <b>cristaux de glace</b> (solide).' },
    ],
    qs: [
      { id: 'h1', t: 'tri', q: 'Dans quel état est cette eau ?', b: ['🧊 Solide', '💧 Liquide', '💨 Gaz'], it: [['Neige ❄️', 0], ['Pluie 🌧️', 1], ['Vapeur d’eau', 2], ['Glacier 🏔️', 0], ['Rivière 🏞️', 1], ['Grêle', 0]], why: 'Neige, glacier, grêle : solide. Pluie, rivière : liquide. Vapeur d’eau : gaz.' },
      { id: 'h2', t: 'qcm', q: 'La vapeur d’eau est…', o: ['invisible', 'blanche comme un nuage', 'bleue'], why: 'La vapeur d’eau est un gaz invisible. Ce qu’on voit au-dessus d’une casserole, ce sont de petites gouttes.' },
      { id: 'h3', t: 'tri', q: 'Attention aux pièges ! Quel état ?', b: ['🧊 Solide', '💧 Liquide', '💨 Gaz'], it: [['Buée', 1], ['Givre', 0], ['Brouillard 🌫️', 1], ['Verglas', 0], ['Rosée', 1], ['Iceberg', 0]], why: 'Buée, brouillard, rosée : de petites gouttes, donc liquide. Givre, verglas, iceberg : de la glace, donc solide.' },
      { id: 'h4', t: 'qcm', q: 'Que contient un nuage ?', o: ['Des gouttelettes d’eau ET des cristaux de glace', 'Seulement de la vapeur d’eau', 'De la fumée'], why: 'Le nuage est à la fois liquide (gouttelettes) et solide (cristaux de glace).' },
      { id: 'h5', t: 'qcm', q: 'Vrai ou faux : « La buée, c’est de l’eau liquide. »', o: ['✅ Vrai', '❌ Faux'], why: 'La buée est faite de minuscules gouttes d’eau liquide. La vapeur, elle, est invisible.' },
    ] },

  { id: 'i', m: 'Mission 4 · L’eau dans tous ses états', e: '🌊', t: 'Le grand voyage de l’eau', s: 'Le cycle de l’eau',
    teach: 'Raconte le voyage d’une goutte d’eau, de la mer jusqu’à la mer.',
    cards: [
      { e: '☀️ ➜ ☁️', t: 'Ça monte', x: '<b>1. Évaporation</b> : l’eau de mer s’évapore, elle devient vapeur.<br><b>2. Liquéfaction</b> : en altitude il fait froid, la vapeur se liquéfie en nuages.' },
      { e: '🌬️ ➜ 🌧️', t: 'Ça voyage et ça tombe', x: '<b>3. Le vent</b> pousse les nuages au-dessus des terres.<br><b>4. Précipitations</b> : pluie… ou neige s’il fait très froid.' },
      { e: '🏔️ ➜ 🏞️', t: 'Ça redescend', x: '<b>5. Fonte</b> : neige et glaciers fondent quand il fait plus chaud.<br><b>6. Ruissellement</b> : rivières, fleuves… jusqu’à la mer !', a: 'On parle de CYCLE car l’eau fait une boucle sans fin.' },
    ],
    qs: [
      { id: 'i1', t: 'qcm', q: 'L’eau de mer devient vapeur grâce au soleil. C’est…', o: ['l’évaporation', 'la fusion', 'le ruissellement'], why: 'Étape 1 du cycle : l’eau de mer s’évapore.' },
      { id: 'i2', t: 'qcm', q: 'En altitude il fait froid : la vapeur forme les nuages. C’est la…', o: ['liquéfaction', 'vaporisation', 'fusion'], why: 'Gaz ➜ liquide = liquéfaction. La vapeur devient gouttelettes.' },
      { id: 'i3', t: 'qcm', q: 'Qui pousse les nuages au-dessus des terres ?', o: ['🌬️ Le vent', '☀️ Le soleil', '🌊 Les vagues'], why: 'Étape 3 : le vent pousse les nuages.' },
      { id: 'i4', t: 'ord', q: 'Remets le voyage de l’eau dans l’ordre', it: ['☀️ Évaporation', '☁️ Nuages (liquéfaction)', '🌧️ Précipitations', '🏔️ Fonte', '🏞️ Ruissellement vers la mer'], why: 'Évaporation ➜ nuages ➜ précipitations ➜ fonte ➜ rivières ➜ mer… et ça recommence !' },
      { id: 'i5', t: 'qcm', q: 'Pourquoi parle-t-on de « cycle » de l’eau ?', o: ['L’eau fait une boucle sans fin', 'L’eau roule comme un vélo', 'L’eau disparaît à la fin'], why: 'Cycle = boucle. L’eau revient toujours à la mer, puis repart.' },
      { id: 'i6', t: 'qcm', q: 'S’il fait très froid, il tombe de la neige. L’eau est devenue solide : c’est une…', o: ['solidification', 'fusion', 'évaporation'], why: 'Liquide ➜ solide = solidification.' },
      { id: 'i7', t: 'qcm', q: 'Quand il fait plus chaud, la neige et les glaciers…', o: ['fondent', 's’évaporent d’un coup', 'gèlent encore plus'], why: 'Étape 5 : la fonte. L’eau redevient liquide et rejoint les rivières.' },
    ] },
]
// Autres façons de poser la même question : le quiz final en tire une au hasard, jamais la même deux fois de suite.
const ALT = {
  a2: [{ q: 'Ce qu’on voit à l’œil nu, c’est l’échelle…', o: ['macroscopique', 'microscopique', 'synthétique'] }],
  a3: [{ q: 'L’infiniment petit, invisible à l’œil nu, c’est l’échelle…', o: ['microscopique', 'macroscopique', 'naturelle'] }],
  a4: [{ q: 'Quelles sont les deux grandeurs qui caractérisent la matière ?', o: ['La masse et le volume', 'La couleur et la forme', 'La température et le prix'] }],
  a5: [{ q: 'Le plastique et le nylon sont des matières…', o: ['synthétiques (fabriquées)', 'naturelles', 'microscopiques'] }],
  b1: [{ q: 'La quantité de matière dans un objet, c’est sa…', o: ['masse', 'forme', 'température'] }],
  b2: [{ q: 'Quel instrument mesure la masse ?', o: ['⚖️ La balance', '🌡️ Le thermomètre', '📏 La règle'] }],
  b3: [{ q: 'L’espace qu’occupe un objet, c’est son…', o: ['volume', 'prix', 'état'] }],
  b4: [{ q: '1 000 g, c’est aussi…', o: ['1 kg', '1 t', '10 kg'] }],
  b6: [{ q: '1 000 kg, c’est aussi…', o: ['1 tonne', '1 gramme', '1 litre'] }],
  c1: [{ q: 'Quel volume d’eau pèse 1 kg ?', o: ['1 L', '1 mL', '10 L'] }],
  c2: [{ q: 'Dans ρ = m / V, que représente m ?', o: ['La masse', 'Le volume', 'Le mètre'] }],
  c3: [{ q: 'Quelle lettre note la masse volumique ?', o: ['ρ (rhô)', 'λ (lambda)', 'V'] }],
  c4: [{ q: '« Tarer » la balance, ça veut dire…', o: ['la remettre à 0 avec le récipient vide', 'la nettoyer', 'peser deux fois'] }],
  c5: [{ q: 'Sel (2 160 kg/m³) ou sucre (1 588 kg/m³) : lequel a la plus grande masse volumique ?', o: ['Le sel', 'Le sucre', 'Ils sont égaux'] }],
  c7: [{ q: '1 kg/L, c’est la masse volumique de…', o: ['l’eau', 'le sel', 'le sucre'] }],
  c9: [{ q: 'Un objet a une masse de 10 kg et un volume de 5 L. Sa masse volumique ?', o: ['2 kg/L', '50 kg/L', '15 kg/L'], why: 'ρ = m / V = 10 ÷ 5 = 2 kg/L.' }],
  d1: [{ q: 'La capacité d’un matériau à propager la chaleur, c’est la conductivité…', o: ['thermique', 'électrique', 'volumique'] }],
  d3: [{ q: 'Sur quel matériau le glaçon fond-il le MOINS vite ?', o: ['le tissu', 'l’aluminium', 'le bois'], why: 'Le tissu a la plus petite conductivité thermique : le glaçon y fond en dernier.' }],
  d6: [{ q: 'Un matériau qui laisse mal passer le courant est…', o: ['un isolant', 'un conducteur', 'un métal'], why: 'Isolant = conductivité faible, comme le plastique.' }],
  d7: [{ q: 'Quelle famille de matériaux conduit bien la chaleur ET le courant ?', o: ['Les métaux', 'Les plastiques', 'Les tissus'] }],
  d8: [{ q: 'Quelle lettre note la conductivité thermique ?', o: ['λ (lambda)', 'ρ (rhô)', 'm'] }],
  e1: [{ q: 'Quel état a une forme propre ET un volume propre ?', o: ['🧊 Le solide', '💧 Le liquide', '💨 Le gaz'] }],
  e2: [{ q: 'Quel état prend la forme du récipient mais garde son volume ?', o: ['💧 Le liquide', '🧊 Le solide', '💨 Le gaz'] }],
  e3: [{ q: 'Le gaz a-t-il un volume propre ?', o: ['Non, il occupe tout l’espace', 'Oui, toujours le même', 'Oui, comme un solide'] }],
  e7: [{ q: 'Le plasma, c’est…', o: ['le 4e état de la matière', 'un liquide très chaud', 'un métal'] }],
  f1: [{ q: 'La fusion, c’est le passage…', o: ['solide ➜ liquide', 'liquide ➜ gaz', 'gaz ➜ liquide'] }],
  f2: [{ q: 'La liquéfaction, c’est le passage…', o: ['gaz ➜ liquide', 'solide ➜ liquide', 'liquide ➜ solide'] }],
  f3: [{ q: 'La vaporisation, c’est le passage…', o: ['liquide ➜ gaz', 'gaz ➜ solide', 'solide ➜ liquide'] }],
  f4: [{ q: 'La solidification, c’est le passage…', o: ['liquide ➜ solide', 'solide ➜ gaz', 'gaz ➜ liquide'] }],
  f8: [{ q: 'La condensation, c’est le passage…', o: ['gaz ➜ solide', 'liquide ➜ gaz', 'solide ➜ liquide'], why: 'Dans ton cours, condensation = gaz ➜ solide.' }],
  g1: [{ q: 'L’évaporation, c’est quand le liquide devient gaz…', o: ['doucement, à sa surface', 'avec de grosses bulles partout', 'en gelant'] }],
  g2: [{ q: 'L’ébullition se produit…', o: ['dans tout le liquide', 'seulement à la surface', 'seulement au fond'] }],
  g5: [{ q: 'À 100 °C, l’eau…', o: ['bout', 'gèle', 'ne change pas'] }],
  g7: [{ q: 'À quelle température la glace fond-elle ?', o: ['0 °C', '100 °C', '10 °C'] }],
  h2: [{ q: 'Quel est le seul état de l’eau qu’on ne peut pas voir ?', o: ['Le gaz (vapeur d’eau)', 'Le liquide', 'Le solide'] }],
  h4: [{ q: 'Pourquoi le nuage est-il à la fois solide et liquide ?', o: ['Il contient des gouttelettes ET des cristaux de glace', 'Il change de couleur', 'Il est fait de vapeur'] }],
  i1: [{ q: 'Quelle est la 1re étape du voyage de l’eau ?', o: ['L’évaporation de l’eau de mer', 'La fonte des glaciers', 'Le ruissellement'] }],
  i3: [{ q: 'À quoi sert le vent dans le cycle de l’eau ?', o: ['Il pousse les nuages au-dessus des terres', 'Il fait fondre la neige', 'Il fait bouillir la mer'] }],
  i5: [{ q: 'Un cycle, c’est…', o: ['une boucle sans fin', 'une ligne droite', 'une seule étape'] }],
  i7: [{ q: 'Comment s’appelle l’étape où l’eau des rivières retourne à la mer ?', o: ['Le ruissellement', 'L’évaporation', 'La liquéfaction'] }],
}
for (const l of LEVELS) for (const q of l.qs) if (ALT[q.id]) q.alt = ALT[q.id].map((a) => ({ ...q, ...a, alt: undefined }))

const BRAVO = ['Bravo ! Ton cerveau vient de se muscler 💪', 'Oui ! Tu l’as retenu 🌟', 'Exact ! Bien réfléchi 🧠', 'Super ! Continue comme ça 🚀', 'Gagné ! Tu progresses 🎯']
const OUPS = ['Pas encore… et c’est normal !', 'Presque ! Se tromper, c’est apprendre.', 'Raté, mais ton cerveau note la bonne réponse.']
const PASS = 90        // % de bonnes réponses pour réussir le quiz final
const EXAM_SIZE = 20

const BUILTIN = { id: 'matiere', e: '🧪', t: 'La matière dans tous ses états', sub: 'Physique-Chimie · 6e', levels: LEVELS }
// ═════════ Sauvegarde (sur cet appareil seulement) ═════════
const KEY = 'mission-matiere-v2', CKEY = 'mission-matiere-cours'
let save = { name: '', stars: {}, best: {}, cards: {}, lastV: {}, drops: 0, streak: 0, last: 0, sound: true, classe: '6e', gone: [], notes: [], ts: 0 }
let custom = []
try {
  const old = JSON.parse(localStorage.getItem('mission-matiere-v1') || 'null')
  if (old) Object.assign(save, old, { stars: { matiere: old.stars || {} } })
  Object.assign(save, JSON.parse(localStorage.getItem(KEY) || '{}'))
  custom = JSON.parse(localStorage.getItem(CKEY) || '[]')
} catch {}
// Cours ajoutés par papa, intégrés directement dans l'application (aucune connexion nécessaire)
for (const c of SEED_COURSES) { const i = custom.findIndex((x) => x.id === c.id); if (i < 0) custom.push({ ...c, cloud: true }); else if ((c.ts || 0) > (custom[i].ts || 0)) custom[i] = { ...c, cloud: true } }
const store = () => { save.ts = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(save)) } catch {} pushProgress() }
function storeCourses() { try { localStorage.setItem(CKEY, JSON.stringify(custom)); return true } catch { return false } }
const courses = () => [BUILTIN, ...custom].map(patchCourse).filter((c) => !save.gone.includes(c.id))

// Mémoire en ligne (quand la page est ouverte avec un compte qui y a droit) : les cours ajoutés vont dans la
// collection partagée « courses », la progression dans l'espace privé de chaque personne. Sinon, tout reste sur l'appareil.
let dbNs = null, uid = null, cloudOff = false, pushT = null, pushing = false
const within = (p, ms = 10000) => Promise.race([p, new Promise((_, ko) => setTimeout(() => ko(new Error('timeout')), ms))])
const cloud = (async () => {
  try {
    if (!window.claude?.use) return
    return
    if (!dbNs) return
    const snap = await within(dbNs.collection('courses').get())
    let changed = false
    for (const doc of snap.docs) {
      try {
        const c = JSON.parse(doc.data().json)
        if (c?.id && Array.isArray(c.levels)) { const i = custom.findIndex((x) => x.id === c.id); if (i < 0) { custom.push({ ...c, cloud: true }); changed = true } else if (doc.data().ts > (custom[i].ts || 0) && JSON.stringify(c.levels) !== JSON.stringify(custom[i].levels)) { custom[i] = { ...c, cloud: true, ts: doc.data().ts }; changed = true } }
      } catch {}
    }
    if (uid) {
      const mine = await within(dbNs.collection('data/users/' + uid).doc('progress').get())
      if (mine.exists && Number(mine.data().ts) > (save.ts || 0)) { Object.assign(save, JSON.parse(mine.data().json)); try { localStorage.setItem(KEY, JSON.stringify(save)) } catch {} changed = true }
    }
    if (changed) { storeCourses(); if (tab === 'cours' && document.querySelector('.tabs')) home() }
  } catch {}
})()
function pushProgress() {       // une seule écriture à la fois, quelques secondes après le dernier changement
  if (!dbNs || !uid || cloudOff) return
  clearTimeout(pushT)
  pushT = setTimeout(async () => {
    if (pushing) return pushProgress()
    pushing = true
    try { await dbNs.collection('data/users/' + uid).doc('progress').set({ json: JSON.stringify(save), ts: save.ts }) } catch { cloudOff = true }
    pushing = false
  }, 4000)
}
async function keepCourse(c) {       // mémoriser : sur l'appareil, et en ligne si possible
  if (!custom.includes(c)) { custom.push(c); try { RW().wk.added.push(c.id); store() } catch {} }
  const local = storeCourses()
  await cloud
  if (dbNs) try { const { cloud: _, ...body } = c; await within(dbNs.collection('courses').doc(c.id).set({ json: JSON.stringify(body), ts: Date.now() })); c.cloud = true; storeCourses() } catch {}
  return local || Boolean(c.cloud)
}
function removeCourse(c) {
  custom = custom.filter((x) => x.id !== c.id); storeCourses()
  if (c === BUILTIN || c.cloud) save.gone.push(c.id)
  store()
  if (c.cloud && dbNs) dbNs.collection('courses').doc(c.id).delete().catch(() => {})
  home()
}
function confirmDelete(btn, c, after) {       // la confirmation se fait dans la page
  btn.replaceWith(h('div', { className: 'rowbtn', style: 'justify-content:center' },
    h('button', { className: 'del', style: 'color:var(--no)', onclick: () => removeCourse(c) }, 'Oui, supprimer'),
    h('button', { className: 'del', onclick: after }, 'Non, garder')))
}
const levelQs = (c) => c.levels.flatMap((l) => l.qs)
const allQs = () => courses().flatMap((c) => [...levelQs(c), ...(c.final || [])])
// ═════════ Les notes : /10 après un quiz d'étape, /20 après un quiz final, moyenne par mois sur 20 ═════════
const half = (x) => Math.round(x * 2) / 2
const fr = (n) => String(n).replace('.', ',')
function addNote(title, value, sur) {
  save.notes.push({ d: Date.now(), ct: S.course ? S.course.t : 'Révision', t: title, n: value, s: sur })
  save.notes = save.notes.slice(-800)
}
const on20 = (x) => x.n * 20 / x.s
const mean = (list) => list.length ? Math.round(list.reduce((a, x) => a + on20(x), 0) / list.length * 10) / 10 : null
const monthKey = (d) => { const t = new Date(d); return t.getFullYear() * 12 + t.getMonth() }
const schoolYear = (d) => { const t = new Date(d); return t.getMonth() >= 8 ? t.getFullYear() : t.getFullYear() - 1 }       // l'année scolaire commence en septembre
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5)
function srs(id, ok) {   // boîtes de Leitner : une réponse juste repousse la prochaine révision à 1, 3 puis 7 jours
  const c = save.cards[id] || { box: 0 }
  c.box = ok ? Math.min(3, c.box + 1) : 0
  c.due = today() + (ok ? [1, 3, 7][c.box - 1] : 0)
  save.cards[id] = c
}
const due = () => allQs().filter((q) => save.cards[q.id] && save.cards[q.id].due <= today())

// ═════════ Petits outils ═════════
const app = document.getElementById('app')
function h(tag, props, ...kids) {
  const el = document.createElement(tag)
  for (const [k, v] of Object.entries(props || {})) {
    if (k === 'html') el.innerHTML = v
    else if (k.startsWith('on')) el[k] = v
    else if (k in el) el[k] = v
    else el.setAttribute(k, v)
  }
  el.append(...kids.flat().filter((x) => x != null && x !== false))
  return el
}
const mount = (...kids) => { app.replaceChildren(...kids.flat().filter((x) => x != null && x !== false)); scrollTo(0, 0) }
// Design « affiche » : chaque tuile de cours prend une couleur franche, à tour de rôle
const paint = () => document.querySelectorAll('.mission').forEach((m) => [...m.querySelectorAll('.lvl:not(.boss)')].forEach((l, i) => { if (l.dataset.c !== String(i % 5)) l.dataset.c = String(i % 5) }))
new MutationObserver(paint).observe(app, { childList: true, subtree: true })
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
const pick = (a) => a[Math.floor(Math.random() * a.length)]
const plain = (s) => s.replace(/<[^>]+>/g, ' ').replace(/➜/g, ' devient ').replace(/÷/g, ' divisé par ').replace(/−/g, ' moins ').replace(/\s?⊥\s?/g, ' est perpendiculaire à ').replace(/\s\/\/\s/g, ' est parallèle à ').replace(/[^\p{L}\p{N}\s.,;:!?'’°%/=×()-]/gu, ' ')
// ═════════ La voix : on choisit la voix de femme la plus naturelle installée sur l'appareil ═════════
const FEMALE = /audrey|am[ée]lie|marie|aur[ée]lie|denise|vivienne|brigitte|eloise|[ée]lo[ïi]se|julie|hortense|c[ée]line|l[ée]a\b|charlotte|chantal|virginie|sylvie|caroline|coralie|yvette|google fran/i
const MALE = /thomas|daniel|henri|nicolas|paul|r[ée]my|antoine|jacques|claude|alain|gr[ée]goire|jean|mathieu|fabrice|guillaume|louis|yannick|eddy|reed|rocko|grandpa|shelley|sandy|flo\b|bahh|bells|boing|bubbles|cellos|jester|organ|superstar|trinoids|whisper|wobble|zarvox|albert|bad news|good news/i
const NATURAL = /premium|enhanced|am[ée]lior|neural|natural|online|naturel/i
let voices = []
const vid = (v) => (v.name + ' ' + (v.voiceURI || '')).toLowerCase()     // l'iPhone écrit « premium » dans voiceURI
const voiceScore = (v) => { const id = vid(v); return (/premium/.test(id) ? 60 : /enhanced|am[ée]lior/.test(id) ? 45 : /neural|natural|online/.test(id) ? 30 : 0) + (FEMALE.test(v.name) ? 30 : 0) - (MALE.test(v.name) ? 80 : 0) + (/fr[-_]fr/i.test(v.lang) ? 10 : 0) }
const isNatural = (v) => /premium|enhanced|am[ée]lior|neural|natural|online/.test(vid(v))
function loadVoices() {
  try { voices = speechSynthesis.getVoices().filter((v) => /^fr/i.test(v.lang)).sort((a, b) => voiceScore(b) - voiceScore(a)) } catch { voices = [] }
  return voices
}
if ('speechSynthesis' in window) { loadVoices(); try { speechSynthesis.addEventListener('voiceschanged', loadVoices) } catch {}
  const unlock = () => { try { loadVoices(); const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u) } catch {} document.removeEventListener('touchend', unlock); document.removeEventListener('click', unlock) }
  document.addEventListener('touchend', unlock); document.addEventListener('click', unlock) }
const bestVoice = () => { if (!voices.length) loadVoices(); return voices.find((v) => v.name === save.voice) || voices[0] || null }
const vRate = () => (save.vrate || 1)
// Comme dans SpeakUp : on ne force PAS la hauteur de la voix (ça la rend aiguë et robotique).
// La voix Premium fait elle-même l'intonation des « ! » et des « ? » : l'émotion vient des mots.
// ═════════ La voix naturelle : des phrases enregistrées à l'avance avec une vraie voix de femme (voix neuronale) ═════════
// Chaque phrase a une clé (ses lettres et chiffres, sans accents ni ponctuation) ; si elle est enregistrée, on joue le fichier
// audio/<clé>.mp3. Sinon (un cours ajouté plus tard, par exemple), on se rabat sur la voix du téléphone.
const AUDIO_KEYS = new Set(["00029380", "000a44c6", "002c0407", "006ede73", "006f664e", "00790306", "00847553", "00a16e00", "00a878f3", "00bc4044", "00e21c3a", "00e8961b", "00ec50fa", "01bd7b06", "01f7f275", "01fcf912", "0235130a", "0276c7f6", "02a1a77e", "02c62a38", "03022775", "031ed20b", "0322ff42", "032a4de7", "03759a11", "03af0411", "03d24e72", "03ef2e8d", "040869e7", "0469aab5", "04aa79dd", "04c87c77", "04d0fd4d", "050bebf2", "051f03e3", "052e9c21", "059f0be3", "05d079de", "05d555a8", "05fd925c", "060256d6", "06456ea7", "0661e489", "0667d810", "06909902", "069f1313", "06f0dd01", "071ed0c9", "07338a54", "07369f02", "076fc8a7", "0781abe9", "07b77c18", "07b9018b", "07c70774", "07fbdc7c", "07fca700", "07fe8b60", "081cc906", "0838937a", "085d16fa", "086ffb5f", "0879cef2", "087e70f6", "0882c35a", "0894accb", "08a88be0", "08aa004f", "08b30783", "08b82947", "08c27f53", "08c95624", "08f56b60", "091bbbd6", "0936a06a", "098f424d", "0a7b54e1", "0a9ada65", "0a9d1643", "0aaa6d7d", "0acadecd", "0acfbba5", "0afe4a2f", "0b00de19", "0b0f7349", "0b1cf2c7", "0b2bddcf", "0b4a9ab1", "0bc7f614", "0c189163", "0c295978", "0c3be567", "0c3caf86", "0c549189", "0c600914", "0c7a6056", "0c813aca", "0c8ce794", "0ca45145", "0cab007c", "0caf3745", "0cd8018c", "0cdf8a01", "0ce43a81", "0d2622ce", "0d716cd4", "0d73ff30", "0d967efe", "0d9f0d5a", "0dae0e2f", "0dca7d31", "0df20735", "0e0ab43f", "0e295769", "0e2de614", "0e3318cf", "0e65eb32", "0ecf45b4", "0eda53ab", "0edb6cfc", "0edbcd7b", "0ee24a07", "0f0d90b2", "0f378e2a", "0f653aee", "0fa260c4", "0fdcdb59", "1015cc09", "101767f5", "1033fcd3", "103c5019", "10459490", "1051ea77", "10c17d30", "10d232f2", "10dedc09", "10e38abf", "110c3939", "1122485c", "112ece14", "11421632", "115e3ac8", "11957499", "11b0d67e", "11b71f45", "11d9d7fd", "122dc030", "1260b90e", "1298990d", "129f4c84", "12c11f47", "12c33e10", "12dd63c5", "13009f8b", "1348af6c", "1374fb93", "1389eee5", "13f6544a", "1400596a", "14088756", "141a334a", "14202d7f", "1462eea8", "146873fa", "146f4d7a", "14750947", "14cf948d", "1501f641", "156287ba", "15642c47", "15b624af", "15b8d95a", "15f125be", "15f855c6", "1606be06", "1644ec5b", "165384e3", "16973a9d", "16aeb1f9", "16c592d4", "16d0b54b", "16dc411e", "17239c16", "176de362", "179c56ca", "17d5338f", "17f3fe99", "17fd3834", "1819b994", "1842d714", "184c4719", "1851f02c", "185a30de", "1867c1ed", "1868bd8b", "18a9683a", "18aa9689", "18d2334f", "18eb258b", "18ecc0b3", "19199b42", "191aeb36", "193579cc", "195d8001", "1970c7fd", "19844265", "1986fbba", "1996a56f", "199caf44", "19c4e3e8", "19cdc31a", "19da4dad", "1a37da9c", "1a560e9f", "1a766474", "1aa421f2", "1ab4b93d", "1aeb28b1", "1b1470b5", "1b2b70df", "1b2bc315", "1b319f79", "1b45f89b", "1b5aef4d", "1b9a64f0", "1ba6d3f8", "1bbbce23", "1bddc790", "1beb2a44", "1c2fcac9", "1c5bb8e9", "1cbb4fee", "1cbb9c45", "1cdab4ba", "1ce0470a", "1d8d46cc", "1da6514c", "1de1d990", "1deb2d6a", "1e1b74cf", "1e1cc759", "1e366d1e", "1e873869", "1e8cfd5a", "1edf7a1c", "1eedd7d0", "1ef144e3", "1f0c4aae", "1f1e137b", "1f244338", "1f25c3d1", "1f3f50cc", "1f42e6af", "1f5b2fc3", "1f82344b", "1f9b5702", "1fa5e6a4", "1fcd7890", "1fdde1f0", "1fef2bf2", "2008f9f0", "203a1e29", "2047083a", "2079906c", "20a0e50d", "20a1e958", "20ea22f7", "20f0d8bd", "2102b822", "210f7749", "2159541b", "216c45db", "2192fcdb", "21ae536a", "21b0cb74", "21c81219", "21ff06aa", "22265cf6", "226369eb", "227863d6", "22c43b51", "22e02564", "22fc52e5", "23043497", "2350dbc3", "235df086", "23994c34", "23b06300", "23bd04cf", "23cbcd74", "23f15be7", "23fded32", "245992c8", "24673d2e", "24722d15", "248de3f1", "24c83574", "252357a6", "2531ee09", "25355544", "2539faea", "253dafdc", "2560d781", "25d3f8f2", "25d7879c", "25db25b0", "26191731", "26288ad1", "264a9e6f", "265f4791", "2662e2ea", "26669bdc", "266cc916", "2685aadc", "268e1af7", "26c7bec5", "26e5f76a", "26f3b14e", "272a6fb8", "2742fd15", "274bd1c6", "27531f08", "2754af87", "27804619", "27d8d250", "27ecc4ed", "28358bf9", "287de373", "2890a5ae", "28949b38", "289da14b", "28a66e7f", "28a877cc", "28c5af5d", "28f97b63", "291946d0", "2932a08e", "294140ff", "2963c679", "298f4767", "2a0daf2c", "2a13587f", "2a50840a", "2a7e7bc5", "2b26aee0", "2b2f98d3", "2b35bf0a", "2b4112dd", "2b48aad2", "2b48d0c6", "2b6a2f6c", "2b7420f8", "2ba7f716", "2bb6e365", "2bca68d7", "2bf08aef", "2c14b378", "2c50476f", "2c6a3d8a", "2c903ef4", "2c907265", "2cb90533", "2cdeecfe", "2cfc40a7", "2d0ed736", "2d2ddcaa", "2d38c294", "2d5bf346", "2d7139f5", "2d73d0ba", "2d8664a2", "2daefca5", "2de63044", "2e6a1b69", "2e8b8232", "2e92b1b0", "2ea919b0", "2eadfdae", "2eba3019", "2ed9675c", "2ee0698f", "2eea3e65", "2f4850e4", "2f9ab302", "2fb1a5fc", "2fb65763", "2fc07a77", "300ca0d0", "3018be50", "30237a95", "302c758c", "3035dd3e", "303ccd72", "3071a0e2", "30bc41b0", "30ecceec", "310ca263", "3133e88e", "3148b5ad", "315db88e", "316f99d0", "31a27189", "321a6d3c", "324d2a32", "3272707a", "32745a0a", "32abfbfc", "32db4b68", "32e3e67a", "32ef17e7", "330ca589", "330f5b5c", "3311b700", "3360df39", "336e3ade", "33891de3", "33926525", "33c34526", "33cc780d", "33f8d222", "33fc988b", "340725e7", "3409623e", "340f4b88", "3454183c", "34737e67", "34768395", "34829f39", "34997e7d", "34ae8947", "34cb6f0c", "34dba1f5", "34fbd307", "3522590b", "358715f5", "35a8136b", "35b0532a", "35d83d0c", "35dd118c", "35ecb268", "360caa42", "3635626d", "364f6d43", "36536a49", "366b52af", "368d10c9", "36accbf8", "36c4acd7", "36ed2eb6", "370cabd5", "370dad9b", "371fa5c1", "372add5f", "377831b4", "3784c69d", "37974e8d", "37e450d9", "37f76399", "38086bcd", "38157107", "381b974c", "38281298", "382c3ca2", "3839ba92", "384eae30", "38bf4502", "38c437a1", "38ee7659", "39520460", "39655d06", "397e7d99", "39d3b525", "39ebfb4b", "3a31b710", "3a6b14a1", "3a7f1f1b", "3ac0f02b", "3ac5ecde", "3af4c861", "3b279db3", "3b4a78e7", "3b77bf6a", "3b9a3b13", "3baee986", "3bcbf6d5", "3c6d3c60", "3c72def9", "3cb787cd", "3cc13769", "3cc1e0e1", "3ccc88f7", "3cea28d7", "3cf4219b", "3cffc750", "3d0cb547", "3d81be4d", "3d9c3573", "3d9f3cff", "3dca9c45", "3dce4a15", "3df9285d", "3e2ba9f2", "3e2dd939", "3e818712", "3e974129", "3eb49fcf", "3eb6271a", "3ebd1b80", "3ec3ea60", "3f55be8e", "3f819b51", "3f96fb91", "3ff4eba9", "4002c62a", "401024d4", "4020c0d9", "407166a2", "407dd941", "40908338", "40a89c0b", "40b9b737", "4100022a", "412aef8c", "414a4cd6", "41a5b8d7", "41b5d1b0", "41d4f644", "41f27530", "4202418c", "4216edf7", "4272f583", "428a657d", "42a64c3f", "42af30dd", "42b83bc8", "42bd7c64", "42da9462", "42dcc81d", "4358aac4", "43a11d71", "43af16bc", "43b32352", "43bd5dbe", "43c8d1d6", "43caf99b", "43dc074c", "43ddd7cb", "43e2c155", "4401781f", "4444922f", "44718f19", "4471c0bd", "4496369c", "449a3cf6", "44b6a3db", "44e83f81", "44fa9d2f", "44fe811b", "45327246", "454cf953", "458221f6", "45a500f6", "45a699ee", "45c51d27", "45ceeeb0", "460c0173", "460d0d40", "461a6d69", "46227c1b", "4623c417", "462740fb", "46727e10", "469f806e", "46a5e738", "46c1d5fb", "46c5a70d", "46d84d98", "46da69f3", "46e06f76", "46ea22c2", "46f3cb6b", "4704ec50", "477b70ca", "479bb306", "47a82714", "47f932a6", "4814f75e", "4860b303", "48633032", "48ceb92c", "48fbcb63", "49226af7", "4931d56b", "494e5165", "49625f52", "4980c22d", "49b40a9d", "49fea951", "4a246954", "4a250c1d", "4a6881bc", "4a778438", "4aab0dc7", "4abb887c", "4af02735", "4b75c4c4", "4bc490d8", "4be50262", "4bf3d3cd", "4c05b376", "4c403b78", "4c51f2e7", "4cb90979", "4cc309ce", "4cc3650c", "4ceed6b1", "4cf0b21a", "4cf4feac", "4d065261", "4d0f9876", "4d1a786e", "4d1fca0b", "4d2505ca", "4d4cf813", "4d50e9be", "4d52cc4f", "4d607509", "4d69639b", "4d6a7c65", "4d8676a9", "4dafdd79", "4dc29b6b", "4deaf2c3", "4def38ac", "4df3b108", "4e166d62", "4e23d359", "4e25075d", "4e33bfc7", "4e3c7d70", "4e3d2f89", "4ea909f4", "4ebbbfda", "4ebe11e6", "4eedb924", "4f0014f1", "4f13c900", "4f354ca5", "4f5e5755", "4f841635", "4f901afe", "4fa7bd11", "4faf2541", "50095bdd", "504bb055", "50649735", "506a5237", "50754cf0", "50a965bd", "50a99099", "50c1939e", "50c1fd09", "50e9a9ad", "51024d00", "511077ca", "51426ce3", "51474cee", "514da080", "51537c38", "5160c12e", "51621c29", "51899ab2", "51a5429c", "51b5716f", "51c403a9", "51cb710b", "51d0d724", "51d9e630", "51fe8627", "521af228", "521f378b", "524173b8", "5242e551", "5247a922", "527e35c2", "52953dfe", "52c1805f", "52c2f1a8", "52d8d418", "52e0ef98", "52efaeb4", "531679a4", "53220f0a", "532a0042", "532ac794", "5333098e", "53435c99", "536501b0", "5370b0fe", "538b92d6", "539400a9", "53996827", "53ab2b7f", "53c58500", "53fa4d1e", "540682ba", "541a8cf2", "543207f5", "5455e012", "546dd2a9", "54e4fba5", "550d3c9d", "55136715", "552d567f", "55394162", "5587dfc9", "55938ae3", "55df523d", "55fab36c", "562d27fe", "56586879", "5682d7bc", "5683d9b1", "5691d93a", "56a4d57f", "56b00935", "56b5acae", "56bd0ac4", "56ca1297", "56fd8244", "57032683", "5722a069", "5724c51d", "573d92eb", "57658b16", "5771f43e", "57e95b24", "582a726d", "582ca2b4", "583d374d", "58668108", "58991e88", "58c39e57", "58c51a2d", "58e42020", "58ec23aa", "58edebd9", "5915f125", "592afe94", "592e130a", "596b43d5", "59866e1b", "5991e626", "59aa2b35", "59bf129a", "59eb14e3", "5a0fdfae", "5a14ce70", "5a3367b0", "5a34600f", "5a37e51b", "5a4a199b", "5a637019", "5a6a1dcb", "5a6c8599", "5a785af3", "5a7fd1bd", "5aa011f9", "5ac91f02", "5acf8e1b", "5aeadeef", "5aef3890", "5b299902", "5b2e6d5e", "5b3860ad", "5b46185d", "5b756c0d", "5b819e4d", "5b93d887", "5be6681f", "5bf3620a", "5c01debf", "5c27a31c", "5c659b29", "5c9fac5b", "5cc7eea6", "5cee2030", "5d774fe0", "5dbb3a5c", "5dd58bf9", "5dfd038b", "5e27acf2", "5e8e1717", "5e922974", "5ec9bdbc", "5eea5e39", "5ef65a5d", "5efbed7d", "5f123470", "5f33ad77", "5f7c6745", "5fa04470", "5fad7dae", "5fe7d995", "5feb9550", "602a51f9", "6055d1e0", "608ae3bb", "60ab8cc6", "60ae7468", "60d35a90", "60d99f30", "6143986b", "614ef38f", "6163c539", "6164f836", "616bec73", "6173db53", "61a1168c", "61c5c7f7", "61c8a52a", "623ee4b3", "62a2f397", "62cc7f41", "62ecd21c", "630e4f48", "6370a5d0", "6372cb6d", "637edc10", "638fb13d", "63d6ced4", "640dfa8b", "640f6976", "6413997c", "6493939b", "6494c246", "64a5dee1", "64a68738", "64b34f72", "64b69e0e", "64c2382e", "64ea6f5a", "655a3085", "656f8ccc", "657e398b", "6581f348", "65c71ba7", "65d97a33", "65e51205", "6639f457", "6658099c", "665f3ebe", "6697c45e", "66b0231b", "66bdb3ff", "67058dc7", "67069083", "670e1f5f", "67220802", "6748b52c", "67a2021b", "67f05644", "6828fd2c", "683a9eed", "688804c8", "6893f944", "68b42b2a", "68cd3b52", "68d4089b", "68ec2fff", "69143b6c", "691e4a3c", "696c9137", "69900c92", "69b9b02d", "6a075e0c", "6a32efa2", "6a5b3212", "6a5ff909", "6a70cbbc", "6abbfbad", "6ace6dc1", "6b080525", "6b184124", "6b385816", "6b3c528b", "6b5ad4b5", "6b628cfd", "6b649b82", "6bcbfbb7", "6bd52bad", "6bfc546e", "6c066242", "6c0fe255", "6c13435a", "6c26f359", "6c2a3655", "6c40c84b", "6c442468", "6c456afe", "6c6204c0", "6c7809d1", "6cb56d03", "6cb96982", "6cd71a18", "6d21721c", "6d48e4b4", "6d4ed20d", "6d965102", "6d9bf402", "6da9348c", "6dab97bb", "6dba1710", "6de59859", "6e40acc9", "6e4890b7", "6e5abc99", "6e63bf06", "6e8b7765", "6e8c73e9", "6ea64748", "6ef28db5", "6ef79651", "6efc46a0", "6effd724", "6f0b4532", "6f49aa0f", "6f4e2889", "6f729b39", "6f887871", "6fbaf57b", "6feb62e3", "6ffa1f17", "7004999e", "70090e25", "703495fc", "70a10c46", "70c0dae6", "712e1a02", "71ecebad", "7208fd86", "72307547", "723e969e", "724b499b", "727eb9c8", "72c78635", "72dcff1b", "731503eb", "7318f5c7", "73274ddc", "7340fbdf", "735fe55f", "737f4b2b", "739347bf", "73982b42", "739d56a2", "73a0f4a5", "73d80f27", "73fb0c70", "740004d2", "74316302", "743b9999", "743beb90", "74435d3b", "748229ce", "74a22875", "74a27dc9", "74ac5924", "74c0ce15", "74c1b16a", "74d15e7a", "7535bd72", "755f8173", "7578b38a", "757a17fc", "758b87c2", "758bd313", "75984d6d", "75bd6dba", "75cb5bd1", "762a7127", "763ff58e", "7663ecb8", "767f6355", "76d7e4c5", "76e9b849", "76fdb525", "76ffa26b", "7704a6b9", "77058e23", "771595fa", "7718d735", "7752c8de", "7757e9bb", "776ecbd1", "77c17f14", "77c277d3", "785b8d56", "7886032f", "7896646b", "78979c65", "789e5ccd", "78af5326", "78f18daa", "78fd1f00", "79084307", "7995fc21", "79b6c9e8", "79eda20c", "79f11026", "7a20ce8e", "7a2983a0", "7a3b06a6", "7a4b4f2a", "7a76ee5d", "7a897b89", "7a8c929d", "7abf52a5", "7ae6efcf", "7aee93ae", "7b17d2b0", "7b1a65e1", "7b4ac5b5", "7b7aa7ed", "7b807673", "7c04d0a6", "7c09c01d", "7c19dc11", "7c1fad84", "7c2e652c", "7c46922f", "7c6e5545", "7ca62b9d", "7cae435c", "7cf427f9", "7d04b244", "7d2e0779", "7d66291d", "7d6f0690", "7d796673", "7d86ff9f", "7dae39fb", "7df53309", "7df709cb", "7df93907", "7e241918", "7e48f689", "7e56e9aa", "7e66224a", "7e66ff94", "7e69c6b7", "7f0571ea", "7f0cdfb1", "7f1c5c9a", "7f28c0db", "7f377a20", "7f463482", "80163fe3", "805e87b1", "8082dd1c", "812d2b52", "8159aa88", "8189c3b9", "81a1a706", "81bdd356", "81c402de", "81e4ea46", "8207bc45", "820cbf4b", "8228afcd", "8243a50f", "826347f9", "8279015c", "827d86e1", "82b53094", "82c231c7", "830595b7", "830a97b8", "832c00b1", "833cd707", "835ad9c9", "83611d7f", "83733000", "83a77db0", "83bd8c7f", "83bf4ec5", "83d90eb7", "83e140a0", "83fcf6de", "84098ab7", "84480fcb", "84cd502d", "84e366b9", "851f1233", "8597dc20", "85a55578", "85ec759d", "85f9cff4", "861fa23c", "863da6f4", "86445508", "866bec74", "86717063", "8671c99f", "86a22af5", "86c2625b", "86da376f", "86e331c5", "86e383f0", "86e3fd12", "871641df", "8724e9ca", "873e8b97", "877d6a78", "87a6c29b", "87b1c407", "87c153f1", "87d96d75", "87de95a4", "87edac46", "8834e35d", "8867dfe0", "889f050c", "88a4ca05", "88b08fe2", "88e32be2", "88e481ca", "88ed5463", "88f291a0", "88f4242a", "88f99c1a", "88fbd807", "89232218", "89596049", "89610c1c", "89742b93", "89e07f1d", "89f0549c", "89fe4628", "8a1043ed", "8a15a69f", "8a1b449f", "8a284798", "8a31e34a", "8a616ee5", "8a7b1989", "8acaed91", "8ae14ba5", "8b151c63", "8b1cb4c5", "8b644cab", "8b686189", "8babd136", "8bee80c3", "8bf057c2", "8bf29659", "8c1d7320", "8c2d4cfd", "8c47c273", "8c4d6af8", "8c5860a8", "8cb7247b", "8cf05955", "8cf1e546", "8d047f62", "8d0c3166", "8d557cd7", "8d61839f", "8d7f086c", "8da18d03", "8dd6a250", "8de57a47", "8decd5d6", "8df2997f", "8ee7cbd7", "8f14e9ee", "8f234418", "8f341de5", "8f6807f6", "8f78d88f", "8f9a9a84", "8fa194bb", "8fbf3048", "90431ef9", "90598ae7", "90729286", "90870ea6", "90906860", "90c3ad46", "90d5c2c4", "90e0f1db", "9102b303", "914965f9", "914b01f3", "91641439", "916f1f13", "91b7b1ba", "924c23d0", "92558705", "92a7ba6b", "92d45859", "93098464", "931676ae", "931df7b3", "932c8a29", "9356b1cc", "935743a3", "937a4e8e", "93aef0b3", "93d55ddb", "93e69676", "93f69394", "941a7b54", "9437ae37", "943adc56", "94432e19", "9449d02a", "94685f88", "94932e33", "949686f9", "94b0c37b", "9503afde", "9543fae1", "9563c772", "956af081", "95839d81", "959c1ab9", "95c89d77", "95d6312a", "95d7197f", "960dd3a6", "9618126d", "9625c290", "9633de97", "963957f4", "964f5f88", "96543bed", "965c2599", "96b93c0a", "96c0e824", "96c52d2a", "971cbe7a", "971cc910", "9720cc4c", "973c1a79", "973d7cd4", "973fe959", "97458254", "975c3d18", "97b1c7f9", "97c9ffc2", "97d8dba2", "982b9f98", "9863a328", "9890180a", "989fc387", "98ba5393", "98eb90dc", "98fa9701", "99473d5e", "995b5141", "99605d4b", "9969d727", "996d463b", "9979fa0a", "999f8dd0", "99c48a19", "99c8e0a0", "99cb9795", "9a1b1249", "9a25c730", "9a347d41", "9a3902fb", "9a5b7f8e", "9a7c6ce7", "9a9cbaa6", "9a9e6ba0", "9aaf3210", "9abed0ea", "9af3afb8", "9b0c831c", "9b516837", "9b5b5467", "9b93bb2c", "9bbf8de7", "9bd0df7d", "9c32ccf7", "9c5ec9e7", "9c6ac120", "9d116522", "9d3451c1", "9d6d14ad", "9d7e0feb", "9d8257d4", "9d88c2fb", "9dc0508e", "9dc85c79", "9dd3736c", "9ded6239", "9e2cea0b", "9e777b6c", "9edaad8d", "9edeaf5c", "9eea01ee", "9f2dd653", "9f3c375c", "9f77a255", "9f78f220", "9fa42c9f", "9fabb1e5", "9fb991b1", "a006619e", "a014203f", "a03646f2", "a0604272", "a0e1c897", "a0e98e61", "a10e5f29", "a11aee7d", "a1278736", "a12ffab0", "a144aca2", "a14ca206", "a14f3414", "a156089c", "a16f3ee9", "a184e9ac", "a1dadc7e", "a209b400", "a254022f", "a259432b", "a277efa5", "a27992ae", "a2826906", "a296d9c4", "a2c97f4b", "a2e9d0f4", "a32adcbb", "a34e2f44", "a36ce411", "a3d5ff80", "a3dd12be", "a3e47640", "a43bf987", "a4b32f4b", "a4ffa186", "a56f6026", "a57a5721", "a5a7c4a6", "a5ed38cb", "a6232a07", "a672af60", "a678d57f", "a6e1f2cc", "a6e64de8", "a6e98843", "a7024677", "a7269d78", "a73034d0", "a7622b6a", "a766321f", "a7745ab4", "a78e47a3", "a7b3722c", "a7ca66a6", "a7ccf007", "a826fd99", "a83391ec", "a8458434", "a84909e7", "a84b3b6f", "a8539d07", "a854aa11", "a86743b5", "a87b0c93", "a8a39420", "a8bb7a5b", "a8e940a0", "a902c675", "a9034c23", "a97250c7", "aa0e6038", "aa6c9c17", "aabf557d", "aad9d2a2", "ab418cd5", "ab59c700", "ab65534d", "ab66aed4", "ab6d1a5a", "ab6fd782", "ab7340ed", "ab9f1e4e", "aba3d406", "abd4d433", "ac01ac84", "ac33701f", "ac4e9c7a", "ac5629aa", "ac6759f0", "acb1f500", "acc4f056", "acf77c22", "acffe905", "ad297862", "ad85aa5e", "adb0ad28", "adc5c1ec", "adfc7fad", "ae356f8e", "ae372c06", "ae497cfb", "ae51bab4", "ae622407", "ae6302f1", "aebb5cab", "aec49d78", "aee55daf", "aef91f2e", "af6e877d", "af780742", "af848e4c", "afdd51fa", "afde9b2a", "afe8a0f3", "affb5385", "b05fa1e8", "b06def11", "b09adbb1", "b0a06090", "b0a29268", "b0c48883", "b0e93906", "b0f534a2", "b178528b", "b19dc9f2", "b1dc38c0", "b1e05ca6", "b1fda732", "b208d42c", "b23130d1", "b241ef30", "b24237fc", "b2511e19", "b2c15713", "b2cdc838", "b2d40a79", "b336ebee", "b3480eab", "b35a9a03", "b3637673", "b375bb50", "b3940a43", "b39517f9", "b3b2035b", "b3b354bb", "b3c0d094", "b3d731da", "b3d95106", "b434a33b", "b46356aa", "b467f0e1", "b46d1ba3", "b4a297b3", "b4c14fc6", "b4d2fd11", "b4f72f18", "b50417ab", "b56a443f", "b5adf932", "b5d79f6e", "b5d80970", "b5ee7dcb", "b6502f9d", "b6517968", "b6567cc1", "b6f525a4", "b7151803", "b72b9cab", "b752701d", "b78fc740", "b7901937", "b7c4e9d1", "b7f07c03", "b7fd947e", "b7fdfdf5", "b825f05f", "b85e2d4b", "b87350c7", "b87c473d", "b8c15905", "b8cafdbb", "b912ec51", "b9648211", "b98d2d69", "b999dd2b", "b99adb58", "b9a58d47", "b9e10d2e", "ba2ebe71", "ba305f2c", "ba3122c9", "ba4c9934", "ba734a95", "ba808865", "ba85e246", "baca2482", "baef1525", "bb085b0e", "bb1f53b1", "bb207ed2", "bb309224", "bb367bde", "bb4b159f", "bb4cc27c", "bb7bc059", "bb96791d", "bba1684a", "bbe29f7a", "bc3bc2b9", "bc4642c9", "bc706b94", "bc824c00", "bc9f14ca", "bcf7f463", "bcfd48df", "bd0863bc", "bd44e03d", "bd4d9ba3", "bd59605a", "bd651404", "bd78e677", "bdae0f9d", "bde14035", "bdef2904", "bdf5edf2", "bdf8ca0e", "be11638c", "be1a5448", "be5546fa", "be7b9a1f", "be894905", "bed67fc8", "bef5952f", "bf1d84b6", "bf2b0740", "bf399071", "bf5530a2", "bf84b536", "bf88402f", "bf9a5ffe", "bfc85e14", "bfdfab80", "bff77798", "c01b30a9", "c02cdca5", "c0479378", "c04b79ed", "c060ee75", "c066bcbf", "c08b0b8f", "c0a5be8e", "c0c03b61", "c0dbeb7c", "c0e0d3ac", "c0eda674", "c0f2368d", "c13417a2", "c16ef312", "c17ba20b", "c18c6ac8", "c24a4b64", "c2512ca5", "c261fb05", "c2776af7", "c2d0516c", "c31c2dd3", "c3653f54", "c38425fd", "c3aba8b6", "c3c55cde", "c3c8d34e", "c3c9607a", "c3f9012b", "c45106a8", "c4524529", "c47fe6d2", "c48919c4", "c49161f3", "c4ee75a4", "c51a1166", "c52977e8", "c53c749b", "c5427b99", "c5505840", "c57619b6", "c5810496", "c59a6647", "c5b9d39e", "c635750a", "c6434efe", "c6875f5c", "c6ad415c", "c6b907ec", "c6cce140", "c6d00bb7", "c6d77660", "c6e021aa", "c742460a", "c74c39f6", "c760a3f9", "c7627200", "c7666e2a", "c77f3792", "c79b794c", "c7a27cbd", "c7c227d3", "c7c65c9a", "c7dc4a64", "c7df3506", "c7ffd587", "c80af385", "c8164a1a", "c848ba08", "c86e63cc", "c87a15e2", "c884780b", "c8905588", "c89a5294", "c8c3e894", "c9254430", "c9397955", "c9436f2f", "c9464c5f", "c9754965", "c976b16e", "c9827f03", "c986464b", "c989196b", "c9a1f563", "c9ab8acb", "c9c06395", "c9d818b9", "c9eac5f7", "c9fbcfbf", "ca068b21", "ca30e2d1", "ca388f81", "caa60457", "cacf6857", "cad0aa71", "cad39464", "cad66dc0", "cad8ec77", "cb1c3f00", "cb70b2e1", "cbb5a580", "cbcc746b", "cbdd79eb", "cbdf911b", "cc1d5a51", "cc1f64ba", "cc3aaffb", "cc52b1af", "cc8590ff", "cc8bd1fc", "cc9ca45d", "ccef0e78", "cd010fa4", "cd21da0a", "cd22ba55", "cd4780eb", "cd5fa07b", "cd7200cc", "cde0fdbb", "cde86eb8", "cdfb4b18", "ce040694", "ce074519", "ce70be4e", "ceb355c1", "cecf1fb0", "ceebbaea", "cf286e5f", "cf4c227f", "cf791840", "cfa8f853", "cfaf4586", "cfcefee8", "cfde32d9", "cff7a6f1", "d0552613", "d059584e", "d063548d", "d0a39787", "d0cc33c9", "d0de8510", "d0e6dc04", "d0fe0b98", "d1242de2", "d1297bce", "d12dafc9", "d14122f5", "d15cec90", "d181787f", "d1944371", "d1aa2885", "d1b517fb", "d1c67445", "d24280bf", "d2577cc7", "d26ceb35", "d2885587", "d299c97b", "d2d463c8", "d2da9d62", "d2f5a20d", "d3039b5b", "d30bccdb", "d3185954", "d353f774", "d3571c02", "d3824ec6", "d40bf386", "d4154d49", "d449a5a1", "d44da1ec", "d4528c83", "d45995ea", "d4631d97", "d497111d", "d4a6b487", "d4a9d839", "d4ac7dac", "d4e8a602", "d4e8b20f", "d50e8845", "d520da50", "d536e4fa", "d53aba88", "d5472091", "d58c914c", "d631817d", "d63869eb", "d65d1be7", "d6a90dff", "d6bddb84", "d708c934", "d709fbc8", "d71ce428", "d740e7df", "d7564fbb", "d76a78ed", "d770ca8f", "d8026d05", "d814b69c", "d81a159c", "d863b30a", "d86b5ad5", "d8acec2f", "d8b5a051", "d8e51bf5", "d8e61ae2", "d8ea7151", "d8ec12ab", "d8f2e6d5", "d961c058", "d9a5e1a8", "d9aefb32", "d9af186a", "d9d0a839", "da04a0b6", "da2e5340", "da51418d", "da65e833", "da7580c6", "da7f707b", "da88a1ae", "dab3e48a", "dab74160", "db09e217", "db412e24", "db5087c5", "db58a644", "db8f8933", "db96b5fd", "dbc1ea1a", "dc1652ab", "dc2926f5", "dc4d213b", "dc79315f", "dc86e58c", "dc9278c3", "dc9c6640", "dce9acba", "dd12b2d9", "dd1a7cca", "dd5acd4b", "dd62c42d", "ddaa8acd", "ddca31c1", "de0e1c29", "de126823", "de20f174", "de210876", "de5d3421", "de7a416d", "de9161f1", "de939d94", "deb7b4f0", "ded6a90c", "def84756", "df640f9d", "df7aaa8d", "e00a1b12", "e010d5d4", "e02974e2", "e0314266", "e04cd66a", "e062e46d", "e079e0a0", "e090c9e3", "e0a0f57d", "e0b835df", "e0b9e9c7", "e0cf2333", "e0d0c012", "e0dfd737", "e0ff94ac", "e1084a21", "e116261d", "e12762ce", "e1278d15", "e1297fb3", "e152d438", "e19591bf", "e1a75c7b", "e1b09453", "e1b19e80", "e1bcf9ce", "e1cee40c", "e1f8b5c6", "e21624fa", "e21810f9", "e2266c97", "e22fc158", "e2520927", "e26d9f3c", "e2775805", "e2814f4b", "e286d93f", "e28ba10b", "e2b0518c", "e2b19acd", "e2cb360e", "e3463cbf", "e3494a18", "e3a0520b", "e3c02683", "e3c119dd", "e3f04f55", "e405c049", "e40c145a", "e4373d67", "e44c3892", "e466054a", "e4755531", "e49cbecc", "e4af664e", "e4b521bb", "e4c2b1ba", "e512606f", "e525cd35", "e5381bfc", "e5402300", "e558eb7f", "e574ccfb", "e585d8e6", "e58c37b6", "e58d8731", "e5983596", "e5aae270", "e5c423ed", "e5e1e1b0", "e5eebaf3", "e6011843", "e60a261a", "e622afb2", "e634af20", "e6f91ad9", "e732da74", "e73e6010", "e74e1e1d", "e75f2ed2", "e778bd10", "e78bd9a4", "e7b24a08", "e7b294e8", "e7e31d77", "e7f23b12", "e8353b42", "e87b1b7b", "e87e14aa", "e8b5933b", "e9010524", "e905a586", "e9327f88", "e93f845c", "e9437b42", "e9583ec4", "e95f185f", "e9829327", "e98a0ece", "e9a97b0e", "e9ca9484", "e9d67752", "ea10d885", "ea4e7a99", "ea5be207", "ea70610a", "ea7bae9f", "ea80bd7b", "ead55838", "eadd7a7a", "eaef2eec", "eaf6bd75", "ebab930a", "ebb0cef6", "ebb7ce6f", "ec17e0ff", "ec308a82", "ec33a15c", "ec4d2789", "ec61c917", "ec7aa03c", "ed08c837", "ed0df24a", "ed5604e5", "ed64e219", "ed715a68", "ed8bbc0f", "eda031fc", "edfc1b1c", "edfce17f", "ee1b1b75", "ee3f3de6", "eeac26b4", "eee04dda", "eefad97c", "ef5cbfa8", "ef953b6a", "efa9c97d", "efaac7f8", "efcc33fb", "efdf9b40", "eff0d518", "eff9e2dc", "f00f13a4", "f015f0ae", "f0173f56", "f01f1fcb", "f03806d3", "f03d084d", "f0792c31", "f0918f37", "f092af1f", "f0ace834", "f0fc6dcf", "f128ade1", "f15a62f9", "f164b40e", "f17face8", "f19d444f", "f1a12d38", "f1a73215", "f1e11782", "f1ebd85b", "f2011c4a", "f20d0759", "f25eb6ab", "f270048e", "f2c3217f", "f2cb6258", "f2e76101", "f302fb8f", "f33898a5", "f37a77bd", "f38ab94f", "f390714d", "f3a1a6c8", "f3a33da2", "f3d6e76f", "f42588dd", "f43ec9a5", "f4604537", "f46126a1", "f46a2152", "f478a207", "f4af049a", "f4d094a0", "f4ed93e8", "f4ef5fe3", "f5200fdd", "f52c6561", "f5469e16", "f556ff4e", "f56f69c4", "f5732be3", "f5b93bfa", "f6046a82", "f616b9d1", "f636c1ea", "f647e9df", "f681fdd1", "f6a2088a", "f6e8b369", "f72b951a", "f759c641", "f76aee2f", "f77d4bc6", "f7a1c655", "f7dc8abc", "f8069d5e", "f85729cb", "f8676832", "f87997dd", "f8c65ea5", "f8d520ef", "f8e1aea2", "f90c79df", "f9121d9a", "f940396a", "f9519436", "f9a8a7d9", "f9bf5c35", "fa0b05a1", "fa344cb0", "fa3863b4", "fa72501e", "fa9627c8", "faa5e055", "faaaa901", "fab5c820", "fab967f0", "fabb17b9", "fac5cdbd", "facef9cf", "faf006a6", "fafcb1da", "fb0fe581", "fb4c3f5a", "fb5ab56b", "fb79908c", "fb7cc4e8", "fb867fe5", "fbafceb8", "fbb7d224", "fbb8f794", "fbcd4ca8", "fbec1a48", "fc26cd80", "fc2d8533", "fc2fadba", "fc7436d4", "fc7a70c0", "fc81cb47", "fcab0758", "fcb6c0fe", "fcf8655f", "fd3a69ba", "fd44b94b", "fd50b285", "fd7f4db2", "fd8a61f5", "fd94f74a", "fdbfdcdd", "fdd1efd1", "fdecb909", "fe01f43a", "fe25d110", "fe33e2c2", "fe40d466", "fe420989", "fe4c78d1", "fe73775e", "fe77dc5d", "fe81d01f", "fed6b70c", "fee8f214", "feefcabc", "ff07f91b", "ffbabbda", "ffbac3a5", "ffc937d0", "ffca3a57", "fff7bef3"])
const NEW_KEYS = new Set(["007a904f", "012b909c", "0142e8e9", "0143f768", "0154233c", "01d49651", "0273d162", "02f82adf", "0348b80d", "03f82668", "046b1594", "047f418f", "04a5a054", "04e2d4d1", "054a5a69", "054ad450", "05e9261e", "061a1a1a", "0633b73f", "065cfa9c", "070dc65b", "07af5fa3", "085d17ee", "086dd176", "08c73ca6", "08db3bbe", "0908932d", "09e7a167", "0a11f391", "0a12975a", "0ab944e6", "0acce3a1", "0b03f0a0", "0b1f6822", "0b42c298", "0bd03cbd", "0c506e91", "0c969d4d", "0ca27fe8", "0cbe5934", "0cf5d110", "0cf8c0b5", "0cff2858", "0d3e0931", "0eb021f0", "0efa7ad9", "0f854458", "0f8ed9c8", "101fec9e", "104f9dc3", "106cecd4", "115100ea", "11560d52", "11e004ef", "12bc8e5b", "12db22b9", "12e92713", "12f71f35", "13865256", "13ad78cf", "1423bd60", "14cb081c", "16335519", "1666807f", "166b0e4d", "16a12080", "1723402f", "17705e04", "178caf50", "18787028", "18f141e5", "1944d723", "19add926", "19c875a9", "1a01e1df", "1a335b65", "1aab3614", "1ae8ea1a", "1aed6748", "1b0133fa", "1b335cf8", "1bd213cc", "1c273390", "1c3a1465", "1c5466b5", "1cba60ec", "1ceb2bd7", "1cf40678", "1d1e2591", "1d7ef3c7", "1e801cec", "1ec13700", "1eeb2efd", "1f82c4fa", "1f8a0ce2", "1fe52b32", "209616e4", "215349cf", "218cfbce", "21a9bee2", "21d29c45", "21de031d", "22886406", "22aec2fb", "22bdf678", "22cf3e9f", "2306e903", "240f832c", "2410ec1a", "241bc13f", "243038b3", "24a783ef", "24c33a0d", "24d8eeeb", "24dae2fa", "25cfcf4f", "26679ae9", "26884537", "26d5e3e0", "272ff85c", "2748625d", "2789911c", "27b6942c", "288eb402", "289c6fa1", "28b46b26", "28db2a69", "2902bc48", "297dba39", "2a831236", "2ab8204e", "2c6cc234", "2d04052a", "2d8a5cde", "2deae36c", "2deeb92d", "2edd7272", "2f3d6035", "2f7c37ac", "30b8956d", "30d74a9b", "320ca3f6", "321526fe", "32298b0b", "325abfcf", "32b1aab5", "32ea44b1", "32ea7a1c", "3363bcae", "33f6b782", "340ca71c", "348321f4", "350ca8af", "358b375d", "359af105", "368da9ef", "36b5fb86", "36d62dff", "370e0635", "37453768", "3799922a", "37b4e29a", "37d39f7c", "381dd94b", "3839f5c9", "38a05022", "38add836", "38df52c0", "391941f0", "39194bb5", "39882525", "39a77d98", "39f38cdc", "3a032b7b", "3a0a5f9b", "3a2ef80c", "3a597d9f", "3b27caf9", "3b45bd46", "3c0cb3b4", "3c462346", "3c7c8baf", "3cbcd1e3", "3d5a71f6", "3de662a9", "3e5d9def", "3eb39385", "3f44935e", "3fd406cf", "3fd9f805", "40377d93", "4049c22c", "40ca30df", "40ef285a", "410d5dfa", "4124c031", "41ec8b10", "41f60775", "42003a46", "4220fef5", "424fec79", "42beb78b", "42c856c8", "42cd148c", "433abc50", "43789df6", "4423cdcb", "44f6ebaf", "4508ff95", "454bf6a5", "454e9cc6", "455cbd25", "45d33cf6", "4639802a", "469177bc", "4698d0db", "46b04763", "4724fc58", "47271234", "4727d25e", "475987ba", "4781af9d", "4869129c", "487b12d0", "4883c49d", "493b29bb", "49ee6cfe", "4a1d28bf", "4a272948", "4b5cc697", "4bd73868", "4bf3d34a", "4c4e523e", "4cf89cbd", "4d66d3af", "4d8e4d40", "4db92e62", "4e4fff5d", "4e7c407b", "4ecaa455", "4ed22760", "4efe9332", "4fae558b", "4fb93188", "4fba6ddf", "4fc392e0", "4fdd9162", "5006265d", "500b5c3e", "50b62244", "50df16cc", "50f2a88f", "51519a23", "5177a8bc", "517e6d69", "52103471", "523c9510", "52630b17", "52d4d937", "52fe1c0b", "533be1e5", "53fbf69c", "54471c99", "544baefa", "54a79497", "54d64f65", "552b6cf2", "55697bfd", "55810041", "5630225d", "56cc0dad", "56d5c397", "56f163da", "5732bcc1", "57c11730", "57d594e2", "57eb88b8", "5817574d", "58615cbb", "588a313b", "58b258a7", "58c00297", "59432dc2", "596de37f", "5a6fc253", "5ae5c51d", "5afd1460", "5b5fc646", "5b8087c0", "5c2cc679", "5cb56939", "5cce7fc7", "5cf541b8", "5d66adf9", "5d70a768", "5d83f6a2", "5dea5921", "5e738284", "5e98f2f9", "5f44d769", "5f676ef9", "6016d3ed", "60594477", "607df391", "618a4b74", "6192b038", "61a1256e", "61a19129", "61a40cfe", "61b823a6", "6309a130", "631aa435", "6344cb3a", "63b667d2", "6410012e", "6433cfe3", "64af7316", "64fe63a9", "65fcb614", "66248126", "66491eb8", "664ed3fc", "6673d53d", "667f18db", "669835d0", "66c3ec55", "66d967ca", "674e2f4e", "67f19a3a", "683d7cdc", "68612152", "68c757ca", "68ceff4b", "68e309b5", "693d7e6f", "694ee232", "69aebd98", "69b5180b", "69b5679a", "69ca1bdb", "69ff3392", "6a220945", "6a22deb6", "6a2fa6c6", "6a671401", "6a6fdb83", "6aeba6a1", "6b017c21", "6b282983", "6b764279", "6bcdca83", "6c2fa9ec", "6c7c1822", "6d24b559", "6d275fc6", "6d46281a", "6d774402", "6dc17a86", "6e4a29fd", "6e7d01ab", "6e864ad5", "6ea8186a", "6ee4aac4", "6f4b49cf", "6f930581", "6fbe557e", "7020c1b7", "704d2c33", "705b5b01", "70dea4ed", "70ec176e", "7133356a", "713d8b07", "71555001", "719767f0", "71984721", "71d8e8cf", "71fea23e", "726be97f", "727a10ac", "72e57f39", "732a47fa", "733787af", "739202a7", "73cde4e3", "73f5350c", "7484828c", "74ae5284", "74c259cd", "74f772dd", "7505e60b", "750ce5ca", "76386967", "769b3357", "76aff018", "7748136f", "778271eb", "77c5d11c", "77c9fbcf", "7819f01a", "7842225e", "78c52d4b", "79501b9d", "79986f35", "79a13341", "7a3aae4a", "7a60bec5", "7a6d786b", "7a9f7870", "7b1da93f", "7b61309f", "7b6d57f2", "7b787375", "7bece4dd", "7c064d3c", "7c84febd", "7cef9215", "7d02f337", "7d0a8844", "7dc6b512", "7de50cd8", "7ded6391", "7ebd53c8", "7ed857ab", "805a4034", "80693835", "813a6d03", "81517eca", "8155075d", "81bd13b3", "81c0e835", "8226fb6d", "82b6d53d", "82bd1546", "830ff1e9", "831e31ea", "835f83b5", "836517e3", "841264bf", "84646997", "84c008bf", "85418813", "854de67a", "85e143c6", "85e74580", "86a9d173", "86b01932", "86b1308d", "8757968f", "87e146ec", "87e8de5a", "87f05176", "87f1db47", "882d26af", "88e1487f", "88e38716", "88e69515", "88f9bbd5", "8978c81d", "89a6172a", "89d137d3", "89e01254", "89e388a9", "89f29333", "8ae38a3c", "8af294c6", "8bd6d9ef", "8be38bcf", "8c01a0e3", "8c11015b", "8c627c6a", "8ca05359", "8cc74f4d", "8cc83ee9", "8cd1e155", "8ce5cbf9", "8d6a2e46", "8de38ef5", "8efe5e89", "8f3bfcd6", "8f7a78ac", "8fd78170", "8ff05e0e", "90324adc", "9043cf20", "90e393ae", "913f39b9", "914424f0", "9201aa55", "92852a32", "92a02104", "92bd84cd", "93322522", "939366b4", "93ab95ae", "94439958", "9479734c", "94a59780", "956499e4", "9564e642", "964fb686", "96a65688", "96edae47", "97ade574", "97c8adf3", "98531b0c", "98649e36", "98b0d606", "98ec543a", "995db091", "996b4ea0", "9980f243", "99a6b27c", "99c8fcd5", "9a685a65", "9abc5a10", "9b085afa", "9b43d915", "9b6a9a8f", "9b96cebf", "9bd59360", "9bd9d942", "9c0a3ba9", "9c34c850", "9c3bcc2d", "9c4cdb44", "9c576302", "9c6a9c22", "9d48e002", "9d7de4a3", "9da4dc7a", "9ea4de0d", "9eb26da7", "9f63a87c", "a016b669", "a01acfcc", "a036232c", "a044b44b", "a05e1011", "a072f8cf", "a0b901ca", "a1de847b", "a289523f", "a2c45793", "a2de19b2", "a2deefb7", "a372ad4d", "a397a6c8", "a39c672a", "a3c03bec", "a41bc18c", "a4f2041b", "a53b49c0", "a5b96d39", "a6b24153", "a707af30", "a7de225f", "a8806423", "a89da12f", "a8c5e3f7", "a945899b", "a9c225cf", "a9d519f7", "aa8b8b20", "aaedf17c", "aaf20557", "ab41b3ff", "abd76166", "abe0e320", "acb09f81", "accdcefa", "acdadbe1", "ace1ad52", "ad17b573", "ad2dcefd", "ad361330", "ae00328b", "ae37a0fb", "ae404320", "ae64bb12", "ae95fe1f", "aeedc7d0", "af046113", "af60f41e", "af949717", "af9bc310", "afc4589b", "b004eb51", "b043289f", "b0bef30e", "b19efc4b", "b203aa3d", "b207c94b", "b222fbba", "b2dd3c04", "b309d867", "b3bfb046", "b4634bef", "b4aeb80b", "b4e766eb", "b52e0718", "b5c76c3e", "b647d3fe", "b64cb820", "b69dfaaf", "b6a6f771", "b6c84dac", "b6f26b43", "b70f399a", "b718f447", "b811e2cd", "b84ab4ce", "b853ffef", "b864e77f", "b8771271", "b8be00d6", "b8ff4e11", "b94d33c6", "b9606eaa", "b9a8cded", "ba7bcd26", "bab89dba", "bae74932", "bbef0016", "bc42df01", "bc665cbb", "bc69fa2a", "bc6eeb33", "bc94ccf1", "bc995e53", "bcbe0ec5", "bcf25b08", "bd0c9491", "bd27b6a1", "bd2b5943", "bd6ce873", "bdede21a", "be0aab7d", "be41911d", "bebf32d6", "bedd9946", "bef8a5e8", "bf00e810", "bf165f02", "bf21b7ce", "bf6f2e03", "bfaef528", "bfafa1d2", "bfcda9bb", "bfe35537", "c00259aa", "c0df2616", "c12d3cf5", "c1c79ad1", "c1ddf0a9", "c2140460", "c2e10fd5", "c3668363", "c3caad8c", "c3fc1bf4", "c43c2e2e", "c532635a", "c54bd0be", "c5901d13", "c5a83826", "c6003eec", "c603778e", "c64ede96", "c7ab7ef9", "c87c9752", "c9500499", "c95344f9", "c956df10", "c9611733", "c9685096", "c9ee1a2d", "ca23f096", "ca4117f0", "ca623312", "ca6aef7e", "ca9de9df", "caa95b6c", "caaa2b1b", "cac962ed", "cb56fb35", "cb78baf7", "cbf63ece", "cc25802b", "ccd41519", "cd0ea493", "cd383f5e", "cd3f0fda", "cd4c7773", "cd75c1ad", "cdcbe9b4", "cdd6d892", "ce0a00ee", "ce3787e9", "ceaf27f9", "cf66e3b7", "cf7f2c8f", "cf87cbcd", "d03c150e", "d0405f32", "d04d8433", "d0906a08", "d0acb9dd", "d102ff3c", "d12a6a10", "d12bedeb", "d144dd42", "d26ed481", "d2cfabca", "d2e542f9", "d3019d80", "d46c78ca", "d4b5448e", "d4c42a95", "d5157bd1", "d54d1636", "d5cd3a9d", "d5fa8697", "d655a6c5", "d67f6e75", "d6c15e5b", "d76f0f32", "d781aa6d", "d7cb35b2", "d7e7854f", "d87cc1e3", "d8c638fb", "d902f277", "d95eaafd", "d96549a4", "d97a0abe", "d99f551f", "db20151a", "db4d8a15", "dc01dc7d", "dc09a0d8", "dc1c7e48", "dc438d20", "dd0a25ab", "dd1f119c", "dda2944b", "df085b46", "df1404f0", "df69ca0d", "df6d3d92", "dfb65ba2", "e00c22e0", "e0149c78", "e032ce45", "e085942c", "e0c924c4", "e1393bbe", "e13c712c", "e14d291a", "e1645787", "e166d413", "e2008af2", "e21a971a", "e227ae5a", "e22b2c9d", "e24a8074", "e2898616", "e2a099d7", "e2ace818", "e312941c", "e31ae4b7", "e3b65ec3", "e4074efe", "e53be2a6", "e54a217f", "e5be6ed4", "e605ad17", "e64443c9", "e645e72c", "e66dd567", "e683c32e", "e6fd839e", "e731b9ce", "e736c90a", "e741afff", "e74c8250", "e75d20eb", "e778facd", "e80c2f78", "e82d3145", "e901135a", "e90389a0", "e92bb404", "e9c5d77a", "e9f2a935", "ea2676c9", "eac10507", "eaeb7784", "eb1b8529", "eb982040", "ebea316b", "ec20ec1d", "ec2850fb", "ecaa6cdf", "ecbe4e5e", "ed405d35", "ed4faae7", "edd3a34d", "ee0222a7", "ee10837b", "ee785b6f", "ee8bb0ad", "eea0cf22", "eeb466db", "ef1d5803", "ef85c9e0", "efaaf08f", "efd194d3", "eff08588", "f00856a3", "f014053d", "f0452a17", "f06ba0a7", "f0a1f009", "f0ec0c37", "f0f17368", "f12f97c9", "f14b8429", "f153a318", "f1a3f8b5", "f1d8d9e9", "f2811e44", "f30c40c9", "f3cd5f7e", "f401fc61", "f449a469", "f4ada457", "f4fd7626", "f549ad56", "f5f8b748", "f60c4582", "f610d3e6", "f6ed823a", "f726c2bc", "f816dd84", "f9b58948", "f9e09743", "fa014255", "fa72488c", "faf82527", "fb0f2719", "fb6902f9", "fc23cdd1", "fc8b4585", "fcbe6b42", "fd0e9410", "fd2520d3", "fd58ca8f", "fd82f270", "fdcf9b7a", "fddb4369", "fded0c63", "fe165721", "fe1ebf17", "fe3af153", "ff03f587", "ff740627", "ffd638dd"])   // phrases enregistrées après coup : dans audio/n<x>.json
NEW_KEYS.forEach((k) => AUDIO_KEYS.add(k))
const clean = (t) => plain(String(t || '')).replace(/\s*·\s*/g, '. ').replace(/\s+/g, ' ').trim()
function akey(t) {
  const n = clean(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '')
  let h = 0x811c9dc5
  for (let i = 0; i < n.length; i++) { h ^= n.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0 }
  return h.toString(16).padStart(8, '0')
}
const SILENT = 'data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//OEwAAAAAAAAAAAAEluZm8AAAAPAAAACQAABCAARUVFRUVFRUVFRUVdXV1dXV1dXV1dXXR0dHR0dHR0dHR0i4uLi4uLi4uLi4uioqKioqKioqKiorq6urq6urq6urq60dHR0dHR0dHR0dHo6Ojo6Ojo6Ojo6P//////////////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQD8AAAAAAAAAQgDeb0IwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//NExAAAAANIAAAAAExBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExFMAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKYAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKwAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKwAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKwAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKwAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NExKwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NExKwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV'
let aud = null, aq = [], aRate = 1, aTok = 0
function audioEl() { if (!aud) { aud = new Audio(); aud.preload = 'auto' } return aud }
// Les enregistrements sont rangés en 16 paquets (audio/0.json … audio/f.json), chargés une seule fois puis gardés en mémoire
const packs = {}, clips = {}
const pack = (c) => packs[c] || (packs[c] = fetch('audio/' + c + '.json').then((r) => { if (!r.ok) throw new Error('pack'); return r.json() }).catch((e) => { delete packs[c]; throw e }))
async function clipURL(k) {
  if (clips[k]) return clips[k]
  const b64 = (await pack(NEW_KEYS.has(k) ? 'n' + k[0] : k[0]))[k]; if (!b64) throw new Error('clip')
  const bin = atob(b64), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i)
  return (clips[k] = URL.createObjectURL(new Blob([u8], { type: 'audio/mpeg' })))
}
function prefetchPacks() { let i = 0; const hex = '0123456789abcdef'; const go = () => { if (i < 16) pack(hex[i++]).catch(() => {}).finally(() => setTimeout(go, 300)) }; go() }
function stopVoice() { aTok++; aq = []; try { aud?.pause() } catch {} try { speechSynthesis.cancel() } catch {} }
// Fille ou garçon : la voix s'adresse à l'enfant au bon genre
const boy = () => save.genre === 'g'
const G = (f, m) => (boy() ? m : f)
const gx = (t) => boy() ? t.replace(/ma chérie/g, 'mon grand').replace(/Ma chérie/g, 'Mon grand').replace(/ma grande/g, 'mon champion').replace(/plus forte/g, 'plus fort').replace(/toute seule/g, 'tout seul') : t
function playSegs(segs, rate = 1) {
  stopVoice(); const tok = aTok
  aq = segs.map(clean).filter(Boolean).map(gx); aRate = rate
  if (!aq.length) return
  // Voix Google : le 1er morceau (l'énoncé) part tout de suite, les suivants se préparent pendant qu'elle parle
  if (gemOn()) {
    const parts = [aq.slice(0, 1), aq.slice(1, 2), aq.slice(2)].filter((p) => p.length)
    const clips = parts.map((p) => gemClipRetry(p.map((x) => /[.!?…:,]$/.test(x) ? x : x + '.').join(' ')))
    clips.forEach((c) => c.catch(() => {}))
    let gone = false
    const timer = setTimeout(() => { if (!gone && tok === aTok) { gone = true; step() } }, 9000)
    const play = (n) => {
      if (tok !== aTok) return
      if (n >= parts.length) { aq = []; return }
      clips[n].then((url) => {
        if (tok !== aTok) return
        if (n === 0) { if (gone) return; gone = true; clearTimeout(timer) }
        const a = audioEl(); a.onended = () => play(n + 1); a.onerror = () => rest(n); a.src = url; a.playbackRate = aRate * vRate()
        const pr = a.play(); if (pr) pr.catch(() => rest(n))
      }).catch(() => { if (n === 0) { clearTimeout(timer); if (gone) return; gone = true } rest(n) })
    }
    const rest = (n) => { if (tok !== aTok) return; aq = parts.slice(n).flat(); step() }   // secours : voix enregistrée pour la suite
    play(0)
    return
  }
  step()
  function step() {
    if (tok !== aTok || !aq.length) return
    let t = aq.shift(), k = akey(t)
    if (!AUDIO_KEYS.has(k) && save.name && t.includes(save.name)) { const alt = t.split(save.name).join(G('ma chérie', 'mon grand')); if (AUDIO_KEYS.has(akey(alt))) k = akey(alt) }
    if (AUDIO_KEYS.has(k)) {
      const a = audioEl()
      clipURL(k).then((url) => {
        if (tok !== aTok) return
        a.onended = step; a.onerror = () => deviceSay(t, step)
        a.src = url; a.playbackRate = aRate * vRate()
        const pr = a.play(); if (pr) pr.catch(() => deviceSay(t, step))
      }).catch(() => { if (tok === aTok) deviceSay(t, step) })
    } else deviceSay(t, step)
  }
}
// ═════════ Voix Google (Gemini), la même que Coach Warrior, en voix de femme ═════════
// La clé reste sur ce téléphone. Chaque phrase n'est demandée qu'une fois puis gardée (IndexedDB).
// En cas de souci (pas de clé, limite atteinte, pas d'internet) : retour automatique à la voix enregistrée.
const GEM_VOICES = [['Sulafat', 'Sulafat – chaleureuse'], ['Zephyr', 'Zephyr – claire et lumineuse'], ['Despina', 'Despina – douce et posée'], ['Aoede', 'Aoede – douce et claire'], ['Achernar', 'Achernar – très douce'], ['Leda', 'Leda – jeune et vive'], ['Kore', 'Kore – posée et ferme'], ['Vindemiatrix', 'Vindemiatrix – calme']]
const GEM_MODELS = ['gemini-3.8-flash-lite-tts', 'gemini-3.8-flash-tts', 'gemini-3.1-flash-tts-preview', 'gemini-2.5-flash-preview-tts']  // même ordre que Coach Warrior
const gemKey = () => { try { return (localStorage.getItem('mmGemKey') || localStorage.getItem('coachKey')) || '' } catch { return '' } }
let gemPause = 0
const gemOn = () => Boolean(gemKey()) && Date.now() > gemPause && navigator.onLine !== false
const gemMem = {}, gemWait = {}
let gemDb = null
function gemStore() { if (gemDb) return gemDb; gemDb = new Promise((res) => { try { const r = indexedDB.open('mm-voix', 1); r.onupgradeneeded = () => r.result.createObjectStore('clips'); r.onsuccess = () => res(r.result); r.onerror = () => res(null) } catch { res(null) } }); return gemDb }
async function gemGet(id) { const db = await gemStore(); if (!db) return null; return new Promise((res) => { try { const q = db.transaction('clips').objectStore('clips').get(id); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null) } catch { res(null) } }) }
async function gemPut(id, blob) { const db = await gemStore(); if (!db) return; try { db.transaction('clips', 'readwrite').objectStore('clips').put(blob, id) } catch {} }
function pcmToWav(b64, rate = 24000, mime = '') {
  const bin = atob(b64), raw = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) raw[i] = bin.charCodeAt(i)
  let pcm = raw
  if (/wav/i.test(mime) || (raw[0] === 82 && raw[1] === 73 && raw[2] === 70 && raw[3] === 70)) {   // déjà un WAV : on enlève son en-tête (sinon il grésille)
    let o = 12; while (o + 8 <= raw.length) { const id = String.fromCharCode(...raw.slice(o, o + 4)), sz = raw[o + 4] | raw[o + 5] << 8 | raw[o + 6] << 16 | raw[o + 7] << 24; if (id === 'data') { pcm = raw.slice(o + 8, o + 8 + sz); break } o += 8 + sz }
  }
  const n0 = pcm.length >> 1, src = new Int16Array(pcm.buffer.slice(pcm.byteOffset, pcm.byteOffset + n0 * 2))
  const pad = Math.round(rate * 0.12), fade = Math.round(rate * 0.025), n = n0 + pad * 2
  const out = new Int16Array(n)                     // 0,12 s de silence avant et après + fondu doux : plus de grésillement
  let dc = 0; for (let i = 0; i < n0; i++) dc += src[i]; dc = n0 ? dc / n0 : 0
  for (let i = 0; i < n0; i++) { let g = 1; if (i < fade) g = i / fade; else if (i > n0 - fade) g = (n0 - i) / fade; out[pad + i] = Math.max(-32768, Math.min(32767, Math.round((src[i] - dc) * g))) }
  const buf = new ArrayBuffer(44 + n * 2), v = new DataView(buf), w = (o, str) => { for (let i = 0; i < str.length; i++) v.setUint8(o + i, str.charCodeAt(i)) }
  w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true)
  v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * 2, true)
  new Int16Array(buf, 44).set(out)
  return new Blob([buf], { type: 'audio/wav' })
}
function gemClipRetry(t) { return gemClip(t).catch(() => new Promise((res) => setTimeout(res, 1200)).then(() => gemClip(t))) }
function gemClip(t) {
  const voice = save.gemVoice || 'Sulafat', id = 'v4|' + voice + '|' + akey(t)
  if (gemMem[id]) return Promise.resolve(gemMem[id])
  if (gemWait[id]) return gemWait[id]
  return (gemWait[id] = (async () => {
    let blob = await gemGet(id)
    if (!blob && Date.now() > (save.chirpOff || 0)) {       // voix studio Google (Chirp 3 HD) : très naturelle, sans limite par jour
      try {
        const r = await fetch('https://texttospeech.googleapis.com/v1/text:synthesize', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': gemKey() },
          body: JSON.stringify({ input: { text: t }, voice: { languageCode: 'fr-FR', name: 'fr-FR-Chirp3-HD-' + voice }, audioConfig: { audioEncoding: 'MP3', speakingRate: .95 } }) })
        if (r.ok) { const j = await r.json(); if (j.audioContent) { const bin = atob(j.audioContent), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); blob = new Blob([u8], { type: 'audio/mpeg' }); gemPut(id, blob); save.voiceEngine = 'studio' } }
        else if (r.status === 403 || r.status === 400 || r.status === 404) { save.chirpOff = Date.now() + 6 * 3600e3; store() }   // service pas activé sur la clé : on réessaie plus tard
      } catch {}
    }
    if (!blob) {
      const style = ''
      let ok = false, lim = 0
      for (const m of [save.gemModel, ...GEM_MODELS].filter((x, i, a) => x && a.indexOf(x) === i)) {
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': gemKey() },
          body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: style + t }] }], generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } } } }) }).catch(() => null)
        if (!r) break
        if (!r.ok) { if (r.status === 429) lim++; continue }  // limite sur ce modèle : on essaie le suivant
        const j = await r.json(), p = (j.candidates?.[0]?.content?.parts || []).find((x) => x.inlineData || x.inline_data)
        if (!p) continue
        const d = p.inlineData || p.inline_data, rate = +((d.mimeType || d.mime_type || '').match(/rate=(\d+)/)?.[1] || 24000)
        blob = pcmToWav(d.data, rate, d.mimeType || d.mime_type || ''); gemPut(id, blob); ok = true; save.voiceEngine = 'gemini'; if (save.gemModel !== m) { save.gemModel = m; store() } break
      }
      if (!ok) { if (lim === GEM_MODELS.length) gemPause = Date.now() + 2 * 60 * 1000; delete gemWait[id]; throw new Error('gem') }
    }
    return (gemMem[id] = URL.createObjectURL(blob))
  })())
}
function gemPanel() {                      // réglage dans l'espace parent
  const key = h('input', { type: 'password', placeholder: 'Colle ici ta clé Google (la même que Coach Warrior)', value: gemKey(), autocomplete: 'off', style: 'width:100%;font-size:16px;padding:12px 14px;border-radius:14px;border:2px solid #e4def5' })
  const sel = h('select', { style: 'width:100%;font-size:16px;padding:10px;border-radius:14px;margin-top:8px', onchange: () => { save.gemVoice = sel.value; store() } }, GEM_VOICES.map(([v, l]) => h('option', { value: v, selected: (save.gemVoice || 'Sulafat') === v }, l)))
  const info = h('p', { style: 'font-size:14px;color:var(--dim);margin-top:8px' }, gemKey() ? 'Voix Google activée.' : 'Sans clé, l’appli garde la voix enregistrée.')
  return h('div', { className: 'card' }, h('h3', {}, 'Voix Google (comme Coach Warrior)'), h('p', { style: 'font-size:12px;color:var(--dim);margin:-4px 0 8px' }, 'Version 4 de la voix'), key, sel,
    h('div', { className: 'row2', style: 'margin-top:10px' },
      h('button', { className: 'btn', onclick: () => { try { key.value.trim() ? localStorage.setItem('mmGemKey', key.value.trim()) : localStorage.removeItem('mmGemKey') } catch {} gemPause = 0; info.textContent = key.value.trim() ? 'Clé enregistrée sur ce téléphone.' : 'Clé retirée : voix enregistrée.' } }, 'Enregistrer'),
      h('button', { className: 'btn ghost', onclick: () => { info.textContent = 'Test en cours…'; gemPause = 0; gemClip('Coucou ! Je suis ta nouvelle voix. On révise ensemble ?').then((u) => { const a = audioEl(); a.src = u; a.play(); info.textContent = save.voiceEngine === 'studio' ? 'Ça marche : voix studio Google (la plus naturelle).' : 'Ça marche : voix Gemini. Pour la voix studio, sans limite par jour, active « Cloud Text-to-Speech API » sur ta clé Google.' }).catch(() => { info.textContent = 'La clé ne marche pas ou la limite gratuite est atteinte : la voix enregistrée reste active.' }) } }, 'Tester')),
    info)
}
function deviceSay(text, done) {           // repli : la voix du téléphone, posée
  if (!('speechSynthesis' in window)) return done()
  try {
    const v = bestVoice(), u = new SpeechSynthesisUtterance(text)
    u.lang = v?.lang || 'fr-FR'; if (v) u.voice = v
    u.pitch = 1; u.rate = .85 * aRate * vRate(); u.onend = done; u.onerror = done
    speechSynthesis.speak(u)
  } catch { done() }
}
function unlockAudio() {                   // iPhone : le son doit être « débloqué » par un premier toucher
  try { const a = audioEl(); a.src = SILENT; a.play().catch(() => {}) } catch {}
  setTimeout(prefetchPacks, 1500)
  document.removeEventListener('touchend', unlockAudio); document.removeEventListener('click', unlockAudio)
}
document.addEventListener('touchend', unlockAudio); document.addEventListener('click', unlockAudio)
function speak(text, hook) { try { playSegs([hook, ...(Array.isArray(text) ? text : [text])]) } catch {} }
// Plusieurs émotions : portées par les mots, avec un débit un peu plus doux pour consoler
function talk(seq) {
  if (!save.sound) return
  const soft = seq.every(([m]) => m === 'douce' || m === 'suspense')
  try { playSegs(seq.map(([, t]) => t), soft ? .95 : 1) } catch {}
}
const nm = () => save.name ? ' ' + save.name : G(' ma chérie', ' mon grand')
function voicePanel() {          // réglage de la voix, sur l'accueil
  if (!('speechSynthesis' in window)) return null
  loadVoices()
  const sel = h('select', { id: 'voix', 'aria-label': 'Choisir la voix', onchange: (e) => { save.voice = e.target.value; store(); speak('Coucou ma chérie. C’est moi qui vais te lire tes leçons. Je suis là pour toi.') } },
    voices.length ? voices.map((v, i) => h('option', { value: v.name, selected: v.name === (bestVoice()?.name) }, `${isNatural(v) ? '✨ ' : ''}${v.name.replace(/\s*\(.*?\)\s*/g, ' ').trim()}${i === 0 ? ' (conseillée)' : ''}`))
      : [h('option', { value: '' }, 'Voix par défaut')])
  return h('details', { open: !save.voiceSeen, ontoggle: () => { save.voiceSeen = true; store() } },
    h('summary', {}, '🗣️ La voix qui lit les leçons'),
    h('p', { style: 'font-size:15px;margin-top:8px' }, '✨ Une voix naturelle est intégrée : elle lit les leçons, les explications et les encouragements. Les réglages ci-dessous servent seulement pour les cours ajoutés plus tard, lus par la voix du téléphone.'),
    h('div', { style: 'display:flex;flex-direction:column;gap:10px;margin-top:10px' },
      sel,
      h('label', { className: 'field' }, '🐢 Vitesse de la voix 🐇', h('input', { type: 'range', min: .75, max: 1.15, step: .05, value: vRate(), oninput: (e) => { save.vrate = +e.target.value; store() }, onchange: () => talk([['joie', 'Coucou !'], ['douce', 'Est-ce que je parle à la bonne vitesse ?']]) })),
      h('button', { className: 'btn ghost', onclick: () => speak('Coucou ma chérie. C’est moi qui vais te lire tes leçons. On va apprendre ensemble, tout doucement. Je suis là pour toi.') }, '🔊 Écouter la voix'),
      h('p', { style: 'font-size:15px;color:var(--dim)' }, 'Les voix marquées ✨ sont les plus naturelles (la meilleure est choisie toute seule). Sur iPhone, pour avoir une voix de femme très naturelle : Réglages › Accessibilité › Contenu énoncé › Voix › Français, puis télécharge « Audrey (Premium) » ou « Amélie (Premium) ». Rouvre ensuite l’application et choisis-la ici.')))
}
// La voix réagit aux réponses : elle s'étonne, elle félicite (seulement si les sons sont activés)
const CHEER = () => [
  [['douce', `Bravo${nm()}.`], ['fiere', 'C’est exactement ça.']],
  [['douce', 'Oui, c’est ça.'], ['fiere', 'Je suis fière de toi.']],
  [['douce', 'Très bien.'], ['fiere', 'Tu as pris ton temps, et tu as trouvé.']],
  [['douce', `C’est parfait${nm()}.`], ['fiere', 'Tu vois que tu en es capable.']],
  [['douce', 'Bien joué, ma grande.'], ['fiere', 'Ton travail porte ses fruits.']],
  [['douce', 'Bonne réponse.'], ['fiere', 'Tu as bien réfléchi, c’est ça le secret.']],
  [['douce', 'Oh, c’est très bien.'], ['fiere', 'Continue comme ça, tout doucement.']],
]
const OHNO = () => [
  [['douce', `Ce n’est pas grave${nm()}.`], ['douce', 'On apprend ensemble. Écoute bien.']],
  [['douce', 'Ne t’inquiète pas, je suis là.'], ['douce', 'Je vais t’expliquer.']],
  [['douce', 'Presque.'], ['douce', 'Tu ne le sais pas encore, mais tu vas le savoir. Écoute.']],
  [['douce', 'Doucement, prends ton temps.'], ['douce', 'Se tromper, c’est normal : c’est comme ça qu’on apprend.']],
  [['douce', 'Ce n’est rien du tout.'], ['douce', 'Chaque erreur t’aide à mieux retenir. Regarde.']],
]
function explainOf(q, ok) {              // des morceaux de phrase, enregistrés séparément
  const why = clean(q.why || '')
  if (ok) return why ? ['Pourquoi ?', why] : []
  return [q.t === 'qcm' && q.o?.[0] ? 'La bonne réponse, c’est :' : 'Regarde bien la correction.', q.t === 'qcm' && q.o?.[0] ? clean(q.o[0]) : '', why].filter(Boolean)
}
function cheer(ok, q) {
  const ex = explainOf(q, ok), talkEx = (seq) => talk([...seq, ...ex.map((t) => ['normal', t])])
  if (ok) {
    if (S.retry?.has(q.id)) return talkEx([['douce', 'Tu vois ?'], ['fiere', `Cette fois, tu as réussi${nm()}. Tu n’as pas abandonné, et je suis très fière de toi.`]])
    if (S.streak === 3) return talkEx([['douce', 'Trois bonnes réponses de suite.'], ['fiere', 'Tu es sur la bonne voie.']])
    if (S.streak === 5) return talkEx([['douce', 'Cinq de suite…'], ['fiere', `C’est magnifique${nm()}. Je suis tellement fière de toi.`]])
    if (S.streak > 0 && S.streak % 8 === 0) return talkEx([['douce', `${S.streak} bonnes réponses de suite.`], ['fiere', 'Tout ce travail, ça se voit.']])
    return talkEx(pick(CHEER()))
  }
  if (S.errRow >= 2) return talkEx([['douce', `Viens, on respire ensemble${nm()}.`], ['douce', 'Tout doucement. Rien ne presse.'], ['fiere', 'Je suis sûre que tu vas y arriver.']])
  talkEx(pick(OHNO()))
}
const HOOKS = ['Écoute bien, ma chérie.', 'Viens, je vais t’expliquer.', 'Regarde, c’est tout simple.', 'Celle-là, elle est importante.', 'Tu sais quoi ?', 'On découvre ça ensemble.']
const sayBtn = (text, lesson) => true ? h('button', { className: 'say', onclick: () => speak(text, lesson ? pick(HOOKS) : '') }, ...ib('vol', 'Écouter')) : null
let actx
function beep(notes) {
  if (!save.sound) return
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)()
    notes.forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * .11
      o.frequency.value = f; o.type = 'triangle'
      g.gain.setValueAtTime(.15, t); g.gain.exponentialRampToValueAtTime(.001, t + .22)
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t + .24)
    })
  } catch {}
}
function confetti(n = 14) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  for (let i = 0; i < n; i++) {
    const c = h('span', { className: 'conf geo' }); c.style.background = pick(['#3b30f0', '#ff3ea5', '#ffd60a', '#ff4a1c', '#2fb4ff', '#19b36b']); c.style.borderRadius = pick(['2px', '50%', '2px 10px'])
    c.style.left = Math.random() * 100 + 'vw'; c.style.animationDelay = Math.random() * .4 + 's'
    document.body.append(c); setTimeout(() => c.remove(), 2000)
  }
}
// ═════════ Icônes fines (style appli moderne, pas de dessin enfantin) ═════════
const IC = {
  flask: '<path d="M9 3h6M10 3v6l-5.5 9.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3"/><path d="M7.5 15h9"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 4 13c0-6 6-10 16-10 0 10-4 16-10 16"/><path d="M4 21c4-6 8-9 12-11"/>',
  ruler: '<path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>',
  book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  hash: '<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>',
  shape: '<path d="M12 3 3 9l3.5 11h11L21 9z"/>',
  play: '<path d="M7 4v16l13-8z" fill="currentColor"/>',
  bolt: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
  star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  flame: '<path d="M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-4 5-4 7-1-1-2-2-2-4-2 2-3 5-3 9 0 4 3 7 7 7z"/>',
  drop: '<path d="M12 2.7S5 10 5 15a7 7 0 0 0 14 0c0-5-7-12.3-7-12.3z"/>',
  brain: '<path d="M9 3a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3h0a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3z"/><path d="M15 3a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3 3 3 0 0 1-3-3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  vol: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
  bulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
  bookopen: '<path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
}
const ib = (n, label) => [h('span', { className: 'ico', html: icon(n, 18, 2.2) }), label]
const icon = (n, size = 24, sw = 2) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n] || IC.book}</svg>`
const subjIcon = (c) => { const t = (c.sub + ' ' + c.t).toLowerCase(); return /géom|quadril|polyg|triangle/.test(t) ? 'ruler' : /nombre|calcul/.test(t) ? 'hash' : /physique|chimie|la matière/.test(t) ? 'flask' : /svt|ténébrion|animal/.test(t) ? 'leaf' : /conjug/.test(t) ? 'pen' : /math/.test(t) ? 'hash' : 'book' }
const MASCOT = () => `<div class="logo">${icon('bolt', 34, 2.4)}</div>`

// ═════════ Le bocal animé : montre l'état de l'eau (et reste horizontal quand on penche) ═════════
function jar(get) {
  const c = h('canvas', { className: 'jar', width: 600, height: 400 })
  const x = c.getContext('2d')
  const dots = Array.from({ length: 34 }, () => ({ x: Math.random() * 200 - 100, y: Math.random() * 260 - 130, a: Math.random() * 6.28 }))
  const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim()
  function frame() {
    if (!c.isConnected) return
    const { etat, tilt = 0 } = get(), ink = css('--ink')
    x.clearRect(0, 0, 600, 400)
    x.save(); x.translate(300, 205); x.rotate(tilt * Math.PI / 180)
    const body = () => { x.beginPath(); x.roundRect(-110, -150, 220, 300, 22) }
    if (etat === 'liquide') {
      x.save(); body(); x.clip(); x.rotate(-tilt * Math.PI / 180)
      x.fillStyle = css('--water'); x.fillRect(-400, 10, 800, 500)
      x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(-400, 10, 800, 7)
      x.restore()
    } else if (etat === 'solide') {
      x.fillStyle = css('--ice'); x.beginPath(); x.roundRect(-62, 22, 124, 124, 16); x.fill()
      x.strokeStyle = '#fff'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(-40, 52); x.lineTo(-40, 100); x.stroke()
    } else {
      x.fillStyle = css('--water'); x.globalAlpha = .55
      for (const d of dots) {
        d.x += Math.cos(d.a) * 2.4; d.y += Math.sin(d.a) * 2.4
        if (Math.abs(d.x) > 98) d.a = Math.PI - d.a
        if (Math.abs(d.y) > 138) d.a = -d.a
        d.x = Math.max(-98, Math.min(98, d.x)); d.y = Math.max(-138, Math.min(138, d.y))
        x.beginPath(); x.arc(d.x, d.y, 8, 0, 6.3); x.fill()
      }
      x.globalAlpha = 1
    }
    x.strokeStyle = ink; x.lineWidth = 8; body(); x.stroke()
    x.restore()
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(() => frame())
  return c
}

// ═════════ RÉCOMPENSES : gouttes, défis de la semaine, objectif, espace parents, graphique, bulletin ═════════
// Barème exigeant : 20/20 = 💎 10 gouttes · 19 = 🥇 3 · 18 = 🥈 1 · moins de 18 = 0. Quiz final : gouttes × 3.
// Une même étape ne rapporte des gouttes qu'une fois par semaine. Récompense entière : 100 % de l'objectif ET au moins 3 défis réussis.
const TIERS = [[20, '💎 Excellence', 10], [19, '🥇 Très bien', 3], [18, '🥈 Bien', 1], [0, '📚 À retravailler', 0]]
const EXAM_X = 3
const tierOf = (n20) => TIERS.find(([min]) => n20 >= min)
const weekId = () => Math.floor((today() + 3) / 7)                 // semaines du lundi au dimanche
const monthId = () => monthKey(Date.now())
function RW() {
  if (!save.rw || save.rw.v !== 2) save.rw = { v: 2, level: 1, total: 0, daily: {}, hist: [], past: [], paid: {}, wk: null, pid: null, coins: 0, pch: 0 }     // v2 : départ à zéro avec les règles exigeantes
  save.parent = save.parent || { pin: '', period: 'semaine', type: 'argent', amount: 10, gift: '' }
  const r = save.rw, p = save.parent
  const pid = (p.period === 'mois' ? 'm' : 'w') + (p.period === 'mois' ? monthId() : weekId())
  if (r.pid !== pid) {                                              // nouvelle période : on archive l'ancienne
    if (r.pid) r.past.unshift({ pid: r.pid, coins: r.coins, pch: r.pch || 0, target: r.ptarget, period: r.pperiod, type: p.type, amount: p.amount, gift: p.gift, at: Date.now() })
    r.past = r.past.slice(0, 30); r.pid = pid; r.coins = 0; r.pch = 0; r.ptarget = target(); r.pperiod = p.period
  }
  if (r.wk?.id !== weekId()) {                                      // nouvelle semaine : bilan des défis, puis nouveaux défis
    if (r.wk && challenges(r.wk).filter((c) => c.done).length >= 4) r.level = Math.min(12, r.level + 1)
    r.wk = { id: weekId(), days: [], twenty: 0, exam: 0, perfect: 0, added: [], bonus: {} }
  }
  return r
}
function target() { const r = save.rw, lvl = r?.level || 1, w = 150 + 25 * (lvl - 1); return save.parent?.period === 'mois' ? w * 4 : w }
function challenges(wk = save.rw.wk) {
  const L = save.rw.level, finishedAdded = wk.added.filter((id) => { const c = courses().find((x) => x.id === id); return c && c.levels.every((l) => (save.stars[c.id] || {})[l.id]) }).length
  const examMin = Math.min(20, 18 + L), days = Math.min(7, 5 + L), twenty = Math.min(10, 2 + L), perfect = Math.min(8, 1 + L)
  const list = [
    { id: 'reg', e: '📅', t: `Réviser ${days} jours sur 7`, have: wk.days.length, need: days },
    { id: 'exc', e: '💎', t: `Obtenir ${twenty} fois 20/20`, have: wk.twenty, need: twenty },
    { id: 'exam', e: '🏆', t: `Réussir un quiz final avec au moins ${fr(examMin)}/20`, have: wk.exam >= examMin ? 1 : 0, need: 1, best: wk.exam },
    { id: 'new', e: '📸', t: L >= 3 ? 'Ajouter un devoir et le terminer avec 3 étoiles partout' : 'Ajouter un nouveau devoir et le terminer', have: finishedAdded ? 1 : 0, need: 1 },
  ]
  list.push({ id: 'zero', e: '🎯', t: `Terminer ${perfect} étape${perfect > 1 ? 's' : ''} sans aucune erreur`, have: wk.perfect, need: perfect })
  return list.map((c) => ({ ...c, done: c.have >= c.need, bonus: 10 + 5 * (L - 1) }))
}
// Appelée à la fin de chaque étape (note sur 10) et de chaque quiz final (note sur 20)
function earn(n20, key, isExam, perfect) {
  const r = RW(), wk = r.wk, t = today()
  if (!wk.days.includes(t)) wk.days.push(t)
  wk.tk = wk.tk || []; wk.pk = wk.pk || []                          // une même étape ne compte qu'une fois par semaine dans les défis
  if (n20 >= 20 && !wk.tk.includes(key)) { wk.tk.push(key); wk.twenty++ }
  if (isExam) wk.exam = Math.max(wk.exam, n20)
  if (perfect && !wk.pk.includes(key)) { wk.pk.push(key); wk.perfect++ }
  const [, label, base] = tierOf(n20)
  const repeat = base > 0 && r.daily[key] === weekId()
  let coins = repeat ? 0 : base * (isExam ? EXAM_X : 1)
  if (coins) r.daily[key] = weekId()
  const bonusMsgs = []
  for (const c of challenges()) if (c.done && !wk.bonus[c.id]) { wk.bonus[c.id] = true; r.pch = (r.pch || 0) + 1; coins += c.bonus; bonusMsgs.push(`${c.e} Défi réussi : ${c.t} (+${c.bonus} 💧)`) }
  r.coins += coins; r.total += coins
  r.hist.push({ d: Date.now(), n20, coins, key }); r.hist = r.hist.slice(-400)
  return { coins, label, repeat, bonusMsgs }
}
const unlocked = (coins, tg, pch) => coins >= tg && (pch || 0) >= 3 ? 1 : coins >= tg * .8 ? .5 : 0
function rewardText(frac) {                 // ce que débloque la barre
  const p = save.parent, u = unlocked(frac * 1000, 1000, save.rw?.pch)
  if (p.type === 'cadeau') return u === 1 ? `🎁 ${p.gift || 'ton cadeau'}` : `🎁 ${p.gift || 'ton cadeau'} (à 100 % + 3 défis)`
  const a = Number(p.amount) || 0
  return u === 1 ? `💶 ${fr(a)} €` : u === .5 ? `💶 ${fr(Math.round(a / 2 * 100) / 100)} € (moitié)` : `💶 jusqu’à ${fr(a)} €`
}
function goalCard(compact) {
  const r = RW(), tg = r.ptarget || target(), frac = Math.min(1, r.coins / tg), p = save.parent
  const per = p.period === 'mois' ? 'ce mois-ci' : 'cette semaine'
  return h('div', { className: 'card goal' },
    h('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px' },
      h('h2', { style: 'font-size:21px' }, `🎯 Mon objectif ${per}`), h('span', { className: 'badge' }, `Niveau ${r.level}`)),
    h('div', { className: 'gbar' }, h('i', { style: `width:${frac * 100}%` }), h('b', { style: 'left:80%' }), h('b', { style: 'left:99.5%' })),
    h('div', { style: 'display:flex;justify-content:space-between;font-weight:900' }, h('span', {}, `💧 ${r.coins} / ${tg}`), h('span', {}, rewardText(frac))),
    h('p', { style: 'font-size:15px;color:var(--dim)' }, unlocked(r.coins, tg, r.pch) === 1 ? 'Objectif atteint avec 3 défis réussis ! Montre-le à papa et maman 🎉'
      : frac >= 1 ? `Gouttes : objectif atteint ! Il te faut encore ${3 - (r.pch || 0)} défi${3 - (r.pch || 0) > 1 ? 's' : ''} réussi${3 - (r.pch || 0) > 1 ? 's' : ''} pour la récompense entière.`
      : `À 80 % : la moitié de la récompense. À 100 % ET 3 défis réussis : toute la récompense. Il te manque ${tg - r.coins} gouttes · défis réussis : ${r.pch || 0}/3.`),
    compact && h('button', { className: 'btn ghost', onclick: () => { tab = 'defis'; home() } }, '🏆 Voir mes défis de la semaine'))
}
function defisPage() {
  const r = RW(), list = challenges()
  mount(
    h('div', { className: 'hello' }, h('div', { html: MASCOT() }), h('div', { className: 'bubble' }, h('h2', {}, 'Tes défis'),
      h('p', {}, 'Chaque semaine, de nouveaux défis. Réussis-en au moins 4 et tu passes au niveau suivant : ils deviennent plus durs. Seule l’excellence rapporte vraiment !'))),
    tabs(), goalCard(false),
    h('div', { className: 'card' }, h('h3', {}, `Défis de la semaine · niveau ${r.level}`),
      list.map((c) => h('div', { className: 'chal' + (c.done ? ' ok' : '') },
        h('div', { style: 'display:flex;justify-content:space-between;gap:8px;font-weight:900' }, h('span', {}, `${c.done ? '✅' : c.e} ${c.t}`), h('span', { style: 'flex:none' }, `+${c.bonus} 💧`)),
        h('div', { className: 'meter' }, h('i', { style: `width:${Math.min(1, c.have / c.need) * 100}%` })),
        h('small', {}, c.id === 'exam' ? (c.best ? `Meilleur quiz final cette semaine : ${fr(c.best)}/20` : 'Pas encore de quiz final cette semaine') : `${Math.min(c.have, c.need)} / ${c.need}`)))),
    h('div', { className: 'card' }, h('h3', {}, 'Comment gagner des gouttes'),
      h('ul', { className: 'notes' }, TIERS.map(([min, label, c]) => h('li', {}, h('span', { className: 'what' }, label, h('small', {}, min ? (min === 20 ? '20/20' : `${fr(min)}/20 et plus`) : 'moins de 18/20')), h('span', { className: 'val' }, `${c} 💧`)))),
      h('p', { style: 'font-size:15px;color:var(--dim)' }, 'Quiz final : gouttes × 3. Une même étape ne rapporte des gouttes qu’une fois par semaine : pour gagner plus, ajoute de nouveaux devoirs et vise le 20/20 du premier coup !')),
    h('div', { className: 'stats' }, h('div', {}, `💧 ${r.total}`, h('small', {}, 'gouttes en tout')), h('div', {}, `💎 ${r.hist.filter((x) => x.n20 >= 20).length}`, h('small', {}, 'fois 20/20')), h('div', {}, `🔥 ${save.streak}`, h('small', {}, 'jours de suite'))),
    h('button', { className: 'btn ghost', onclick: parentGate }, '🔒 Espace parents'))
}

// ── Espace parents, protégé par un code
function parentGate() {
  RW()
  const p = save.parent, input = h('input', { type: 'password', inputMode: 'numeric', maxLength: 4, placeholder: '••••', autocomplete: 'off', style: 'font-size:28px;text-align:center;letter-spacing:12px' })
  const msg = h('p', { style: 'font-size:15px;color:var(--dim)' }, p.pin ? 'Entre le code parents.' : 'Première fois : choisis un code à 4 chiffres. Ne le donne pas à ton enfant !')
  mount(h('button', { className: 'back', onclick: () => { tab = 'defis'; home() } }, '‹ Retour'),
    h('div', { className: 'card center' }, h('div', { className: 'big' }, '🔒'), h('h2', {}, 'Espace parents'), msg,
      h('form', { className: 'field', onsubmit: (e) => {
        e.preventDefault(); const v = input.value.trim()
        if (!/^\d{4}$/.test(v)) { msg.textContent = 'Le code doit faire 4 chiffres.'; return }
        if (!p.pin) { p.pin = v; store(); return parentPage() }
        if (v === p.pin) return parentPage()
        msg.textContent = 'Code incorrect.'; input.value = ''
      } }, input, h('button', { className: 'btn' }, 'Valider'))))
  input.focus()
}
function parentPage() {
  const r = RW(), p = save.parent
  const sel = (key, opts) => h('select', { onchange: (e) => { p[key] = e.target.value; store(); parentPage() } }, opts.map(([v, l]) => h('option', { value: v, selected: p[key] === v }, l)))
  const due = (x) => unlocked(x.coins, x.target || 1, x.pch)
  const label = (x) => { const f = due(x); if (!f) return 'Pas de récompense'; return x.type === 'cadeau' ? (f === 1 ? `🎁 ${x.gift || 'cadeau'}` : 'Moitié du chemin (pas de cadeau)') : `💶 ${fr(Math.round(x.amount * f * 100) / 100)} €` }
  mount(h('button', { className: 'back', onclick: () => { tab = 'defis'; home() } }, '‹ Retour'), gemPanel(),
    h('div', { className: 'card' }, h('h2', {}, '⚙️ Réglage de la récompense'),
      h('label', { className: 'field' }, 'Période', sel('period', [['semaine', 'Chaque semaine'], ['mois', 'Chaque mois']])),
      h('label', { className: 'field' }, 'Type de récompense', sel('type', [['argent', '💶 De l’argent'], ['cadeau', '🎁 Un cadeau ou une sortie (mot-clé)']])),
      p.type === 'argent' ? h('label', { className: 'field' }, 'Montant (€) pour 100 % de l’objectif', h('input', { type: 'number', min: 0, step: 1, value: p.amount, onchange: (e) => { p.amount = Math.max(0, +e.target.value || 0); store() } }))
        : h('label', { className: 'field' }, 'Mot-clé du cadeau (ton enfant le verra)', h('input', { value: p.gift, maxLength: 40, placeholder: 'ex. sortie cinéma', onchange: (e) => { p.gift = e.target.value.trim(); store() } })),
      h('p', { style: 'font-size:15px;color:var(--dim)' }, `Objectif actuel : ${r.ptarget || target()} gouttes (niveau ${r.level}). Il augmente à chaque semaine où elle réussit au moins 4 défis. À 80 % : moitié de la récompense · à 100 % ET au moins 3 défis réussis : récompense entière. Gouttes : 20/20 = 10, 19 = 3, 18 = 1, moins = 0 ; quiz final × 3 ; une étape rapporte une seule fois par semaine.`)),
    h('div', { className: 'card' }, h('h2', {}, '📅 Période en cours'), goalCard(false)),
    h('div', { className: 'card' }, h('h2', {}, '🧾 Récompenses à donner'),
      r.past.length ? h('ul', { className: 'notes' }, r.past.map((x) => h('li', {},
        h('span', { className: 'what' }, x.period === 'mois' ? 'Mois' : 'Semaine', h('small', {}, `${x.coins}/${x.target} gouttes · ${x.pch || 0} défis · terminée le ${new Date(x.at).toLocaleDateString('fr-FR')}`)),
        h('span', { className: 'val', style: 'text-align:right' }, label(x), due(x) ? h('button', { className: 'del', style: r.paid[x.pid] ? 'color:var(--ok)' : 'color:var(--pink)', onclick: () => { r.paid[x.pid] = !r.paid[x.pid]; store(); parentPage() } }, r.paid[x.pid] ? '✅ donnée' : 'Marquer donnée') : null))))
        : h('p', {}, 'Les périodes terminées apparaîtront ici, avec la récompense méritée.')),
    h('button', { className: 'btn ghost', onclick: (e) => e.currentTarget.replaceWith(h('div', { className: 'rowbtn', style: 'justify-content:center' },
      h('button', { className: 'del', style: 'color:var(--no)', onclick: () => { save.rw = null; RW(); store(); parentPage() } }, 'Oui, tout remettre à zéro'),
      h('button', { className: 'del', onclick: parentPage }, 'Non'))) }, '♻️ Remettre gouttes, niveau et défis à zéro'),
    h('button', { className: 'btn ghost', onclick: () => { if (confirmPin()) { p.pin = ''; store(); parentGate() } } }, '🔑 Changer le code parents'),
    h('button', { className: 'btn ghost', onclick: () => { tab = 'defis'; home() } }, 'Fermer l’espace parents'))
}
const confirmPin = () => true

// ── Graphique de progression (SVG) : notes sur 20, moyenne, tendance, marge jusqu'à 20
function progressChart(list) {
  const pts = list.slice(-20).map(on20)
  if (pts.length < 2) return h('p', { style: 'color:var(--dim)' }, 'Le graphique apparaît après 2 notes.')
  const W = 520, H = 220, x = (i) => 40 + i * (W - 60) / (pts.length - 1), y = (v) => 20 + (20 - v) * (H - 50) / 20
  const avg = pts.reduce((a, b) => a + b, 0) / pts.length
  const n = pts.length, mx = (n - 1) / 2, my = avg
  const slope = pts.reduce((s, v, i) => s + (i - mx) * (v - my), 0) / pts.reduce((s, _, i) => s + (i - mx) ** 2, 0)
  const gain = Math.round(slope * (n - 1) * 10) / 10
  let g = ''
  for (const v of [0, 10, 16, 18, 20]) g += `<line x1="40" x2="${W - 20}" y1="${y(v)}" y2="${y(v)}" stroke="${v === 20 ? '#1f9d6b' : '#f3cfe0'}" stroke-width="${v === 20 ? 2 : 1}" ${v === 20 ? 'stroke-dasharray="6 5"' : ''}/><text x="32" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="#8a6384">${v}</text>`
  g += `<line x1="40" x2="${W - 20}" y1="${y(avg)}" y2="${y(avg)}" stroke="#ffc93c" stroke-width="2"/><text x="${W - 22}" y="${y(avg) - 5}" text-anchor="end" font-size="11" fill="#b8860b">moyenne ${fr(Math.round(avg * 10) / 10)}</text>`
  g += `<line x1="${x(0)}" x2="${x(n - 1)}" y1="${y(avg - slope * mx)}" y2="${y(avg + slope * mx)}" stroke="#3da5e8" stroke-width="2" stroke-dasharray="4 4"/>`
  g += `<polyline points="${pts.map((v, i) => x(i) + ',' + y(v)).join(' ')}" fill="none" stroke="#ef6fae" stroke-width="3" stroke-linejoin="round"/>`
  g += pts.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="${v >= 20 ? 6 : 4}" fill="${v >= 20 ? '#1f9d6b' : '#ef6fae'}" stroke="#fff" stroke-width="2"/>`).join('')
  const svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Graphique des notes" style="width:100%;height:auto;background:#fff;border-radius:14px">${g}<text x="${W - 22}" y="${y(20) - 5}" text-anchor="end" font-size="11" fill="#1f9d6b">excellence 20/20</text></svg>`
  const marge = Math.round((20 - avg) * 10) / 10
  return h('div', { style: 'display:flex;flex-direction:column;gap:8px' }, h('div', { html: svg, className: 'chartbox' }),
    h('p', { style: 'font-weight:900' }, gain > 0.2 ? `📈 En progrès : +${fr(gain)} points sur tes ${n} dernières notes` : gain < -0.2 ? `📉 Attention : ${fr(gain)} points sur tes ${n} dernières notes. On remonte !` : '➡️ Tes notes sont stables. Vise plus haut !'),
    h('p', {}, `🎯 Marge de progression : ${fr(marge)} point${marge > 1 ? 's' : ''} pour atteindre l’excellence (20/20 de moyenne).`),
    h('p', { style: 'font-size:14px;color:var(--dim)' }, 'Rose : tes notes · vert : 20/20 · jaune : ta moyenne · bleu en pointillé : ta tendance.'))
}

// ── Bulletin PDF à envoyer aux parents
async function bulletin(btn) {
  const old = btn.textContent; btn.disabled = true; btn.textContent = 'Préparation du bulletin…'
  try {
    if (!window.jspdf) await addScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js')
    const { jsPDF } = window.jspdf, doc = new jsPDF({ unit: 'mm', format: 'a4' }), r = RW()
    const notes = save.notes.slice(-60), avg = mean(notes), tw = notes.filter((x) => on20(x) >= 20).length
    const txt = (t) => String(t).replace(/[^\x20-\x7E -ÿ’]/g, '').replace(/’/g, "'")
    let Y = 18
    doc.setFillColor(255, 217, 234); doc.rect(0, 0, 210, 36, 'F')
    doc.setFontSize(22); doc.setTextColor(74, 25, 66); doc.text(txt(`Bulletin de ${save.name || G('ma fille', 'mon fils')}`), 14, Y); Y += 9
    doc.setFontSize(11); doc.text(txt(`Mission Matiere - edite le ${new Date().toLocaleDateString('fr-FR')}`), 14, Y); Y = 48
    doc.setFontSize(13)
    for (const line of [`Moyenne : ${avg == null ? '-' : fr(avg) + '/20'}`, `Nombre de 20/20 : ${tw}`, `Niveau des defis : ${r.level}`, `Gouttes cette periode : ${r.coins} / ${r.ptarget || target()}`, `Gouttes en tout : ${r.total}`, `Jours de revision de suite : ${save.streak}`]) { doc.text(txt(line), 14, Y); Y += 7 }
    const svgEl = document.querySelector('.chartbox svg')
    if (svgEl) {
      const img = new Image(), url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svgEl)], { type: 'image/svg+xml' }))
      await new Promise((ok, ko) => { img.onload = ok; img.onerror = ko; img.src = url })
      const cv = document.createElement('canvas'); cv.width = 1040; cv.height = 440; const cx = cv.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, 1040, 440); cx.drawImage(img, 0, 0, 1040, 440)
      Y += 3; doc.setFontSize(14); doc.text('Progression des notes (sur 20)', 14, Y); Y += 3
      doc.addImage(cv.toDataURL('image/jpeg', .85), 'JPEG', 14, Y, 182, 77); Y += 83; URL.revokeObjectURL(url)
    }
    doc.setFontSize(14); doc.text('Defis de la semaine', 14, Y); Y += 7; doc.setFontSize(11)
    for (const c of challenges()) { doc.text(txt(`${c.done ? '[OK]' : '[  ]'} ${c.t} (${Math.min(c.have, c.need)}/${c.need})`), 16, Y); Y += 6 }
    Y += 4; doc.setFontSize(14); doc.text('Dernieres notes', 14, Y); Y += 7; doc.setFontSize(10)
    for (const x of notes.slice(-25).reverse()) {
      if (Y > 282) { doc.addPage(); Y = 18 }
      const n20 = on20(x)
      doc.text(txt(`${new Date(x.d).toLocaleDateString('fr-FR')}  ${x.ct} - ${x.t}`).slice(0, 95), 16, Y)
      doc.text(txt(`${fr(Math.round(n20 * 10) / 10)}/20 ${n20 >= 20 ? 'Excellence' : ''}`), 168, Y); Y += 5.5
    }
    const blob = doc.output('blob'), name = `Bulletin-${(save.name || 'eleve').replace(/[^A-Za-z0-9-]/g, '')}-${new Date().toISOString().slice(0, 10)}.pdf`
    const dl = window.claude?.use ? await window.claude.use('downloads') : null
    if (dl) await dl.save({ filename: name, data: blob })
    else { const u = URL.createObjectURL(blob), x = document.createElement('a'); x.href = u; x.download = name; document.body.append(x); x.click(); x.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000) }
    btn.textContent = '✅ Bulletin enregistré : envoie-le à papa et maman !'
  } catch (e) {
    btn.textContent = e?.message === 'nodl' ? 'Le téléchargement n’est pas disponible ici' : 'Bulletin non enregistré. Réessaie.'
  }
  setTimeout(() => { btn.disabled = false; btn.textContent = old }, 4000)
}

function rwLine(res) {                     // ce qui s'affiche à la fin d'une étape ou d'un quiz
  if (!res) return null
  return h('div', { className: 'tip', style: 'text-align:left' },
    h('div', { style: 'font-weight:900' }, `${res.label}${res.coins ? ` · +${res.coins} 💧` : ''}`),
    res.repeat && h('div', { style: 'font-weight:500' }, 'Cette étape t’a déjà rapporté des gouttes cette semaine. Avance dans un autre cours ou ajoute un nouveau devoir !'),
    !res.coins && !res.repeat && h('div', { style: 'font-weight:500' }, 'Pas de gouttes cette fois : il faut au moins 18/20. Tu peux recommencer, tu vas y arriver !'),
    res.bonusMsgs.map((m) => h('div', { style: 'font-weight:700' }, m)),
    h('div', { className: 'gbar', style: 'margin-top:8px' }, h('i', { style: `width:${Math.min(1, save.rw.coins / (save.rw.ptarget || target())) * 100}%` }), h('b', { style: 'left:80%' }), h('b', { style: 'left:99.5%' })),
    h('small', {}, `💧 ${save.rw.coins} / ${save.rw.ptarget || target()} pour ${rewardText(save.rw.coins / (save.rw.ptarget || target()))}`))
}

// ═════════ Accueil : deux onglets ═════════
let tab = 'cours'
const tabs = () => h('div', { className: 'tabs', role: 'tablist' },
  h('button', { role: 'tab', 'aria-selected': String(tab === 'cours'), onclick: () => { tab = 'cours'; home() } }, h('span', { html: icon('book', 22) }), h('span', {}, 'Cours')),
  h('button', { role: 'tab', 'aria-selected': String(tab === 'ajout'), onclick: () => { tab = 'ajout'; home() } }, h('span', { html: icon('plus', 22) }), h('span', {}, 'Ajouter')),
  h('button', { role: 'tab', 'aria-selected': String(tab === 'defis'), onclick: () => { tab = 'defis'; home() } }, h('span', { html: icon('trophy', 22) }), h('span', {}, 'Défis')),
  h('button', { role: 'tab', 'aria-selected': String(tab === 'notes'), onclick: () => { tab = 'notes'; home() } }, h('span', { html: icon('star', 22) }), h('span', {}, 'Notes')))
const starsOf = (c) => c.levels.reduce((s, l) => s + ((save.stars[c.id] || {})[l.id] || 0), 0)
const passed = (c) => (save.best[c.id] || 0) >= PASS

function home() {
  closeSheet()
  if (tab === 'ajout') return addPage()
  if (tab === 'notes') return notesPage()
  if (tab === 'defis') return defisPage()
  const n = due().length
  const total = courses().reduce((s, c) => s + starsOf(c), 0)
  const hi = save.name ? `Coucou ${save.name} !` : 'Coucou !'
  const msg = !total ? 'Moi, c’est Plouf. Choisis un cours et on part en mission. Une étape à la fois !'
    : n ? `J’ai gardé ${n} question${n > 1 ? 's' : ''} à revoir aujourd’hui. C’est le secret pour ne rien oublier !`
    : 'Contente de te revoir ! On continue la mission ?'
  const COACH = ['Tu ne sais pas encore ? Pas grave : « pas encore », ça veut dire « bientôt » !', 'Chaque erreur, c’est ton cerveau qui grandit.', 'Dix minutes par jour valent mieux que deux heures la veille.',
    'Ce n’est pas la note qui compte le plus, c’est tes progrès.', 'Les champions ne sont pas ceux qui ne tombent jamais, ce sont ceux qui se relèvent.', 'Tu as déjà appris plein de choses difficiles. Celle-ci aussi, tu vas y arriver.',
    'Explique ta leçon à quelqu’un : c’est la meilleure façon de la retenir.', 'Une petite victoire aujourd’hui, une grande réussite demain.']
  const coachWord = COACH[today() % COACH.length]
  const nameBox = h('input', { id: 'prenom', placeholder: 'Ton prénom', maxLength: 20, autocomplete: 'off' })
  // reprendre : le premier cours pas terminé, à sa prochaine étape
  const cs = courses(), cur = cs.find((c) => c.levels.some((l) => !(save.stars[c.id] || {})[l.id])) || cs[0]
  const curL = cur && (cur.levels.find((l) => !(save.stars[cur.id] || {})[l.id]) || cur.levels[0])
  const pct = (c) => Math.round(c.levels.filter((l) => (save.stars[c.id] || {})[l.id]).length / c.levels.length * 100)
  const d = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })
  mount(
    h('header', { className: 'hd' },
      h('div', {}, h('p', { className: 'kicker' }, d), h('h1', {}, save.name ? `Salut ${save.name}` : 'Salut !')),
      h('button', { className: 'avatar', 'aria-label': 'Réglages', onclick: () => document.querySelector('.settings')?.setAttribute('open', '') || document.querySelector('.settings')?.scrollIntoView({ behavior: 'smooth' }) }, (save.name || '?').slice(0, 1).toUpperCase())),
    !save.name && h('form', { className: 'name', onsubmit: (e) => { e.preventDefault(); save.name = nameBox.value.trim(); store(); home() } }, nameBox, h('button', {}, 'OK')),
    h('div', { className: 'pills' },
      h('div', { className: 'pill' }, h('span', { html: icon('flame', 18) }), h('b', {}, String(save.streak)), h('small', {}, save.streak > 1 ? 'jours' : 'jour')),
      h('div', { className: 'pill' }, h('span', { html: icon('drop', 18) }), h('b', {}, String(RW().coins)), h('small', {}, 'gouttes')),
      h('div', { className: 'pill' }, h('span', { html: icon('star', 18) }), h('b', {}, String(total)), h('small', {}, 'étoiles'))),
    cur && h('button', { className: 'hero', onclick: () => startLevel(cur, curL) },
      h('p', { className: 'kicker' }, total ? 'Reprendre' : 'Commencer'),
      h('h2', {}, curL.t), h('p', { className: 'hero-sub' }, cur.t),
      h('div', { className: 'hero-bar' }, h('i', { style: `width:${pct(cur)}%` })),
      h('span', { className: 'hero-go', html: icon('play', 22) })),
    h('button', { className: 'rev gucard', onclick: () => universePage() }, h('span', { html: icon('play', 26) }), h('span', {}, h('b', {}, 'Gaming Universe'), h('small', {}, `Tes devoirs dans tes jeux · niveau ${guLevel()}`))),
    n > 0 && h('button', { className: 'rev', onclick: () => run({ title: 'Révision du jour', qs: shuffle(due()).slice(0, 10) }) },
      h('span', { html: icon('brain', 26) }), h('span', {}, h('b', {}, 'Révision du jour'), h('small', {}, `${Math.min(n, 10)} questions à revoir · 3 min`))),
    h('div', { className: 'sechd' }, h('h3', {}, 'Mes cours'), h('button', { onclick: () => { tab = 'ajout'; home() } }, '+ Ajouter')),
    h('div', { className: 'grid' }, cs.map((c, i) => h('div', { className: 'cover c' + (i % 5) },
      h('button', { className: 'cv', onclick: () => coursePage(c) },
        h('span', { className: 'cv-ic', html: icon(subjIcon(c), 30, 2) }),
        h('span', { className: 'cv-sub' }, c.sub.split('·')[0].trim()),
        h('span', { className: 'cv-t' }, c.t),
        h('span', { className: 'cv-bar' }, h('i', { style: `width:${pct(c)}%` })),
        h('span', { className: 'cv-pc' }, passed(c) ? `Quiz réussi · ${save.best[c.id]} %` : `${pct(c)} % du cours`)),
      h('button', { className: 'del', 'aria-label': 'Supprimer ' + c.t, onclick: (e) => confirmDelete(e.currentTarget, c, home) }, 'Supprimer')))),
    !cs.length && h('p', { className: 'center', style: 'color:var(--dim)' }, 'Aucun cours pour l’instant. Ajoute ta première leçon !'),
    save.gone.includes('matiere') && h('button', { className: 'btn ghost', onclick: () => { save.gone = save.gone.filter((x) => x !== 'matiere'); store(); home() } }, 'Remettre le cours « La matière »'),
    goalCard(true),
    h('button', { className: 'quote', onclick: () => talk([['douce', 'Le mot de la coach.'], ['fiere', coachWord]]) }, h('p', { className: 'kicker' }, 'Le mot de la coach'), h('p', {}, '« ' + coachWord + ' »')),
    tabs(),
    h('details', { className: 'settings' }, h('summary', {}, h('span', { html: icon('gear', 20) }), ' Réglages'),
      h('div', { className: 'genre', style: 'display:flex;gap:8px;align-items:center;margin:10px 0' },
        h('span', { style: 'font-weight:800' }, 'Je suis :'),
        ...[['f', 'une fille'], ['g', 'un garçon']].map(([g, l]) => h('button', { className: 'chip' + (G('f', 'g') === g ? ' on' : ''), onclick: () => { save.genre = g; store(); home(); speak(g === 'g' ? 'Coucou mon grand. Je suis là pour toi.' : 'Coucou ma chérie. Je suis là pour toi.') } }, l))),
      save.name && h('button', { className: 'chip', onclick: () => { save.name = ''; store(); home() } }, 'Changer de prénom'),
      h('button', { className: 'chip', onclick: () => { save.sound = !save.sound; store(); home() } }, save.sound ? 'Sons et voix : activés' : 'Sons et voix : coupés'),
      voicePanel(),
    h('details', { html: `<summary>Pour les parents : comment ça marche</summary><ul>
      <li><b>Petites doses</b> : chaque étape tient en 5 minutes, une seule idée par écran.</li>
      <li><b>Se tester pour retenir</b> : chercher la réponse fait mémoriser bien mieux que relire le cours.</li>
      <li><b>Explication immédiate</b> après chaque réponse, juste ou fausse.</li>
      <li><b>Dans les étapes, aucune punition</b> : une erreur fait revenir la question un peu plus tard, jusqu’à ce qu’elle soit sue.</li>
      <li><b>Quiz final</b> : ${EXAM_SIZE} questions tirées au hasard et reformulées à chaque essai. Il est réussi à partir de ${PASS} % et peut être refait autant de fois qu’on veut.</li>
      <li><b>Révision espacée</b> : les questions reviennent après 1, 3 puis 7 jours. Idéal : 10 minutes par jour plutôt qu’une heure d’un coup.</li>
      <li><b>Ajouter un cours</b> : photos du cahier, captures d’écran, PDF, Word, PowerPoint ou texte collé. Claude prépare les fiches et les quiz avec la même méthode.</li>
      <li><b>Mémoire</b> : les cours ajoutés et la progression sont mémorisés sur l’appareil, et aussi en ligne quand la page est ouverte avec le compte Claude du propriétaire. Chaque cours peut être supprimé.</li></ul>` })))
}

// ═════════ Mes notes : la moyenne de chaque mois, sur 20 ═════════
function notesPage() {
  const now = Date.now(), year = schoolYear(now)
  const notes = save.notes.filter((x) => schoolYear(x.d) === year)
  const months = [...new Set(notes.map((x) => monthKey(x.d)))].sort((a, b) => b - a)
  const thisMonth = notes.filter((x) => monthKey(x.d) === monthKey(now))
  const label = (k) => { const t = new Date(Math.floor(k / 12), k % 12, 1).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }); return t[0].toUpperCase() + t.slice(1) }
  const tile = (v, cap) => h('div', {}, v == null ? '–' : `${fr(v)}/20`, h('small', {}, cap))
  mount(
    h('div', { className: 'hello' }, h('div', { html: MASCOT() }), h('div', { className: 'bubble' }, h('h2', {}, 'Tes notes'),
      h('p', {}, notes.length ? 'Chaque quiz terminé te donne une note. Voici ta moyenne, mois par mois.' : 'Termine un quiz et ta première note apparaîtra ici.'))),
    tabs(),
    h('div', { className: 'stats' }, tile(mean(thisMonth), 'moyenne ce mois'), tile(mean(notes), `moyenne ${year}-${year + 1}`), h('div', {}, String(notes.length), h('small', {}, 'quiz notés'))),
    (() => {
      const names = [...new Set(notes.map((x) => x.ct))]
      const box = h('div', {}), chips = h('div', { className: 'chips' })
      const draw = (name) => { box.replaceChildren(progressChart(name ? notes.filter((x) => x.ct === name) : notes)); [...chips.children].forEach((b) => b.classList.toggle('sel', b.dataset.n === (name || ''))) }
      for (const n of ['', ...names]) chips.append(h('button', { className: 'opt', 'data-n': n, onclick: () => draw(n) }, n || 'Tous mes devoirs'))
      const card = h('div', { className: 'card' }, h('h3', {}, '📈 Ma progression'), names.length > 1 ? chips : null, box)
      draw(''); return card
    })(),
    notes.length > 0 && h('button', { className: 'btn', onclick: (e) => bulletin(e.currentTarget) }, '📄 Mon bulletin en PDF (à envoyer à papa et maman)'),
    months.map((k) => {
      const list = notes.filter((x) => monthKey(x.d) === k).reverse(), m = mean(list)
      return h('details', { className: 'month', open: k === months[0] },
        h('summary', {}, h('span', {}, label(k)), h('span', { className: 'avg' }, `${fr(m)}/20`)),
        h('div', { className: 'meter' }, h('i', { style: `width:${m / 20 * 100}%` })),
        h('p', { style: 'color:var(--dim);font-size:15px' }, `${list.length} quiz noté${list.length > 1 ? 's' : ''} ce mois`),
        h('ul', { className: 'notes' }, list.map((x) => h('li', {},
          h('span', { className: 'when' }, new Date(x.d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })),
          h('span', { className: 'what' }, x.t, h('small', {}, x.ct)),
          h('span', { className: 'val' }, `${fr(x.n)}/${x.s}`)))))
    }),
    h('p', { style: 'color:var(--dim);font-size:15px' }, 'Quiz d’étape et révision du jour : note sur 10, comptée sur les réponses justes du premier coup. Quiz final : note sur 20. Pour la moyenne, toutes les notes sont ramenées sur 20.'))
}


