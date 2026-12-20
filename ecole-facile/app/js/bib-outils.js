// Izi School : outils de la bibliothèque de cours (6e et 5e). Les cours sont dans bib-*.js, la mise au format dans bib-fin.js.
// Format court : carte = [emoji, titre, texte, astuce, photo] · question : Q(énoncé, [bonne, fausse, fausse], pourquoi, indice)
const BIB_RAW = []
const BIBH = (() => {
  const Q = (q, o, why, hint) => ({ t: 'qcm', q, o, why, hint })
  const TRI = (q, b, it, why) => ({ t: 'tri', q, b, it, why })
  const PAIR = (q, p, why) => ({ t: 'pair', q, p, why })
  const ORD = (q, it, why) => ({ t: 'ord', q, it, why })
  const LVL = (e, t, s, cards, qs) => ({ e, t, s, cards: cards.map(([e, t, x, a, p]) => ({ e, t, x, a: a || '', p: p || '' })), qs })

  return { Q, TRI, PAIR, ORD, LVL }
})()
