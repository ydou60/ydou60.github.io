// Izi School : configuration de la version commerciale et cours de démonstration
// Aucun document scolaire tiers ici : chaque famille ajoute ses propres leçons. Le cours de démonstration a été écrit pour l'appli.
// api : l'adresse du serveur Cloudflare, à renseigner une fois le serveur en ligne (ex. 'https://ecole-facile.TON-COMPTE.workers.dev/api').
// Tant qu'elle est vide, l'appli fonctionne seule sur le téléphone (mode test).
const APP_CONFIG = { id: 'ef', name: 'Izi School', key: 'ef-sauvegarde', ckey: 'ef-cours', family: false,
  api: (() => { try { return localStorage.getItem('ef-api') || '' } catch { return '' } })() || '' }
const LESSONS = {}
const SEED_COURSES = [{
  id: 'demo-fractions', e: '🍕', t: 'Les fractions', sub: 'Cours de démonstration · Maths CM2 / 6e', ts: 1, demo: true,
  levels: [
    { id: 'l0', e: '🍕', t: 'Lire une fraction', s: 'Le numérateur et le dénominateur',
      teach: 'Explique à quelqu’un ce que veulent dire les deux nombres d’une fraction.',
      cards: [
        { p: 'pizza slices', e: '🍕', t: 'Une fraction, c’est un partage', x: 'On coupe une pizza en <b>4 parts égales</b> et on en mange <b>3</b>. On a mangé <b>3 quarts</b> de la pizza : on écrit <b>3/4</b>.', a: 'Les parts doivent toujours être égales.' },
        { p: 'cake cut in pieces', e: '⬇️', t: 'Le dénominateur', x: 'Le nombre <b>du bas</b> est le <b>dénominateur</b>. Il dit en combien de parts égales on a coupé.', a: 'Dénominateur = en bas = le nombre de parts.' },
        { p: 'slice of cake plate', e: '⬆️', t: 'Le numérateur', x: 'Le nombre <b>du haut</b> est le <b>numérateur</b>. Il dit combien de parts on prend.', a: 'Numérateur = en haut = les parts qu’on prend.' },
        { p: 'chocolate bar pieces', e: '🗣️', t: 'Lire une fraction', x: '1/2 se lit « un demi », 1/3 « un tiers », 1/4 « un quart ». Ensuite on dit « cinquième », « sixième »… : 2/5 se lit « deux cinquièmes ».', a: '' },
      ],
      qs: [
        { id: 'df-0-0', t: 'qcm', q: 'Dans la fraction 3/4, quel est le dénominateur ?', o: ['4', '3', '7'], why: 'Le dénominateur est le nombre du bas : 4. La pizza est coupée en 4 parts.', hint: 'C’est le nombre du bas.' },
        { id: 'df-0-1', t: 'qcm', q: 'Dans la fraction 2/5, quel est le numérateur ?', o: ['2', '5', '7'], why: 'Le numérateur est le nombre du haut : 2. On prend 2 parts.', hint: 'C’est le nombre du haut.' },
        { id: 'df-0-2', t: 'qcm', q: 'Comment se lit 1/2 ?', o: ['un demi', 'un deuxième', 'un et deux'], why: '1/2 se lit « un demi ».', hint: 'C’est la moitié.' },
        { id: 'df-0-3', t: 'qcm', q: 'On coupe un gâteau en 8 parts égales et on en mange 3. Quelle fraction a-t-on mangée ?', o: ['3/8', '8/3', '5/8'], why: 'On a coupé en 8 (en bas) et on en a pris 3 (en haut) : 3/8.', hint: 'En bas : le nombre de parts. En haut : les parts mangées.' },
        { id: 'df-0-4', t: 'pair', q: 'Relie chaque fraction à sa lecture.', p: [['1/3', 'un tiers'], ['1/4', 'un quart'], ['2/5', 'deux cinquièmes']], why: 'Après demi, tiers et quart, on dit cinquième, sixième…' },
        { id: 'df-0-5', t: 'tri', q: 'Range chaque phrase : parle-t-elle du numérateur ou du dénominateur ?', b: ['Numérateur', 'Dénominateur'], it: [['Le nombre du haut', 0], ['Le nombre de parts égales', 1], ['Les parts qu’on prend', 0], ['Le nombre du bas', 1]], why: 'Numérateur en haut : les parts prises. Dénominateur en bas : le nombre de parts.' },
      ] },
    { id: 'l1', e: '⚖️', t: 'Comparer des fractions', s: 'Plus petit, plus grand, égal à 1',
      teach: 'Explique à quelqu’un comment savoir si une fraction est plus petite ou plus grande que 1.',
      cards: [
        { e: '1️⃣', t: 'Égale à 1', x: 'Quand on prend <b>toutes</b> les parts, la fraction est égale à 1 : 4/4 = 1, 7/7 = 1.', a: 'Haut = bas, alors la fraction vaut 1.' },
        { e: '🔽', t: 'Plus petite que 1', x: 'Si le numérateur est <b>plus petit</b> que le dénominateur, la fraction est plus petite que 1 : 3/4 < 1.', a: '' },
        { e: '🔼', t: 'Plus grande que 1', x: 'Si le numérateur est <b>plus grand</b> que le dénominateur, la fraction est plus grande que 1 : 5/4 > 1 (une pizza entière et encore un quart).', a: '' },
        { e: '🍰', t: 'Même dénominateur', x: 'Avec le <b>même dénominateur</b>, la plus grande fraction est celle qui a le plus grand numérateur : 5/8 > 3/8.', a: 'Même nombre de parts : on compare juste les parts prises.' },
      ],
      qs: [
        { id: 'df-1-0', t: 'qcm', q: 'Combien vaut 6/6 ?', o: ['1', '6', '0'], why: 'On prend toutes les parts : la fraction vaut 1.', hint: 'Le haut et le bas sont pareils.' },
        { id: 'df-1-1', t: 'qcm', q: '3/4 est…', o: ['plus petit que 1', 'plus grand que 1', 'égal à 1'], why: '3 est plus petit que 4 : il manque une part pour faire 1.', hint: 'Compare le haut et le bas.' },
        { id: 'df-1-2', t: 'qcm', q: '7/5 est…', o: ['plus grand que 1', 'plus petit que 1', 'égal à 1'], why: '7 est plus grand que 5 : c’est plus qu’une unité entière.', hint: 'Compare le haut et le bas.' },
        { id: 'df-1-3', t: 'qcm', q: 'Quelle fraction est la plus grande ?', o: ['5/8', '3/8', '1/8'], why: 'Même dénominateur : la plus grande a le plus grand numérateur, 5.', hint: 'Les parts ont la même taille.' },
        { id: 'df-1-4', t: 'ord', q: 'Range ces fractions de la plus petite à la plus grande.', it: ['1/6', '2/6', '4/6', '5/6'], why: 'Même dénominateur : on range les numérateurs 1, 2, 4, 5.' },
        { id: 'df-1-5', t: 'tri', q: 'Chaque fraction est-elle plus petite ou plus grande que 1 ?', b: ['Plus petite que 1', 'Plus grande que 1'], it: [['2/3', 0], ['9/4', 1], ['5/6', 0], ['8/7', 1]], why: 'Haut plus petit que bas : moins de 1. Haut plus grand : plus de 1.' },
      ] },
    { id: 'l2', e: '➕', t: 'Additionner des fractions', s: 'Avec le même dénominateur',
      teach: 'Explique à quelqu’un comment additionner 2/7 et 3/7.',
      cards: [
        { e: '➕', t: 'La règle', x: 'Quand les dénominateurs sont <b>les mêmes</b>, on additionne les numérateurs et on <b>garde le dénominateur</b> : 2/7 + 3/7 = 5/7.', a: 'Les parts ont la même taille : on compte juste les parts.' },
        { e: '⚠️', t: 'Le piège', x: 'On n’additionne <b>jamais</b> les dénominateurs : 1/4 + 1/4 ne fait pas 2/8, mais <b>2/4</b> (une demi-pizza).', a: '' },
        { e: '➖', t: 'La soustraction', x: 'C’est pareil pour la soustraction : 5/6 − 2/6 = 3/6.', a: '' },
      ],
      qs: [
        { id: 'df-2-0', t: 'qcm', q: '2/7 + 3/7 = ?', o: ['5/7', '5/14', '6/7'], why: 'On additionne les numérateurs (2 + 3 = 5) et on garde le dénominateur 7.', hint: 'Le nombre du bas ne change pas.' },
        { id: 'df-2-1', t: 'qcm', q: '1/4 + 1/4 = ?', o: ['2/4', '2/8', '1/8'], why: 'On garde le dénominateur 4 : 1 + 1 = 2, donc 2/4.', hint: 'Attention au piège du dénominateur.' },
        { id: 'df-2-2', t: 'qcm', q: '5/6 − 2/6 = ?', o: ['3/6', '3/0', '7/6'], why: '5 − 2 = 3 et on garde 6 : 3/6.', hint: 'Comme pour l’addition.' },
        { id: 'df-2-3', t: 'qcm', q: 'Léa mange 3/10 d’une tarte, puis encore 4/10. Combien en a-t-elle mangé ?', o: ['7/10', '7/20', '12/10'], why: '3/10 + 4/10 = 7/10.', hint: 'Additionne les parts mangées.' },
        { id: 'df-2-4', t: 'pair', q: 'Relie chaque calcul à son résultat.', p: [['1/5 + 2/5', '3/5'], ['4/9 − 1/9', '3/9'], ['2/3 + 1/3', '1']], why: 'On calcule avec les numérateurs et on garde le dénominateur. 3/3 = 1.' },
      ] },
  ],
  final: [
    { id: 'df-f0', t: 'qcm', q: 'Dans 5/9, que représente le 9 ?', o: ['Le nombre de parts égales', 'Les parts qu’on prend', 'Le résultat'], why: 'Le dénominateur (en bas) dit en combien de parts égales on a coupé.', hint: 'C’est le nombre du bas.' },
    { id: 'df-f1', t: 'qcm', q: 'Comment se lit 3/4 ?', o: ['trois quarts', 'trois quatrièmes', 'trois sur quatre parts'], why: 'Avec 4 en bas, on dit « quart » : trois quarts.', hint: '1/4 se lit un quart.' },
    { id: 'df-f2', t: 'qcm', q: 'Quelle fraction est égale à 1 ?', o: ['8/8', '1/8', '8/1'], why: 'Haut = bas : on a pris toutes les parts.', hint: 'Toutes les parts.' },
    { id: 'df-f3', t: 'qcm', q: 'Quelle fraction est plus grande que 1 ?', o: ['11/10', '9/10', '10/10'], why: '11 est plus grand que 10.', hint: 'Compare le haut et le bas.' },
    { id: 'df-f4', t: 'qcm', q: '4/11 + 5/11 = ?', o: ['9/11', '9/22', '20/11'], why: '4 + 5 = 9, on garde 11.', hint: 'Le dénominateur ne change pas.' },
    { id: 'df-f5', t: 'qcm', q: 'Une pizza est coupée en 6. Tom en mange 2 parts et Inès 3. Quelle fraction ont-ils mangée ?', o: ['5/6', '5/12', '6/5'], why: '2/6 + 3/6 = 5/6.', hint: 'Additionne les parts.' },
    { id: 'df-f6', t: 'ord', q: 'Range de la plus petite à la plus grande.', it: ['2/9', '4/9', '7/9', '9/9'], why: 'Même dénominateur : on range les numérateurs.' },
    { id: 'df-f7', t: 'pair', q: 'Relie chaque fraction à sa lecture.', p: [['1/2', 'un demi'], ['1/3', 'un tiers'], ['3/5', 'trois cinquièmes']], why: 'Demi, tiers, quart, puis cinquième, sixième…' },
    { id: 'df-f8', t: 'tri', q: 'Plus petite que 1, ou plus grande que 1 ?', b: ['Plus petite que 1', 'Plus grande que 1'], it: [['3/8', 0], ['12/5', 1], ['1/2', 0], ['5/3', 1]], why: 'On compare le numérateur et le dénominateur.' },
    { id: 'df-f9', t: 'qcm', q: 'Vrai ou faux : 1/4 + 1/4 = 2/8.', o: ['Faux', 'Vrai'], why: 'On garde le dénominateur : 1/4 + 1/4 = 2/4.', hint: 'On n’additionne jamais les dénominateurs.' },
  ],
}]
