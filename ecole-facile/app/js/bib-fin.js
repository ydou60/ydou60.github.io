// Izi School : mise au format de toute la bibliothèque (identifiants stables, sous-titre qui range le cours dans sa matière)
const BIB_CLASSES = ['CP', 'CE1', 'CE2', 'CM1', 'CM2', '6e', '5e', '4e', '3e']
const BIBLIO = (() => {
  const ORDER = ['Français', 'Maths', 'Anglais', 'Histoire-Géo', 'SVT', 'Physique-Chimie', 'EMC']
  const BIBLIO_RAW = BIB_RAW.slice().sort((a, b) => (BIB_CLASSES.indexOf(a.cl) - BIB_CLASSES.indexOf(b.cl)) || (ORDER.indexOf(a.mat) - ORDER.indexOf(b.mat)))
  return BIBLIO_RAW.map((c) => ({
  id: 'bib-' + c.id, e: c.e, t: c.t, sub: `${c.mat} · ${c.cl}`, cl: c.cl, mat: c.mat, lib: true, ts: 2,
  levels: c.levels.map((l, li) => ({ id: 'l' + li, ...l, qs: l.qs.map((q, qi) => ({ id: `bib-${c.id}-${li}-${qi}`, ...q })) })),
  final: c.final.map((q, i) => ({ id: `bib-${c.id}-f${i}`, ...q })),
}))
})()
