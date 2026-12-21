// Izi School : « ce que la voix doit dire » — on réécrit le texte affiché pour que TOUTES les voix
// (Google, voix enregistrée, voix du téléphone) le prononcent correctement : apostrophes, symboles,
// unités, siècles, fractions, lettres de géométrie, sigles… Le texte affiché à l’écran ne change pas.
const sayFix = (() => {
  const ROM = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }
  const roman = (r) => { let n = 0; for (let i = 0; i < r.length; i++) { const a = ROM[r[i]], b = ROM[r[i + 1]] || 0; n += a < b ? -a : a } return n }
  const ORD = ['', 'premier', 'deuxième', 'troisième', 'quatrième', 'cinquième', 'sixième', 'septième', 'huitième', 'neuvième', 'dixième', 'onzième', 'douzième', 'treizième', 'quatorzième', 'quinzième', 'seizième', 'dix-septième', 'dix-huitième', 'dix-neuvième', 'vingtième', 'vingt-et-unième', 'vingt-deuxième']
  const ordi = (n, fem) => (n === 1 ? (fem ? 'première' : 'premier') : (ORD[n] || n + 'ième'))
  const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '−' }
  const SUB = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' }
  const UNITS = [
    [/km\/h/g, ' kilomètres par heure'], [/km\/s/g, ' kilomètres par seconde'], [/(\d)\s?m\/s\b/g, '$1 mètres par seconde'], [/kg\/L\b/g, ' kilogrammes par litre'], [/g\/L\b/g, ' grammes par litre'], [/g\/cm³/g, ' grammes par centimètre cube'], [/N\/kg/g, ' newtons par kilogramme'], [/kg\/m³/g, ' kilogrammes par mètre cube'],
    [/(\d)\s?km²/g, '$1 kilomètres carrés'], [/(\d)\s?m²/g, '$1 mètres carrés'], [/(\d)\s?cm²/g, '$1 centimètres carrés'], [/(\d)\s?dm²/g, '$1 décimètres carrés'],
    [/(\d)\s?m³/g, '$1 mètres cubes'], [/(\d)\s?dm³/g, '$1 décimètres cubes'], [/(\d)\s?cm³/g, '$1 centimètres cubes'],
    [/\bkm²/g, 'kilomètres carrés'], [/\bm²/g, 'mètres carrés'], [/\bcm²/g, 'centimètres carrés'], [/\bm³/g, 'mètres cubes'], [/\bdm³/g, 'décimètres cubes'], [/\bcm³/g, 'centimètres cubes'],
    [/(\d)\s?kWh\b/g, '$1 kilowattheures'], [/\bkWh\b/g, 'kilowattheures'], [/(\d)\s?kW\b/g, '$1 kilowatts'],
    [/(\d)\s?km\b/g, '$1 kilomètres'], [/(\d)\s?mm\b/g, '$1 millimètres'], [/(\d)\s?cm\b/g, '$1 centimètres'], [/(\d)\s?dm\b/g, '$1 décimètres'], [/(\d)\s?m\b/g, '$1 mètres'],
    [/(\d)\s?kg\b/g, '$1 kilogrammes'], [/(\d)\s?mg\b/g, '$1 milligrammes'], [/(\d)\s?g\b/g, '$1 grammes'],
    [/(\d)\s?mL\b/g, '$1 millilitres'], [/(\d)\s?cL\b/g, '$1 centilitres'], [/(\d)\s?dL\b/g, '$1 décilitres'], [/(\d)\s?L\b/g, '$1 litres'],
    [/(\d)\s?°\s?C\b/g, '$1 degrés'], [/(\d)\s?°/g, '$1 degrés'], [/°\s?C\b/g, 'degrés'],
    [/(\d)\s?V\b/g, '$1 volts'], [/(\d)\s?A\b/g, '$1 ampères'], [/(\d)\s?W\b/g, '$1 watts'], [/(\d)\s?N\b/g, '$1 newtons'], [/(\d)\s?Ω/g, '$1 ohms'], [/Ω/g, 'ohms'],
    [/(\d)\s?%/g, '$1 pour cent'], [/(\d)\s?€/g, '$1 euros'], [/(\d)\s?\$/g, '$1 dollars'],
    [/(\d+)\s?h\s?(\d\d)\b/g, '$1 heures $2'], [/(\d+)\s?h\b/g, '$1 heures'], [/(\d+)\s?min\b/g, '$1 minutes'], [/(\d+)\s?s\b(?!')/g, '$1 secondes'],
  ]
  // « \b » ne marche pas avec les lettres accentuées (« 12 mètres » : le m suivi de è) → on le remplace par « pas suivi d’une lettre »
  const UNITS_U = UNITS.map(([a, b]) => [new RegExp(a.source.replace(/(?<!^)\\b/g, '(?![\\p{L}\\d])'), 'gu'), b])
  const KEEP = new Set(['SOH', 'CAH', 'TOA', 'OTAN', 'ONU', 'OK', 'TV', 'LE', 'LA', 'UN', 'ET', 'OU', 'NE', 'SI', 'IL', 'ON', 'JE', 'TU', 'OUI', 'NON', 'VRAI', 'FAUX', 'MOI', 'TOI', 'TOP', 'BAC', 'UNE', 'DES', 'LES', 'EST', 'NOM', 'BUT', 'ZOO', 'GO'])
  const SIGLES = { COD: 'C O D', COI: 'C O I', COS: 'C O S', GNS: 'G N S', PIB: 'P I B', SNCF: 'S N C F',  ADN: 'A D N', URSS: 'U R S S', SVT: 'S V T', EMC: 'E M C', UE: 'U E', CP: 'C P', CE1: 'C E 1', CE2: 'C E 2', CM1: 'C M 1', CM2: 'C M 2', USA: 'U S A', IA: 'I A' }
  return (txt) => {
    let t = String(txt || '')
    t = t.replace(/[’‘ʼ`]/g, "'").replace(/[«»“”]/g, '').replace(/…/g, '.').replace(/ /g, ' ').replace(/ /g, ' ')
    t = t.replace(/\bav\.\s?J\.-C\./g, 'avant Jésus-Christ').replace(/\bapr\.\s?J\.-C\./g, 'après Jésus-Christ').replace(/\bJ\.-C\./g, 'Jésus-Christ')
    t = t.replace(/\bN°\s?|\bn°\s?/g, 'numéro ').replace(/\betc\./g, 'et cetera').replace(/\bex\.\s/g, 'par exemple ')
    // chimie : H₂O → H 2 O, CO₂ → C O 2
    t = t.replace(/[A-Z][A-Za-z₀-₉]*[₀-₉][A-Za-z₀-₉]*/g, (m) => (m.match(/[A-Z][a-z]?|[₀-₉]+/g) || []).map((x) => x.replace(/[₀-₉]/g, (c) => SUB[c])).join(' '))
    for (const [a, b] of UNITS_U) t = t.replace(a, b)
    t = t.replace(/\b(cos|sin|tan)\s?⁻¹/g, (m, f) => 'arc ' + { cos: 'cosinus', sin: 'sinus', tan: 'tangente' }[f])
    // puissances et carrés
    t = t.replace(/([A-Za-z0-9)])²/g, '$1 au carré').replace(/([A-Za-z0-9)])³/g, '$1 au cube')
    t = t.replace(/(\d+|[a-z])([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)/g, (m, b, e) => b + ' puissance ' + e.replace(/./g, (c) => SUP[c]).replace('−', 'moins '))
    // siècles et rois en chiffres romains
    t = t.replace(/\b([IVX]+)(e|ème)\b/g, (m, r) => ordi(roman(r)))
    t = t.replace(/\bIer\b/g, 'premier').replace(/\bIre\b/g, 'première')
    t = t.replace(/\b(Louis|Henri|Charles|François|Napoléon|Philippe|Jean|Léon|Benoît|Paul|Pie|Guillaume|Élisabeth|Elisabeth|Édouard)\s([IVXL]+)\b/g, (m, n, r) => n + ' ' + (r === 'I' ? 'premier' : roman(r)))
    // ordinaux : 1er, 1re, 6e, 3e (classes, siècles)
    t = t.replace(/\b2nde?s?\b/g, 'seconde').replace(/\b1er\b/g, 'premier').replace(/\b1re\b/g, 'première').replace(/\b(\d{1,2})(e|ème)\b/g, (m, n) => ordi(+n))
    // fractions écrites a/b
    t = t.replace(/(^|[^\d,])(\d+)\/(\d+)(?![\d/])/g, (m, p, a, b) => {
      const n = +a, d = +b, s = n > 1 ? 's' : ''
      const w = d === 2 ? (n === 1 ? 'un demi' : n + ' demis') : d === 3 ? n + ' tiers' : d === 4 ? (n === 1 ? 'un quart' : n + ' quarts') : a + ' sur ' + b
      return p + w
    })
    // « / » entre deux mots : « divisé par » dans une formule (il y a un « = »), sinon « ou »
    t = t.replace(/\s\/\s/g, /=/.test(t) ? ' divisé par ' : ' ou ')
    // symboles mathématiques
    t = t.replace(/\s?×\s?/g, ' fois ').replace(/\s?÷\s?/g, ' divisé par ').replace(/\s?≈\s?/g, ' environ ').replace(/\s?≠\s?/g, ' différent de ')
    t = t.replace(/\s?≤\s?/g, ' inférieur ou égal à ').replace(/\s?≥\s?/g, ' supérieur ou égal à ').replace(/\s=\s|=/g, ' égale ')
    t = t.replace(/\s<\s/g, ' plus petit que ').replace(/\s>\s/g, ' plus grand que ').replace(/\s?[→⇒]\s?/g, ', ').replace(/\s?↔\s?/g, ' et ')
    t = t.replace(/\s\+\s/g, ' plus ').replace(/(\d)\+(\d)/g, '$1 plus $2').replace(/−\s?/g, 'moins ').replace(/\s-\s(?=\d|\()/g, ' moins ')
    t = t.replace(/√\s?/g, 'racine de ').replace(/π/g, 'pi').replace(/ρ/g, 'rho').replace(/&/g, ' et ')
    // sigles et lettres de géométrie : ABC → A B C
    t = t.replace(/\b[A-Z]{2,4}\d?\b/g, (m, i, all) => {
      if (SIGLES[m]) return SIGLES[m]
      if (KEEP.has(m) || !/^[A-Z]{2,4}$/.test(m)) return m
      const before = all.slice(Math.max(0, i - 22), i).toLowerCase()
      const geo = /(triangle|segment|droite|carré|rectangle|quadrilatère|polygone|angle|point|points|parallélogramme|losange|côté|côtés|cercle|demi-droite|longueur|trapèze)s?\s*(\[|\()?$/.test(before)
      if (geo || m.length === 2 || !/[AEIOUY]/.test(m)) return m.split('').join(' ')
      return m
    })
    t = t.replace(/\[([A-Z]) ?([A-Z])\]/g, 'le segment $1 $2').replace(/\[([A-Z]) ?([A-Z])\)/g, 'la demi-droite $1 $2').replace(/\(([A-Z]) ?([A-Z])\)/g, 'la droite $1 $2')
    // « 1 kilogramme », « 0,5 litre » : singulier jusqu’à 2
    t = t.replace(/(^|[^\d,])([01](?:,\d+)?|un|une) (kilomètre|mètre|centimètre|millimètre|décimètre|kilogramme|gramme|milligramme|litre|centilitre|millilitre|décilitre|euro|dollar|heure|minute|seconde|degré|volt|watt|ampère|newton|ohm|kilowatt|kilowattheure)s\b/g, '$1$2 $3')
    t = t.replace(/\b([01](?:,\d+)?) (\p{L}+) (carré|cube)s\b/gu, '$1 $2 $3')
    t = t.replace(/[\[\]{}*_#|]/g, ' ').replace(/\s+([,.!?:;])/g, '$1').replace(/\s+/g, ' ').trim()
    return t
  }
})()

// ═════════ Anglais : on repère les morceaux en anglais pour les faire lire par une voix anglaise ═════════
// izLangHint = 'en' pendant un cours d'anglais : un morceau sans aucun mot français y est lu en anglais.
let izLangHint = ''
const izHintFrom = (c) => { izLangHint = c && /anglais|english/i.test((c.mat || '') + ' ' + (c.sub || '') + ' ' + (c.t || '')) ? 'en' : '' }
const EN_W = new Set('the is are am was were be i you he she it we they my your his her our their him us them i’m im it’s its what what’s whats where how who when why do does don’t dont doesn’t didn’t have has had like likes can can’t this that these those a an and of to in at with name thank thanks hello hi goodbye bye yes no please old fine favourite favorite colour color sorry there here want go goes went play plays eat drink live lives morning afternoon evening night today tomorrow yesterday cat cats dog dogs house family mother father brother sister friend school book blue red green yellow black white brown pink orange purple grey gray one two three four five seven eight nine ten eleven twelve weather sunny rainy cold hot windy cloudy wearing put coat scarf cap time o’clock past half quarter monday tuesday wednesday thursday friday saturday sunday january february march april may june july august september october november december too very much many some any not got will would could should ago since for from by up down out off over under between behind next near'.split(' '))
const FR_W = new Set('le la les un une des du de est et je tu il elle nous vous ils elles pas ne que qui veut dire réponse mot mots phrase comment pour avec dans sur au aux ce cette ces c’est j’aime aime verbe signifie mais ou quel quelle quels quelles se sa son ses mon ma mes ton ta tes lettre lettres alphabet traduis traduction anglais anglaise français écris lis complète choisis bonne mauvaise question exemple ça cela être avoir y être fait faire ont sont était ici là très bien merci oui non jour nuit chien chat'.split(' '))
function langSplit(txt) {
  const t = String(txt || ''), parts = t.split(/(\s*(?:=|:|\(|\)|«|»|"|—|–|;|\?|!|\.(?=\s|$))\s*)/)
  const runs = []
  const cls = (ch) => {
    const ws = ch.toLowerCase().replace(/'/g, '’').match(/[a-zà-ÿœ’]+/g) || []
    if (!ws.length) return ''                                       // chiffres ou ponctuation : suit le morceau d’avant
    let en = 0, fr = 0, weak = 0
    for (const w of ws) { if (EN_W.has(w)) en++; else if (FR_W.has(w)) fr++; else if (typeof FR_DICT !== 'undefined' && FR_DICT.has(w)) weak++; if (/[éèêàùçôîâœûë]/.test(w)) fr += 2 }
    if (en === 0) fr += weak            // « fromage », « froid » : un mot français connu, sans mot anglais autour
    if (/\b[dlnjmtsc]’[a-zà-ÿ]/i.test(ch) && !/\b(i|it|that|what|don|doesn|didn|can|isn|aren|let|he|she|you|we|they)’/i.test(ch)) fr += 2
    if (izLangHint !== 'en') return en >= 2 && fr === 0 && en >= ws.length / 2 ? 'en' : 'fr'   // hors cours d’anglais : seulement une vraie phrase anglaise
    if (en > fr) return 'en'
    if (fr === 0) return 'en'
    return 'fr'
  }
  // un morceau qui mélange les deux langues (« Thank you veut dire ») est coupé mot par mot
  const wl = (w) => { const x = w.toLowerCase().replace(/'/g, '’').replace(/[^a-zà-ÿœ’]/g, ''); if (!x || x.length === 1) return ''; if (/^(l|d|j|n|m|t|s|c|qu)’/.test(x) && !/^(i|it|that|what|don|doesn|didn|can|isn|aren|let)’/.test(x)) return 'fr'; if (/[éèêàùçôîâœûë]/.test(x) || (FR_W.has(x) && !EN_W.has(x))) return 'fr'; if (EN_W.has(x) && !FR_W.has(x)) return 'en'; return '' }
  const pieces = []
  parts.forEach((p, i) => {
    if (i % 2 || !p) return pieces.push([p, ''])
    const ws = p.split(/(\s+)/), tags = ws.map((w, j) => (j % 2 ? '' : wl(w)))
    if (izLangHint !== 'en' || !(tags.includes('en') && tags.includes('fr'))) return pieces.push([p, cls(p)])
    let cur = null
    const nextTag = (j) => { for (let k = j; k < tags.length; k++) if (tags[k]) return tags[k]; return 'fr' }
    ws.forEach((w, j) => { const tg = tags[j] || (cur ? '' : nextTag(j)); if (cur && (!tg || tg === cur[1])) cur[0] += w; else { cur = [w, tg || (izLangHint === 'en' ? 'en' : 'fr')]; pieces.push(cur) } })
  })
  for (let i = 0; i < pieces.length; i++) {
    const [p, l] = pieces[i]; if (!p) continue
    const last = runs[runs.length - 1]
    if (last && (!l || l === last.l)) last.t += p
    else if (!l && !last) runs.push({ l: 'fr', t: p })
    else runs.push({ l: l || 'fr', t: p })
  }
  return runs.map((r) => ({ l: r.l, t: r.t.trim() })).filter((r) => r.t && /[\p{L}\p{N}]/u.test(r.t))
}
const hasEn = (t) => langSplit(t).some((r) => r.l === 'en')
