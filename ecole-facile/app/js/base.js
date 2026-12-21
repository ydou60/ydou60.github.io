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
    g += T((e1[0] + e2[0]) / 2 + 20, Math.min(e1[1], e2[1]) - 38, 'ils ne se touchent pas', { size: 16, fill: '#d9534f' })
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
// ── Dictée n°9 « Les Samouraïs » : le tableau de la maîtresse, redessiné pour que l'élève le voie en répondant
const DICT9 = {
  cols: ['Noms', 'Adjectifs', 'Verbes', 'Invariables'],
  g: {
    rouge: { n: 'Rouge et Jaune', bg: '#fff1c9', c: '#e5484d', w: [['les Samouraïs', 'un guerrier', 'un seigneur', 'une journée', 'la défense', 'la cité', 'un code', 'la loyauté', 'l’honnêteté', 'la sincérité', 'la fidélité', 'une mission', 'la population'], ['strict', 'stricte'], ['consacrer', 'suivre', 'exiger', 'protéger'], ['au service de']] },
    vert: { n: 'Vert', bg: '#dff6e6', c: '#1f9d6b', w: [['une armure', 'le corps', 'un combat', 'la journée', 'le maniement', 'le katana', 'un geste', 'la précision', 'un archer', 'le château'], ['certains', 'certaines'], ['protéger', 's’entraîner', 'se perfectionner', 'apprendre', 'combattre', 'défendre'], ['pendant que', 'chaque', 'aussi']] },
    violet: { n: 'Violet', bg: '#eee5fc', c: '#7c4dcc', w: [['la valeur', 'la volonté', 'le courage', 'une promesse', 'le danger', 'le seigneur'], ['humain', 'humaine', 'essentiel', 'essentielle', 'calme'], ['respecter', 'aider', 'tenir'], ['malgré']] },
  },
}
// la taille qui fait tenir le texte dans la largeur, mesurée pour de vrai (police du dessin)
let dictCtx = null
const dictFit = (s, w, max) => { try { dictCtx = dictCtx || document.createElement('canvas').getContext('2d'); dictCtx.font = '700 100px Fredoka, Trebuchet MS, sans-serif'; const tw = dictCtx.measureText(String(s)).width; if (tw > 0) return Math.min(max, w * 100 / tw * .96) } catch {} return Math.min(max, w / (String(s).length * .56)) }
// Colonnes à largeur variable (la colonne des verbes, avec « se perfectionner », est plus large) et UNE seule taille de texte pour tout le tableau
let dictCols = null
function dictLayout() {
  if (dictCols) return dictCols
  const tw = (m) => 100 / dictFit(m, 100, 1e9)      // largeur du mot pour une taille 1 (×100)
  const need = DICT9.cols.map((c, i) => Math.max(tw(c) * .9, ...Object.values(DICT9.g).map((G) => Math.max(0, ...G.w[i].map(tw)))))
  const tot = need.reduce((a, b) => a + b, 0), W = 348
  const ws = need.map((n) => n / tot * W), xs = ws.map((_, i) => 6 + ws.slice(0, i).reduce((a, b) => a + b, 0))
  const fs = Math.min(14, ...DICT9.cols.map((_, i) => Math.min(...Object.values(DICT9.g).flatMap((G) => G.w[i]).map((m) => dictFit(m, ws[i] - 8, 99)))))
  return (dictCols = { ws, xs, fs })
}
function dictGroup(k, y0) {      // un groupe de couleur : 4 colonnes de mots
  const G = DICT9.g[k], rows = Math.max(...G.w.map((c) => c.length)), rh = 19, { ws, xs, fs } = dictLayout()
  let o = `<rect x="2" y="${y0}" width="356" height="${30 + rows * rh + 8}" rx="12" fill="${G.bg}" stroke="${G.c}" stroke-width="3"/>` + T(14, y0 + 21, 'Groupe ' + G.n, { size: 15, fill: G.c, a: 'start' })
  G.w.forEach((col, i) => col.forEach((m, j) => { o += T(xs[i] + ws[i] / 2, y0 + 46 + j * rh, m, { size: fs }) }))
  for (let i = 1; i < 4; i++) o += L(xs[i], y0 + 30, xs[i], y0 + 30 + rows * rh + 4, G.c, 1.5, '3 4')
  return [o, 30 + rows * rh + 8]
}
const dictSame = (w, max) => Math.min(max, dictLayout().fs)
const dictHead = (y) => { const { ws, xs } = dictLayout(), hs = Math.min(13, ...DICT9.cols.map((c, i) => dictFit(c, ws[i] - 12, 99)))
  return DICT9.cols.map((c, i) => `<rect x="${xs[i] + 2}" y="${y}" width="${ws[i] - 4}" height="26" rx="8" fill="${DC.ink}"/>` + T(xs[i] + ws[i] / 2, y + 18, c, { size: hs, fill: '#fff' })).join('') }
Object.assign(D, {
  dictee(kind = 'tableau', col = '') {
    const ks = ['rouge', 'vert', 'violet']
    if (kind === 'methode') { const st = [['👀', 'Je lis'], ['🙈', 'Je cache'], ['✍️', 'J’écris'], ['✅', 'Je vérifie']]
      return svgWrap('0 0 360 120', st.map(([e, t], i) => `<rect x="${6 + i * 89}" y="10" width="80" height="80" rx="16" fill="${[DC.soft, DC.lil, DC.mint, '#fff1c9'][i]}" stroke="${DC.ink}" stroke-width="2.5"/>` + T(46 + i * 89, 56, e, { size: 30 }) + T(46 + i * 89, 110, t, { size: 14 }) + (i < 3 ? arrow(83 + i * 89, 50, 97 + i * 89, 50, DC.pink, 3) : '')).join(''), 'Lire, cacher, écrire, vérifier') }
    if (kind === 'sortes') { const st = [['Nom', 'un guerrier'], ['Adjectif', 'calme'], ['Verbe', 'protéger'], ['Invariable', 'malgré']], f1 = Math.min(...st.map(([a]) => dictFit(a, 76, 14))), f2 = Math.min(...st.map(([, b]) => dictFit(b, 76, 14)))
      return svgWrap('0 0 360 110', st.map(([a, b], i) => `<rect x="${6 + i * 88}" y="8" width="82" height="90" rx="14" fill="#fff" stroke="${DC.ink}" stroke-width="2.5"/><rect x="${6 + i * 88}" y="8" width="82" height="30" rx="14" fill="${DC.ink}"/>` + T(47 + i * 88, 29, a, { size: f1, fill: '#fff' }) + T(47 + i * 88, 72, b, { size: f2 })).join(''), 'Les 4 sortes de mots') }
    if (ks.includes(kind)) { const [g, hh] = dictGroup(kind, 36); return svgWrap(`0 0 360 ${hh + 42}`, dictHead(4) + g, 'Le groupe ' + DICT9.g[kind].n) }
    if (kind === 'col') {            // une seule colonne (ex. les verbes) dans les 3 groupes
      const i = Math.max(0, ['noms', 'adjectifs', 'verbes', 'invariables'].indexOf(col)); let y = 40, o = `<rect x="80" y="4" width="200" height="28" rx="9" fill="${DC.ink}"/>` + T(180, 24, 'Colonne des ' + DICT9.cols[i].toLowerCase(), { size: 14, fill: '#fff' })
      for (const k of ks) { const G = DICT9.g[k], ws = G.w[i], hh = 30 + Math.ceil(ws.length / 2) * 19
        o += `<rect x="2" y="${y}" width="356" height="${hh}" rx="12" fill="${G.bg}" stroke="${G.c}" stroke-width="3"/>` + T(14, y + 20, G.n, { size: 14, fill: G.c, a: 'start' })
        ws.forEach((m, j) => { o += T(95 + (j % 2) * 160, y + 42 + Math.floor(j / 2) * 19, m, { size: dictSame(150, 13) }) }); y += hh + 8 }
      return svgWrap(`0 0 360 ${y}`, o, 'Une colonne du tableau dans les 3 groupes') }
    if (kind === 'tout') { let y = 34, o = dictHead(2); for (const k of ks) { const [g, hh] = dictGroup(k, y); o += g; y += hh + 8 } return svgWrap(`0 0 360 ${y}`, o, 'Le tableau complet de la dictée') }
    // l'aperçu : 4 colonnes × 3 groupes de couleur
    let o = dictHead(4)
    ks.forEach((k, r) => { const G = DICT9.g[k], y = 38 + r * 58
      o += `<rect x="2" y="${y}" width="356" height="52" rx="12" fill="${G.bg}" stroke="${G.c}" stroke-width="3"/>` + T(14, y + 17, G.n, { size: 12, fill: G.c, a: 'start' })
      const { ws, xs } = dictLayout(), ps = Math.min(12, ...ks.flatMap((kk) => DICT9.g[kk].w.map((c2, ii) => dictFit(c2[0] + (c2.length > 1 ? '…' : ''), ws[ii] - 8, 99))))
      G.w.forEach((col, i) => { const m = col[0] + (col.length > 1 ? '…' : ''); o += T(xs[i] + ws[i] / 2, y + 38, m, { size: ps }) }) })
    return svgWrap('0 0 360 216', o, 'Le tableau de la dictée : 4 colonnes et 3 groupes de couleur')
  },
})
// Pour la dictée n°9 : chaque question qui parle du tableau, d'une colonne ou d'un groupe de couleur montre le bon dessin
function dictDraw(q) {
  const t = (q.q + ' ' + (q.o || []).join(' ') + ' ' + JSON.stringify(q.it || q.p || q.items || '')).toLowerCase(), qq = q.q.toLowerCase()
  const grp = ['rouge', 'vert', 'violet'].filter((k) => new RegExp('groupe (' + (k === 'rouge' ? 'rouge' : k) + ')').test(qq))
  if (/combien|colonnes du tableau|groupes de couleur|quelle liste|une colonne pour|chaque colonne à un exemple|tous les groupes/.test(qq) && !grp.length) return 'dictee:tableau'
  if (grp.length === 1 && !/quel groupe|bon groupe|son groupe/.test(qq)) return 'dictee:' + grp[0]
  if (/groupe/.test(qq)) { const c = /verbe/.test(qq) ? 'verbes' : /nom/.test(qq) ? 'noms' : /adjectif/.test(qq) ? 'adjectifs' : /invariable/.test(qq) ? 'invariables' : ''; return c ? 'dictee:col:' + c : 'dictee:tout' }
  if (/colonne|tableau/.test(qq)) return 'dictee:tout'
  if (/invariable|adjectif|verbe|\bnom\b/.test(qq) && /lequel de ces mots|quel mot/.test(qq)) return 'dictee:sortes'
  return null
}
function dictPatch(list) { for (const q of list || []) { if (!q) continue; if (!q.d) { const d = dictDraw(q); if (d) q.d = d } dictPatch(q.alt) } }
if (typeof LESSONS !== 'undefined' && LESSONS.cmx3hu92b) for (const k in LESSONS.cmx3hu92b) dictPatch(LESSONS.cmx3hu92b[k].chk)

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
  cmx3hu92b: { cards: { l0: ['dictee:tableau', 'dictee:tout', 'dictee:sortes'], l1: ['dictee:rouge', 'dictee:rouge', 'dictee:rouge'], l2: ['dictee:vert', 'dictee:vert', 'dictee:vert'], l3: ['dictee:violet', 'dictee:violet', 'dictee:violet'] }, fix(c) { for (const l of c.levels || []) dictPatch(l.qs); dictPatch(c.final) } },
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
      if (k && /8 cm/.test(k.x)) Object.assign(k, { x: 'AB = 4 cm, AC = 6 cm et BC = 1 cm. Le plus grand côté est <b>AC</b> : 6 n’est <b>pas inférieur</b> à 4 + 1 = 5. On <b>ne peut pas</b> tracer le triangle : les deux petits côtés ne se rejoignent pas.', a: 'Additionne les deux petits côtés, puis compare avec le plus grand.' })
    },
  },
  cmwhycyyt: {       // Le développement du ténébrion meunier
    cards: { l0: ['oeuf', 'larve', 'nymphe', 'adulte'], l1: ['croissance', 'mue', 'mue', 'graph-croissance'], l2: ['larve-regle', 'metamorphose', 'accouplement', 'fecondation'] },
    qs: { '0-1': 'larve', '0-2': 'nymphe', '0-3': 'oeuf', '1-1': 'mue', '1-4': 'graph-croissance', '2-1': 'metamorphose', '2-4': 'accouplement' },
    final: { f1: ['larve', 'larve', 'larve'], f2: ['nymphe', 'nymphe', 'nymphe'], f3: ['oeuf', 'oeuf'], f4: [null, null, 'graph-croissance'], f5: ['mue', 'mue', 'mue'], f8: ['metamorphose', 'metamorphose'] },
    fix(c) {
      const l0 = c.levels.find((l) => l.id === 'l0')
      if (l0 && !l0.cards.some((k) => k.d === 'cycle-tenebrion')) l0.cards.push({ e: '🔄', t: 'Le cycle complet', x: '<b>Œuf</b> ➜ <b>larve</b> ➜ <b>nymphe</b> ➜ <b>adulte</b>. Puis un mâle et une femelle adultes forment de nouveaux œufs, et tout recommence !', a: 'O-L-N-A : le tour complet de la vie du ténébrion.', d: 'cycle-tenebrion' })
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
const BRAVO = ['Bravo ! Ton cerveau vient de se muscler 💪', 'Oui ! Tu l’as retenu 🌟', 'Exact ! Bien réfléchi 🧠', 'Super ! Continue comme ça 🚀', 'Gagné ! Tu progresses 🎯']
const OUPS = ['Pas encore… et c’est normal !', 'Presque ! Se tromper, c’est apprendre.', 'Raté, mais ton cerveau note la bonne réponse.']
const PASS = 90        // % de bonnes réponses pour réussir le quiz final
const EXAM_SIZE = 20

// ═════════ Sauvegarde (sur cet appareil seulement) ═════════
// ═════════ Configuration de l'appli et profils enfants ═════════
const APP = Object.assign({ id: 'mm', name: 'Mission Matière', key: 'mission-matiere-v2', ckey: 'mission-matiere-cours', family: true }, typeof APP_CONFIG !== 'undefined' ? APP_CONFIG : {})
const BUILTIN_C = typeof BUILTIN !== 'undefined' ? BUILTIN : null
const PROFILES = (() => { try { return JSON.parse(localStorage.getItem(APP.id + '-profils') || 'null') } catch { return null } })()
const PROFILE_ID = (() => { try { return localStorage.getItem(APP.id + '-profil') || '' } catch { return '' } })()
const KEY = APP.key + (PROFILE_ID ? '-' + PROFILE_ID : ''), CKEY = APP.ckey + (PROFILE_ID ? '-' + PROFILE_ID : '')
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
const courses = () => [BUILTIN_C, ...custom].filter(Boolean).map(patchCourse).filter((c) => !save.gone.includes(c.id))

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
  if (c === BUILTIN_C || c.cloud) save.gone.push(c.id)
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
  if (!ok) { c.ko = (c.ko || 0) + 1; c.kd = today() }
  c.due = today() + (ok ? [1, 3, 7][c.box - 1] : 0)
  save.cards[id] = c
}
setInterval(() => { if (document.visibilityState !== 'visible' || !save) return; const k = today(); save.tm ||= {}; save.tm[k] = (save.tm[k] || 0) + 15
  for (const d of Object.keys(save.tm)) if (+d < k - 60) delete save.tm[d]
  if ((save.tm[k] / 15) % 8 === 0) store() }, 15000)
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
const mount = (...kids) => { window.__izHome = false; app.replaceChildren(...kids.flat().filter((x) => x != null && x !== false)); scrollTo(0, 0); try { if (history.state?.iz !== 1) history.pushState({ iz: 1 }, '') } catch {} }
// Le geste « retour » du téléphone : ferme le jeu ou la fenêtre ouverte, sinon revient à l'accueil
addEventListener('popstate', () => {
  const again = () => { try { history.pushState({ iz: 1 }, '') } catch {} }
  const gm = document.getElementById('gm'), sq = document.getElementById('sqlab'), rn = document.getElementById('run')
  const sheet = document.getElementById('izsheet') || document.getElementById('sheet')
  if (gm) { gm.__test?.close(); universePage(); return again() }
  if (sq) { sq.__test?.close(); universePage(); return again() }
  if (rn) { if (rn.__end) rn.__end(); else rn.remove(); universePage(); return again() }
  if (sheet) { sheet.remove(); return again() }
  if (!window.__izHome) { tab = 'cours'; home(); return again() }
  history.back()
})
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
const AUDIO_KEYS = typeof FAMILY_AUDIO !== 'undefined' ? FAMILY_AUDIO : new Set()
const NEW_KEYS = typeof FAMILY_AUDIO_NEW !== 'undefined' ? FAMILY_AUDIO_NEW : new Set()
NEW_KEYS.forEach((k) => AUDIO_KEYS.add(k))
// La bibliothèque de cours a sa propre voix enregistrée (gratuite, gardée sur le site) : ecole-facile/app/voix/<clé>.mp3
const BIB_KEYS = typeof BIB_VOIX !== 'undefined' ? BIB_VOIX : new Set()
BIB_KEYS.forEach((k) => AUDIO_KEYS.add(k))
const clean = (t) => plain(String(t || '')).replace(/\s*·\s*/g, '. ').replace(/\s+/g, ' ').trim()
// Ce que la voix prononce vraiment : symboles et abréviations écrits en toutes lettres, apostrophes recollées
// (« j’ ajoute » se lisait « J… ajoute »), espaces avant la ponctuation enlevés. La clé (akey) reste celle du texte affiché.
const sayText = (t) => { const raw = String(t || ''); const f = typeof sayFix === 'function' ? sayFix(raw) : raw
  return clean(f).replace(/\b(qu|[ldjmnstcLDJMNSTC]|Qu|lorsqu|puisqu|jusqu|quoiqu)['’]\s+/g, '$1’').replace(/'/g, '’').replace(/\s+([,.!?:;])/g, '$1').replace(/([,.!?:;])(?=[^\s\d])/g, '$1 ').replace(/\s+/g, ' ').trim() }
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
  if (BIB_KEYS.has(k)) return '/ecole-facile/app/voix/' + k + '.mp3'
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
  aq = segs.filter(Boolean).map((r) => { const t = gx(clean(r)); return t ? { t, s: gx(sayText(r)) } : null }).filter(Boolean); aRate = rate
  if (!aq.length) return
  // Voix Google : le 1er morceau (l'énoncé) part tout de suite, les suivants se préparent pendant qu'elle parle
  // La voix Google (celle des jeux, que les enfants préfèrent) passe en premier ; les enregistrements servent de secours gratuit
  if (gemOn()) {
    const parts = [aq.slice(0, 1), aq.slice(1, 2), aq.slice(2)].filter((p) => p.length)
    const end = (x) => /[.!?…:,]$/.test(x) ? x : x + '.'
    const clips = parts.map((p) => gemClipRetry(p.map((x) => end(x.t)).join(' '), p.map((x) => end(x.s)).join(' ')))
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
    const it = aq.shift(); let t = it.t, k = akey(t); const say = it.s
    if (!AUDIO_KEYS.has(k) && save.name && t.includes(save.name)) { const alt = t.split(save.name).join(G('ma chérie', 'mon grand')); if (AUDIO_KEYS.has(akey(alt))) k = akey(alt) }
    if (AUDIO_KEYS.has(k)) {
      const a = audioEl()
      clipURL(k).then((url) => {
        if (tok !== aTok) return
        a.onended = step; a.onerror = () => deviceSay(say, step)
        a.src = url; a.playbackRate = aRate * vRate()
        const pr = a.play(); if (pr) pr.catch(() => deviceSay(say, step))
      }).catch(() => { if (tok === aTok) deviceSay(say, step) })
    } else deviceSay(say, step)
  }
}
// ═════════ Voix Google (Gemini), la même que Coach Warrior, en voix de femme ═════════
// La clé reste sur ce téléphone. Chaque phrase n'est demandée qu'une fois puis gardée (IndexedDB).
// En cas de souci (pas de clé, limite atteinte, pas d'internet) : retour automatique à la voix enregistrée.
const GEM_VOICES = [['Sulafat', 'Sulafat – chaleureuse'], ['Zephyr', 'Zephyr – claire et lumineuse'], ['Despina', 'Despina – douce et posée'], ['Aoede', 'Aoede – douce et claire'], ['Achernar', 'Achernar – très douce'], ['Leda', 'Leda – jeune et vive'], ['Kore', 'Kore – posée et ferme'], ['Vindemiatrix', 'Vindemiatrix – calme']]
const GEM_MODELS = ['gemini-3.8-flash-lite-tts', 'gemini-3.8-flash-tts', 'gemini-3.1-flash-tts-preview', 'gemini-2.5-flash-preview-tts']  // même ordre que Coach Warrior
const gemKey = () => { if (APP.api) { try { return localStorage.getItem(APP.id + '-jeton') ? 'serveur' : '' } catch { return '' } } try { return (localStorage.getItem('mmGemKey') || localStorage.getItem('coachKey')) || '' } catch { return '' } }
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
const gemKeyJeton = () => { try { return localStorage.getItem(APP.id + '-jeton') || '' } catch { return '' } }
function voiceChoice() {      // version commerciale : seulement le choix de la voix
  const sel = h('select', { style: 'width:100%;font-size:16px;padding:10px;border-radius:14px', onchange: () => { save.gemVoice = sel.value; store(); speak('Coucou ! Voici ma voix.') } }, GEM_VOICES.map(([v, l]) => h('option', { value: v, selected: (save.gemVoice || 'Sulafat') === v }, l)))
  return h('div', { className: 'card' }, h('h3', {}, 'La voix qui lit les leçons'), sel)
}
function gemClipRetry(t, s) { return gemClip(t, s).catch(() => new Promise((res) => setTimeout(res, 1200)).then(() => gemClip(t, s))) }
function gemClip(t, s) {
  s = s || sayText(t)       // texte prononcé (symboles en toutes lettres) ; v5 = nouvelle prononciation
  const runs = typeof langSplit === 'function' ? langSplit(s) : [{ l: 'fr', t: s }], en = runs.some((r) => r.l === 'en')
  const voice = save.gemVoice || 'Sulafat', id = 'v6' + (en ? 'e' : '') + '|' + voice + '|' + akey(t)
  if (gemMem[id]) return Promise.resolve(gemMem[id])
  if (gemWait[id]) return gemWait[id]
  return (gemWait[id] = (async () => {
    let blob = await gemGet(id)
    // Les phrases déjà faites avant (version 4, sans consigne lue) sont réutilisées quand la prononciation n'a pas changé : pas besoin de les redemander à Google
    const nz = (x) => String(x).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '')
    if (!blob && !en && nz(s) === nz(clean(t))) { blob = await gemGet('v4|' + voice + '|' + akey(t)); if (blob) gemPut(id, blob) }
    if (!blob && APP.api) {                    // version commerciale : la voix passe par notre serveur (clé Google cachée, voix gardée pour tous)
      // les morceaux en anglais sont demandés à la voix anglaise, puis recollés en un seul son
      const bits = []
      for (const ru of en ? runs : [{ l: 'fr', t: s }]) {
        const r = await fetch(APP.api + '/voix', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + gemKeyJeton() }, body: JSON.stringify({ texte: ru.t, voix: voice, langue: ru.l }) }).catch(() => null)
        if (!r || !r.ok) { bits.length = 0; break }
        bits.push(await r.blob())
      }
      if (bits.length) { blob = new Blob(bits, { type: 'audio/mpeg' }); gemPut(id, blob); save.voiceEngine = 'studio' }
      if (!blob) { delete gemWait[id]; throw new Error('voix') }
    }
    if (!blob && Date.now() > (save.chirpOff || 0)) {       // voix studio Google (Chirp 3 HD) : très naturelle, sans limite par jour
      try {
        const bits = []; let r = null
        for (const ru of en ? runs : [{ l: 'fr', t: s }]) {        // l'anglais par la voix anglaise, le français par la voix française
          const lc = ru.l === 'en' ? 'en-GB' : 'fr-FR'
          r = await fetch('https://texttospeech.googleapis.com/v1/text:synthesize', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': gemKey() },
            body: JSON.stringify({ input: { text: ru.t }, voice: { languageCode: lc, name: lc + '-Chirp3-HD-' + voice }, audioConfig: { audioEncoding: 'MP3', speakingRate: .95 } }) })
          const j = r.ok ? await r.json() : null
          if (!j || !j.audioContent) { bits.length = 0; break }
          const bin = atob(j.audioContent), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); bits.push(u8)
        }
        if (bits.length) { blob = new Blob(bits, { type: 'audio/mpeg' }); gemPut(id, blob); save.voiceEngine = 'studio' }
        else if (r && (r.status === 403 || r.status === 400 || r.status === 404)) { save.chirpOff = Date.now() + 6 * 3600e3; store() }   // service pas activé sur la clé : on réessaie plus tard
      } catch {}
    }
    if (!blob) {
      const style = ''   // aucune consigne : la voix Gemini lisait la consigne à voix haute
      let ok = false, lim = 0
      for (const m of [save.gemModel, ...GEM_MODELS].filter((x, i, a) => x && a.indexOf(x) === i)) {
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': gemKey() },
          body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: style + s }] }], generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } } } }) }).catch(() => null)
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
  const key = h('input', { type: 'password', placeholder: APP.family ? 'Colle ici ta clé Google (la même que Coach Warrior)' : 'Colle ici ta clé Google', value: gemKey(), autocomplete: 'off', style: 'width:100%;font-size:16px;padding:12px 14px;border-radius:14px;border:2px solid #e4def5' })
  const sel = h('select', { style: 'width:100%;font-size:16px;padding:10px;border-radius:14px;margin-top:8px', onchange: () => { save.gemVoice = sel.value; store() } }, GEM_VOICES.map(([v, l]) => h('option', { value: v, selected: (save.gemVoice || 'Sulafat') === v }, l)))
  const info = h('p', { style: 'font-size:14px;color:var(--dim);margin-top:8px' }, gemKey() ? 'Voix Google activée.' : 'Sans clé, l’appli garde la voix enregistrée.')
  return h('div', { className: 'card' }, h('h3', {}, APP.family ? 'Voix Google (comme Coach Warrior)' : 'Voix Google (mode test)'), h('p', { style: 'font-size:12px;color:var(--dim);margin:-4px 0 8px' }, 'Version 4 de la voix'), key, sel,
    h('div', { className: 'row2', style: 'margin-top:10px' },
      h('button', { className: 'btn', onclick: () => { try { key.value.trim() ? localStorage.setItem('mmGemKey', key.value.trim()) : localStorage.removeItem('mmGemKey') } catch {} gemPause = 0; info.textContent = key.value.trim() ? 'Clé enregistrée sur ce téléphone.' : 'Clé retirée : voix enregistrée.' } }, 'Enregistrer'),
      h('button', { className: 'btn ghost', onclick: () => { info.textContent = 'Test en cours…'; gemPause = 0; gemClip('Coucou ! Je suis ta nouvelle voix. On révise ensemble ?').then((u) => { const a = audioEl(); a.src = u; a.play(); info.textContent = save.voiceEngine === 'studio' ? 'Ça marche : voix studio Google (la plus naturelle).' : 'Ça marche : voix Gemini. Pour la voix studio, sans limite par jour, active « Cloud Text-to-Speech API » sur ta clé Google.' }).catch(() => { info.textContent = 'La clé ne marche pas ou la limite gratuite est atteinte : la voix enregistrée reste active.' }) } }, 'Tester')),
    info)
}
function deviceSay(text, done) {           // repli : la voix du téléphone, posée ; l'anglais avec une voix anglaise
  if (!('speechSynthesis' in window)) return done()
  try {
    const runs = typeof langSplit === 'function' ? langSplit(text) : [{ l: 'fr', t: text }]
    const enV = () => { const all = speechSynthesis.getVoices() || []; return all.find((x) => /^en-GB/i.test(x.lang) && /premium|enhanced|natural/i.test(x.name)) || all.find((x) => /^en-GB/i.test(x.lang)) || all.find((x) => /^en/i.test(x.lang)) || null }
    let i = 0
    const next = () => {
      if (i >= runs.length) return done()
      const ru = runs[i++], u = new SpeechSynthesisUtterance(ru.t)
      if (ru.l === 'en') { const v = enV(); u.lang = v?.lang || 'en-GB'; if (v) u.voice = v }
      else { const v = bestVoice(); u.lang = v?.lang || 'fr-FR'; if (v) u.voice = v }
      u.pitch = 1; u.rate = .85 * aRate * vRate(); u.onend = next; u.onerror = next
      speechSynthesis.speak(u)
    }
    next()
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
    voices.length ? voices.map((v, i) => h('option', { value: v.name, selected: v.name === (bestVoice()?.name) }, `${isNatural(v) ? '' : ''}${v.name.replace(/\s*\(.*?\)\s*/g, ' ').trim()}${i === 0 ? ' (conseillée)' : ''}`))
      : [h('option', { value: '' }, 'Voix par défaut')])
  return h('details', { open: !save.voiceSeen, ontoggle: () => { save.voiceSeen = true; store() } },
    h('summary', {}, 'La voix qui lit les leçons'),
    h('p', { style: 'font-size:15px;margin-top:8px' }, 'Une voix naturelle est intégrée : elle lit les leçons, les explications et les encouragements. Les réglages ci-dessous servent seulement pour les cours ajoutés plus tard, lus par la voix du téléphone.'),
    h('div', { style: 'display:flex;flex-direction:column;gap:10px;margin-top:10px' },
      sel,
      h('label', { className: 'field' }, 'Vitesse de la voix 🐇', h('input', { type: 'range', min: .75, max: 1.15, step: .05, value: vRate(), oninput: (e) => { save.vrate = +e.target.value; store() }, onchange: () => talk([['joie', 'Coucou !'], ['douce', 'Est-ce que je parle à la bonne vitesse ?']]) })),
      h('button', { className: 'btn ghost', onclick: () => speak('Coucou ma chérie. C’est moi qui vais te lire tes leçons. On va apprendre ensemble, tout doucement. Je suis là pour toi.') }, 'Écouter la voix'),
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
const MASCOT = () => `<div class="logo brand">${APP.family ? 'M' : 'iz'}</div>`
// La couleur de l'enfant (choisie dans son profil) colore toute l'appli
function applyKidColor() { const c = typeof profileColor === 'function' && profileColor(); document.documentElement.style.setProperty('--kid', c || '#3b30f0') }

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
const TIERS = [[20, 'Excellence', 10], [19, 'Très bien', 3], [18, 'Bien', 1], [0, 'À retravailler', 0]]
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
  for (const c of challenges()) if (c.done && !wk.bonus[c.id]) { wk.bonus[c.id] = true; r.pch = (r.pch || 0) + 1; coins += c.bonus; bonusMsgs.push(`Défi réussi : ${c.t} (+${c.bonus} 💧)`) }
  r.coins += coins; r.total += coins
  r.hist.push({ d: Date.now(), n20, coins, key }); r.hist = r.hist.slice(-400)
  return { coins, label, repeat, bonusMsgs }
}
const unlocked = (coins, tg, pch) => coins >= tg && (pch || 0) >= 3 ? 1 : coins >= tg * .8 ? .5 : 0
function rewardText(frac) {                 // ce que débloque la barre
  const p = save.parent, u = unlocked(frac * 1000, 1000, save.rw?.pch)
  if (p.type === 'cadeau') return u === 1 ? `${p.gift || 'ton cadeau'}` : `${p.gift || 'ton cadeau'} (à 100 % + 3 défis)`
  const a = Number(p.amount) || 0
  return u === 1 ? `${fr(a)} €` : u === .5 ? `${fr(Math.round(a / 2 * 100) / 100)} € (moitié)` : `jusqu’à ${fr(a)} €`
}
function goalCard(compact) {
  const r = RW(), tg = r.ptarget || target(), frac = Math.min(1, r.coins / tg), p = save.parent
  const per = p.period === 'mois' ? 'ce mois-ci' : 'cette semaine'
  return h('div', { className: 'card goal' },
    h('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px' },
      h('h2', { style: 'font-size:21px' }, `Mon objectif ${per}`), h('span', { className: 'badge' }, `Niveau ${r.level}`)),
    h('div', { className: 'gbar' }, h('i', { style: `width:${frac * 100}%` }), h('b', { style: 'left:80%' }), h('b', { style: 'left:99.5%' })),
    h('div', { style: 'display:flex;justify-content:space-between;font-weight:900' }, h('span', {}, `💧 ${r.coins} / ${tg}`), h('span', {}, rewardText(frac))),
    h('p', { style: 'font-size:15px;color:var(--dim)' }, unlocked(r.coins, tg, r.pch) === 1 ? 'Objectif atteint avec 3 défis réussis ! Montre-le à papa et maman 🎉'
      : frac >= 1 ? `Gouttes : objectif atteint ! Il te faut encore ${3 - (r.pch || 0)} défi${3 - (r.pch || 0) > 1 ? 's' : ''} réussi${3 - (r.pch || 0) > 1 ? 's' : ''} pour la récompense entière.`
      : `À 80 % : la moitié de la récompense. À 100 % ET 3 défis réussis : toute la récompense. Il te manque ${tg - r.coins} gouttes · défis réussis : ${r.pch || 0}/3.`),
    compact && h('button', { className: 'btn ghost', onclick: () => { tab = 'defis'; home() } }, 'Voir mes défis de la semaine'))
}
function defisPage() {
  const r = RW(), list = challenges()
  mount(
    h('button', { className: 'back', onclick: () => { tab = 'cours'; home() } }, '‹ Accueil'),
    h('div', { className: 'hello' }, h('div', { html: MASCOT() }), h('div', { className: 'bubble' }, h('h2', {}, 'Tes défis'),
      h('p', {}, 'Réussis 4 défis cette semaine pour passer au niveau suivant. 🏆'))),
    tabs(), goalCard(false),
    h('div', { className: 'card' }, h('h3', {}, `Défis de la semaine · niveau ${r.level}`),
      list.map((c) => h('div', { className: 'chal' + (c.done ? ' ok' : '') },
        h('div', { style: 'display:flex;justify-content:space-between;gap:8px;font-weight:900' }, h('span', {}, `${c.done ? '✓ ' : ''}${c.t}`), h('span', { style: 'flex:none' }, `+${c.bonus} 💧`)),
        h('div', { className: 'meter' }, h('i', { style: `width:${Math.min(1, c.have / c.need) * 100}%` })),
        h('small', {}, c.id === 'exam' ? (c.best ? `Meilleur quiz final cette semaine : ${fr(c.best)}/20` : 'Pas encore de quiz final cette semaine') : `${Math.min(c.have, c.need)} / ${c.need}`)))),
    h('div', { className: 'card' }, h('h3', {}, 'Comment gagner des gouttes'),
      h('ul', { className: 'notes' }, TIERS.map(([min, label, c]) => h('li', {}, h('span', { className: 'what' }, label, h('small', {}, min ? (min === 20 ? '20/20' : `${fr(min)}/20 et plus`) : 'moins de 18/20')), h('span', { className: 'val' }, `${c} 💧`)))),
      h('p', { style: 'font-size:15px;color:var(--dim)' }, 'Quiz final : gouttes × 3. Une même étape ne rapporte des gouttes qu’une fois par semaine : pour gagner plus, ajoute de nouveaux devoirs et vise le 20/20 du premier coup !')),
    h('div', { className: 'stats' }, h('div', {}, `💧 ${r.total}`, h('small', {}, 'gouttes en tout')), h('div', {}, `${r.hist.filter((x) => x.n20 >= 20).length}`, h('small', {}, 'fois 20/20')), h('div', {}, `${save.streak}`, h('small', {}, 'jours de suite'))),
    h('button', { className: 'btn ghost', onclick: parentGate }, 'Espace parents'))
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
  const label = (x) => { const f = due(x); if (!f) return 'Pas de récompense'; return x.type === 'cadeau' ? (f === 1 ? `${x.gift || 'cadeau'}` : 'Moitié du chemin (pas de cadeau)') : `${fr(Math.round(x.amount * f * 100) / 100)} €` }
  mount(h('button', { className: 'back', onclick: () => { tab = 'defis'; home() } }, '‹ Retour'), weekSummary(), reportsCard(), typeof accountCard === 'function' ? accountCard() : null,
    h('div', { className: 'card' }, h('h2', {}, 'Réglage de la récompense'),
      h('label', { className: 'field' }, 'Période', sel('period', [['semaine', 'Chaque semaine'], ['mois', 'Chaque mois']])),
      h('label', { className: 'field' }, 'Type de récompense', sel('type', [['argent', 'De l’argent'], ['cadeau', 'Un cadeau ou une sortie (mot-clé)']])),
      p.type === 'argent' ? h('label', { className: 'field' }, 'Montant (€) pour 100 % de l’objectif', h('input', { type: 'number', min: 0, step: 1, value: p.amount, onchange: (e) => { p.amount = Math.max(0, +e.target.value || 0); store() } }))
        : h('label', { className: 'field' }, 'Mot-clé du cadeau (ton enfant le verra)', h('input', { value: p.gift, maxLength: 40, placeholder: 'ex. sortie cinéma', onchange: (e) => { p.gift = e.target.value.trim(); store() } })),
      h('p', { style: 'font-size:15px;color:var(--dim)' }, `Objectif actuel : ${r.ptarget || target()} gouttes (niveau ${r.level}). Il augmente à chaque semaine où elle réussit au moins 4 défis. À 80 % : moitié de la récompense · à 100 % ET au moins 3 défis réussis : récompense entière. Gouttes : 20/20 = 10, 19 = 3, 18 = 1, moins = 0 ; quiz final × 3 ; une étape rapporte une seule fois par semaine.`)),
    h('div', { className: 'card' }, h('h2', {}, 'Période en cours'), goalCard(false)),
    h('div', { className: 'card' }, h('h2', {}, 'Récompenses à donner'),
      r.past.length ? h('ul', { className: 'notes' }, r.past.map((x) => h('li', {},
        h('span', { className: 'what' }, x.period === 'mois' ? 'Mois' : 'Semaine', h('small', {}, `${x.coins}/${x.target} gouttes · ${x.pch || 0} défis · terminée le ${new Date(x.at).toLocaleDateString('fr-FR')}`)),
        h('span', { className: 'val', style: 'text-align:right' }, label(x), due(x) ? h('button', { className: 'del', style: r.paid[x.pid] ? 'color:var(--ok)' : 'color:var(--pink)', onclick: () => { r.paid[x.pid] = !r.paid[x.pid]; store(); parentPage() } }, r.paid[x.pid] ? 'donnée' : 'Marquer donnée') : null))))
        : h('p', {}, 'Les périodes terminées apparaîtront ici, avec la récompense méritée.')),
    h('details', { className: 'card adv' }, h('summary', {}, 'Réglages avancés'), APP.api ? voiceChoice() : gemPanel(),
    h('button', { className: 'btn ghost', onclick: (e) => e.currentTarget.replaceWith(h('div', { className: 'rowbtn', style: 'justify-content:center' },
      h('button', { className: 'del', style: 'color:var(--no)', onclick: () => { save.rw = null; RW(); store(); parentPage() } }, 'Oui, tout remettre à zéro'),
      h('button', { className: 'del', onclick: parentPage }, 'Non'))) }, 'Remettre gouttes, niveau et défis à zéro'),
    h('button', { className: 'btn ghost', onclick: () => { if (confirmPin()) { p.pin = ''; store(); parentGate() } } }, 'Changer le code parents')),
    h('button', { className: 'btn ghost', onclick: () => { tab = 'defis'; home() } }, 'Fermer l’espace parents'))
}
function reportsCard() {
  const list = (save.reports || []).slice().reverse(); if (!list.length) return null
  const findQ = (r) => { for (const c of courses()) for (const arr of [...c.levels.map((l) => l.qs), c.final || []]) { const i = arr.findIndex((x) => x.id === r.id); if (i >= 0) return { c, arr, i, q: arr[i] } } return null }
  const close = (r) => { save.reports = (save.reports || []).filter((x) => x.id !== r.id); store(); parentPage() }
  return h('div', { className: 'card reports' }, h('p', { className: 'kicker' }, `${list.length} question${list.length > 1 ? 's' : ''} signalée${list.length > 1 ? 's' : ''} par votre enfant`),
    list.map((r) => { const f = findQ(r), q = f?.q, own = f && custom.includes(f.c)
      return h('div', { className: 'rep' }, h('b', {}, r.q), h('small', {}, `« ${r.why} »`),
        q?.t === 'qcm' && own ? h('div', { className: 'rep-o' }, h('span', {}, 'La bonne réponse est :'), q.o.map((o, j) => h('button', { className: 'chip' + (j === 0 ? ' on' : ''), onclick: () => { q.o = [o, ...q.o.filter((x) => x !== o)]; storeCourses(); close(r) } }, o))) : null,
        h('div', { className: 'rowbtn' },
          own ? h('button', { className: 'del', style: 'color:var(--no)', onclick: () => { f.arr.splice(f.i, 1); storeCourses(); close(r) } }, 'Supprimer la question') : null,
          h('button', { className: 'del', onclick: () => close(r) }, 'La question est bonne'))) }))
}
// Le résumé de la semaine pour les parents : en un coup d'œil, sans rien régler
function weekSummary() {
  const k = today(), wk = Array.from({ length: 7 }, (_, i) => k - 6 + i), DAYS = ['D', 'L', 'M', 'M', 'J', 'V', 'S']
  const mins = wk.map((d) => Math.round(((save.tm || {})[d] || 0) / 60)), tot = mins.reduce((a, b) => a + b, 0), mx = Math.max(10, ...mins)
  const since = Date.now() - 7 * 864e5, notes = (save.notes || []).filter((x) => x.d >= since), moy = mean(notes)
  const qs = new Map(allQs().map((q) => [String(q.id), q]))
  const cards = Object.entries(save.cards || {}), mast = cards.filter(([, c]) => c.box >= 2).length
  const weak = cards.filter(([id, c]) => c.ko && c.box < 2 && qs.has(id) && (c.kd || 0) >= k - 14).sort((a, b) => b[1].ko - a[1].ko).slice(0, 3).map(([id]) => qs.get(id))
  const kid = save.name || 'Votre enfant'
  return h('div', { className: 'card wsum' },
    h('p', { className: 'kicker' }, 'Les 7 derniers jours'),
    h('h2', {}, tot ? `${kid} a révisé ${tot >= 60 ? Math.floor(tot / 60) + ' h ' + String(tot % 60).padStart(2, '0') : tot + ' min'}` : `${kid} n’a pas encore révisé cette semaine`),
    h('div', { className: 'wsum-bars' }, wk.map((d, i) => h('div', { className: 'wsum-b' + (d === k ? ' on' : '') }, h('i', { style: `height:${Math.max(4, mins[i] / mx * 64)}px` }), h('small', {}, DAYS[new Date((d + .5) * 864e5).getUTCDay()])))),
    h('div', { className: 'wsum-kpi' },
      h('div', {}, h('b', {}, String(notes.length)), h('small', {}, 'quiz faits')),
      h('div', {}, h('b', {}, moy == null ? '–' : fr(moy)), h('small', {}, 'moyenne /20')),
      h('div', {}, h('b', {}, String(mast)), h('small', {}, 'notions maîtrisées'))),
    weak.length ? h('div', { className: 'wsum-weak' }, h('p', { className: 'kicker' }, 'À retravailler ensemble'), h('ul', {}, weak.map((q) => h('li', {}, clean(q.q), h('small', {}, 'Réponse : ' + (q.o ? q.o[0] : q.why || '')))))) :
      h('p', { style: 'color:var(--dim);margin-top:10px' }, 'Pas de point faible pour l’instant. Bravo !'))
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
    h('p', { style: 'font-weight:900' }, gain > 0.2 ? `En progrès : +${fr(gain)} points sur tes ${n} dernières notes` : gain < -0.2 ? `Attention : ${fr(gain)} points sur tes ${n} dernières notes. On remonte !` : '➡️ Tes notes sont stables. Vise plus haut !'),
    h('p', {}, `Marge de progression : ${fr(marge)} point${marge > 1 ? 's' : ''} pour atteindre l’excellence (20/20 de moyenne).`),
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
    btn.textContent = 'Bulletin enregistré : envoie-le à papa et maman !'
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
const tabs = () => navBar(tab === 'ajout' ? 'ajout' : tab === 'notes' ? 'notes' : '')      // la barre du bas (définie dans accueil.js)
const starsOf = (c) => c.levels.reduce((s, l) => s + ((save.stars[c.id] || {})[l.id] || 0), 0)
const passed = (c) => (save.best[c.id] || 0) >= PASS

// L'accueil (home) est dans accueil.js

// ═════════ Mes notes : la moyenne de chaque mois, sur 20 ═════════
function notesPage() {
  const now = Date.now(), year = schoolYear(now)
  const notes = save.notes.filter((x) => schoolYear(x.d) === year)
  const months = [...new Set(notes.map((x) => monthKey(x.d)))].sort((a, b) => b - a)
  const thisMonth = notes.filter((x) => monthKey(x.d) === monthKey(now))
  const label = (k) => { const t = new Date(Math.floor(k / 12), k % 12, 1).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }); return t[0].toUpperCase() + t.slice(1) }
  const tile = (v, cap) => h('div', {}, v == null ? '–' : `${fr(v)}/20`, h('small', {}, cap))
  mount(
    h('button', { className: 'back', onclick: () => { tab = 'cours'; home() } }, '‹ Accueil'),
    h('div', { className: 'hello' }, h('div', { html: MASCOT() }), h('div', { className: 'bubble' }, h('h2', {}, 'Tes notes'),
      h('p', {}, notes.length ? 'Ta moyenne, mois par mois.' : 'Ici, tu verras tes notes et tes progrès.'))),
    tabs(),
    !notes.length && h('div', { className: 'card empty' }, h('div', { className: 'empty-ic' }, '⭐'), h('h2', {}, 'Ta première note t’attend !'), h('p', {}, 'Fais un petit quiz : tu auras ta note sur 10 tout de suite.'),
      h('button', { className: 'btn', onclick: () => { const qs = shuffle(allQs()).slice(0, 5); if (qs.length) run({ title: 'Mon premier quiz', qs }) } }, ...ib('play', 'Faire un quiz maintenant'))),
    notes.length > 0 && h('div', { className: 'stats' }, tile(mean(thisMonth), 'moyenne ce mois'), tile(mean(notes), `moyenne ${year}-${year + 1}`), h('div', {}, String(notes.length), h('small', {}, 'quiz notés'))),
    notes.length > 0 && (() => {
      const names = [...new Set(notes.map((x) => x.ct))]
      const box = h('div', {}), chips = h('div', { className: 'chips' })
      const draw = (name) => { box.replaceChildren(progressChart(name ? notes.filter((x) => x.ct === name) : notes)); [...chips.children].forEach((b) => b.classList.toggle('sel', b.dataset.n === (name || ''))) }
      for (const n of ['', ...names]) chips.append(h('button', { className: 'opt', 'data-n': n, onclick: () => draw(n) }, n || 'Tous mes devoirs'))
      const card = h('div', { className: 'card' }, h('h3', {}, 'Ma progression'), names.length > 1 ? chips : null, box)
      draw(''); return card
    })(),
    notes.length > 0 && h('button', { className: 'btn', onclick: (e) => bulletin(e.currentTarget) }, 'Mon bulletin en PDF (à envoyer à papa et maman)'),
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


