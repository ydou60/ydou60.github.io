// Izi School : bibliothèque, partie 3 — Maths (6e et 5e)
BIB_RAW.push(...(({ Q, TRI, PAIR, ORD, LVL }) => [
{ id: 'fractions6', e: '🍕', t: 'Les fractions', mat: 'Maths', cl: '6e', levels: [
  LVL('🍕', 'Lire une fraction', 'Numérateur et dénominateur', [
    ['🍕', 'Un partage', 'On coupe une pizza en <b>4 parts égales</b> et on en mange <b>3</b> : on a mangé <b>3/4</b> de la pizza.', 'Les parts doivent être égales.', 'pizza slices'],
    ['⬇️', 'Le dénominateur', 'Le nombre du <b>bas</b> dit en combien de parts on a coupé.', 'Dénominateur = en bas.', 'cake cut pieces'],
    ['⬆️', 'Le numérateur', 'Le nombre du <b>haut</b> dit combien de parts on prend.', 'Numérateur = en haut.', 'chocolate bar pieces'],
  ], [
    Q('Dans 5/8, quel est le dénominateur ?', ['8', '5', '13'], 'Le nombre du bas.'),
    Q('Un gâteau en 6 parts, on en mange 1. Fraction mangée ?', ['1/6', '6/1', '5/6'], '1 part sur 6.'),
    Q('Comment se lit 3/4 ?', ['trois quarts', 'trois quatre', 'trois quatrièmes'], 'Demi, tiers, quart.'),
    PAIR('Relie chaque fraction à sa lecture.', [['1/2', 'un demi'], ['1/3', 'un tiers'], ['2/5', 'deux cinquièmes']], 'Puis cinquième, sixième…'),
  ]),
  LVL('⚖️', 'Comparer', 'Plus petit, plus grand, égal à 1', [
    ['🟰', 'Égale à 1', 'Quand le haut et le bas sont égaux, la fraction vaut <b>1</b> : 4/4 = 1.', 'Haut = bas → 1.', 'whole pizza'],
    ['📏', 'Même dénominateur', 'Avec le même dénominateur, la plus grande fraction a le plus grand numérateur : 5/7 > 3/7.', 'On compare les hauts.', 'measuring'],
    ['🔁', 'Fractions égales', 'Multiplier le haut et le bas par le même nombre ne change pas la fraction : 1/2 = 2/4 = 3/6.', 'Même × en haut et en bas.', 'two halves'],
  ], [
    Q('Quelle fraction est égale à 1 ?', ['7/7', '1/7', '7/1'], 'Haut = bas.'),
    Q('Quelle fraction est la plus grande ?', ['6/9', '4/9', '2/9'], 'Même bas : le plus grand haut.'),
    Q('1/2 est égal à…', ['3/6', '2/3', '1/4'], '1 × 3 / 2 × 3.'),
    TRI('Plus petite ou plus grande que 1 ?', ['Plus petite que 1', 'Plus grande que 1'], [['3/5', 0], ['7/4', 1], ['1/9', 0], ['10/3', 1]], 'Compare le haut et le bas.'),
  ]),
  LVL('➕', 'Calculer', 'Additionner et prendre une fraction', [
    ['➕', 'Additionner', 'Avec le même dénominateur, on additionne les numérateurs et on garde le bas : 2/7 + 3/7 = 5/7.', 'On ne touche pas au bas.', 'adding blocks'],
    ['✖️', 'Une fraction d’un nombre', '3/4 de 20 : on divise par 4 puis on multiplie par 3 → 20 ÷ 4 = 5, 5 × 3 = <b>15</b>.', 'Diviser par le bas, multiplier par le haut.', 'sweets counting'],
    ['📍', 'Sur une demi-droite', 'Pour placer 3/4, on coupe l’unité en 4 et on compte 3 traits.', 'Couper l’unité.', 'number line ruler'],
  ], [
    Q('1/5 + 3/5 = ?', ['4/5', '4/10', '3/25'], 'On garde le bas.'),
    Q('1/2 de 30 = ?', ['15', '60', '2'], 'La moitié de 30.'),
    Q('2/3 de 12 = ?', ['8', '6', '4'], '12 ÷ 3 = 4, 4 × 2 = 8.'),
    Q('Vrai ou faux : 1/3 + 1/3 = 2/6', ['Faux', 'Vrai'], '1/3 + 1/3 = 2/3.'),
  ]),
], final: [
  Q('Dans 7/10, le numérateur est…', ['7', '10', '17'], 'En haut.'),
  Q('3/8 + 4/8 = ?', ['7/8', '7/16', '12/8'], 'On garde le bas.'),
  Q('1/4 de 40 = ?', ['10', '4', '160'], '40 ÷ 4.'),
  Q('Quelle fraction est égale à 2/3 ?', ['4/6', '3/2', '2/6'], '× 2 en haut et en bas.'),
  ORD('Range de la plus petite à la plus grande.', ['1/8', '3/8', '5/8', '8/8'], 'Même dénominateur.'),
  Q('Quelle fraction est plus grande que 1 ?', ['9/5', '5/9', '5/5'], 'Le haut est plus grand.'),
] },

{ id: 'angles', e: '📐', t: 'Les angles', mat: 'Maths', cl: '6e', levels: [
  LVL('📐', 'Reconnaître un angle', 'Sommet et côtés', [
    ['📐', 'C’est quoi ?', 'Un <b>angle</b> est formé par deux demi-droites qui partent du même point : le <b>sommet</b>.', 'Deux côtés, un sommet.', 'open scissors'],
    ['🔤', 'Le nommer', 'L’angle de sommet B entre [BA) et [BC) se note <b>ABC</b> avec un petit chapeau : le sommet est toujours <b>au milieu</b>.', 'Le sommet au milieu.', 'letters'],
    ['🕐', 'L’angle droit', 'L’<b>angle droit</b> mesure <b>90°</b>, comme le coin d’une feuille. On le code avec un petit carré.', 'Coin de feuille = 90°.', 'paper corner'],
  ], [
    Q('Dans l’angle noté ABC, le sommet est…', ['B', 'A', 'C'], 'La lettre du milieu.'),
    Q('Un angle droit mesure…', ['90°', '180°', '45°'], 'Le coin d’une feuille.'),
    Q('Comment code-t-on un angle droit ?', ['avec un petit carré', 'avec un trait', 'avec un rond'], 'Le petit carré.'),
    Q('Un angle est formé de…', ['deux demi-droites de même origine', 'deux points', 'un cercle'], 'Deux côtés, un sommet.'),
  ]),
  LVL('🔢', 'Les types d’angles', 'Aigu, droit, obtus, plat', [
    ['🔺', 'Aigu', 'Un angle <b>aigu</b> est plus petit qu’un angle droit : entre 0° et 90°.', 'Aigu = pointu.', 'pizza slice'],
    ['🔻', 'Obtus', 'Un angle <b>obtus</b> est plus grand qu’un angle droit : entre 90° et 180°.', 'Obtus = ouvert.', 'open laptop'],
    ['➖', 'Plat', 'Un angle <b>plat</b> mesure <b>180°</b> : ses côtés forment une ligne droite.', 'Plat = ligne droite.', 'straight road'],
  ], [
    Q('Un angle de 120° est…', ['obtus', 'aigu', 'droit'], 'Entre 90° et 180°.'),
    Q('Un angle de 30° est…', ['aigu', 'obtus', 'plat'], 'Moins de 90°.'),
    TRI('Quel type d’angle ?', ['Aigu', 'Obtus'], [['45°', 0], ['150°', 1], ['10°', 0], ['95°', 1]], 'Comparer à 90°.'),
    Q('Un angle plat mesure…', ['180°', '90°', '360°'], 'Une ligne droite.'),
  ]),
  LVL('📏', 'Mesurer avec le rapporteur', 'Pas à pas', [
    ['🎯', 'Placer le centre', 'On place le <b>centre</b> du rapporteur exactement sur le <b>sommet</b> de l’angle.', 'Centre sur le sommet.', 'protractor'],
    ['➡️', 'Aligner le zéro', 'On aligne la ligne du <b>0°</b> sur un côté de l’angle.', 'Le 0 sur un côté.', 'ruler alignment'],
    ['👀', 'La bonne graduation', 'On lit sur le côté qui part du 0. Vérifie : un angle aigu doit faire moins de 90° !', 'Vérifie avec aigu/obtus.', 'reading scale'],
  ], [
    ORD('Remets les étapes dans l’ordre.', ['Placer le centre sur le sommet', 'Aligner le 0° sur un côté', 'Lire la graduation'], 'Centre, zéro, lecture.'),
    Q('Un angle aigu, on lit 40° ou 140°. La bonne mesure ?', ['40°', '140°', 'les deux'], 'Un aigu fait moins de 90°.'),
    Q('Avec quel outil mesure-t-on un angle ?', ['le rapporteur', 'le compas', 'l’équerre'], 'Le rapporteur, en degrés.'),
    Q('L’unité des angles est…', ['le degré', 'le centimètre', 'le litre'], 'Le degré (°).'),
  ]),
], final: [
  Q('Un angle de 90° est…', ['droit', 'aigu', 'plat'], '90°.'),
  Q('Un angle de 170° est…', ['obtus', 'aigu', 'plat'], 'Entre 90 et 180.'),
  Q('Dans l’angle XYZ, le sommet est…', ['Y', 'X', 'Z'], 'Au milieu.'),
  Q('On place le centre du rapporteur sur…', ['le sommet', 'un côté', 'le milieu'], 'Le sommet.'),
  TRI('Quel angle ?', ['Aigu', 'Droit', 'Obtus'], [['60°', 0], ['90°', 1], ['135°', 2], ['89°', 0]], 'Compare à 90°.'),
  Q('Les aiguilles à 3 h forment un angle…', ['droit', 'plat', 'aigu'], 'Un quart de tour.'),
] },

{ id: 'symetrie', e: '🦋', t: 'La symétrie axiale', mat: 'Maths', cl: '6e', levels: [
  LVL('🦋', 'Reconnaître', 'Le pliage', [
    ['🦋', 'Le pliage', 'Deux figures sont <b>symétriques</b> si elles se superposent quand on <b>plie</b> le long d’une droite : l’<b>axe de symétrie</b>.', 'Plier = superposer.', 'butterfly wings'],
    ['🪞', 'Comme un miroir', 'La symétrie est comme un reflet dans un miroir : même forme, même taille, mais retournée.', 'Le reflet.', 'mirror reflection'],
    ['❤️', 'Axes de symétrie', 'Une figure peut avoir un axe de symétrie : un cœur en a 1, un carré en a 4, un cercle une infinité.', 'Carré : 4 axes.', 'heart shape'],
  ], [
    Q('Combien d’axes de symétrie a un carré ?', ['4', '2', '1'], '2 diagonales et 2 médianes.'),
    Q('Deux figures symétriques ont…', ['la même forme et la même taille', 'des tailles différentes', 'des formes différentes'], 'Elles se superposent.'),
    Q('Combien d’axes de symétrie a un rectangle (non carré) ?', ['2', '4', '0'], 'Les deux médiatrices des côtés.'),
    Q('Un cercle a…', ['une infinité d’axes', '1 axe', '2 axes'], 'Tout diamètre est un axe.'),
  ]),
  LVL('✏️', 'Construire', 'Le symétrique d’un point', [
    ['📐', 'Perpendiculaire', 'Le symétrique A’ de A est sur la droite <b>perpendiculaire</b> à l’axe qui passe par A.', 'Angle droit avec l’axe.', 'set square'],
    ['📏', 'Même distance', 'A et A’ sont à la <b>même distance</b> de l’axe, de chaque côté.', 'Même distance.', 'ruler'],
    ['🎯', 'Sur l’axe', 'Un point placé <b>sur l’axe</b> est son propre symétrique.', 'Sur l’axe, il ne bouge pas.', 'target'],
  ], [
    Q('A est à 3 cm de l’axe. Son symétrique A’ est à…', ['3 cm de l’axe', '6 cm de l’axe', '0 cm de l’axe'], 'Même distance.'),
    Q('Le segment [AA’] est … à l’axe.', ['perpendiculaire', 'parallèle', 'égal'], 'Angle droit.'),
    Q('Un point sur l’axe a pour symétrique…', ['lui-même', 'le point le plus proche', 'aucun point'], 'Il ne bouge pas.'),
    ORD('Remets les étapes dans l’ordre.', ['Tracer la perpendiculaire à l’axe passant par A', 'Mesurer la distance de A à l’axe', 'Reporter la même distance de l’autre côté'], 'Perpendiculaire, mesure, report.'),
  ]),
  LVL('🔒', 'Les propriétés', 'Ce que la symétrie conserve', [
    ['📏', 'Les longueurs', 'La symétrie <b>conserve les longueurs</b> : un segment de 5 cm a un symétrique de 5 cm.', 'Même longueur.', 'measuring tape'],
    ['📐', 'Les angles', 'Elle <b>conserve les angles</b> : un angle droit reste droit.', 'Même angle.', 'right angle'],
    ['🔄', 'Le sens change', 'Seul le <b>sens</b> change : la figure est retournée.', 'Retournée.', 'flip'],
  ], [
    Q('Un segment de 7 cm a un symétrique de…', ['7 cm', '14 cm', '3,5 cm'], 'Les longueurs sont conservées.'),
    Q('Le symétrique d’un angle de 60° mesure…', ['60°', '120°', '30°'], 'Les angles sont conservés.'),
    Q('Qu’est-ce qui change avec la symétrie ?', ['le sens de la figure', 'sa taille', 'ses angles'], 'Elle est retournée.'),
    TRI('Conservé ou pas ?', ['Conservé', 'Change'], [['les longueurs', 0], ['les angles', 0], ['le sens', 1], ['les aires', 0]], 'Tout est conservé sauf le sens.'),
  ]),
], final: [
  Q('Un triangle équilatéral a … axes de symétrie.', ['3', '1', '0'], 'Un par sommet.'),
  Q('La symétrie conserve…', ['les longueurs et les angles', 'seulement les angles', 'rien'], 'Tout sauf le sens.'),
  Q('B est à 2 cm de l’axe. B’ est à…', ['2 cm de l’axe', '4 cm de B', 'les deux réponses'], 'B’ est à 2 cm de l’axe, donc à 4 cm de B.'),
  Q('Pour vérifier une symétrie, on peut…', ['plier le long de l’axe', 'mesurer l’aire', 'compter les côtés'], 'Le pliage.'),
  Q('Le segment [AA’] est coupé par l’axe…', ['en son milieu', 'à une extrémité', 'il n’est pas coupé'], 'Même distance de chaque côté.'),
  Q('Un losange a … axes de symétrie.', ['2', '4', '1'], 'Ses deux diagonales.'),
] },

{ id: 'division', e: '➗', t: 'La division euclidienne', mat: 'Maths', cl: '6e', levels: [
  LVL('🍬', 'Comprendre', 'Partager équitablement', [
    ['🍬', 'Partager', 'On partage <b>17 bonbons</b> entre <b>5 enfants</b> : chacun en a <b>3</b> et il en <b>reste 2</b>.', 'On partage, il peut rester.', 'candies'],
    ['🔤', 'Le vocabulaire', '17 = <b>dividende</b>, 5 = <b>diviseur</b>, 3 = <b>quotient</b>, 2 = <b>reste</b>.', 'Dividende ÷ diviseur.', 'school words'],
    ['🟰', 'L’égalité', '17 = 5 × 3 + 2. Toujours : dividende = diviseur × quotient + reste.', 'D = d × q + r.', 'math equation'],
  ], [
    Q('20 bonbons pour 6 enfants : chacun en a…', ['3, il en reste 2', '4, il en reste 0', '3, il en reste 0'], '6 × 3 = 18, reste 2.'),
    Q('Dans 23 = 4 × 5 + 3, le reste est…', ['3', '5', '4'], 'Le nombre ajouté.'),
    PAIR('Relie chaque mot à 17 ÷ 5.', [['dividende', '17'], ['diviseur', '5'], ['quotient', '3']], 'Le reste est 2.'),
    Q('Dans 30 = 7 × 4 + 2, le quotient est…', ['4', '7', '2'], 'Le nombre de fois.'),
  ]),
  LVL('✍️', 'Poser la division', 'La potence', [
    ['🪜', 'La potence', 'On écrit le dividende à gauche, le diviseur à droite, et on cherche « en 17, combien de fois 5 ? ».', 'Combien de fois ?', 'math notebook'],
    ['🔁', 'Étape par étape', 'Pour 85 ÷ 3 : en 8, 2 fois 3 (6), reste 2 ; on abaisse 5 → 25 ; en 25, 8 fois 3 (24), reste 1. Résultat : 28, reste 1.', 'Diviser, multiplier, soustraire, abaisser.', 'steps'],
    ['⚠️', 'La règle du reste', 'Le reste est <b>toujours plus petit</b> que le diviseur.', 'Reste < diviseur.', 'warning sign'],
  ], [
    Q('47 ÷ 5 = ?', ['9 reste 2', '8 reste 7', '9 reste 0'], '5 × 9 = 45, reste 2.'),
    Q('Vrai ou faux : dans une division par 6, le reste peut être 7.', ['Faux', 'Vrai'], 'Le reste doit être plus petit que 6.'),
    Q('64 ÷ 8 = ?', ['8 reste 0', '7 reste 8', '9 reste 0'], '8 × 8 = 64.'),
    ORD('Remets les étapes dans l’ordre.', ['Diviser', 'Multiplier', 'Soustraire', 'Abaisser'], 'Le cycle de la potence.'),
  ]),
  LVL('🚌', 'Les problèmes', 'Bien répondre', [
    ['🚌', 'Penser au reste', '58 élèves, bus de 25 places : 58 = 25 × 2 + 8. Il faut <b>3 bus</b> pour emmener tout le monde !', 'Parfois on arrondit au-dessus.', 'school bus'],
    ['📦', 'Ou pas', '58 œufs, boîtes de 6 : 58 = 6 × 9 + 4 → on remplit <b>9 boîtes</b> pleines.', 'Boîtes pleines : on garde le quotient.', 'egg carton'],
    ['✅', 'Vérifier', 'Toujours vérifier avec : diviseur × quotient + reste = dividende.', 'On vérifie.', 'check mark'],
  ], [
    Q('30 enfants, voitures de 4 places. Combien de voitures ?', ['8', '7', '7,5'], '30 = 4 × 7 + 2 : il faut une 8e voiture.'),
    Q('50 billes en sachets de 8. Combien de sachets pleins ?', ['6', '7', '5'], '50 = 8 × 6 + 2.'),
    Q('Pour vérifier 39 ÷ 4 = 9 reste 3, on calcule…', ['4 × 9 + 3', '4 + 9 + 3', '39 − 4'], 'd × q + r.'),
    Q('100 ÷ 7 : le reste est…', ['2', '3', '0'], '7 × 14 = 98, reste 2.'),
  ]),
], final: [
  Q('29 ÷ 4 = ?', ['7 reste 1', '6 reste 5', '7 reste 0'], '4 × 7 = 28.'),
  Q('Le reste est toujours…', ['plus petit que le diviseur', 'plus grand que le quotient', 'égal à 0'], 'Reste < diviseur.'),
  Q('Dans 45 = 6 × 7 + 3, le diviseur est…', ['6 ou 7', '45', '3'], 'On peut voir 45 ÷ 6 (quotient 7) ou 45 ÷ 7 (quotient 6).'),
  Q('22 joueurs, équipes de 5 : combien d’équipes complètes ?', ['4', '5', '3'], '22 = 5 × 4 + 2.'),
  Q('81 ÷ 9 = ?', ['9 reste 0', '8 reste 9', '10 reste 0'], '9 × 9 = 81.'),
  Q('Une division « tombe juste » quand…', ['le reste est 0', 'le quotient est 0', 'le diviseur est 1'], 'Reste nul.'),
] },

{ id: 'volumes', e: '📦', t: 'Les volumes', mat: 'Maths', cl: '6e', levels: [
  LVL('📦', 'C’est quoi un volume ?', 'La place dans l’espace', [
    ['📦', 'La place occupée', 'Le <b>volume</b> d’un objet, c’est la place qu’il occupe dans l’espace. On le compte souvent en <b>petits cubes</b>.', 'Combien de petits cubes ?', 'cardboard boxes'],
    ['🧊', 'Le cm³', '1 cm³ = un cube de 1 cm de côté. On écrit les volumes en cm³, dm³, m³.', 'Unité au cube (³).', 'sugar cube'],
    ['🥛', 'Les litres', 'Pour les liquides : <b>1 L = 1 dm³</b>, et 1 mL = 1 cm³.', '1 L = 1 dm³.', 'milk bottle'],
  ], [
    Q('Une boîte contient 3 couches de 10 petits cubes de 1 cm³. Son volume ?', ['30 cm³', '13 cm³', '10 cm³'], '3 × 10.'),
    Q('1 L = ?', ['1 dm³', '1 cm³', '1 m³'], '1 L = 1 dm³.'),
    Q('Le volume se mesure en…', ['cm³', 'cm²', 'cm'], 'Petit 3.'),
    Q('1 mL = ?', ['1 cm³', '1 dm³', '10 cm³'], 'Un millilitre = un centimètre cube.'),
  ]),
  LVL('✖️', 'Le pavé droit', 'Longueur × largeur × hauteur', [
    ['✖️', 'La formule', 'Volume du pavé droit = <b>longueur × largeur × hauteur</b>.', 'L × l × h.', 'shoe box'],
    ['🎲', 'Le cube', 'Pour un cube de côté c : V = c × c × c.', 'Côté × côté × côté.', 'dice'],
    ['📏', 'Mêmes unités', 'Avant de multiplier, toutes les longueurs doivent être dans la même unité.', 'Convertis d’abord.', 'ruler'],
  ], [
    Q('Pavé de 5 cm × 3 cm × 2 cm. Volume ?', ['30 cm³', '10 cm³', '15 cm³'], '5 × 3 × 2.'),
    Q('Cube de 3 cm de côté. Volume ?', ['27 cm³', '9 cm³', '18 cm³'], '3 × 3 × 3.'),
    Q('Aquarium 50 cm × 20 cm × 30 cm. Volume ?', ['30 000 cm³', '100 cm³', '3 000 cm³'], '50 × 20 × 30.'),
    Q('Ce même aquarium contient…', ['30 L', '300 L', '3 L'], '30 000 cm³ = 30 dm³ = 30 L.'),
  ]),
  LVL('🔁', 'Convertir', 'Litres et cubes', [
    ['🔁', '× 1 000', 'Entre m³, dm³ et cm³, on multiplie ou on divise par <b>1 000</b> : 1 dm³ = 1 000 cm³.', '× 1 000 à chaque fois.', 'thousand cubes'],
    ['🥤', 'Les litres', '1 L = 10 dL = 100 cL = 1 000 mL. Une canette fait 33 cL.', 'L, dL, cL, mL.', 'soda can'],
    ['🛁', 'Dans la vie', 'Une baignoire contient environ 200 L. Une bouteille d’eau 1,5 L.', 'Ordres de grandeur.', 'bathtub'],
  ], [
    Q('2 dm³ = ?', ['2 000 cm³', '200 cm³', '20 cm³'], '× 1 000.'),
    Q('1 L = ? cL', ['100', '10', '1 000'], '1 L = 100 cL.'),
    Q('500 mL = ?', ['0,5 L', '5 L', '50 L'], '1 000 mL = 1 L.'),
    PAIR('Relie chaque objet à son volume.', [['une canette', '33 cL'], ['une baignoire', '200 L'], ['une cuillère', '5 mL']], 'Ordres de grandeur.'),
  ]),
], final: [
  Q('Volume d’un pavé 4 cm × 4 cm × 2 cm ?', ['32 cm³', '10 cm³', '16 cm³'], '4 × 4 × 2.'),
  Q('3 L = ? dm³', ['3', '300', '3 000'], '1 L = 1 dm³.'),
  Q('Un cube de 2 cm de côté a un volume de…', ['8 cm³', '6 cm³', '4 cm³'], '2 × 2 × 2.'),
  Q('1 000 cm³ = ?', ['1 L', '10 L', '1 mL'], '1 dm³ = 1 L.'),
  TRI('Longueur, aire ou volume ?', ['Longueur', 'Aire', 'Volume'], [['cm', 0], ['m²', 1], ['dm³', 2], ['L', 2]], 'Pas de petit chiffre, ², ³ ou litres.'),
  Q('25 cL = ?', ['0,25 L', '2,5 L', '25 L'], '100 cL = 1 L.'),
] },

{ id: 'triangles5', e: '🔺', t: 'Les triangles', mat: 'Maths', cl: '5e', levels: [
  LVL('🔺', 'La somme des angles', 'Toujours 180°', [
    ['🔺', 'La règle d’or', 'Dans <b>tout</b> triangle, la somme des 3 angles fait <b>180°</b>.', 'A + B + C = 180°.', 'triangle shape'],
    ['🧮', 'Trouver un angle', 'Angles de 50° et 70° : le 3e = 180 − 50 − 70 = <b>60°</b>.', '180 moins les deux autres.', 'calculator'],
    ['✂️', 'La preuve', 'Si on découpe les 3 coins d’un triangle et qu’on les colle côte à côte, ils forment un angle plat (180°).', 'Les 3 coins = un angle plat.', 'paper cutting'],
  ], [
    Q('Deux angles font 40° et 80°. Le troisième ?', ['60°', '120°', '40°'], '180 − 40 − 80.'),
    Q('La somme des angles d’un triangle vaut…', ['180°', '360°', '90°'], 'Toujours 180°.'),
    Q('Un triangle a un angle droit et un angle de 30°. Le 3e ?', ['60°', '90°', '30°'], '180 − 90 − 30.'),
    Q('Vrai ou faux : un triangle peut avoir deux angles droits.', ['Faux', 'Vrai'], '90 + 90 = 180 : il ne reste rien pour le 3e.'),
  ]),
  LVL('📏', 'Construire un triangle', 'L’inégalité triangulaire', [
    ['📏', 'Possible ou pas ?', 'Un triangle existe si la plus grande longueur est <b>plus petite</b> que la somme des deux autres.', 'Le grand côté < somme des deux petits.', 'measuring'],
    ['🚫', 'Exemple impossible', '2 cm, 3 cm et 7 cm : 2 + 3 = 5, plus petit que 7 → impossible.', 'Les côtés ne se rejoignent pas.', 'broken bridge'],
    ['🧭', 'Avec le compas', 'On trace le grand côté, puis deux arcs de cercle avec le compas pour trouver le 3e sommet.', 'Règle + compas.', 'compass drawing'],
  ], [
    Q('Peut-on construire un triangle 3 cm, 4 cm, 5 cm ?', ['oui', 'non'], '3 + 4 = 7 > 5.'),
    Q('Peut-on construire un triangle 1 cm, 2 cm, 6 cm ?', ['non', 'oui'], '1 + 2 = 3 < 6.'),
    Q('Pour placer le 3e sommet, on utilise…', ['le compas', 'le rapporteur seulement', 'la calculatrice'], 'Deux arcs de cercle.'),
    TRI('Triangle possible ?', ['Possible', 'Impossible'], [['5, 5, 5', 0], ['2, 2, 9', 1], ['6, 8, 10', 0], ['1, 1, 3', 1]], 'Compare le grand côté à la somme des deux autres.'),
  ]),
  LVL('🏷️', 'Les triangles particuliers', 'Isocèle, équilatéral, rectangle', [
    ['🏷️', 'Isocèle', 'Un triangle <b>isocèle</b> a <b>2 côtés égaux</b> et 2 angles égaux à la base.', '2 côtés égaux.', 'roof house'],
    ['⭐', 'Équilatéral', 'Un triangle <b>équilatéral</b> a <b>3 côtés égaux</b> et 3 angles de <b>60°</b>.', '3 × 60° = 180°.', 'warning triangle sign'],
    ['📐', 'Rectangle', 'Un triangle <b>rectangle</b> a un angle droit. Les deux autres angles font ensemble 90°.', 'Un angle droit.', 'set square'],
  ], [
    Q('Chaque angle d’un triangle équilatéral mesure…', ['60°', '90°', '45°'], '180 ÷ 3.'),
    Q('Un triangle isocèle a…', ['2 côtés égaux', '3 côtés égaux', 'un angle droit'], 'Iso = égal.'),
    Q('Un triangle rectangle isocèle a des angles de…', ['90°, 45°, 45°', '90°, 60°, 30°', '60°, 60°, 60°'], '90 + 45 + 45 = 180.'),
    PAIR('Relie chaque triangle.', [['équilatéral', '3 côtés égaux'], ['isocèle', '2 côtés égaux'], ['rectangle', 'un angle droit']], 'Les triangles particuliers.'),
  ]),
], final: [
  Q('Angles de 35° et 65°. Le 3e ?', ['80°', '100°', '90°'], '180 − 100.'),
  Q('Peut-on construire un triangle 4, 5, 10 ?', ['non', 'oui'], '4 + 5 = 9 < 10.'),
  Q('Un triangle équilatéral a … angles de 60°.', ['3', '2', '1'], 'Tous.'),
  Q('Dans un triangle rectangle, un angle fait 25°. L’autre angle aigu ?', ['65°', '75°', '25°'], '90 − 25.'),
  Q('Un triangle isocèle a un angle au sommet de 40°. Chaque angle de la base ?', ['70°', '140°', '40°'], '(180 − 40) ÷ 2.'),
  Q('La somme des angles d’un triangle est…', ['180°', '360°', '270°'], 'Toujours.'),
] },

{ id: 'litteral', e: '🔤', t: 'Le calcul littéral', mat: 'Maths', cl: '5e', levels: [
  LVL('🔤', 'Des lettres en maths', 'À quoi ça sert ?', [
    ['🔤', 'Une lettre = un nombre', 'En maths, une lettre comme <b>x</b> remplace un nombre qu’on ne connaît pas encore, ou qui peut changer.', 'x = un nombre mystère.', 'mystery box'],
    ['🧾', 'Une formule', 'Le périmètre d’un carré de côté c : <b>P = 4 × c</b>. La formule marche pour tous les carrés !', 'Une formule pour tous.', 'formula notebook'],
    ['✖️', 'On peut enlever le ×', 'On écrit <b>4c</b> au lieu de 4 × c, et <b>ab</b> au lieu de a × b.', '4c = 4 × c.', 'pencil'],
  ], [
    Q('« 3a » veut dire…', ['3 × a', '3 + a', '30 + a'], 'Le × est caché.'),
    Q('La formule du périmètre d’un carré de côté c ?', ['4c', 'c + 4', 'c × c'], '4 côtés égaux.'),
    Q('Dans une formule, une lettre remplace…', ['un nombre', 'un mot', 'une figure'], 'Un nombre qui peut changer.'),
    Q('Écris plus simplement 5 × x :', ['5x', 'x5', '5 + x'], 'Le nombre devant.'),
  ]),
  LVL('🧮', 'Calculer une expression', 'Remplacer la lettre', [
    ['🧮', 'Remplacer', 'Pour calculer 3x + 2 quand x = 4 : on remplace → 3 × 4 + 2 = 12 + 2 = <b>14</b>.', 'Remplace, puis calcule.', 'calculator'],
    ['⚠️', 'Les priorités', 'On respecte les priorités : d’abord ×, puis +.', '× avant +.', 'warning'],
    ['🔁', 'Différentes valeurs', 'Le résultat change quand la valeur de x change : c’est pour ça qu’on l’appelle une variable.', 'x varie.', 'dial'],
  ], [
    Q('Calcule 2x + 1 pour x = 5.', ['11', '12', '7'], '2 × 5 + 1.'),
    Q('Calcule 4a − 3 pour a = 2.', ['5', '1', '8'], '4 × 2 − 3.'),
    Q('Calcule x × x pour x = 6.', ['36', '12', '66'], '6 × 6.'),
    Q('Périmètre d’un carré P = 4c pour c = 7 cm ?', ['28 cm', '11 cm', '47 cm'], '4 × 7.'),
  ]),
  LVL('🧹', 'Simplifier et tester', 'Réduire, tester une égalité', [
    ['🧹', 'Réduire', 'On additionne les termes de même lettre : 3x + 2x = <b>5x</b> (3 pommes + 2 pommes = 5 pommes).', 'Même lettre, on additionne.', 'apples'],
    ['🚫', 'Pas mélanger', '3x + 2 ne se simplifie pas : on ne peut pas ajouter des x et des nombres seuls.', 'x et nombres : séparés.', 'separate boxes'],
    ['✅', 'Tester une égalité', '2x + 3 = 11 est-il vrai pour x = 4 ? 2 × 4 + 3 = 11 → <b>oui</b>.', 'On remplace et on compare.', 'check list'],
  ], [
    Q('Réduis 4x + 3x.', ['7x', '12x', '7'], '4 + 3 = 7.'),
    Q('Réduis 5a − 2a.', ['3a', '7a', '3'], '5 − 2 = 3.'),
    Q('L’égalité 3x = 12 est vraie pour…', ['x = 4', 'x = 9', 'x = 36'], '3 × 4 = 12.'),
    Q('Peut-on réduire 6x + 4 ?', ['non', 'oui, 10x', 'oui, 10'], 'x et nombre seul ne se mélangent pas.'),
  ]),
], final: [
  Q('Calcule 5x − 4 pour x = 3.', ['11', '19', '1'], '15 − 4.'),
  Q('Réduis 2y + 6y.', ['8y', '12y', '8'], '2 + 6.'),
  Q('« 7b » veut dire…', ['7 × b', '7 + b', '70 + b'], 'Le × caché.'),
  Q('x + 5 = 9 est vrai pour…', ['x = 4', 'x = 14', 'x = 5'], '4 + 5 = 9.'),
  Q('Aire d’un rectangle A = L × l pour L = 6 et l = 4 ?', ['24', '10', '20'], '6 × 4.'),
  Q('Réduis 9x − x.', ['8x', '9', '8'], 'x = 1x : 9 − 1 = 8.'),
] },

{ id: 'stats', e: '📊', t: 'Moyenne et statistiques', mat: 'Maths', cl: '5e', levels: [
  LVL('📊', 'Lire des données', 'Tableaux et diagrammes', [
    ['📊', 'Le diagramme en bâtons', 'Chaque bâton montre un <b>effectif</b> : combien de fois une valeur apparaît. Plus le bâton est haut, plus il y en a.', 'Hauteur = effectif.', 'bar chart'],
    ['🥧', 'Le diagramme circulaire', 'Un camembert montre la part de chaque catégorie dans le total.', 'Une part du gâteau.', 'pie chart'],
    ['🔢', 'L’effectif total', 'C’est le nombre total de données : on additionne tous les effectifs.', 'On additionne tout.', 'counting'],
  ], [
    Q('Dans une classe : 12 filles, 13 garçons. L’effectif total ?', ['25', '12', '13'], '12 + 13.'),
    Q('Dans un diagramme en bâtons, la hauteur montre…', ['l’effectif', 'la couleur', 'la date'], 'Combien de fois.'),
    Q('Pour montrer les parts d’un tout, on utilise souvent…', ['un diagramme circulaire', 'une frise', 'un tableau de conversion'], 'Le camembert.'),
    Q('Sondage : 8 aiment le foot, 5 le basket, 7 la danse. Le sport préféré ?', ['le foot', 'la danse', 'le basket'], 'Le plus grand effectif.'),
  ]),
  LVL('⚖️', 'La moyenne', 'Partager équitablement', [
    ['⚖️', 'Calculer une moyenne', 'On <b>additionne</b> toutes les valeurs, puis on <b>divise</b> par le nombre de valeurs. Notes 12, 14, 16 → 42 ÷ 3 = <b>14</b>.', 'Additionner, puis diviser.', 'school report'],
    ['🍬', 'L’idée', 'La moyenne, c’est ce que chacun aurait si on partageait tout de façon égale.', 'Un partage égal.', 'sharing sweets'],
    ['🎯', 'Vérifier', 'La moyenne est toujours entre la plus petite et la plus grande valeur.', 'Entre le min et le max.', 'target'],
  ], [
    Q('Moyenne de 10, 12 et 14 ?', ['12', '36', '14'], '36 ÷ 3.'),
    Q('Moyenne de 8 et 16 ?', ['12', '24', '8'], '24 ÷ 2.'),
    Q('Notes 15, 9, 12 : la moyenne ?', ['12', '36', '15'], '36 ÷ 3.'),
    Q('La moyenne de 5, 7 et 30 peut-elle valoir 40 ?', ['non', 'oui'], 'Elle doit être entre 5 et 30.'),
  ]),
  LVL('📏', 'Étendue et fréquence', 'Aller plus loin', [
    ['📏', 'L’étendue', 'L’<b>étendue</b> = plus grande valeur − plus petite valeur. Notes de 6 à 18 → étendue 12.', 'Max − min.', 'ruler range'],
    ['💯', 'La fréquence', 'La <b>fréquence</b> = effectif ÷ effectif total. 5 élèves sur 20 → 5/20 = 0,25 = 25 %.', 'Une part du total.', 'percentage'],
    ['🧠', 'Interpréter', 'Une grande étendue montre des résultats très différents ; une petite étendue, des résultats proches.', 'Étendue = écart.', 'thinking'],
  ], [
    Q('Températures de 4 °C à 19 °C : l’étendue ?', ['15 °C', '23 °C', '11,5 °C'], '19 − 4.'),
    Q('6 élèves sur 30 ont un chat. La fréquence ?', ['20 %', '6 %', '30 %'], '6 ÷ 30 = 0,2.'),
    Q('L’étendue se calcule avec…', ['max − min', 'max + min', 'total ÷ nombre'], 'Max − min.'),
    TRI('Moyenne ou étendue ?', ['Moyenne', 'Étendue'], [['additionner puis diviser', 0], ['la plus grande moins la plus petite', 1], ['partage égal', 0], ['l’écart des valeurs', 1]], 'Deux outils différents.'),
  ]),
], final: [
  Q('Moyenne de 9, 11, 13 et 15 ?', ['12', '48', '11'], '48 ÷ 4.'),
  Q('Étendue de 3, 8, 12, 20 ?', ['17', '23', '43'], '20 − 3.'),
  Q('10 élèves sur 25 font du foot. Fréquence ?', ['40 %', '10 %', '25 %'], '10 ÷ 25 = 0,4.'),
  Q('La moyenne de 14 et 18 ?', ['16', '32', '14'], '32 ÷ 2.'),
  Q('Effectif total si 4 + 6 + 10 ?', ['20', '10', '240'], 'On additionne.'),
  Q('Pour calculer une moyenne, on…', ['additionne puis divise', 'soustrait', 'multiplie tout'], 'Additionner, diviser.'),
] },
])(BIBH))
