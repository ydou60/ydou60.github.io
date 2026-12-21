// Izi School : bibliothèque — CE2 et CM1
BIB_RAW.push(...(({ Q, TRI, PAIR, ORD, LVL }) => [
// ═════════════ CE2 ═════════════
{ id: 'ce2-present', e: '⏰', t: 'Conjuguer au présent', mat: 'Français', cl: 'CE2', levels: [
  LVL('🟢', 'Les verbes en -er', 'Chanter, jouer, danser', [
    ['🟢', 'Les terminaisons', 'je chant<b>e</b>, tu chant<b>es</b>, il chant<b>e</b>, nous chant<b>ons</b>, vous chant<b>ez</b>, ils chant<b>ent</b>.', 'e, es, e, ons, ez, ent', 'kids singing'],
    ['👂', 'Les lettres muettes', 'On n’entend pas le <b>s</b> de « tu chantes » ni le <b>nt</b> de « ils chantent », mais on les écrit !', 'Elles sont muettes.', 'quiet finger'],
    ['🔎', 'Le sujet', 'Pour bien écrire le verbe, on cherche <b>qui</b> fait l’action.', 'Qui fait l’action ?', 'magnifying glass'],
  ], [
    Q('Tu (jouer) dehors.', ['joues', 'joue', 'jouent'], 'Tu → es.'),
    Q('Nous (danser).', ['dansons', 'dansez', 'danse'], 'Nous → ons.'),
    Q('Les enfants (rigoler).', ['rigolent', 'rigole', 'rigoles'], 'Ils → ent.'),
    PAIR('Relie le pronom à la terminaison.', [['je', '-e'], ['vous', '-ez'], ['ils', '-ent']], 'Les terminaisons en -er.'),
  ]),
  LVL('⭐', 'Être et avoir', 'Les deux verbes les plus utiles', [
    ['⭐', 'Être', 'je <b>suis</b>, tu <b>es</b>, il <b>est</b>, nous <b>sommes</b>, vous <b>êtes</b>, ils <b>sont</b>.', 'Suis, es, est, sommes, êtes, sont.', 'proud kid'],
    ['🎒', 'Avoir', 'j’<b>ai</b>, tu <b>as</b>, il <b>a</b>, nous <b>avons</b>, vous <b>avez</b>, ils <b>ont</b>.', 'Ai, as, a, avons, avez, ont.', 'backpack'],
    ['⚠️', 'Ne pas confondre', 'Ils <b>sont</b> (être) contents. Ils <b>ont</b> (avoir) un chien.', 'Sont / ont.', 'dog family'],
  ], [
    Q('Nous (être) en vacances.', ['sommes', 'avons', 'sont'], 'Être : nous sommes.'),
    Q('Tu (avoir) un vélo.', ['as', 'a', 'es'], 'Avoir : tu as.'),
    Q('Ils … un chat. (avoir)', ['ont', 'sont', 'on'], 'Avoir : ils ont.'),
    Q('Vous (être) gentils.', ['êtes', 'avez', 'étez'], 'Être : vous êtes.'),
  ]),
  LVL('🚶', 'Aller, faire, dire, venir', 'Les verbes irréguliers', [
    ['🚶', 'Aller', 'je <b>vais</b>, tu <b>vas</b>, il <b>va</b>, nous <b>allons</b>, vous <b>allez</b>, ils <b>vont</b>.', 'Vais, vas, va.', 'kid walking'],
    ['🛠️', 'Faire', 'je <b>fais</b>, tu <b>fais</b>, il <b>fait</b>, nous <b>faisons</b>, vous <b>faites</b>, ils <b>font</b>.', 'Vous faites.', 'kid building'],
    ['🗣️', 'Dire et venir', 'Dire : vous <b>dites</b>, ils <b>disent</b>. Venir : je <b>viens</b>, ils <b>viennent</b>.', 'Vous dites, ils viennent.', 'kids talking'],
  ], [
    Q('Ils (aller) à l’école.', ['vont', 'allent', 'vas'], 'Aller : ils vont.'),
    Q('Vous (faire) un gâteau.', ['faites', 'faisez', 'font'], 'Faire : vous faites.'),
    Q('Je (venir) demain.', ['viens', 'vient', 'venis'], 'Venir : je viens.'),
    Q('Vous (dire) bonjour.', ['dites', 'disez', 'dit'], 'Dire : vous dites.'),
  ]),
], final: [
  Q('Je (manger) une glace.', ['mange', 'manges', 'mangent'], 'Je → e.'),
  Q('Elle (avoir) les yeux bleus.', ['a', 'à', 'as'], 'Avoir : elle a.'),
  Q('Nous (aller) au parc.', ['allons', 'vont', 'allez'], 'Nous allons.'),
  Q('Ils (être) fatigués.', ['sont', 'ont', 'son'], 'Être : ils sont.'),
  Q('Tu (faire) du judo.', ['fais', 'fait', 'faites'], 'Tu fais.'),
  Q('Mes amis (parler) fort.', ['parlent', 'parle', 'parles'], 'Ils → ent.'),
] },

{ id: 'ce2-mots', e: '📚', t: 'Les mots : synonymes, contraires, familles', mat: 'Français', cl: 'CE2', levels: [
  LVL('🔁', 'Les synonymes', 'Des mots qui veulent dire pareil', [
    ['🔁', 'Synonymes', 'Des <b>synonymes</b> veulent dire presque la même chose : <b>content</b> et <b>joyeux</b>, <b>maison</b> et <b>logement</b>.', 'Même sens.', 'happy kids'],
    ['✍️', 'Pour éviter de répéter', 'Au lieu d’écrire trois fois « dire », on peut écrire <b>répondre</b>, <b>crier</b>, <b>murmurer</b>.', 'Varier ses mots.', 'writing notebook'],
    ['📖', 'Le dictionnaire', 'Le dictionnaire donne le sens des mots et parfois leurs synonymes.', 'Un trésor de mots.', 'dictionary'],
  ], [
    Q('Un synonyme de « rapide » ?', ['vite', 'lent', 'grand'], 'Même sens.'),
    Q('Un synonyme de « peur » ?', ['frayeur', 'joie', 'courage'], 'Même sens.'),
    PAIR('Relie les synonymes.', [['beau', 'joli'], ['triste', 'malheureux'], ['commencer', 'débuter']], 'Même sens.'),
    Q('Des synonymes sont des mots…', ['de même sens', 'de sens contraire', 'de la même famille'], 'Même sens.'),
  ]),
  LVL('↔️', 'Les contraires', 'Des mots opposés', [
    ['↔️', 'Contraires', 'Les <b>contraires</b> (antonymes) ont un sens opposé : <b>grand / petit</b>, <b>chaud / froid</b>.', 'Sens opposé.', 'hot cold'],
    ['➕', 'Avec un préfixe', 'On peut fabriquer un contraire avec <b>in-</b>, <b>im-</b>, <b>dé-</b> : possible → <b>im</b>possible, faire → <b>dé</b>faire.', 'im-, in-, dé-.', 'puzzle'],
    ['🎭', 'Pour comparer', 'Les contraires aident à décrire : « Le géant était grand, la souris était petite. »', 'Opposer.', 'giant mouse'],
  ], [
    Q('Le contraire de « lourd » ?', ['léger', 'gros', 'fort'], 'Lourd / léger.'),
    Q('Le contraire de « possible » ?', ['impossible', 'inpossible', 'dépossible'], 'Im- devant p.'),
    PAIR('Relie les contraires.', [['ouvrir', 'fermer'], ['jour', 'nuit'], ['monter', 'descendre']], 'Sens opposé.'),
    Q('Le contraire de « coller » avec un préfixe ?', ['décoller', 'incoller', 'recoller'], 'Dé-.'),
  ]),
  LVL('🌳', 'Les familles de mots', 'Des mots cousins', [
    ['🌳', 'Une famille', 'Les mots d’une même <b>famille</b> ont le même <b>radical</b> : <b>dent</b>, <b>dent</b>iste, <b>dent</b>ifrice.', 'Même racine.', 'tooth brush'],
    ['🔍', 'Pour bien écrire', 'La famille aide l’orthographe : <b>gran<u>d</u></b> → gran<b>d</b>ir (on entend le d).', 'Le cousin donne la lettre muette.', 'growing plant'],
    ['🧩', 'Ajouter des morceaux', 'jardin → jardin<b>ier</b>, jardin<b>age</b>, jardin<b>et</b>.', 'Suffixes.', 'garden'],
  ], [
    Q('Quel mot est de la famille de « terre » ?', ['terrain', 'tête', 'tirer'], 'Même radical.'),
    Q('Grâce à « grandir », on sait que « grand » finit par…', ['d', 't', 's'], 'On entend le d.'),
    Q('Lequel n’est pas de la famille de « fleur » ?', ['flûte', 'fleuriste', 'fleurir'], 'Flûte n’a pas le radical fleur.'),
    Q('Le métier de celui qui travaille au jardin ?', ['jardinier', 'jardinage', 'jardinet'], 'Jardin + ier.'),
  ]),
], final: [
  Q('Un synonyme de « gentil » ?', ['aimable', 'méchant', 'petit'], 'Même sens.'),
  Q('Le contraire de « propre » ?', ['sale', 'net', 'joli'], 'Opposé.'),
  Q('Grâce à « chanteur », « chant » finit par…', ['t', 'd', 's'], 'On entend le t.'),
  Q('Le contraire de « visible » ?', ['invisible', 'imvisible', 'dévisible'], 'In-.'),
  Q('Dentiste, dentifrice et dent sont…', ['de la même famille', 'synonymes', 'contraires'], 'Même radical.'),
  Q('Un synonyme de « parler doucement » ?', ['murmurer', 'hurler', 'chanter'], 'Murmurer.'),
] },

{ id: 'ce2-grandsnombres', e: '🔢', t: 'Les nombres jusqu’à 10 000', mat: 'Maths', cl: 'CE2', levels: [
  LVL('🔢', 'Lire et écrire', 'Milliers, centaines, dizaines, unités', [
    ['🔢', 'Les rangs', 'Dans <b>3 482</b> : 3 milliers, 4 centaines, 8 dizaines, 2 unités.', 'M, C, D, U.', 'number blocks'],
    ['🗣️', 'Lire', '3 482 se lit « trois mille quatre cent quatre-vingt-deux ».', 'Mille ne prend jamais de s.', 'reading numbers'],
    ['␣', 'L’espace', 'On laisse un petit espace entre les milliers et les centaines : 3 482.', 'Un espace tous les 3 chiffres.', 'spacing'],
  ], [
    Q('Dans 5 619, le chiffre des centaines est…', ['6', '5', '1'], 'M=5, C=6, D=1, U=9.'),
    Q('2 milliers, 3 centaines, 0 dizaine, 7 unités = ?', ['2 307', '237', '2 370'], 'Il y a 0 dizaine.'),
    Q('Comment s’écrit « mille deux cents » ?', ['1 200', '1 020', '12 000'], '1 millier et 2 centaines.'),
    Q('Dans 7 045, combien de centaines ?', ['0', '7', '4'], 'Le 0 est aux centaines.'),
  ]),
  LVL('⚖️', 'Comparer et ranger', '< et >', [
    ['📏', 'Compter les chiffres', 'Le nombre qui a le plus de chiffres est le plus grand : 1 000 &gt; 999.', 'Plus de chiffres = plus grand.', 'big number'],
    ['🔍', 'Même nombre de chiffres', 'On compare de gauche à droite : 4 512 &gt; 4 498 car 5 &gt; 4 aux centaines.', 'De gauche à droite.', 'magnifying glass'],
    ['🎯', 'Encadrer', '2 456 est entre 2 400 et 2 500.', 'Entre deux centaines.', 'target'],
  ], [
    Q('Quel est le plus grand ?', ['3 102', '3 021', '3 012'], 'Compare les centaines.'),
    ORD('Range du plus petit au plus grand.', ['899', '1 009', '1 090', '1 900'], 'Regarde les rangs.'),
    Q('5 732 est entre…', ['5 700 et 5 800', '5 600 et 5 700', '5 000 et 5 100'], '7 centaines.'),
    Q('Quel signe : 6 001 … 5 999 ?', ['>', '<', '='], '6 milliers > 5 milliers.'),
  ]),
  LVL('➕', 'Additions et soustractions posées', 'Les retenues', [
    ['➕', 'Poser l’addition', 'On aligne les unités sous les unités, puis on calcule de <b>droite à gauche</b>.', 'On commence par les unités.', 'math notebook'],
    ['🎒', 'La retenue', '8 + 5 = 13 : j’écris 3 et je <b>retiens 1</b> dans la colonne suivante.', 'Je pose, je retiens.', 'carry'],
    ['➖', 'Soustraire', 'Pour 52 − 18 : 2 − 8 impossible, on prend une dizaine : 12 − 8 = 4, puis 4 − 1 = 3 → 34.', 'On emprunte une dizaine.', 'subtraction'],
  ], [
    Q('348 + 125 = ?', ['473', '463', '573'], '8 + 5 = 13, retenue.'),
    Q('600 − 250 = ?', ['350', '450', '250'], '600 − 250.'),
    Q('1 999 + 1 = ?', ['2 000', '1 910', '19 991'], 'Toutes les retenues !'),
    Q('84 − 29 = ?', ['55', '65', '45'], '84 − 29.'),
  ]),
], final: [
  Q('Dans 8 254, le chiffre des milliers ?', ['8', '2', '4'], 'À gauche.'),
  Q('Quel est le plus petit ?', ['2 099', '2 909', '2 990'], '0 centaine.'),
  Q('Mille cinq ?', ['1 005', '1 500', '15'], '1 millier, 5 unités.'),
  Q('256 + 144 = ?', ['400', '390', '300'], '6 + 4 = 10.'),
  Q('1 000 − 1 = ?', ['999', '900', '990'], 'Juste avant mille.'),
  Q('4 dizaines de centaines = ?', ['4 000', '40', '400'], '40 centaines = 4 000.'),
] },

{ id: 'ce2-mesures', e: '📏', t: 'Longueurs, masses et contenances', mat: 'Maths', cl: 'CE2', levels: [
  LVL('📏', 'Les longueurs', 'km, m, cm, mm', [
    ['📏', 'Les unités', '<b>1 m = 100 cm</b>. <b>1 cm = 10 mm</b>. <b>1 km = 1 000 m</b>.', 'km > m > cm > mm.', 'tape measure'],
    ['🚗', 'Choisir l’unité', 'Une route se mesure en <b>km</b>, une table en <b>m</b> ou <b>cm</b>, une fourmi en <b>mm</b>.', 'Grand → km, petit → mm.', 'road'],
    ['🔁', 'Convertir', '2 m = 200 cm. 3 km = 3 000 m.', '× 100, × 1 000.', 'ruler'],
  ], [
    Q('1 m = ? cm', ['100', '10', '1 000'], '100 cm.'),
    Q('Quelle unité pour la distance Paris–Lyon ?', ['km', 'cm', 'mm'], 'Très grande distance.'),
    Q('4 m = ? cm', ['400', '40', '4 000'], '4 × 100.'),
    PAIR('Relie l’objet à la bonne unité.', [['une fourmi', 'mm'], ['une porte', 'm'], ['un voyage', 'km']], 'Petit, moyen, grand.'),
  ]),
  LVL('⚖️', 'Les masses', 'kg et g', [
    ['⚖️', 'Grammes et kilos', '<b>1 kg = 1 000 g</b>. Un paquet de sucre pèse 1 kg.', '1 kg = 1 000 g.', 'sugar pack'],
    ['🍎', 'Petits objets', 'Une pomme pèse environ <b>150 g</b>. Une plume pèse quelques grammes.', 'Petit → g.', 'apple scale'],
    ['🧍', 'Gros objets', 'Un enfant pèse environ <b>30 kg</b>. Une voiture environ 1 000 kg = 1 tonne.', 'Gros → kg.', 'car'],
  ], [
    Q('1 kg = ? g', ['1 000', '100', '10'], '1 000 g.'),
    Q('Quelle masse pour une pomme ?', ['150 g', '150 kg', '15 kg'], 'Environ 150 g.'),
    Q('2 kg = ? g', ['2 000', '200', '20'], '2 × 1 000.'),
    Q('On pèse avec…', ['une balance', 'une règle', 'une montre'], 'La balance.'),
  ]),
  LVL('🥛', 'Les contenances', 'L et cL', [
    ['🥛', 'Le litre', 'On mesure les liquides en <b>litres</b> (L). Une bouteille d’eau contient souvent 1 L ou 1,5 L.', 'Liquides → L.', 'water bottle'],
    ['🥤', 'Le centilitre', '<b>1 L = 100 cL</b>. Une canette contient 33 cL.', '100 cL = 1 L.', 'soda can'],
    ['🛁', 'Grands récipients', 'Une baignoire contient environ 200 L.', 'Beaucoup de litres.', 'bathtub'],
  ], [
    Q('1 L = ? cL', ['100', '10', '1 000'], '100 cL.'),
    Q('Quelle contenance pour un verre ?', ['20 cL', '20 L', '200 L'], 'Un verre, c’est petit.'),
    Q('On mesure le lait en…', ['litres', 'kilos', 'mètres'], 'C’est un liquide.'),
    TRI('Longueur, masse ou contenance ?', ['Longueur', 'Masse', 'Contenance'], [['m', 0], ['kg', 1], ['L', 2], ['cm', 0]], 'Les unités.'),
  ]),
], final: [
  Q('3 km = ? m', ['3 000', '300', '30'], '× 1 000.'),
  Q('500 g + 500 g = ?', ['1 kg', '10 kg', '100 g'], '1 000 g.'),
  Q('2 L = ? cL', ['200', '20', '2 000'], '× 100.'),
  Q('Quelle unité pour la taille d’un crayon ?', ['cm', 'km', 'kg'], 'Petit objet.'),
  Q('Un éléphant pèse environ…', ['5 000 kg', '5 kg', '50 g'], 'Très lourd.'),
  Q('1 cm = ? mm', ['10', '100', '1'], '10 mm.'),
] },

{ id: 'ce2-plantes', e: '🌱', t: 'La vie des plantes', mat: 'SVT', cl: 'CE2', levels: [
  LVL('🌱', 'Les parties de la plante', 'Racines, tige, feuilles, fleurs', [
    ['🌱', 'Les racines', 'Les <b>racines</b> tiennent la plante dans le sol et <b>puisent l’eau</b>.', 'Racines = eau.', 'plant roots'],
    ['🌿', 'Tige et feuilles', 'La <b>tige</b> porte les feuilles. Les <b>feuilles</b> captent la lumière du soleil pour fabriquer la nourriture de la plante.', 'Feuilles = soleil.', 'green leaves'],
    ['🌸', 'Fleurs et fruits', 'La <b>fleur</b> devient un <b>fruit</b>, qui contient les <b>graines</b>.', 'Fleur → fruit → graines.', 'apple tree'],
  ], [
    Q('Quelle partie puise l’eau dans le sol ?', ['les racines', 'les feuilles', 'les fleurs'], 'Les racines.'),
    Q('La fleur devient…', ['un fruit', 'une racine', 'une tige'], 'Puis les graines.'),
    PAIR('Relie la partie à son rôle.', [['racines', 'puiser l’eau'], ['feuilles', 'capter la lumière'], ['fruit', 'protéger les graines']], 'Les rôles.'),
    Q('Les graines se trouvent dans…', ['le fruit', 'la racine', 'la tige'], 'Dans le fruit.'),
  ]),
  LVL('☀️', 'Les besoins des plantes', 'Eau, lumière, air', [
    ['💧', 'L’eau', 'Sans eau, une plante <b>fane</b> puis meurt.', 'Arroser.', 'watering can'],
    ['☀️', 'La lumière', 'Une plante dans le noir devient pâle et faible : elle a besoin de <b>lumière</b>.', 'Le soleil.', 'plant sunlight'],
    ['🌍', 'Les sels minéraux', 'Le sol apporte des <b>sels minéraux</b>, comme de la vitamine pour la plante.', 'Le sol nourrit.', 'garden soil'],
  ], [
    Q('Une plante privée d’eau…', ['fane', 'grandit plus vite', 'fleurit'], 'Elle a soif.'),
    Q('Une plante dans le noir devient…', ['pâle et faible', 'plus verte', 'plus grande et forte'], 'Elle a besoin de lumière.'),
    Q('De quoi une plante a-t-elle besoin ?', ['eau, lumière, air', 'chocolat', 'seulement de l’ombre'], 'Eau, lumière, air, sels minéraux.'),
    TRI('Utile ou pas pour la plante ?', ['Utile', 'Pas utile'], [['la lumière', 0], ['le noir complet', 1], ['l’eau', 0], ['le sel de cuisine', 1]], 'Le sel de cuisine abîme les plantes.'),
  ]),
  LVL('🌰', 'De la graine à la plante', 'La germination', [
    ['🌰', 'La graine', 'La <b>graine</b> contient une petite plante endormie et des réserves de nourriture.', 'Un bébé plante.', 'seeds'],
    ['🌱', 'La germination', 'Avec de l’eau et de la chaleur, la graine <b>germe</b> : une racine sort, puis une tige.', 'D’abord la racine.', 'germinating bean'],
    ['🌻', 'Le cycle', 'Graine → plante → fleur → fruit → graine : c’est un <b>cycle</b>.', 'Ça recommence.', 'sunflower'],
  ], [
    ORD('Remets dans l’ordre.', ['graine', 'germination', 'plante', 'fleur', 'fruit'], 'Le cycle de vie.'),
    Q('Pour germer, une graine a besoin…', ['d’eau et de chaleur', 'de froid', 'de sel'], 'Eau et chaleur.'),
    Q('Quand une graine germe, sort d’abord…', ['la racine', 'la fleur', 'le fruit'], 'La racine.'),
    Q('Que contient une graine ?', ['une petite plante et des réserves', 'de l’eau seulement', 'rien'], 'Un bébé plante.'),
  ]),
], final: [
  Q('Les feuilles captent…', ['la lumière', 'l’eau du sol', 'les graines'], 'La lumière.'),
  Q('La pomme contient…', ['des graines (pépins)', 'des racines', 'des feuilles'], 'Les pépins.'),
  Q('Germer, c’est…', ['quand la graine commence à pousser', 'quand la fleur fane', 'quand on coupe la plante'], 'La germination.'),
  Q('Les racines servent à…', ['puiser l’eau et tenir la plante', 'voir', 'faire des fleurs'], 'Eau et maintien.'),
  Q('Une plante a besoin de…', ['lumière', 'bruit', 'sucre'], 'Lumière.'),
  ORD('Le cycle :', ['graine', 'plante', 'fleur', 'fruit'], 'Et ça recommence.'),
] },

{ id: 'ce2-histoire', e: '⏳', t: 'Se repérer dans le temps', mat: 'Histoire-Géo', cl: 'CE2', levels: [
  LVL('📏', 'La frise chronologique', 'Ranger les événements', [
    ['📏', 'Une frise', 'Une <b>frise chronologique</b> range les événements du plus <b>ancien</b> (à gauche) au plus <b>récent</b> (à droite).', 'Ancien à gauche.', 'timeline'],
    ['📅', 'Siècle', 'Un <b>siècle</b> = <b>100 ans</b>. Nous vivons au <b>XXIe</b> siècle (21e).', '100 ans.', 'old clock'],
    ['🔢', 'Les chiffres romains', 'Pour les siècles, on utilise les chiffres romains : I (1), V (5), X (10). XXI = 21.', 'I, V, X.', 'roman numerals'],
  ], [
    Q('Un siècle dure…', ['100 ans', '10 ans', '1 000 ans'], '100 ans.'),
    Q('Sur une frise, le plus ancien est…', ['à gauche', 'à droite', 'au milieu'], 'À gauche.'),
    Q('XX en chiffres romains = ?', ['20', '11', '2'], 'X + X.'),
    Q('Au XXIe siècle, nous sommes au…', ['21e siècle', '12e siècle', '2e siècle'], 'XXI = 21.'),
  ]),
  LVL('🏛️', 'Les grandes périodes', 'De la Préhistoire à aujourd’hui', [
    ['🦣', 'Préhistoire et Antiquité', 'La <b>Préhistoire</b> : avant l’écriture. L’<b>Antiquité</b> : les Égyptiens, les Grecs, les Romains.', 'Avant / après l’écriture.', 'cave painting'],
    ['🏰', 'Moyen Âge', 'Le <b>Moyen Âge</b> : les châteaux forts, les chevaliers.', 'Châteaux.', 'medieval castle'],
    ['🏙️', 'Temps modernes et contemporains', 'Puis les <b>Temps modernes</b> (grands voyages, rois) et l’<b>époque contemporaine</b> (trains, voitures, Internet).', 'Jusqu’à aujourd’hui.', 'modern city'],
  ], [
    ORD('Remets les périodes dans l’ordre.', ['Préhistoire', 'Antiquité', 'Moyen Âge', 'Temps modernes', 'Époque contemporaine'], 'Les 5 grandes périodes.'),
    Q('Les chevaliers vivaient au…', ['Moyen Âge', 'Préhistoire', 'XXIe siècle'], 'Moyen Âge.'),
    Q('La Préhistoire se termine avec…', ['l’invention de l’écriture', 'Internet', 'les châteaux'], 'L’écriture.'),
    Q('Les Romains vivaient pendant…', ['l’Antiquité', 'le Moyen Âge', 'l’époque contemporaine'], 'L’Antiquité.'),
  ]),
  LVL('👴', 'Avant et aujourd’hui', 'Comment vivaient nos grands-parents', [
    ['📺', 'Les objets changent', 'Les grands-parents n’avaient pas de téléphone portable. On écrivait des lettres et on regardait la télé en noir et blanc.', 'Objets d’hier.', 'old television'],
    ['🚂', 'Les transports', 'Avant les voitures, on voyageait à <b>cheval</b>, en calèche, puis en <b>train à vapeur</b>.', 'Cheval, puis train.', 'steam train'],
    ['📸', 'Les traces du passé', 'Photos, objets, monuments, récits des anciens : ce sont des <b>traces</b> qui racontent le passé.', 'Les traces.', 'old photos'],
  ], [
    Q('Avant les voitures, on voyageait…', ['à cheval', 'en avion', 'en trottinette électrique'], 'À cheval.'),
    TRI('Objet d’hier ou d’aujourd’hui ?', ['Hier', 'Aujourd’hui'], [['lampe à pétrole', 0], ['smartphone', 1], ['plume et encre', 0], ['tablette', 1]], 'Les objets changent.'),
    Q('Une vieille photo est…', ['une trace du passé', 'un siècle', 'une frise'], 'Une trace.'),
    Q('Qui peut raconter le passé de la famille ?', ['les grands-parents', 'un bébé', 'personne'], 'Les anciens.'),
  ]),
], final: [
  Q('Un siècle = ?', ['100 ans', '50 ans', '1 000 ans'], '100.'),
  Q('Le Moyen Âge vient après…', ['l’Antiquité', 'l’époque contemporaine', 'les Temps modernes'], 'Antiquité, puis Moyen Âge.'),
  Q('X en chiffres romains = ?', ['10', '5', '1'], 'X = 10.'),
  Q('Internet appartient à…', ['l’époque contemporaine', 'au Moyen Âge', 'la Préhistoire'], 'Aujourd’hui.'),
  Q('Sur une frise, le plus récent est…', ['à droite', 'à gauche'], 'À droite.'),
  Q('Une trace du passé peut être…', ['un monument', 'un rêve', 'un nuage'], 'Un monument.'),
] },

{ id: 'ce2-matiere', e: '🧊', t: 'L’eau sous toutes ses formes', mat: 'Physique-Chimie', cl: 'CE2', levels: [
  LVL('🧊', 'Solide, liquide, gaz', 'Les états de l’eau', [
    ['🧊', 'Solide', 'La <b>glace</b> et la <b>neige</b> sont de l’eau solide : on peut les tenir.', 'Glace = solide.', 'ice cubes'],
    ['💧', 'Liquide', 'L’eau <b>liquide</b> coule et prend la forme du verre.', 'Elle coule.', 'pouring water'],
    ['💨', 'Gaz', 'La <b>vapeur d’eau</b> est invisible, comme l’air.', 'Vapeur = gaz.', 'steam kettle'],
  ], [
    Q('La neige, c’est de l’eau…', ['solide', 'liquide', 'gazeuse'], 'Solide.'),
    Q('La vapeur d’eau est…', ['un gaz', 'un solide', 'un liquide'], 'Un gaz.'),
    TRI('Quel état ?', ['Solide', 'Liquide', 'Gaz'], [['glaçon', 0], ['pluie', 1], ['vapeur', 2], ['grêle', 0]], 'Les 3 états.'),
    Q('L’eau liquide prend la forme…', ['du récipient', 'd’un cube', 'd’une boule'], 'Du verre.'),
  ]),
  LVL('🔥', 'Changer d’état', 'Fondre, geler, bouillir', [
    ['🔥', 'Fondre', 'Quand on chauffe la glace, elle <b>fond</b> : elle devient liquide.', 'Chaud → fond.', 'melting ice cream'],
    ['❄️', 'Geler', 'Quand on refroidit l’eau sous <b>0 °C</b>, elle <b>gèle</b>.', 'Froid → gèle.', 'frozen pond'],
    ['♨️', 'Bouillir', 'À <b>100 °C</b>, l’eau <b>bout</b> et se transforme en vapeur.', '100 °C.', 'boiling water'],
  ], [
    Q('L’eau gèle à…', ['0 °C', '100 °C', '50 °C'], '0 °C.'),
    Q('Un glaçon au soleil…', ['fond', 'gèle', 'grandit'], 'La chaleur le fait fondre.'),
    Q('L’eau bout à…', ['100 °C', '0 °C', '20 °C'], '100 °C.'),
    PAIR('Relie.', [['chauffer la glace', 'elle fond'], ['refroidir l’eau', 'elle gèle'], ['faire bouillir l’eau', 'vapeur']], 'Les changements d’état.'),
  ]),
  LVL('🌧️', 'Le cycle de l’eau', 'Le grand voyage de l’eau', [
    ['☀️', 'L’évaporation', 'Le soleil chauffe la mer : l’eau devient <b>vapeur</b> et monte dans le ciel.', 'La mer s’évapore.', 'sea sun'],
    ['☁️', 'Les nuages', 'En haut, il fait froid : la vapeur devient de petites gouttes qui forment des <b>nuages</b>.', 'Gouttes = nuages.', 'clouds'],
    ['🌧️', 'La pluie', 'Les gouttes grossissent et tombent : c’est la <b>pluie</b>. L’eau retourne aux rivières puis à la mer.', 'Et ça recommence.', 'rain river'],
  ], [
    ORD('Remets le cycle dans l’ordre.', ['la mer s’évapore', 'les nuages se forment', 'il pleut', 'les rivières vont à la mer'], 'Le cycle de l’eau.'),
    Q('Les nuages sont faits de…', ['petites gouttes d’eau', 'coton', 'fumée'], 'Des gouttelettes.'),
    Q('Qui fait évaporer l’eau de la mer ?', ['le soleil', 'la lune', 'le vent seulement'], 'La chaleur du soleil.'),
    Q('La pluie retourne…', ['dans les rivières et la mer', 'dans le soleil', 'nulle part'], 'Le cycle continue.'),
  ]),
], final: [
  Q('Le glaçon est de l’eau…', ['solide', 'liquide', 'gazeuse'], 'Solide.'),
  Q('L’eau de la flaque disparaît au soleil : elle…', ['s’évapore', 'gèle', 'fond'], 'Elle devient vapeur.'),
  Q('À quelle température l’eau gèle-t-elle ?', ['0 °C', '100 °C', '37 °C'], '0 °C.'),
  Q('Les nuages donnent…', ['la pluie', 'le soleil', 'le vent'], 'La pluie.'),
  Q('Chauffer de la glace la fait…', ['fondre', 'geler', 'grossir'], 'Fondre.'),
  Q('La vapeur d’eau est…', ['invisible', 'bleue', 'solide'], 'Invisible.'),
] },

// ═════════════ CM1 ═════════════
{ id: 'cm1-imparfait-futur', e: '🕰️', t: 'L’imparfait et le futur', mat: 'Français', cl: 'CM1', levels: [
  LVL('🕰️', 'L’imparfait', 'Hier, autrefois', [
    ['🕰️', 'Quand ?', 'L’<b>imparfait</b> parle du passé : « Autrefois, je <b>jouais</b> aux billes. »', 'Autrefois, avant.', 'marbles'],
    ['✍️', 'Les terminaisons', '<b>-ais, -ais, -ait, -ions, -iez, -aient</b> pour tous les verbes.', 'ais, ais, ait, ions, iez, aient.', 'notebook'],
    ['⭐', 'Être', 'j’<b>étais</b>, tu étais, il était, nous étions, vous étiez, ils étaient.', 'Être → ét-.', 'old photo'],
  ], [
    Q('Je (chanter) à l’imparfait :', ['chantais', 'chantait', 'chanterai'], 'Je → ais.'),
    Q('Ils (jouer) à l’imparfait :', ['jouaient', 'jouait', 'joueront'], 'Ils → aient.'),
    Q('Nous (être) à l’imparfait :', ['étions', 'sommes', 'étaient'], 'Être → étions.'),
    Q('« Il faisait beau » est à…', ['l’imparfait', 'au futur', 'au présent'], 'Faisait = imparfait.'),
  ]),
  LVL('🚀', 'Le futur', 'Demain, plus tard', [
    ['🚀', 'Quand ?', 'Le <b>futur</b> parle de ce qui se passera : « Demain, je <b>partirai</b>. »', 'Demain, plus tard.', 'rocket'],
    ['✍️', 'Les terminaisons', 'On garde l’infinitif et on ajoute <b>-ai, -as, -a, -ons, -ez, -ont</b> : je chanter<b>ai</b>.', 'Infinitif + ai.', 'notebook'],
    ['⭐', 'Les irréguliers', 'être → je <b>serai</b>, avoir → j’<b>aurai</b>, aller → j’<b>irai</b>, faire → je <b>ferai</b>.', 'Serai, aurai, irai, ferai.', 'stars'],
  ], [
    Q('Tu (jouer) au futur :', ['joueras', 'jouais', 'joues'], 'Tu → as.'),
    Q('Nous (aller) au futur :', ['irons', 'allerons', 'allons'], 'Aller → ir-.'),
    Q('Elle (être) au futur :', ['sera', 'était', 'est'], 'Être → ser-.'),
    Q('Ils (finir) au futur :', ['finiront', 'finissaient', 'finissent'], 'Ils → ont.'),
  ]),
  LVL('🎯', 'Choisir le bon temps', 'Passé, présent, futur', [
    ['📅', 'Les indices', '<b>Hier, autrefois</b> → passé. <b>Maintenant</b> → présent. <b>Demain, bientôt</b> → futur.', 'Les mots indices.', 'calendar'],
    ['🔍', 'Reconnaître', 'Le futur a un <b>r</b> avant la terminaison : je chante<b>r</b>ai. L’imparfait a <b>ai/i</b> : je chant<b>ai</b>s.', 'R = futur.', 'magnifying glass'],
    ['⚠️', 'Le piège', 'je chanterai (futur) ≠ je chantais (imparfait).', 'Écoute bien !', 'warning'],
  ], [
    TRI('Imparfait ou futur ?', ['Imparfait', 'Futur'], [['je mangeais', 0], ['je mangerai', 1], ['nous lisions', 0], ['nous lirons', 1]], 'Le r du futur.'),
    Q('« Demain, nous (visiter) le musée. »', ['visiterons', 'visitions', 'visitons'], 'Demain → futur.'),
    Q('« Autrefois, les gens (marcher) beaucoup. »', ['marchaient', 'marcheront', 'marchent'], 'Autrefois → imparfait.'),
    Q('« Je chanterai » est au…', ['futur', 'imparfait', 'présent'], 'Le r.'),
  ]),
], final: [
  Q('Vous (avoir) à l’imparfait :', ['aviez', 'aurez', 'avez'], 'Imparfait : iez.'),
  Q('Je (faire) au futur :', ['ferai', 'faisais', 'fais'], 'Faire → fer-.'),
  Q('« Hier, il (pleuvoir). »', ['pleuvait', 'pleuvra', 'pleut'], 'Hier → imparfait.'),
  Q('Ils (être) au futur :', ['seront', 'étaient', 'sont'], 'Être → ser-.'),
  Q('Tu (finir) à l’imparfait :', ['finissais', 'finiras', 'finis'], 'Finiss- + ais.'),
  Q('Quel mot annonce le futur ?', ['bientôt', 'autrefois', 'hier'], 'Bientôt.'),
] },

{ id: 'cm1-fractions', e: '🍰', t: 'Les fractions simples', mat: 'Maths', cl: 'CM1', levels: [
  LVL('🍰', 'Partager', 'Moitié, tiers, quart', [
    ['🍰', 'La moitié', 'Couper en <b>2 parts égales</b> : chaque part est <b>une moitié</b>, on écrit <b>1/2</b>.', '1/2 = la moitié.', 'cake half'],
    ['🍕', 'Le quart', 'Couper en <b>4 parts égales</b> : chaque part est <b>un quart</b>, 1/4.', '1/4 = un quart.', 'pizza quarters'],
    ['🔢', 'Haut et bas', 'En bas, le <b>nombre de parts</b>. En haut, le <b>nombre de parts prises</b>.', 'Bas = parts, haut = prises.', 'chocolate bar'],
  ], [
    Q('La moitié s’écrit…', ['1/2', '2/1', '1/4'], '1 part sur 2.'),
    Q('Une pizza en 4, j’en mange 3 : j’ai mangé…', ['3/4', '4/3', '1/4'], '3 parts sur 4.'),
    Q('Un tiers s’écrit…', ['1/3', '3/1', '1/30'], '1 part sur 3.'),
    PAIR('Relie.', [['1/2', 'un demi'], ['1/4', 'un quart'], ['1/3', 'un tiers']], 'Lire une fraction.'),
  ]),
  LVL('🔍', 'Comparer', 'Plus ou moins qu’un entier', [
    ['🟰', '1 entier', '2/2 = 1, 4/4 = 1 : toutes les parts = une unité entière.', 'Haut = bas → 1.', 'whole pizza'],
    ['⬆️', 'Plus grand que 1', '5/4 : on a pris plus que 4 quarts → plus d’une pizza !', 'Haut > bas → plus que 1.', 'two pizzas'],
    ['⚖️', 'Même dénominateur', '3/5 > 2/5 : même taille de parts, on en prend plus.', 'Compare les hauts.', 'scale'],
  ], [
    Q('6/6 = ?', ['1', '6', '0'], 'Toutes les parts.'),
    Q('Laquelle est plus grande que 1 ?', ['7/4', '3/4', '4/4'], '7 > 4.'),
    Q('Laquelle est la plus grande ?', ['5/8', '3/8', '1/8'], 'Même bas.'),
    TRI('Plus petit ou plus grand que 1 ?', ['< 1', '> 1'], [['2/3', 0], ['5/2', 1], ['1/10', 0], ['9/4', 1]], 'Compare haut et bas.'),
  ]),
  LVL('✖️', 'Calculer', 'Une fraction d’un nombre', [
    ['➗', 'La moitié de…', 'La moitié de 20 = 20 ÷ 2 = <b>10</b>.', 'Diviser par 2.', 'sharing sweets'],
    ['🍬', 'Le quart de…', 'Le quart de 12 bonbons = 12 ÷ 4 = <b>3</b>.', 'Diviser par 4.', 'candies'],
    ['➕', 'Additionner', '1/5 + 2/5 = <b>3/5</b> : on garde le bas.', 'Même bas → on ajoute les hauts.', 'adding'],
  ], [
    Q('La moitié de 18 = ?', ['9', '36', '6'], '18 ÷ 2.'),
    Q('Le quart de 20 = ?', ['5', '4', '80'], '20 ÷ 4.'),
    Q('1/4 + 2/4 = ?', ['3/4', '3/8', '2/16'], 'On garde le bas.'),
    Q('Le tiers de 15 = ?', ['5', '3', '45'], '15 ÷ 3.'),
  ]),
], final: [
  Q('Un quart s’écrit…', ['1/4', '4/1', '1/2'], '1 sur 4.'),
  Q('3/3 = ?', ['1', '3', '9'], 'Entier.'),
  Q('La moitié de 50 = ?', ['25', '100', '5'], '50 ÷ 2.'),
  Q('2/7 + 4/7 = ?', ['6/7', '6/14', '8/7'], 'On garde le bas.'),
  Q('Laquelle est plus petite que 1 ?', ['3/5', '5/3', '5/5'], '3 < 5.'),
  Q('Le quart de 40 = ?', ['10', '4', '160'], '40 ÷ 4.'),
] },

{ id: 'cm1-multiplication', e: '✖️', t: 'La multiplication posée', mat: 'Maths', cl: 'CM1', levels: [
  LVL('🧠', 'Les tables', 'Les connaître par cœur', [
    ['🧠', 'Les tables de 6 à 9', '6 × 7 = <b>42</b>, 7 × 8 = <b>56</b>, 8 × 9 = <b>72</b>, 9 × 9 = <b>81</b>.', 'Les plus dures.', 'math chalkboard'],
    ['🖐️', 'Le truc de 9', '9 × 4 = 36 : le premier chiffre est 4 − 1 = 3, et 3 + 6 = 9.', 'Les chiffres font 9.', 'hands'],
    ['🔁', 'L’ordre', '7 × 6 = 6 × 7 : retenir l’un, c’est retenir l’autre.', 'Moitié moins à apprendre.', 'switch'],
  ], [
    Q('7 × 8 = ?', ['56', '54', '64'], 'Cinq, six, sept, huit : 56 = 7 × 8.'),
    Q('6 × 9 = ?', ['54', '56', '63'], '6 × 9 = 54.'),
    Q('8 × 8 = ?', ['64', '56', '72'], '8 × 8 = 64.'),
    Q('9 × 7 = ?', ['63', '72', '56'], '9 × 7 = 63.'),
  ]),
  LVL('🔟', 'Multiplier par 10, 100', 'Ajouter des zéros', [
    ['🔟', '× 10', 'Pour un nombre entier, × 10 : on ajoute un <b>0</b>. 34 × 10 = 340.', '× 10 = un zéro.', 'zero'],
    ['💯', '× 100', '× 100 : on ajoute deux zéros. 34 × 100 = 3 400.', '× 100 = deux zéros.', 'hundred'],
    ['🧮', '× 20, × 300', '6 × 20 = 6 × 2 × 10 = 120.', 'Multiplie puis ajoute les zéros.', 'calculator'],
  ], [
    Q('56 × 10 = ?', ['560', '5 600', '56'], 'Un zéro.'),
    Q('12 × 100 = ?', ['1 200', '120', '12 000'], 'Deux zéros.'),
    Q('4 × 30 = ?', ['120', '34', '12'], '4 × 3 = 12, puis 0.'),
    Q('25 × 1 000 = ?', ['25 000', '2 500', '250'], 'Trois zéros.'),
  ]),
  LVL('✍️', 'Poser la multiplication', 'Par un ou deux chiffres', [
    ['✍️', 'Par 1 chiffre', '124 × 3 : 4 × 3 = 12 (je pose 2, je retiens 1), 2 × 3 + 1 = 7, 1 × 3 = 3 → <b>372</b>.', 'Droite → gauche, avec retenues.', 'notebook math'],
    ['➕', 'Par 2 chiffres', '23 × 14 = 23 × 4 + 23 × 10 = 92 + 230 = <b>322</b>.', 'Deux lignes puis on additionne.', 'two lines'],
    ['✅', 'Vérifier', 'Ordre de grandeur : 23 × 14 ≈ 20 × 15 = 300. Le résultat 322 est cohérent.', 'Estimer pour vérifier.', 'check'],
  ], [
    Q('213 × 3 = ?', ['639', '619', '216'], '3 × 3, 1 × 3, 2 × 3.'),
    Q('45 × 2 = ?', ['90', '80', '47'], 'Le double de 45.'),
    Q('12 × 11 = ?', ['132', '121', '122'], '12 + 120.'),
    Q('Un cahier coûte 3 €. 24 cahiers coûtent…', ['72 €', '27 €', '62 €'], '24 × 3.'),
  ]),
], final: [
  Q('6 × 8 = ?', ['48', '42', '56'], 'Table de 6.'),
  Q('73 × 10 = ?', ['730', '7 300', '83'], 'Un zéro.'),
  Q('9 × 6 = ?', ['54', '63', '45'], 'Table de 9.'),
  Q('132 × 2 = ?', ['264', '134', '262'], 'Le double.'),
  Q('7 × 7 = ?', ['49', '42', '56'], '7 × 7.'),
  Q('15 × 20 = ?', ['300', '35', '150'], '15 × 2 = 30, puis 0.'),
] },

{ id: 'cm1-france', e: '🇫🇷', t: 'La France et ses paysages', mat: 'Histoire-Géo', cl: 'CM1', levels: [
  LVL('🗺️', 'La carte de France', 'Se repérer', [
    ['🗺️', 'L’Hexagone', 'La France métropolitaine a une forme à <b>6 côtés</b> : on l’appelle l’<b>Hexagone</b>.', 'Hexa = 6.', 'france map'],
    ['🏙️', 'La capitale', 'La capitale de la France est <b>Paris</b>. Autres grandes villes : Marseille, Lyon, Toulouse, Lille.', 'Paris = capitale.', 'eiffel tower'],
    ['🏝️', 'Les Outre-mer', 'La France a aussi des territoires loin : Guadeloupe, Martinique, Guyane, La Réunion, Mayotte…', 'Les DROM.', 'tropical island'],
  ], [
    Q('La capitale de la France ?', ['Paris', 'Lyon', 'Marseille'], 'Paris.'),
    Q('On appelle la France métropolitaine…', ['l’Hexagone', 'le Triangle', 'le Carré'], '6 côtés.'),
    Q('Laquelle est en Outre-mer ?', ['La Réunion', 'Lille', 'Bordeaux'], 'Dans l’océan Indien.'),
    Q('Marseille est au bord de…', ['la mer Méditerranée', 'la Manche', 'l’océan Pacifique'], 'Au sud.'),
  ]),
  LVL('⛰️', 'Le relief', 'Montagnes et plaines', [
    ['⛰️', 'Les montagnes', 'Les <b>Alpes</b> (avec le <b>Mont Blanc</b>, plus haut sommet), les <b>Pyrénées</b>, le Massif central, le Jura, les Vosges.', 'Mont Blanc ≈ 4 800 m.', 'mont blanc'],
    ['🌾', 'Les plaines', 'Une <b>plaine</b> est une grande étendue plate, idéale pour les cultures : le Bassin parisien.', 'Plat = plaine.', 'wheat plain'],
    ['🏔️', 'Altitude', 'L’<b>altitude</b>, c’est la hauteur par rapport au niveau de la mer.', 'Hauteur.', 'mountain'],
  ], [
    Q('Le plus haut sommet de France ?', ['le Mont Blanc', 'le Puy de Dôme', 'la Tour Eiffel'], 'Dans les Alpes.'),
    Q('Les Pyrénées séparent la France et…', ['l’Espagne', 'l’Italie', 'l’Allemagne'], 'Au sud-ouest.'),
    Q('Une plaine est…', ['plate', 'très haute', 'pleine d’eau'], 'Plate.'),
    PAIR('Relie.', [['Alpes', 'Mont Blanc'], ['Pyrénées', 'frontière espagnole'], ['Bassin parisien', 'plaine']], 'Le relief.'),
  ]),
  LVL('🌊', 'Fleuves et mers', 'L’eau en France', [
    ['🌊', 'Les fleuves', 'Les grands fleuves : la <b>Loire</b> (le plus long), la <b>Seine</b> (Paris), le <b>Rhône</b>, la <b>Garonne</b>.', 'La Loire est la plus longue.', 'river france'],
    ['🏖️', 'Les mers', 'La France est bordée par la <b>Manche</b>, la <b>mer du Nord</b>, l’<b>océan Atlantique</b> et la <b>Méditerranée</b>.', '4 façades.', 'beach'],
    ['🔀', 'Fleuve ou rivière', 'Un <b>fleuve</b> se jette dans la mer. Une <b>rivière</b> se jette dans un autre cours d’eau.', 'Fleuve → mer.', 'river delta'],
  ], [
    Q('Le plus long fleuve de France ?', ['la Loire', 'la Seine', 'le Rhône'], 'La Loire.'),
    Q('Quel fleuve traverse Paris ?', ['la Seine', 'la Loire', 'la Garonne'], 'La Seine.'),
    Q('Un fleuve se jette dans…', ['la mer', 'une rivière', 'un lac seulement'], 'La mer.'),
    Q('Quelle mer borde le sud de la France ?', ['la Méditerranée', 'la Manche', 'la mer du Nord'], 'La Méditerranée.'),
  ]),
], final: [
  Q('La France a … côtés.', ['6', '4', '8'], 'Hexagone.'),
  Q('Le Mont Blanc est dans…', ['les Alpes', 'les Vosges', 'les Pyrénées'], 'Les Alpes.'),
  Q('La Garonne passe à…', ['Bordeaux et Toulouse', 'Paris', 'Lille'], 'Au sud-ouest.'),
  Q('Lyon est traversée par…', ['le Rhône', 'la Seine', 'la Loire'], 'Le Rhône (et la Saône).'),
  Q('La Guyane est…', ['en Amérique du Sud', 'en Europe', 'en Asie'], 'En Amérique du Sud.'),
  Q('Une rivière se jette…', ['dans un autre cours d’eau', 'dans la mer toujours'], 'Le fleuve, lui, va à la mer.'),
] },

{ id: 'cm1-corps', e: '❤️', t: 'Le cœur et la circulation', mat: 'SVT', cl: 'CM1', levels: [
  LVL('❤️', 'Le cœur', 'Une pompe', [
    ['❤️', 'Une pompe', 'Le <b>cœur</b> est un muscle qui <b>pompe le sang</b> dans tout le corps. Il bat environ 80 fois par minute chez un enfant au repos.', 'Il ne s’arrête jamais.', 'heart'],
    ['🩺', 'Le pouls', 'On sent les battements du cœur au <b>poignet</b> ou au cou : c’est le <b>pouls</b>.', 'Le pouls.', 'pulse wrist'],
    ['🏃', 'À l’effort', 'Quand on court, le cœur bat <b>plus vite</b>.', 'Effort = plus vite.', 'kid running'],
  ], [
    Q('Le cœur est…', ['un muscle', 'un os', 'un poumon'], 'Un muscle.'),
    Q('Où sent-on le pouls ?', ['au poignet', 'au genou', 'au coude'], 'Au poignet ou au cou.'),
    Q('Après une course, le cœur bat…', ['plus vite', 'moins vite', 'pas du tout'], 'Plus vite.'),
    Q('Le cœur sert à…', ['pomper le sang', 'respirer', 'digérer'], 'Une pompe.'),
  ]),
  LVL('🩸', 'Le sang', 'Le transporteur', [
    ['🩸', 'Les vaisseaux', 'Le sang circule dans des tuyaux : les <b>artères</b> (partent du cœur) et les <b>veines</b> (reviennent au cœur).', 'Artères partent, veines reviennent.', 'veins hand'],
    ['🚚', 'Il transporte', 'Le sang apporte l’<b>oxygène</b> et la <b>nourriture</b> à tout le corps.', 'Un camion de livraison.', 'delivery truck'],
    ['🗑️', 'Il ramasse', 'Il ramasse aussi les déchets, comme le <b>dioxyde de carbone</b>, qu’on rejette en expirant.', 'Et les déchets.', 'recycling'],
  ], [
    Q('Les artères…', ['partent du cœur', 'reviennent au cœur', 'sont dans les os'], 'Elles partent.'),
    Q('Le sang apporte au corps…', ['l’oxygène et la nourriture', 'des os', 'des cheveux'], 'Oxygène et nutriments.'),
    PAIR('Relie.', [['artère', 'part du cœur'], ['veine', 'revient au cœur'], ['cœur', 'pompe']], 'La circulation.'),
    Q('Le sang ramasse…', ['les déchets', 'les vitamines', 'l’eau de pluie'], 'Les déchets.'),
  ]),
  LVL('💪', 'Prendre soin de son cœur', 'Bouger et bien manger', [
    ['🚴', 'Bouger', 'Le sport muscle le cœur. Au moins <b>1 heure</b> d’activité par jour pour un enfant.', '1 h par jour.', 'kids cycling'],
    ['🥗', 'Manger équilibré', 'Trop de gras et de sucre fatiguent le cœur à long terme.', 'Équilibre.', 'healthy food'],
    ['🚭', 'Le tabac', 'Le tabac abîme les vaisseaux et le cœur.', 'Danger.', 'no smoking'],
  ], [
    Q('Combien de temps bouger par jour pour un enfant ?', ['au moins 1 heure', '5 minutes', 'jamais'], 'Au moins 1 h.'),
    TRI('Bon ou mauvais pour le cœur ?', ['Bon', 'Mauvais'], [['faire du vélo', 0], ['fumer', 1], ['manger des légumes', 0], ['rester assis toute la journée', 1]], 'Prendre soin de son cœur.'),
    Q('Le sport rend le cœur…', ['plus fort', 'plus faible', 'plus petit'], 'C’est un muscle.'),
    Q('Le tabac…', ['abîme le cœur', 'renforce le cœur', 'n’a aucun effet'], 'Il abîme.'),
  ]),
], final: [
  Q('Le cœur pompe…', ['le sang', 'l’air', 'la nourriture'], 'Le sang.'),
  Q('Les veines…', ['ramènent le sang au cœur', 'partent du cœur'], 'Elles reviennent.'),
  Q('Le pouls se sent au…', ['poignet', 'nez', 'pied seulement'], 'Au poignet.'),
  Q('Le sang transporte…', ['l’oxygène', 'les os', 'les dents'], 'L’oxygène.'),
  Q('Quand on court, le cœur…', ['accélère', 'ralentit'], 'Plus vite.'),
  Q('Pour un cœur en forme, il faut…', ['bouger', 'fumer', 'ne jamais dormir'], 'Bouger.'),
] },

{ id: 'cm1-anglais', e: '🏠', t: 'Ma famille et ma maison (anglais)', mat: 'Anglais', cl: 'CM1', levels: [
  LVL('👨‍👩‍👧', 'The family', 'La famille', [
    ['👨‍👩‍👧', 'Les parents', '<b>mother</b> (mum) = mère, <b>father</b> (dad) = père, <b>parents</b> = parents.', 'Mum and dad.', 'family portrait'],
    ['👧', 'Frères et sœurs', '<b>brother</b> = frère, <b>sister</b> = sœur.', 'Brother, sister.', 'siblings'],
    ['👵', 'Les grands-parents', '<b>grandmother</b> (granny) = grand-mère, <b>grandfather</b> (grandpa) = grand-père.', 'Grand-.', 'grandparents'],
  ], [
    Q('« Sister » veut dire…', ['sœur', 'frère', 'mère'], 'Sister = sœur.'),
    Q('Comment dit-on « père » ?', ['father', 'mother', 'brother'], 'Father.'),
    PAIR('Relie.', [['brother', 'frère'], ['mother', 'mère'], ['grandfather', 'grand-père']], 'La famille.'),
    Q('« I have got two brothers » veut dire…', ['j’ai deux frères', 'j’ai deux sœurs', 'je suis deux'], 'Brothers = frères.'),
  ]),
  LVL('🏠', 'The house', 'La maison', [
    ['🛏️', 'Les pièces', '<b>bedroom</b> = chambre, <b>kitchen</b> = cuisine, <b>bathroom</b> = salle de bain, <b>living room</b> = salon.', 'Bed + room = chambre.', 'bedroom'],
    ['🪑', 'Les meubles', '<b>bed</b> = lit, <b>table</b> = table, <b>chair</b> = chaise, <b>sofa</b> = canapé.', 'Bed, chair.', 'chair table'],
    ['📍', 'Où ?', '<b>in</b> = dans, <b>on</b> = sur, <b>under</b> = sous. The cat is <b>under</b> the bed.', 'In, on, under.', 'cat under bed'],
  ], [
    Q('« Kitchen » veut dire…', ['cuisine', 'chambre', 'jardin'], 'Kitchen = cuisine.'),
    Q('« The book is on the table » : le livre est…', ['sur la table', 'sous la table', 'dans la table'], 'On = sur.'),
    PAIR('Relie.', [['bedroom', 'chambre'], ['bathroom', 'salle de bain'], ['chair', 'chaise']], 'La maison.'),
    Q('« Under » veut dire…', ['sous', 'sur', 'dans'], 'Under = sous.'),
  ]),
  LVL('🗣️', 'Présenter', 'Parler de sa famille', [
    ['🗣️', 'This is…', '<b>This is</b> my sister. (Voici ma sœur.)', 'This is = voici.', 'kids introducing'],
    ['🎂', 'Son âge', 'She <b>is</b> ten. (Elle a dix ans.) En anglais, l’âge se dit avec <b>to be</b>.', 'She is ten.', 'birthday'],
    ['💬', 'His / her', '<b>his</b> = son (à lui), <b>her</b> = son (à elle). His name is Tom, her name is Léa.', 'His / her.', 'boy girl'],
  ], [
    Q('« This is my dad » veut dire…', ['voici mon père', 'c’est mon chien', 'j’aime mon père'], 'This is = voici.'),
    Q('Comment dire « Il a 9 ans » ?', ['He is nine.', 'He has nine.', 'He nine.'], 'Âge avec be.'),
    Q('Pour une fille : « … name is Emma »', ['Her', 'His', 'He'], 'Her = à elle.'),
    Q('Pour un garçon : « … name is Sam »', ['His', 'Her', 'She'], 'His = à lui.'),
  ]),
], final: [
  Q('« Grandmother » = ?', ['grand-mère', 'grand-père', 'tante'], 'Grand-mère.'),
  Q('« Living room » = ?', ['salon', 'cuisine', 'cave'], 'Le salon.'),
  Q('« The dog is in the garden » : le chien est…', ['dans le jardin', 'sous le jardin', 'sur le jardin'], 'In = dans.'),
  Q('« Bed » = ?', ['lit', 'bain', 'banc'], 'Lit.'),
  Q('Pour une fille : « This is … bike »', ['her', 'his'], 'À elle.'),
  Q('« Brother » = ?', ['frère', 'sœur', 'bébé'], 'Frère.'),
] },
])(BIBH))
