// Izi School : bibliothèque — 4e (2e lot)
BIB_RAW.push(...(({ Q, TRI, PAIR, ORD, LVL }) => [
{ id: 'subjonctif', e: '🌈', t: 'Le subjonctif présent', mat: 'Français', cl: '4e', levels: [
  LVL('🌈', 'À quoi il sert', 'Souhait, doute, obligation', [
    ['🌈', 'Un mode', 'Le <b>subjonctif</b> exprime ce qui n’est pas sûr : un souhait, un doute, une obligation, une émotion.', 'Pas une certitude.', 'rainbow'],
    ['🔤', 'Après « que »', 'Il vient souvent après « <b>que</b> » : il faut <b>que</b> tu viennes, je veux <b>que</b> tu saches.', 'Il faut que…', 'speech'],
    ['⚖️', 'Indicatif ou subjonctif', 'Je sais qu’il <b>vient</b> (sûr, indicatif). Je veux qu’il <b>vienne</b> (souhait, subjonctif).', 'Sûr / pas sûr.', 'balance'],
  ], [
    Q('« Il faut que tu … tes devoirs. » (faire)', ['fasses', 'fais', 'feras'], 'Il faut que → subjonctif.'),
    Q('Le subjonctif exprime…', ['un souhait ou une obligation', 'un fait certain', 'une habitude passée'], 'Pas sûr.'),
    Q('« Je pense qu’il viendra » est à…', ['l’indicatif', 'au subjonctif'], 'Penser → indicatif.'),
    TRI('Indicatif ou subjonctif ?', ['Indicatif', 'Subjonctif'], [['je sais qu’il part', 0], ['je veux qu’il parte', 1], ['il est sûr qu’elle vient', 0], ['il faut qu’elle vienne', 1]], 'Certain ou pas.'),
  ]),
  LVL('✍️', 'Les terminaisons', '-e, -es, -e, -ions, -iez, -ent', [
    ['✍️', 'Pour tous', 'que je chant<b>e</b>, que tu chant<b>es</b>, qu’il chant<b>e</b>, que nous chant<b>ions</b>, que vous chant<b>iez</b>, qu’ils chant<b>ent</b>.', 'e, es, e, ions, iez, ent.', 'notebook'],
    ['🔎', 'Le radical', 'On part de « ils » au présent : ils <b>finiss</b>ent → que je finisse ; ils <b>prenn</b>ent → que je prenne.', 'Ils … ent.', 'magnifying glass'],
    ['👂', 'Nous, vous', 'Avec nous et vous, on garde souvent le radical de l’imparfait : que nous prenions.', 'Comme l’imparfait.', 'listening'],
  ], [
    Q('que nous (parler) →', ['parlions', 'parlons', 'parlerons'], '-ions.'),
    Q('que tu (finir) →', ['finisses', 'finis', 'finiras'], 'Finiss- + es.'),
    Q('qu’ils (prendre) →', ['prennent', 'prendent', 'prenaient'], 'Ils prennent.'),
    Q('que vous (lire) →', ['lisiez', 'lisez', 'lirez'], '-iez.'),
  ]),
  LVL('⭐', 'Les irréguliers', 'Être, avoir, faire, aller', [
    ['⭐', 'Être et avoir', 'que je <b>sois</b>, que nous <b>soyons</b>. que j’<b>aie</b>, qu’il <b>ait</b>, que nous <b>ayons</b>.', 'Sois, aie.', 'star'],
    ['🛠️', 'Faire et aller', 'que je <b>fasse</b>. que j’<b>aille</b>, que nous <b>allions</b>.', 'Fasse, aille.', 'tools'],
    ['🧠', 'Pouvoir et savoir', 'que je <b>puisse</b>, que je <b>sache</b>.', 'Puisse, sache.', 'brain'],
  ], [
    Q('Il faut que tu (être) à l’heure. →', ['sois', 'es', 'soit'], 'Que tu sois.'),
    Q('Je veux qu’il (avoir) du succès. →', ['ait', 'a', 'aie'], 'Qu’il ait.'),
    Q('Il faut que nous (aller) au marché. →', ['allions', 'allons', 'irons'], 'Que nous allions.'),
    Q('Bien qu’il (pouvoir) venir… →', ['puisse', 'peut', 'pourra'], 'Bien que + subjonctif.'),
  ]),
], final: [
  Q('Il faut que je (partir). →', ['parte', 'pars', 'partirai'], 'Que je parte.'),
  Q('Je souhaite que vous (réussir). →', ['réussissiez', 'réussissez', 'réussirez'], '-iez.'),
  Q('Après « je suis sûr que », on met…', ['l’indicatif', 'le subjonctif'], 'Certitude.'),
  Q('qu’il (faire) →', ['fasse', 'fait', 'fera'], 'Fasse.'),
  Q('« Pour que » est suivi…', ['du subjonctif', 'de l’indicatif'], 'But → subjonctif.'),
  Q('que je (être) →', ['sois', 'suis', 'serai'], 'Sois.'),
] },

{ id: 'passive', e: '🔄', t: 'La voix active et la voix passive', mat: 'Français', cl: '4e', levels: [
  LVL('🔄', 'Comprendre', 'Qui fait l’action ?', [
    ['➡️', 'Voix active', 'Le sujet <b>fait</b> l’action : « Le chat <b>mange</b> la souris. »', 'Le sujet agit.', 'cat mouse'],
    ['⬅️', 'Voix passive', 'Le sujet <b>subit</b> l’action : « La souris <b>est mangée</b> par le chat. »', 'Le sujet subit.', 'mouse'],
    ['🎭', 'Le complément d’agent', '« par le chat » est le <b>complément d’agent</b> : celui qui fait vraiment l’action.', 'Par…', 'actor'],
  ], [
    Q('« Le facteur apporte le courrier » est à la voix…', ['active', 'passive'], 'Le sujet agit.'),
    Q('« Le courrier est apporté par le facteur » est à la voix…', ['passive', 'active'], 'Le sujet subit.'),
    Q('Dans « Le gâteau est préparé par Léa », le complément d’agent est…', ['par Léa', 'le gâteau', 'est préparé'], 'Par…'),
    Q('À la voix passive, le sujet…', ['subit l’action', 'fait l’action'], 'Subit.'),
  ]),
  LVL('🛠️', 'Transformer', 'Active → passive', [
    ['🛠️', 'La méthode', '1) Le COD devient sujet. 2) Le verbe devient <b>être + participe passé</b>. 3) Le sujet devient complément d’agent (par…).', 'Trois étapes.', 'tools'],
    ['⏰', 'Garder le temps', '« Le vent <b>a cassé</b> la branche » → « La branche <b>a été cassée</b> par le vent ». Être garde le temps du verbe actif.', 'Même temps.', 'clock'],
    ['➕', 'L’accord', 'Le participe s’accorde avec le nouveau sujet : la branche a été cass<b>ée</b>.', 'Accord.', 'plus'],
  ], [
    Q('Mets au passif : « Le jardinier arrose les fleurs. »', ['Les fleurs sont arrosées par le jardinier.', 'Les fleurs arrosent le jardinier.', 'Le jardinier est arrosé par les fleurs.'], 'COD → sujet.'),
    Q('Mets au passif : « Paul a écrit cette lettre. »', ['Cette lettre a été écrite par Paul.', 'Cette lettre est écrite par Paul.', 'Paul a été écrit par cette lettre.'], 'Passé composé gardé.'),
    ORD('Remets les étapes dans l’ordre.', ['le COD devient sujet', 'le verbe devient être + participe', 'le sujet devient complément d’agent'], 'La méthode.'),
    Q('À la voix passive, le verbe se construit avec…', ['être', 'avoir', 'aller'], 'Être + participe.'),
  ]),
  LVL('🎯', 'Pourquoi l’utiliser', 'Mettre en valeur', [
    ['🎯', 'Mettre en valeur', 'La voix passive met en avant celui qui <b>subit</b> : « Le record a été battu ! »', 'Ce qui compte.', 'record'],
    ['🕵️', 'Sans agent', 'On peut ne pas dire qui a agi : « La vitre a été cassée. » (on ne sait pas qui).', 'Agent caché.', 'broken window'],
    ['🚫', 'Pas toujours possible', 'Un verbe sans COD ne peut pas passer au passif : « Il dort » → impossible.', 'Il faut un COD.', 'cross'],
  ], [
    Q('« La vitre a été cassée. » Le complément d’agent est…', ['absent', 'la vitre', 'cassée'], 'Pas d’agent.'),
    Q('Peut-on mettre « Le bébé dort » au passif ?', ['non', 'oui'], 'Pas de COD.'),
    Q('La voix passive met en valeur…', ['celui qui subit l’action', 'celui qui agit'], 'Le patient.'),
    TRI('Active ou passive ?', ['Active', 'Passive'], [['La police arrête le voleur.', 0], ['Le voleur est arrêté.', 1], ['Le chef cuisine le plat.', 0], ['Le plat est cuisiné par le chef.', 1]], 'Agit ou subit.'),
  ]),
], final: [
  Q('« Les élèves sont félicités par le professeur » : voix…', ['passive', 'active'], 'Subit.'),
  Q('Au passif, le COD devient…', ['sujet', 'complément d’agent'], 'Sujet.'),
  Q('Passif de « Le chien mord le facteur » :', ['Le facteur est mordu par le chien.', 'Le chien est mordu par le facteur.'], 'COD → sujet.'),
  Q('Le complément d’agent est souvent introduit par…', ['par', 'que', 'dont'], 'Par.'),
  Q('« La maison sera construite » est au…', ['futur passif', 'présent actif', 'passé actif'], 'Sera + participe.'),
  Q('Un verbe sans COD peut-il passer au passif ?', ['non', 'oui'], 'Non.'),
] },

{ id: 'developper', e: '🧮', t: 'Développer et factoriser', mat: 'Maths', cl: '4e', levels: [
  LVL('↔️', 'La distributivité', 'k(a + b) = ka + kb', [
    ['↔️', 'Distribuer', 'On distribue le facteur à chaque terme : <b>3(x + 2) = 3x + 6</b>.', 'Chacun reçoit.', 'distribute'],
    ['➖', 'Avec un moins', '<b>2(x − 5) = 2x − 10</b>. Attention aux signes : −3(x − 1) = −3x + 3.', 'Les signes !', 'minus'],
    ['🔤', 'Le vocabulaire', 'Développer = transformer un produit en somme.', 'Produit → somme.', 'words'],
  ], [
    Q('Développe 4(x + 3).', ['4x + 12', '4x + 3', 'x + 12'], '4 × x + 4 × 3.'),
    Q('Développe 5(2x − 1).', ['10x − 5', '10x − 1', '7x − 5'], '5 × 2x − 5 × 1.'),
    Q('Développe −2(x + 4).', ['−2x − 8', '−2x + 8', '2x − 8'], '−2 × 4 = −8.'),
    Q('Développer, c’est transformer…', ['un produit en somme', 'une somme en produit'], 'Produit → somme.'),
  ]),
  LVL('✖️', 'La double distributivité', '(a + b)(c + d)', [
    ['✖️', 'Chacun avec chacun', '(a + b)(c + d) = ac + ad + bc + bd.', '4 produits.', 'grid'],
    ['🔢', 'Exemple', '(x + 2)(x + 3) = x² + 3x + 2x + 6 = <b>x² + 5x + 6</b>.', 'Puis réduire.', 'calculator'],
    ['🧹', 'Réduire', 'On regroupe les termes de même nature : 3x + 2x = 5x.', 'Regrouper.', 'broom'],
  ], [
    Q('Développe (x + 1)(x + 4).', ['x² + 5x + 4', 'x² + 4', 'x² + 4x + 1'], 'x² + 4x + x + 4.'),
    Q('Développe (x + 2)(x − 2).', ['x² − 4', 'x² + 4', 'x² − 4x − 4'], '2x − 2x s’annulent.'),
    Q('Réduis 4x + 3x − x.', ['6x', '7x', '8x'], '4 + 3 − 1.'),
    Q('(a + b)(c + d) donne combien de produits ?', ['4', '2', '3'], 'ac, ad, bc, bd.'),
  ]),
  LVL('🔙', 'Factoriser', 'L’inverse', [
    ['🔙', 'Factoriser', 'On cherche le <b>facteur commun</b> : 5x + 15 = <b>5(x + 3)</b>.', 'Somme → produit.', 'reverse'],
    ['🔍', 'Le facteur commun', '6x + 9 : le facteur commun est 3 → 3(2x + 3).', 'Le plus grand diviseur.', 'magnifying glass'],
    ['✅', 'Vérifier', 'On redéveloppe pour vérifier : 3(2x + 3) = 6x + 9 ✔️.', 'Redévelopper.', 'check'],
  ], [
    Q('Factorise 4x + 8.', ['4(x + 2)', '4(x + 8)', '2(x + 4x)'], 'Facteur 4.'),
    Q('Factorise 7x − 14.', ['7(x − 2)', '7(x − 14)', 'x(7 − 14)'], 'Facteur 7.'),
    Q('Factorise x² + 3x.', ['x(x + 3)', '3(x² + x)', 'x(x + 3x)'], 'Facteur x.'),
    TRI('Développer ou factoriser ?', ['Développer', 'Factoriser'], [['3(x + 1) → 3x + 3', 0], ['2x + 6 → 2(x + 3)', 1], ['x(x − 1) → x² − x', 0], ['5x − 10 → 5(x − 2)', 1]], 'Produit → somme ou l’inverse.'),
  ]),
], final: [
  Q('Développe 6(x − 2).', ['6x − 12', '6x − 2', 'x − 12'], '6 × 2 = 12.'),
  Q('Développe (x + 5)(x + 1).', ['x² + 6x + 5', 'x² + 5', 'x² + 5x + 1'], '5x + x = 6x.'),
  Q('Factorise 9x + 3.', ['3(3x + 1)', '3(3x + 3)', '9(x + 3)'], 'Facteur 3.'),
  Q('Développe −(x − 4).', ['−x + 4', '−x − 4', 'x − 4'], 'On change les signes.'),
  Q('Factoriser, c’est transformer…', ['une somme en produit', 'un produit en somme'], 'Somme → produit.'),
  Q('Réduis 2x + 5 + 3x − 1.', ['5x + 4', '9x', '5x + 6'], 'x ensemble, nombres ensemble.'),
] },

{ id: 'relatifs4', e: '✖️', t: 'Multiplier et diviser les nombres relatifs', mat: 'Maths', cl: '4e', levels: [
  LVL('✖️', 'La règle des signes', 'Plus et moins', [
    ['✖️', 'Même signe', '(+) × (+) = <b>+</b> et (−) × (−) = <b>+</b> : (−3) × (−4) = <b>12</b>.', 'Même signe → +.', 'plus'],
    ['➖', 'Signes différents', '(+) × (−) = <b>−</b> : 5 × (−2) = <b>−10</b>.', 'Différents → −.', 'minus'],
    ['🧠', 'Pour retenir', '« Les amis de mes amis sont mes amis, les ennemis de mes ennemis sont mes amis. »', 'Le moyen mnémotechnique.', 'friends'],
  ], [
    Q('(−5) × (−2) = ?', ['10', '−10', '−7'], 'Même signe → +.'),
    Q('(−6) × 3 = ?', ['−18', '18', '−3'], 'Différents → −.'),
    Q('4 × (−4) = ?', ['−16', '16', '0'], 'Différents → −.'),
    Q('(−1) × (−1) = ?', ['1', '−1', '0'], '+.'),
  ]),
  LVL('➗', 'La division', 'Même règle', [
    ['➗', 'Même règle', '(−12) ÷ (−3) = <b>4</b> ; (−12) ÷ 3 = <b>−4</b>.', 'Comme la multiplication.', 'division'],
    ['🔢', 'Fractions', '−6/2 = −3 ; −6/−2 = 3.', 'Le signe de la fraction.', 'fraction'],
    ['0️⃣', 'Zéro', '0 ÷ (−5) = 0. On ne divise jamais par 0.', 'Jamais ÷ 0.', 'zero'],
  ], [
    Q('(−20) ÷ 4 = ?', ['−5', '5', '−16'], 'Différents → −.'),
    Q('(−18) ÷ (−6) = ?', ['3', '−3', '12'], 'Même signe → +.'),
    Q('15 ÷ (−3) = ?', ['−5', '5', '−45'], 'Différents.'),
    Q('Peut-on diviser par 0 ?', ['non', 'oui'], 'Jamais.'),
  ]),
  LVL('🔢', 'Plusieurs facteurs', 'Compter les moins', [
    ['🔢', 'Compter les moins', 'Nombre <b>pair</b> de facteurs négatifs → résultat <b>positif</b>. Impair → <b>négatif</b>.', 'Pair / impair.', 'counting'],
    ['🧮', 'Exemple', '(−2) × (−3) × (−1) : 3 négatifs → <b>−6</b>.', 'Trois moins → −.', 'calculator'],
    ['⚡', 'Les puissances', '(−2)² = 4 mais (−2)³ = −8.', 'Pair → +.', 'lightning'],
  ], [
    Q('(−1) × (−1) × (−1) × (−1) = ?', ['1', '−1', '−4'], '4 moins → +.'),
    Q('(−2) × 3 × (−5) = ?', ['30', '−30', '−10'], '2 moins → +.'),
    Q('(−3)³ = ?', ['−27', '27', '−9'], '3 moins → −.'),
    Q('(−4)² = ?', ['16', '−16', '−8'], '2 moins → +.'),
  ]),
], final: [
  Q('(−7) × (−3) = ?', ['21', '−21', '−10'], '+.'),
  Q('8 × (−5) = ?', ['−40', '40', '3'], '−.'),
  Q('(−36) ÷ 9 = ?', ['−4', '4', '−27'], '−.'),
  Q('(−2) × (−2) × (−2) = ?', ['−8', '8', '−6'], '3 moins.'),
  Q('(−10) ÷ (−2) = ?', ['5', '−5', '−8'], '+.'),
  Q('Un produit avec un nombre impair de facteurs négatifs est…', ['négatif', 'positif'], 'Impair → −.'),
] },

{ id: 'cosinus', e: '📐', t: 'Le cosinus', mat: 'Maths', cl: '4e', levels: [
  LVL('📐', 'Le vocabulaire', 'Dans un triangle rectangle', [
    ['📐', 'Les côtés', 'Pour un angle aigu d’un triangle rectangle : l’<b>hypoténuse</b> (en face de l’angle droit) et le côté <b>adjacent</b> (qui touche l’angle).', 'Adjacent = qui touche.', 'right triangle'],
    ['🔢', 'La formule', '<b>cos(angle) = côté adjacent ÷ hypoténuse</b>.', 'CAH.', 'formula'],
    ['🧭', 'Toujours entre 0 et 1', 'Le cosinus d’un angle aigu est entre 0 et 1, car l’hypoténuse est le plus grand côté.', 'Entre 0 et 1.', 'scale'],
  ], [
    Q('cos = …', ['adjacent ÷ hypoténuse', 'hypoténuse ÷ adjacent', 'opposé ÷ adjacent'], 'CAH.'),
    Q('Le côté adjacent à un angle…', ['touche cet angle', 'est en face de l’angle droit', 'est en face de l’angle'], 'Il touche.'),
    Q('Le cosinus d’un angle aigu est…', ['entre 0 et 1', 'plus grand que 1', 'négatif'], 'Entre 0 et 1.'),
    Q('Adjacent 4, hypoténuse 5 : cos = ?', ['0,8', '1,25', '0,2'], '4 ÷ 5.'),
  ]),
  LVL('🧮', 'Calculer une longueur', 'Avec la calculatrice', [
    ['🧮', 'L’adjacent', 'Adjacent = <b>hypoténuse × cos(angle)</b>. Si hyp = 10 et angle = 60°, adjacent = 10 × 0,5 = 5.', 'Hyp × cos.', 'calculator'],
    ['➗', 'L’hypoténuse', 'Hypoténuse = <b>adjacent ÷ cos(angle)</b>.', 'Adj ÷ cos.', 'division'],
    ['⚙️', 'La calculatrice', 'Vérifie que ta calculatrice est en mode <b>degrés</b>.', 'Mode degrés.', 'settings'],
  ], [
    Q('Hypoténuse 8, angle 60° (cos 60° = 0,5). Adjacent ?', ['4', '16', '0,5'], '8 × 0,5.'),
    Q('Adjacent 3, cos(angle) = 0,6. Hypoténuse ?', ['5', '1,8', '3,6'], '3 ÷ 0,6.'),
    Q('La calculatrice doit être en mode…', ['degrés', 'radians', 'heures'], 'Degrés.'),
    Q('cos 0° = ?', ['1', '0', '0,5'], 'Angle nul.'),
  ]),
  LVL('🔍', 'Calculer un angle', 'Arccos', [
    ['🔍', 'Trouver l’angle', 'Si cos(angle) = 0,5, on utilise la touche <b>cos⁻¹</b> (ou Arccos) : angle = <b>60°</b>.', 'cos⁻¹.', 'magnifying glass'],
    ['🎯', 'Méthode', '1) Calculer adj ÷ hyp. 2) cos⁻¹ du résultat. 3) Arrondir au degré.', 'Trois étapes.', 'target'],
    ['🪜', 'Dans la vie', 'Une échelle de 5 m dont le pied est à 2,5 m du mur fait un angle de 60° avec le sol.', 'L’échelle.', 'ladder'],
  ], [
    Q('cos(angle) = 0,5. Angle = ?', ['60°', '30°', '45°'], 'cos⁻¹(0,5).'),
    Q('Pour trouver un angle, on utilise…', ['cos⁻¹', 'x²', '√'], 'Arccos.'),
    ORD('Remets dans l’ordre.', ['calculer adjacent ÷ hypoténuse', 'appliquer cos⁻¹', 'arrondir'], 'Méthode.'),
    Q('Adjacent 5, hypoténuse 10. Angle ?', ['60°', '30°', '50°'], 'cos = 0,5.'),
  ]),
], final: [
  Q('cos = ? (dans un triangle rectangle)', ['adjacent / hypoténuse', 'opposé / hypoténuse'], 'CAH.'),
  Q('Hypoténuse 12, cos = 0,25. Adjacent ?', ['3', '48', '12,25'], '12 × 0,25.'),
  Q('cos 90° = ?', ['0', '1', '0,5'], 'L’adjacent devient nul.'),
  Q('Le cosinus ne s’utilise que dans un triangle…', ['rectangle', 'quelconque', 'équilatéral'], 'Rectangle.'),
  Q('cos(angle) = 1 → angle = ?', ['0°', '90°', '45°'], '0°.'),
  Q('Plus l’angle est grand (de 0 à 90°), plus son cosinus est…', ['petit', 'grand'], 'Il diminue.'),
] },

{ id: 'napoleon', e: '🎖️', t: 'Napoléon Bonaparte', mat: 'Histoire-Géo', cl: '4e', levels: [
  LVL('⚔️', 'L’ascension', 'Du général à l’empereur', [
    ['⚔️', 'Un général', '<b>Napoléon Bonaparte</b>, né en Corse en 1769, devient un général célèbre pendant la Révolution.', 'Né en 1769.', 'napoleon'],
    ['🏛️', 'Le coup d’État', 'En <b>1799</b>, il prend le pouvoir par un coup d’État : il devient <b>Premier consul</b>.', '1799.', 'consulate'],
    ['👑', 'Empereur', 'Le <b>2 décembre 1804</b>, il se fait sacrer <b>empereur des Français</b> à Notre-Dame.', '1804.', 'coronation'],
  ], [
    Q('Napoléon est né en…', ['Corse', 'Bretagne', 'Italie'], 'Corse.'),
    Q('Napoléon devient empereur en…', ['1804', '1789', '1815'], '1804.'),
    Q('En 1799, il devient…', ['Premier consul', 'roi', 'pape'], 'Consul.'),
    Q('Le sacre a lieu à…', ['Notre-Dame de Paris', 'Versailles', 'Rome'], 'Notre-Dame.'),
  ]),
  LVL('📜', 'Les réformes', 'Ce qui reste aujourd’hui', [
    ['📜', 'Le Code civil', 'En <b>1804</b>, le <b>Code civil</b> rassemble les lois : égalité devant la loi, propriété. Il existe encore !', 'Code civil.', 'law book'],
    ['🎓', 'Les lycées', 'Il crée les <b>lycées</b> (1802) pour former les élites.', 'Lycées.', 'old school'],
    ['🎖️', 'La Légion d’honneur', 'Il crée la <b>Légion d’honneur</b> (1802) pour récompenser les mérites.', 'Récompense.', 'medal'],
  ], [
    Q('Quel texte de lois date de 1804 ?', ['le Code civil', 'la Déclaration des droits', 'la Constitution de 1958'], 'Code civil.'),
    Q('Napoléon crée…', ['les lycées', 'Internet', 'l’euro'], 'Lycées.'),
    Q('La Légion d’honneur sert à…', ['récompenser les mérites', 'punir', 'voter'], 'Récompenser.'),
    PAIR('Relie la date à l’événement.', [['1799', 'Premier consul'], ['1804', 'Code civil et sacre'], ['1815', 'Waterloo']], 'Les dates.'),
  ]),
  LVL('🏳️', 'La chute', 'De Waterloo à Sainte-Hélène', [
    ['🗺️', 'L’Empire', 'Ses armées conquièrent une grande partie de l’Europe (victoire d’<b>Austerlitz</b>, 1805).', 'Austerlitz.', 'battle'],
    ['❄️', 'La Russie', 'En 1812, la campagne de Russie est un désastre : le froid et la faim déciment l’armée.', '1812.', 'snow army'],
    ['🏳️', 'Waterloo', 'Battu à <b>Waterloo</b> en <b>1815</b>, il est exilé à <b>Sainte-Hélène</b>, où il meurt en 1821.', '1815.', 'island'],
  ], [
    Q('La dernière défaite de Napoléon :', ['Waterloo', 'Austerlitz', 'Alésia'], 'Waterloo, 1815.'),
    Q('Austerlitz est…', ['une grande victoire', 'une défaite'], 'Victoire, 1805.'),
    Q('Napoléon meurt en exil à…', ['Sainte-Hélène', 'Paris', 'la Corse'], 'Sainte-Hélène.'),
    ORD('Remets dans l’ordre.', ['Premier consul', 'Sacre', 'Campagne de Russie', 'Waterloo'], '1799, 1804, 1812, 1815.'),
  ]),
], final: [
  Q('Napoléon se fait sacrer empereur en…', ['1804', '1799', '1815'], '1804.'),
  Q('Le Code civil existe-t-il encore ?', ['oui', 'non'], 'Oui, modifié.'),
  Q('Waterloo a lieu en…', ['1815', '1805', '1789'], '1815.'),
  Q('La campagne de Russie (1812) fut…', ['un désastre', 'un triomphe'], 'Désastre.'),
  Q('Napoléon est né en…', ['1769', '1789', '1804'], '1769.'),
  Q('Il est exilé à la fin de sa vie sur…', ['l’île de Sainte-Hélène', 'l’île de Ré'], 'Sainte-Hélène.'),
] },

{ id: 'atomes', e: '⚛️', t: 'Atomes et molécules', mat: 'Physique-Chimie', cl: '4e', levels: [
  LVL('⚛️', 'Les atomes', 'Les briques de la matière', [
    ['⚛️', 'Des briques', 'Toute la matière est faite d’<b>atomes</b>, minuscules. Il en existe environ 118 sortes.', 'Les briques.', 'atom'],
    ['🔤', 'Les symboles', 'Chaque atome a un symbole : <b>H</b> (hydrogène), <b>O</b> (oxygène), <b>C</b> (carbone), <b>N</b> (azote).', 'H, O, C, N.', 'periodic table'],
    ['🔬', 'Minuscules', 'Un atome mesure environ un dix-milliardième de mètre.', 'Invisibles.', 'microscope'],
  ], [
    Q('Le symbole de l’oxygène ?', ['O', 'Ox', 'G'], 'O.'),
    Q('Le symbole du carbone ?', ['C', 'Ca', 'K'], 'C.'),
    Q('La matière est faite…', ['d’atomes', 'de lumière', 'de vide seulement'], 'Atomes.'),
    PAIR('Relie.', [['H', 'hydrogène'], ['N', 'azote'], ['O', 'oxygène']], 'Les symboles.'),
  ]),
  LVL('🔗', 'Les molécules', 'Des atomes assemblés', [
    ['🔗', 'Assemblage', 'Une <b>molécule</b> est un groupe d’atomes liés : l’eau = <b>H₂O</b> (2 hydrogène + 1 oxygène).', 'H₂O.', 'water molecule'],
    ['🌬️', 'Dans l’air', 'Dioxygène <b>O₂</b>, diazote <b>N₂</b>, dioxyde de carbone <b>CO₂</b>.', 'O₂, CO₂.', 'air'],
    ['🔢', 'Lire une formule', 'Le petit chiffre en bas indique le nombre d’atomes : CO₂ = 1 C + 2 O.', 'Le petit chiffre.', 'formula'],
  ], [
    Q('La formule de l’eau ?', ['H₂O', 'O₂H', 'HO₂'], 'H₂O.'),
    Q('Combien d’atomes dans CO₂ ?', ['3', '2', '1'], '1 C + 2 O.'),
    Q('Le dioxygène s’écrit…', ['O₂', 'O', 'O₃'], 'O₂.'),
    Q('Dans H₂O, il y a … atomes d’hydrogène.', ['2', '1', '3'], 'H₂.'),
  ]),
  LVL('🔥', 'Les transformations chimiques', 'Réactifs et produits', [
    ['🔥', 'La combustion', 'Quand le carbone brûle avec le dioxygène, il se forme du dioxyde de carbone : <b>C + O₂ → CO₂</b>.', 'Une réaction.', 'fire'],
    ['🔁', 'Réactifs et produits', 'Ceux qui disparaissent sont les <b>réactifs</b>, ceux qui apparaissent les <b>produits</b>.', 'Avant → après.', 'arrows'],
    ['⚖️', 'Conservation', 'Les atomes ne disparaissent pas : ils se réarrangent. La <b>masse se conserve</b>.', 'Rien ne se perd.', 'balance'],
  ], [
    Q('Dans C + O₂ → CO₂, les réactifs sont…', ['C et O₂', 'CO₂'], 'À gauche.'),
    Q('Pendant une réaction, la masse…', ['se conserve', 'disparaît', 'double'], 'Elle se conserve.'),
    Q('Une combustion a besoin de…', ['dioxygène', 'eau', 'sel'], 'O₂.'),
    Q('Les atomes, pendant une réaction…', ['se réarrangent', 'disparaissent'], 'Réarrangement.'),
  ]),
], final: [
  Q('H est le symbole de…', ['l’hydrogène', 'l’hélium', 'l’azote'], 'Hydrogène.'),
  Q('Une molécule est…', ['un assemblage d’atomes', 'un seul atome'], 'Assemblage.'),
  Q('CO₂ s’appelle…', ['dioxyde de carbone', 'dioxygène', 'eau'], 'Dioxyde de carbone.'),
  Q('L’air contient surtout…', ['du diazote (N₂)', 'du CO₂'], 'Environ 78 % de N₂.'),
  Q('Dans une réaction, les produits sont…', ['ce qui se forme', 'ce qui disparaît'], 'Ce qui se forme.'),
  Q('Combien d’atomes dans O₂ ?', ['2', '1', '3'], '2.'),
] },

{ id: 'futuranglais', e: '🔮', t: 'Le futur en anglais (will / going to)', mat: 'Anglais', cl: '4e', levels: [
  LVL('🔮', 'Will', 'Prédire, décider', [
    ['🔮', 'La forme', '<b>will + verbe</b> : I <b>will help</b> you. Forme courte : I’ll.', 'Will + verbe.', 'crystal ball'],
    ['🤔', 'Prédiction', 'It <b>will</b> rain tomorrow. (prévision)', 'Une prévision.', 'rain'],
    ['🚫', 'Négation', '<b>won’t</b> = will not : I won’t be late.', 'Won’t.', 'no'],
  ], [
    Q('« I will call you » = ?', ['je t’appellerai', 'je t’appelle', 'je t’ai appelé'], 'Futur.'),
    Q('Négation de « She will come » :', ['She won’t come.', 'She don’t come.', 'She willn’t come.'], 'Won’t.'),
    Q('« I’ll » = ?', ['I will', 'I all', 'I fill'], 'I will.'),
    Q('They ___ (be) happy.', ['will be', 'will are', 'wills be'], 'Will + verbe nu.'),
  ]),
  LVL('🗓️', 'Be going to', 'Les projets', [
    ['🗓️', 'La forme', '<b>be going to + verbe</b> : I <b>am going to visit</b> London.', 'Am/is/are going to.', 'london trip'],
    ['🎯', 'Projet décidé', 'On l’utilise pour un <b>projet déjà prévu</b>.', 'C’est prévu.', 'calendar'],
    ['👀', 'Indice visible', 'Look at the clouds! It’s <b>going to</b> rain. (on le voit venir)', 'On le voit venir.', 'dark clouds'],
  ], [
    Q('She ___ going to study medicine.', ['is', 'are', 'am'], 'She → is.'),
    Q('« We are going to travel » = ?', ['nous allons voyager', 'nous voyagions', 'nous voyageons'], 'Projet.'),
    Q('They ___ going to play.', ['are', 'is', 'am'], 'They → are.'),
    Q('Be going to exprime surtout…', ['un projet prévu', 'une habitude passée'], 'Projet.'),
  ]),
  LVL('⚖️', 'Choisir', 'Will ou going to ?', [
    ['⚡', 'Décision immédiate', 'Le téléphone sonne : « I’<b>ll</b> answer! » → will.', 'Décision sur le moment.', 'phone ringing'],
    ['📅', 'Projet', '« I’m <b>going to</b> buy a bike next week. » → déjà prévu.', 'Prévu → going to.', 'bike'],
    ['🔮', 'Promesse', '« I <b>will</b> always help you. » → promesse : will.', 'Promesse → will.', 'promise'],
  ], [
    Q('Le téléphone sonne : « I ___ get it! »', ['’ll', '’m going to'], 'Décision immédiate.'),
    Q('Projet décidé depuis longtemps :', ['I’m going to learn Spanish next year.', 'I’ll learn Spanish, okay, why not!'], 'Prévu.'),
    TRI('Will ou going to ?', ['will', 'going to'], [['promesse', 0], ['projet déjà prévu', 1], ['décision sur le moment', 0], ['on voit que ça va arriver', 1]], 'Les usages.'),
    Q('« I promise I ___ tell anyone. »', ['won’t', 'am not going', 'don’t'], 'Promesse → will.'),
  ]),
], final: [
  Q('« It will snow » = ?', ['il neigera', 'il neige', 'il a neigé'], 'Futur.'),
  Q('He ___ going to win.', ['is', 'are', 'will'], 'He is.'),
  Q('« Won’t » = ?', ['will not', 'want not', 'would'], 'Will not.'),
  Q('Projet prévu → on utilise surtout…', ['be going to', 'will'], 'Going to.'),
  Q('« I’ll help you! » exprime…', ['une décision immédiate', 'un projet ancien'], 'Will.'),
  Q('We ___ (visit) Rome next summer. (projet)', ['are going to visit', 'will visiting', 'going visit'], 'Be going to.'),
] },

{ id: 'laicite', e: '⚖️', t: 'La laïcité', mat: 'EMC', cl: '4e', levels: [
  LVL('⚖️', 'Le principe', 'Ce que dit la loi', [
    ['⚖️', 'La loi de 1905', 'La loi de <b>1905</b> sépare les Églises et l’État : l’État ne reconnaît et ne finance aucun culte.', '1905.', 'law'],
    ['🕊️', 'La liberté de conscience', 'Chacun est libre de croire, de ne pas croire, ou de changer de religion.', 'Croire ou non.', 'dove'],
    ['🤝', 'L’égalité', 'Tous les citoyens sont égaux, quelle que soit leur religion.', 'Égaux.', 'equality'],
  ], [
    Q('La loi de séparation des Églises et de l’État date de…', ['1905', '1789', '1958'], '1905.'),
    Q('La laïcité garantit…', ['la liberté de croire ou de ne pas croire', 'une religion obligatoire', 'l’interdiction de toutes les religions'], 'Liberté de conscience.'),
    Q('L’État laïque…', ['ne favorise aucune religion', 'choisit une religion officielle'], 'Neutre.'),
    Q('Tous les citoyens sont égaux…', ['quelle que soit leur religion', 'seulement s’ils ont la même religion'], 'Égalité.'),
  ]),
  LVL('🏫', 'À l’école', 'Un espace protégé', [
    ['🏫', 'L’école publique', 'L’école publique est <b>laïque</b> : on y apprend sans pression religieuse ou politique.', 'Un espace protégé.', 'school'],
    ['📜', 'La Charte', 'La <b>Charte de la laïcité</b> est affichée dans les écoles publiques.', 'La Charte.', 'charter'],
    ['🎒', 'Les élèves', 'Depuis 2004, les élèves des écoles publiques ne portent pas de signes religieux ostensibles.', 'Loi de 2004.', 'students'],
  ], [
    Q('L’école publique française est…', ['laïque', 'religieuse'], 'Laïque.'),
    Q('La Charte de la laïcité est affichée…', ['dans les écoles publiques', 'dans les églises'], 'Écoles.'),
    Q('Les professeurs de l’école publique doivent être…', ['neutres', 'militants'], 'Neutralité.'),
    Q('L’école laïque permet d’apprendre…', ['sans pression religieuse', 'une seule religion'], 'Sans pression.'),
  ]),
  LVL('🤝', 'Vivre ensemble', 'Respect mutuel', [
    ['🤝', 'Le respect', 'La laïcité permet à des personnes de croyances différentes de <b>vivre ensemble</b>.', 'Vivre ensemble.', 'diverse people'],
    ['🗣️', 'Liberté d’expression', 'On peut débattre des idées, dans le respect des personnes.', 'Débattre.', 'debate'],
    ['🚫', 'Contre les discriminations', 'Personne ne doit être rejeté à cause de sa religion ou de son absence de religion.', 'Pas de discrimination.', 'stop sign'],
  ], [
    Q('La laïcité aide à…', ['vivre ensemble', 'se séparer en groupes'], 'Vivre ensemble.'),
    Q('Rejeter quelqu’un à cause de sa religion, c’est…', ['une discrimination', 'de la laïcité'], 'Discrimination.'),
    TRI('Conforme à la laïcité ?', ['Oui', 'Non'], [['chacun croit ce qu’il veut', 0], ['l’État impose une religion', 1], ['respecter les croyances des autres', 0], ['se moquer d’un camarade pour sa religion', 1]], 'Le principe.'),
    Q('La laïcité est inscrite dans…', ['la Constitution', 'un roman'], 'La République est laïque.'),
  ]),
], final: [
  Q('La loi de 1905 sépare…', ['les Églises et l’État', 'les régions', 'les écoles et les familles'], 'Séparation.'),
  Q('La liberté de conscience, c’est…', ['croire ou ne pas croire librement', 'devoir croire'], 'Liberté.'),
  Q('L’école publique est…', ['laïque', 'confessionnelle'], 'Laïque.'),
  Q('La laïcité protège…', ['toutes les croyances', 'une seule religion'], 'Toutes.'),
  Q('Discriminer quelqu’un pour sa religion est…', ['interdit', 'autorisé'], 'Interdit.'),
  Q('La France est une République…', ['laïque', 'religieuse'], 'Laïque.'),
] },
])(BIBH))
