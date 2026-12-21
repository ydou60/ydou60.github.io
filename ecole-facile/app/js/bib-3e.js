// Izi School : bibliothèque — 3e (préparation du brevet)
BIB_RAW.push(...(({ Q, TRI, PAIR, ORD, LVL }) => [
{ id: 'thales', e: '📏', t: 'Le théorème de Thalès', mat: 'Maths', cl: '3e', levels: [
  LVL('📏', 'La configuration', 'Deux droites parallèles', [
    ['📏', 'Le dessin', 'Deux droites sécantes en A, coupées par deux droites <b>parallèles</b> (BC) et (MN) : c’est la configuration de Thalès.', 'Parallèles obligatoires.', 'triangle lines'],
    ['🧮', 'L’égalité', 'Si (MN) // (BC) : <b>AM/AB = AN/AC = MN/BC</b>.', 'Trois rapports égaux.', 'math formula'],
    ['🔍', 'Le petit et le grand', 'Le petit triangle AMN est un agrandissement réduit du grand ABC.', 'Agrandissement / réduction.', 'magnifying glass'],
  ], [
    Q('Pour utiliser Thalès, il faut deux droites…', ['parallèles', 'perpendiculaires', 'égales'], 'Parallèles.'),
    Q('AM = 3, AB = 6, AN = 4. AC = ?', ['8', '2', '12'], '3/6 = 4/AC → AC = 8.'),
    Q('AM/AB = 1/2 et BC = 10. MN = ?', ['5', '20', '2'], 'MN/BC = 1/2.'),
    Q('Les rapports de Thalès sont…', ['égaux', 'opposés', 'toujours égaux à 1'], 'Égaux.'),
  ]),
  LVL('🧮', 'Calculer', 'Le produit en croix', [
    ['🧮', 'Produit en croix', 'Si 4/10 = 6/x, alors x = 10 × 6 ÷ 4 = <b>15</b>.', 'Multiplier en croix, diviser.', 'cross multiply'],
    ['📐', 'Rédiger', '« Les droites (MN) et (BC) sont parallèles, donc d’après le théorème de Thalès : … »', 'Toujours citer le théorème.', 'notebook'],
    ['✅', 'Vérifier', 'Le côté du petit triangle doit être plus petit que celui du grand.', 'Cohérence.', 'check'],
  ], [
    Q('3/5 = 6/x. x = ?', ['10', '2,5', '18'], '5 × 6 ÷ 3.'),
    Q('AM = 2, AB = 8, BC = 12. MN = ?', ['3', '48', '6'], '2/8 = MN/12.'),
    Q('Dans la rédaction, on cite…', ['le théorème de Thalès', 'le théorème de Pythagore', 'la règle de trois sans justification'], 'Thalès.'),
    Q('AN = 5, AC = 15, AM = 4. AB = ?', ['12', '3', '20'], '5/15 = 4/AB.'),
  ]),
  LVL('✅', 'La réciproque', 'Sont-elles parallèles ?', [
    ['✅', 'Prouver le parallélisme', 'Si AM/AB = AN/AC (et les points dans le même ordre), alors (MN) // (BC).', 'Rapports égaux → parallèles.', 'parallel lines'],
    ['❌', 'Sinon', 'Si les rapports sont différents, les droites ne sont <b>pas</b> parallèles.', 'Rapports différents.', 'cross'],
    ['🧭', 'Dans la vie', 'Thalès aurait mesuré la hauteur d’une pyramide grâce à son ombre !', 'L’ombre de la pyramide.', 'pyramid shadow'],
  ], [
    Q('AM/AB = 0,4 et AN/AC = 0,4 : (MN) et (BC) sont…', ['parallèles', 'perpendiculaires', 'confondues'], 'Réciproque.'),
    Q('AM/AB = 0,5 et AN/AC = 0,6 : les droites sont-elles parallèles ?', ['non', 'oui'], 'Rapports différents.'),
    Q('La réciproque sert à prouver…', ['que des droites sont parallèles', 'qu’un triangle est rectangle', 'une aire'], 'Le parallélisme.'),
    Q('Un bâton de 1 m a une ombre de 2 m ; une tour a une ombre de 40 m. La tour mesure…', ['20 m', '80 m', '40 m'], 'Même rapport : 1/2.'),
  ]),
], final: [
  Q('Thalès s’applique avec des droites…', ['parallèles', 'perpendiculaires'], 'Parallèles.'),
  Q('AM = 6, AB = 9, AN = 4. AC = ?', ['6', '3', '13'], '6/9 = 4/AC.'),
  Q('2/7 = x/21. x = ?', ['6', '3', '14'], '21 × 2 ÷ 7.'),
  Q('La réciproque de Thalès prouve…', ['un parallélisme', 'un angle droit', 'une égalité de longueurs'], 'Parallélisme.'),
  Q('Le petit triangle est une … du grand.', ['réduction', 'rotation', 'symétrie'], 'Réduction.'),
  Q('AM/AB = MN/BC = 1/3 et BC = 9 : MN = ?', ['3', '27', '6'], '9 ÷ 3.'),
] },

{ id: 'equations', e: '⚖️', t: 'Les équations', mat: 'Maths', cl: '3e', levels: [
  LVL('⚖️', 'Le principe', 'Une balance', [
    ['⚖️', 'Une balance', 'Une <b>équation</b> est une égalité avec une inconnue x. Comme une balance : ce qu’on fait d’un côté, on le fait de l’autre.', 'Garder l’équilibre.', 'balance scale'],
    ['➕', 'Ajouter / soustraire', 'x + 5 = 12 → on enlève 5 des deux côtés → <b>x = 7</b>.', 'On isole x.', 'subtraction'],
    ['✖️', 'Multiplier / diviser', '3x = 15 → on divise par 3 → <b>x = 5</b>.', 'On divise.', 'division'],
  ], [
    Q('x + 4 = 10. x = ?', ['6', '14', '40'], '10 − 4.'),
    Q('5x = 35. x = ?', ['7', '30', '175'], '35 ÷ 5.'),
    Q('x − 3 = 8. x = ?', ['11', '5', '24'], '8 + 3.'),
    Q('x/2 = 9. x = ?', ['18', '4,5', '11'], '9 × 2.'),
  ]),
  LVL('🧮', 'En deux étapes', 'ax + b = c', [
    ['1️⃣', 'D’abord le +', '2x + 3 = 11 → 2x = 8.', 'On enlève le nombre seul.', 'step one'],
    ['2️⃣', 'Puis le ×', '2x = 8 → x = 4.', 'Puis on divise.', 'step two'],
    ['✅', 'Vérifier', 'On remplace : 2 × 4 + 3 = 11. ✔️', 'Toujours vérifier.', 'check'],
  ], [
    Q('3x + 2 = 14. x = ?', ['4', '5', '16/3'], '3x = 12.'),
    Q('4x − 5 = 15. x = ?', ['5', '2,5', '10'], '4x = 20.'),
    Q('2x + 7 = 7. x = ?', ['0', '7', '14'], '2x = 0.'),
    Q('Pour vérifier une solution, on…', ['remplace x dans l’équation', 'devine', 'multiplie par 0'], 'On remplace.'),
  ]),
  LVL('🧩', 'Les problèmes', 'Mettre en équation', [
    ['🧩', 'Choisir l’inconnue', '« Je pense à un nombre, je le triple et j’ajoute 4, j’obtiens 19. » → 3x + 4 = 19.', 'Appeler x le nombre.', 'thinking'],
    ['✖️', 'Produit nul', 'Si (x − 2)(x + 5) = 0, alors x = 2 <b>ou</b> x = −5.', 'Un des facteurs est nul.', 'zero'],
    ['🗣️', 'Conclure', 'Toujours répondre par une phrase : « Le nombre cherché est 5. »', 'Une phrase.', 'speech'],
  ], [
    Q('Je triple un nombre et j’ajoute 4 : j’obtiens 19. Le nombre ?', ['5', '15', '23/3'], '3x + 4 = 19.'),
    Q('(x − 3)(x + 1) = 0. Solutions ?', ['3 et −1', '−3 et 1', '3 seulement'], 'Chaque facteur nul.'),
    Q('Le double d’un nombre plus 6 vaut 20. Le nombre ?', ['7', '13', '10'], '2x + 6 = 20.'),
    Q('Un rectangle a un périmètre de 30 cm et une longueur de 9 cm. Sa largeur ?', ['6 cm', '21 cm', '12 cm'], '2(9 + l) = 30.'),
  ]),
], final: [
  Q('x + 9 = 4. x = ?', ['−5', '13', '5'], '4 − 9.'),
  Q('6x = 42. x = ?', ['7', '36', '252'], '42 ÷ 6.'),
  Q('5x − 2 = 23. x = ?', ['5', '4,2', '25'], '5x = 25.'),
  Q('x(x − 4) = 0. Solutions ?', ['0 et 4', '4 seulement', '0 et −4'], 'Produit nul.'),
  Q('Une équation, c’est comme…', ['une balance', 'une échelle', 'un cercle'], 'Équilibre.'),
  Q('7 − x = 10. x = ?', ['−3', '3', '17'], '7 − (−3) = 10.'),
] },

{ id: 'fonctions', e: '📈', t: 'Les fonctions', mat: 'Maths', cl: '3e', levels: [
  LVL('📈', 'C’est quoi ?', 'Une machine à nombres', [
    ['📈', 'Une machine', 'Une <b>fonction</b> f transforme un nombre x en un nombre f(x). Si f(x) = 2x + 1, alors f(3) = <b>7</b>.', 'x entre, f(x) sort.', 'machine gears'],
    ['🔤', 'Image et antécédent', 'f(3) = 7 : 7 est l’<b>image</b> de 3, et 3 est un <b>antécédent</b> de 7.', 'Image = résultat.', 'mirror'],
    ['📊', 'Le graphique', 'Le point de coordonnées (3 ; 7) est sur la courbe de f.', 'x en abscisse, f(x) en ordonnée.', 'graph paper'],
  ], [
    Q('f(x) = 3x. f(4) = ?', ['12', '7', '34'], '3 × 4.'),
    Q('f(x) = x + 5. L’image de 2 ?', ['7', '10', '3'], '2 + 5.'),
    Q('f(2) = 9. 2 est … de 9.', ['un antécédent', 'l’image', 'le carré'], 'Antécédent.'),
    Q('f(x) = x². f(−3) = ?', ['9', '−9', '−6'], '(−3)² = 9.'),
  ]),
  LVL('📏', 'Linéaire', 'f(x) = ax', [
    ['📏', 'Fonction linéaire', 'f(x) = <b>ax</b> : sa droite passe par l’<b>origine</b>. Elle représente la <b>proportionnalité</b>.', 'Droite par l’origine.', 'straight line'],
    ['🔢', 'Le coefficient', 'Dans f(x) = 4x, a = 4 : c’est le coefficient. Si f(2) = 6, alors a = 6 ÷ 2 = 3.', 'a = f(x) ÷ x.', 'number'],
    ['💯', 'Pourcentages', 'Augmenter de 20 % = multiplier par 1,2 : f(x) = 1,2x.', '+20 % → × 1,2.', 'percentage'],
  ], [
    Q('Une fonction linéaire passe par…', ['l’origine', 'le point (1 ; 1) toujours', 'aucun point fixe'], 'Par (0 ; 0).'),
    Q('f linéaire, f(5) = 15. a = ?', ['3', '10', '75'], '15 ÷ 5.'),
    Q('Baisser de 10 % revient à multiplier par…', ['0,9', '0,1', '1,1'], '1 − 0,1.'),
    Q('f(x) = −2x. f(3) = ?', ['−6', '6', '1'], '−2 × 3.'),
  ]),
  LVL('📐', 'Affine', 'f(x) = ax + b', [
    ['📐', 'Fonction affine', 'f(x) = <b>ax + b</b> : une droite. <b>b</b> est l’ordonnée à l’origine (là où la droite coupe l’axe vertical).', 'Une droite.', 'line graph'],
    ['↗️', 'Le coefficient directeur', 'a > 0 : la droite <b>monte</b>. a < 0 : elle <b>descend</b>.', 'Signe de a.', 'arrow up'],
    ['🚕', 'Dans la vie', 'Un taxi : 3 € de prise en charge + 2 € par km → f(x) = 2x + 3.', 'Prix = 2x + 3.', 'taxi'],
  ], [
    Q('f(x) = 2x + 3. f(0) = ?', ['3', '0', '5'], 'L’ordonnée à l’origine.'),
    Q('f(x) = −x + 4 : la droite…', ['descend', 'monte', 'est horizontale'], 'a < 0.'),
    Q('Taxi : 3 € + 2 € par km. Prix pour 5 km ?', ['13 €', '10 €', '25 €'], '2 × 5 + 3.'),
    TRI('Linéaire ou affine (non linéaire) ?', ['Linéaire', 'Affine'], [['f(x) = 5x', 0], ['f(x) = 5x + 1', 1], ['f(x) = −x', 0], ['f(x) = 2 − x', 1]], 'Le + b.'),
  ]),
], final: [
  Q('f(x) = 4x − 1. f(2) = ?', ['7', '8', '9'], '8 − 1.'),
  Q('Une fonction linéaire représente…', ['une proportionnalité', 'un cercle', 'une parabole'], 'Proportionnalité.'),
  Q('f(x) = 3x + 5 : b = ?', ['5', '3', '8'], 'L’ordonnée à l’origine.'),
  Q('Augmenter de 50 % = multiplier par…', ['1,5', '0,5', '50'], '1 + 0,5.'),
  Q('f(x) = x² − 1. f(3) = ?', ['8', '5', '9'], '9 − 1.'),
  Q('Si a < 0, la droite…', ['descend', 'monte'], 'Elle descend.'),
] },

{ id: 'probas', e: '🎲', t: 'Les probabilités', mat: 'Maths', cl: '3e', levels: [
  LVL('🎲', 'Le vocabulaire', 'Expérience et issues', [
    ['🎲', 'Expérience aléatoire', 'Lancer un dé est une expérience <b>aléatoire</b> : on connaît les résultats possibles (les <b>issues</b>) mais pas lequel sortira.', 'Le hasard.', 'dice'],
    ['🎯', 'Événement', '« Obtenir un nombre pair » est un <b>événement</b> : il est réalisé par 2, 4 ou 6.', 'Un ensemble d’issues.', 'target'],
    ['🪙', 'Équiprobabilité', 'Si chaque issue a la même chance (dé équilibré), on parle d’équiprobabilité.', 'Même chance.', 'coin flip'],
  ], [
    Q('Combien d’issues pour un dé à 6 faces ?', ['6', '2', '12'], '1 à 6.'),
    Q('« Obtenir pair » avec un dé est réalisé par…', ['2, 4, 6', '1, 3, 5', '6 seulement'], 'Les nombres pairs.'),
    Q('Lancer une pièce a … issues.', ['2', '1', '3'], 'Pile ou face.'),
    Q('Une expérience aléatoire…', ['a un résultat dû au hasard', 'a toujours le même résultat', 'n’a pas de résultat'], 'Le hasard.'),
  ]),
  LVL('🧮', 'Calculer une probabilité', 'Cas favorables / cas possibles', [
    ['🧮', 'La formule', 'P = <b>nombre de cas favorables ÷ nombre de cas possibles</b>. P(obtenir 6) = 1/6.', 'Favorables / possibles.', 'calculator'],
    ['0️⃣', 'Entre 0 et 1', 'Une probabilité est entre <b>0</b> (impossible) et <b>1</b> (certain).', '0 ≤ P ≤ 1.', 'scale'],
    ['🔁', 'Le contraire', 'P(non A) = 1 − P(A). P(ne pas faire 6) = 5/6.', '1 − P.', 'opposite'],
  ], [
    Q('P(obtenir un nombre pair) avec un dé ?', ['1/2', '1/6', '2/6'], '3 cas sur 6.'),
    Q('Sac : 3 rouges, 7 bleues. P(rouge) ?', ['3/10', '3/7', '7/10'], '3 sur 10.'),
    Q('P(A) = 0,3. P(non A) = ?', ['0,7', '0,3', '1,3'], '1 − 0,3.'),
    Q('Une probabilité de 0 signifie…', ['impossible', 'certain', 'une chance sur deux'], 'Impossible.'),
  ]),
  LVL('🌳', 'Deux épreuves', 'L’arbre de probabilités', [
    ['🌳', 'L’arbre', 'Pour deux lancers de pièce, on dessine un <b>arbre</b> : PP, PF, FP, FF → 4 issues.', 'Un arbre.', 'tree diagram'],
    ['✖️', 'Multiplier', 'P(Pile puis Pile) = 1/2 × 1/2 = <b>1/4</b>.', 'On multiplie sur les branches.', 'multiply'],
    ['📊', 'Fréquence', 'Sur un très grand nombre de lancers, la <b>fréquence</b> se rapproche de la probabilité.', 'Loi des grands nombres.', 'chart'],
  ], [
    Q('Deux lancers de pièce : combien d’issues ?', ['4', '2', '3'], 'PP, PF, FP, FF.'),
    Q('P(deux fois Face) ?', ['1/4', '1/2', '2/4'], '1/2 × 1/2.'),
    Q('Sur 1 000 lancers de pièce, Pile sortira environ…', ['500 fois', '100 fois', '1 000 fois'], 'Fréquence ≈ 1/2.'),
    Q('Sur un arbre, on … les probabilités le long d’un chemin.', ['multiplie', 'additionne', 'soustrait'], 'On multiplie.'),
  ]),
], final: [
  Q('P(obtenir 3) avec un dé ?', ['1/6', '1/3', '3/6'], 'Un cas sur 6.'),
  Q('Une probabilité est toujours…', ['entre 0 et 1', 'plus grande que 1', 'négative'], '0 à 1.'),
  Q('Urne : 2 vertes, 3 jaunes. P(jaune) ?', ['3/5', '2/5', '3/2'], '3 sur 5.'),
  Q('P(A) = 1/4. P(non A) ?', ['3/4', '1/4', '4/1'], '1 − 1/4.'),
  Q('P(Pile, Pile, Pile) en 3 lancers ?', ['1/8', '1/6', '3/2'], '(1/2)³.'),
  Q('Un événement certain a une probabilité de…', ['1', '0', '1/2'], '1.'),
] },

{ id: 'argumenter', e: '🗣️', t: 'Argumenter et convaincre', mat: 'Français', cl: '3e', levels: [
  LVL('🗣️', 'Thèse et arguments', 'Défendre une idée', [
    ['🗣️', 'La thèse', 'La <b>thèse</b> est l’idée qu’on défend : « Les écrans doivent être limités. »', 'Ce qu’on pense.', 'debate'],
    ['🧱', 'L’argument', 'L’<b>argument</b> est la raison qui soutient la thèse : « car ils fatiguent les yeux ».', 'Pourquoi.', 'bricks'],
    ['📌', 'L’exemple', 'L’<b>exemple</b> illustre l’argument : « Après 3 h de jeu, on a souvent mal à la tête. »', 'Un cas concret.', 'pin'],
  ], [
    Q('L’idée qu’on défend s’appelle…', ['la thèse', 'l’exemple', 'la conclusion'], 'La thèse.'),
    Q('« Le sport est bon pour la santé car il renforce le cœur. » L’argument est…', ['il renforce le cœur', 'le sport', 'la santé'], 'La raison.'),
    TRI('Thèse, argument ou exemple ?', ['Thèse', 'Argument', 'Exemple'], [['Il faut lire chaque jour.', 0], ['car la lecture enrichit le vocabulaire', 1], ['comme Léa, qui a progressé en lisant', 2]], 'Idée, raison, cas concret.'),
    Q('Un exemple sert à…', ['illustrer un argument', 'remplacer la thèse', 'conclure'], 'Illustrer.'),
  ]),
  LVL('🔗', 'Les connecteurs', 'Organiser son texte', [
    ['➕', 'Ajouter', 'D’abord, ensuite, de plus, enfin.', 'Ajouter des idées.', 'steps'],
    ['⚖️', 'S’opposer', 'Mais, cependant, pourtant, en revanche.', 'Nuancer.', 'balance'],
    ['🎯', 'Conclure', 'Donc, ainsi, en conclusion, c’est pourquoi.', 'Conclure.', 'target'],
  ], [
    Q('Lequel exprime une opposition ?', ['cependant', 'de plus', 'donc'], 'Cependant.'),
    Q('Lequel sert à conclure ?', ['en conclusion', 'd’abord', 'mais'], 'En conclusion.'),
    PAIR('Relie le connecteur à son rôle.', [['de plus', 'ajouter'], ['pourtant', 's’opposer'], ['donc', 'conclure']], 'Les connecteurs.'),
    Q('« Il pleut, … nous sortons. » (opposition)', ['pourtant', 'donc', 'ensuite'], 'Opposition.'),
  ]),
  LVL('✍️', 'Rédiger', 'Le plan du brevet', [
    ['✍️', 'Introduction', 'On présente le sujet et on annonce sa position.', 'Présenter.', 'notebook'],
    ['🧱', 'Développement', 'Un paragraphe par argument : argument + explication + exemple.', '1 paragraphe = 1 argument.', 'paragraphs'],
    ['🏁', 'Conclusion', 'On résume et on ouvre (une question, une piste).', 'Résumer et ouvrir.', 'finish line'],
  ], [
    ORD('Remets le plan dans l’ordre.', ['Introduction', 'Développement', 'Conclusion'], 'Le plan classique.'),
    Q('Dans le développement, un paragraphe contient…', ['un argument expliqué et illustré', 'toute la thèse', 'la conclusion'], 'Un argument.'),
    Q('La conclusion sert à…', ['résumer et ouvrir', 'donner un nouvel argument', 'présenter le sujet'], 'Résumer.'),
    Q('Convaincre, c’est…', ['faire changer d’avis avec des arguments', 'crier plus fort', 'ignorer l’autre'], 'Arguments.'),
  ]),
], final: [
  Q('La thèse est…', ['l’idée défendue', 'un exemple', 'un connecteur'], 'L’idée.'),
  Q('« En revanche » exprime…', ['une opposition', 'un ajout', 'une conclusion'], 'Opposition.'),
  Q('Un bon paragraphe argumentatif contient…', ['argument, explication, exemple', 'trois thèses', 'seulement un exemple'], 'AEE.'),
  Q('« C’est pourquoi » sert à…', ['conclure', 'ajouter', 's’opposer'], 'Conclure.'),
  Q('L’introduction…', ['présente le sujet', 'donne tous les exemples', 'résume tout'], 'Présenter.'),
  Q('« De plus » sert à…', ['ajouter un argument', 'conclure', 'nuancer'], 'Ajouter.'),
] },

{ id: 'guerres', e: '🕊️', t: 'Les deux guerres mondiales', mat: 'Histoire-Géo', cl: '3e', levels: [
  LVL('🪖', 'La Première Guerre mondiale', '1914-1918', [
    ['🪖', 'Une guerre mondiale', 'De <b>1914 à 1918</b>, la Triple Entente (France, Royaume-Uni, Russie…) affronte les Empires centraux (Allemagne, Autriche-Hongrie…).', '1914-1918.', 'ww1 memorial'],
    ['🕳️', 'Les tranchées', 'Les soldats (les « poilus ») vivent dans des <b>tranchées</b>, dans la boue et le froid. <b>Verdun</b> (1916) est une bataille terrible.', 'Verdun, 1916.', 'trenches'],
    ['🕊️', 'L’armistice', 'Le <b>11 novembre 1918</b>, l’armistice met fin aux combats. Environ 10 millions de soldats sont morts.', '11 novembre 1918.', 'poppy'],
  ], [
    Q('La Première Guerre mondiale dure de…', ['1914 à 1918', '1939 à 1945', '1789 à 1799'], '1914-1918.'),
    Q('Les soldats français étaient surnommés…', ['les poilus', 'les grognards', 'les chevaliers'], 'Les poilus.'),
    Q('L’armistice est signé le…', ['11 novembre 1918', '8 mai 1945', '14 juillet 1789'], '11 novembre.'),
    Q('Verdun est…', ['une grande bataille de 1916', 'un traité de paix', 'un roi'], 'Bataille de 1916.'),
  ]),
  LVL('🌍', 'La Seconde Guerre mondiale', '1939-1945', [
    ['🌍', 'Le début', 'En <b>1939</b>, l’Allemagne nazie d’<b>Hitler</b> envahit la Pologne : c’est le début de la guerre.', '1939.', 'ww2 map'],
    ['🇫🇷', 'La France occupée', 'En 1940, la France est vaincue et occupée. Le <b>18 juin 1940</b>, le général <b>de Gaulle</b> appelle à la résistance depuis Londres.', 'Appel du 18 juin.', 'de gaulle'],
    ['🕊️', 'La fin', 'Le <b>8 mai 1945</b>, l’Allemagne capitule en Europe. La guerre se termine en septembre 1945 avec le Japon.', '8 mai 1945.', 'victory celebration'],
  ], [
    Q('La Seconde Guerre mondiale commence en…', ['1939', '1914', '1945'], '1939.'),
    Q('Qui lance l’appel du 18 juin 1940 ?', ['le général de Gaulle', 'Hitler', 'Napoléon'], 'De Gaulle, depuis Londres.'),
    Q('La capitulation allemande en Europe a lieu le…', ['8 mai 1945', '11 novembre 1918', '6 juin 1944'], '8 mai 1945.'),
    ORD('Remets dans l’ordre.', ['Début de la Première Guerre', 'Armistice de 1918', 'Début de la Seconde Guerre', 'Fin de la Seconde Guerre'], '1914, 1918, 1939, 1945.'),
  ]),
  LVL('🕯️', 'Les crimes et la mémoire', 'Ne pas oublier', [
    ['🕯️', 'Le génocide', 'Les nazis ont organisé l’extermination des <b>Juifs</b> d’Europe (environ 6 millions de morts) : c’est la <b>Shoah</b>. Les Tsiganes ont aussi été victimes d’un génocide.', 'La Shoah.', 'memorial candles'],
    ['✊', 'La Résistance', 'Des femmes et des hommes ont résisté à l’occupation : journaux clandestins, sabotages, renseignement.', 'Résister.', 'resistance'],
    ['🏛️', 'La mémoire', 'Les commémorations (11 novembre, 8 mai) et l’ONU (1945) visent à préserver la paix.', 'Se souvenir pour la paix.', 'memorial'],
  ], [
    Q('La Shoah désigne…', ['le génocide des Juifs par les nazis', 'une bataille', 'un traité'], 'Le génocide.'),
    Q('L’ONU est créée en…', ['1945', '1918', '1789'], 'Après la guerre.'),
    Q('Les résistants…', ['luttaient contre l’occupation', 'aidaient les nazis', 'étaient neutres'], 'Ils résistaient.'),
    PAIR('Relie la date à l’événement.', [['11 novembre 1918', 'armistice'], ['18 juin 1940', 'appel de De Gaulle'], ['8 mai 1945', 'capitulation allemande']], 'Les dates clés.'),
  ]),
], final: [
  Q('Qui dirige l’Allemagne nazie ?', ['Hitler', 'Guillaume II', 'Staline'], 'Hitler.'),
  Q('Le débarquement en Normandie a lieu le…', ['6 juin 1944', '8 mai 1945', '11 novembre 1918'], 'Le D-Day.'),
  Q('Les tranchées sont liées à…', ['la Première Guerre mondiale', 'la Révolution française', 'la Préhistoire'], '14-18.'),
  Q('Le 11 novembre commémore…', ['l’armistice de 1918', 'la fin de 1945', 'la prise de la Bastille'], 'L’armistice.'),
  Q('L’ONU a pour but…', ['préserver la paix', 'faire la guerre', 'élire un roi'], 'La paix.'),
  Q('La Seconde Guerre mondiale se termine en…', ['1945', '1918', '1950'], '1945.'),
] },

{ id: 'genetique', e: '🧬', t: 'L’ADN et l’hérédité', mat: 'SVT', cl: '3e', levels: [
  LVL('🧬', 'Les chromosomes', 'Le programme de la cellule', [
    ['🧬', 'Dans le noyau', 'Chaque cellule a un <b>noyau</b> qui contient des <b>chromosomes</b>, faits d’<b>ADN</b>.', 'Noyau → chromosomes → ADN.', 'dna helix'],
    ['🔢', '46 chromosomes', 'L’humain a <b>46 chromosomes</b>, rangés en <b>23 paires</b> : une moitié vient de la mère, l’autre du père.', '23 paires.', 'karyotype'],
    ['👫', 'XX ou XY', 'La 23e paire détermine le sexe : <b>XX</b> chez la femme, <b>XY</b> chez l’homme.', 'XX / XY.', 'xy chromosomes'],
  ], [
    Q('Combien de chromosomes chez l’humain ?', ['46', '23', '92'], '23 paires.'),
    Q('Les chromosomes se trouvent dans…', ['le noyau', 'la peau seulement', 'le sang uniquement'], 'Le noyau.'),
    Q('Les chromosomes sont faits d’…', ['ADN', 'eau seulement', 'os'], 'ADN.'),
    Q('Les chromosomes sexuels d’un homme ?', ['XY', 'XX', 'YY'], 'XY.'),
  ]),
  LVL('🧩', 'Les gènes', 'Des caractères héréditaires', [
    ['🧩', 'Un gène', 'Un <b>gène</b> est un morceau d’ADN qui détermine un <b>caractère</b> (groupe sanguin, couleur des yeux…).', 'Gène → caractère.', 'puzzle'],
    ['🔀', 'Les allèles', 'Un gène peut exister en plusieurs versions : les <b>allèles</b> (ex. groupe sanguin A, B ou O).', 'Versions d’un gène.', 'variants'],
    ['🌍', 'L’environnement', 'Certains caractères dépendent aussi de l’<b>environnement</b> : bronzage, musculature.', 'Gènes + environnement.', 'sun tan'],
  ], [
    Q('Un gène détermine…', ['un caractère', 'un chromosome entier', 'l’âge'], 'Un caractère.'),
    Q('Les différentes versions d’un gène sont…', ['des allèles', 'des cellules', 'des noyaux'], 'Allèles.'),
    TRI('Héréditaire ou lié à l’environnement ?', ['Surtout héréditaire', 'Lié à l’environnement'], [['groupe sanguin', 0], ['bronzage', 1], ['couleur naturelle des yeux', 0], ['musculature d’un sportif', 1]], 'Gènes ou mode de vie.'),
    Q('Le groupe sanguin est déterminé par…', ['un gène', 'l’alimentation', 'le sport'], 'Un gène.'),
  ]),
  LVL('👶', 'La transmission', 'Pourquoi on est unique', [
    ['🥚', 'Les cellules reproductrices', 'Les <b>gamètes</b> (ovule, spermatozoïde) ont <b>23 chromosomes</b> seulement : un de chaque paire.', '23 dans chaque gamète.', 'cells'],
    ['➕', 'La fécondation', 'À la fécondation, 23 + 23 = <b>46</b> : l’enfant a la moitié des chromosomes de chaque parent.', 'Moitié-moitié.', 'family'],
    ['🌟', 'Unique', 'Le hasard du tri des chromosomes fait que chaque enfant est <b>unique</b> (sauf les vrais jumeaux).', 'Chacun est unique.', 'star'],
  ], [
    Q('Un gamète contient…', ['23 chromosomes', '46 chromosomes', '92 chromosomes'], 'La moitié.'),
    Q('À la fécondation, on obtient…', ['46 chromosomes', '23 chromosomes', '69 chromosomes'], '23 + 23.'),
    Q('Pourquoi frères et sœurs sont-ils différents ?', ['le hasard du tri des chromosomes', 'ils ne mangent pas pareil', 'ils n’ont pas les mêmes parents'], 'Le hasard.'),
    Q('Les vrais jumeaux ont…', ['le même ADN', 'un ADN totalement différent', 'pas d’ADN'], 'Même ADN.'),
  ]),
], final: [
  Q('L’ADN se trouve dans…', ['les chromosomes', 'les ongles uniquement', 'l’air'], 'Les chromosomes.'),
  Q('L’humain a combien de paires de chromosomes ?', ['23', '46', '12'], '23 paires.'),
  Q('Une femme a les chromosomes…', ['XX', 'XY', 'YY'], 'XX.'),
  Q('Un allèle est…', ['une version d’un gène', 'une cellule', 'un organe'], 'Une version.'),
  Q('Un spermatozoïde contient…', ['23 chromosomes', '46 chromosomes'], 'La moitié.'),
  Q('Chaque enfant est unique grâce…', ['au hasard de la transmission', 'au hasard des repas', 'à l’école'], 'Le hasard.'),
] },

{ id: 'energie', e: '⚡', t: 'L’électricité : tension, intensité, énergie', mat: 'Physique-Chimie', cl: '3e', levels: [
  LVL('⚡', 'Tension et intensité', 'Volts et ampères', [
    ['🔋', 'La tension', 'La <b>tension</b> U se mesure en <b>volts (V)</b> avec un <b>voltmètre</b> branché en dérivation.', 'U en volts.', 'battery'],
    ['➡️', 'L’intensité', 'L’<b>intensité</b> I du courant se mesure en <b>ampères (A)</b> avec un <b>ampèremètre</b> branché en série.', 'I en ampères.', 'electric current'],
    ['🏠', 'À la maison', 'Le courant du secteur a une tension de <b>230 V</b> : dangereux !', '230 V.', 'power outlet'],
  ], [
    Q('La tension se mesure en…', ['volts', 'ampères', 'watts'], 'V.'),
    Q('L’ampèremètre se branche…', ['en série', 'en dérivation'], 'En série.'),
    Q('La tension du secteur en France ?', ['230 V', '12 V', '1 000 V'], '230 V.'),
    PAIR('Relie.', [['tension', 'volt'], ['intensité', 'ampère'], ['voltmètre', 'en dérivation']], 'Grandeurs et appareils.'),
  ]),
  LVL('🧮', 'La loi d’Ohm', 'U = R × I', [
    ['🧮', 'La formule', 'Pour une résistance : <b>U = R × I</b>. R en ohms (Ω).', 'U = RI.', 'resistor'],
    ['🔢', 'Exemple', 'R = 100 Ω, I = 0,05 A → U = 100 × 0,05 = <b>5 V</b>.', 'On multiplie.', 'calculator'],
    ['🔁', 'Retrouver I ou R', 'I = U ÷ R et R = U ÷ I.', 'Le triangle U, R, I.', 'triangle'],
  ], [
    Q('R = 50 Ω, I = 0,2 A. U = ?', ['10 V', '250 V', '0,004 V'], '50 × 0,2.'),
    Q('U = 12 V, R = 6 Ω. I = ?', ['2 A', '72 A', '0,5 A'], '12 ÷ 6.'),
    Q('La résistance se mesure en…', ['ohms', 'volts', 'ampères'], 'Ω.'),
    Q('U = 9 V, I = 0,3 A. R = ?', ['30 Ω', '2,7 Ω', '3 Ω'], '9 ÷ 0,3.'),
  ]),
  LVL('💡', 'Puissance et énergie', 'Watts et kilowattheures', [
    ['💡', 'La puissance', '<b>P = U × I</b>, en <b>watts (W)</b>. Une lampe de 10 W consomme moins qu’un radiateur de 2 000 W.', 'P = UI.', 'light bulb'],
    ['⏱️', 'L’énergie', '<b>E = P × t</b>. Avec P en kW et t en heures, E est en <b>kWh</b> (ce que facture le fournisseur).', 'E = P × t.', 'electric meter'],
    ['🌱', 'Économiser', 'Éteindre les appareils en veille, choisir des LED : moins d’énergie consommée.', 'Les bons gestes.', 'led bulb'],
  ], [
    Q('P = U × I. U = 230 V, I = 2 A. P = ?', ['460 W', '232 W', '115 W'], '230 × 2.'),
    Q('Un appareil de 2 kW fonctionne 3 h. E = ?', ['6 kWh', '5 kWh', '0,67 kWh'], '2 × 3.'),
    Q('La facture d’électricité est en…', ['kWh', 'volts', 'ampères'], 'kWh.'),
    Q('Pour économiser l’énergie, on…', ['éteint les appareils en veille', 'laisse tout allumé', 'ouvre le frigo'], 'Éteindre.'),
  ]),
], final: [
  Q('U = R × I s’appelle…', ['la loi d’Ohm', 'le théorème de Pythagore', 'la loi des nœuds'], 'Ohm.'),
  Q('R = 20 Ω, I = 0,5 A. U = ?', ['10 V', '40 V', '20,5 V'], '20 × 0,5.'),
  Q('La puissance se mesure en…', ['watts', 'ohms', 'kWh'], 'W.'),
  Q('Un radiateur de 1,5 kW pendant 2 h consomme…', ['3 kWh', '1,5 kWh', '0,75 kWh'], '1,5 × 2.'),
  Q('Le voltmètre se branche…', ['en dérivation', 'en série'], 'En dérivation.'),
  Q('U = 6 V, R = 3 Ω. I = ?', ['2 A', '18 A', '0,5 A'], '6 ÷ 3.'),
] },

{ id: 'comparatifs', e: '🏆', t: 'Comparatifs et superlatifs (anglais)', mat: 'Anglais', cl: '3e', levels: [
  LVL('📏', 'Le comparatif', 'Plus … que', [
    ['📏', 'Adjectifs courts', 'On ajoute <b>-er + than</b> : tall → <b>taller than</b> (plus grand que).', '-er than.', 'tall short'],
    ['📚', 'Adjectifs longs', 'On met <b>more … than</b> : more interesting than.', 'More … than.', 'books'],
    ['🔤', 'Orthographe', 'big → bi<b>gg</b>er (consonne doublée), happy → happ<b>ier</b> (y → ier).', 'Bigger, happier.', 'spelling'],
  ], [
    Q('My brother is ___ than me. (tall)', ['taller', 'more tall', 'tallest'], 'Court : -er.'),
    Q('This film is ___ than the book. (interesting)', ['more interesting', 'interestinger', 'most interesting'], 'Long : more.'),
    Q('Comparatif de « big » ?', ['bigger', 'biger', 'more big'], 'Consonne doublée.'),
    Q('Comparatif de « happy » ?', ['happier', 'happyer', 'more happy'], 'y → ier.'),
  ]),
  LVL('🏆', 'Le superlatif', 'Le plus …', [
    ['🏆', 'Adjectifs courts', '<b>the + -est</b> : the tallest (le plus grand).', 'The -est.', 'trophy'],
    ['🌟', 'Adjectifs longs', '<b>the most …</b> : the most beautiful.', 'The most.', 'star'],
    ['⚠️', 'Les irréguliers', 'good → better → <b>the best</b> ; bad → worse → <b>the worst</b> ; far → further → the furthest.', 'Best, worst.', 'medal'],
  ], [
    Q('Everest is ___ mountain in the world. (high)', ['the highest', 'the most high', 'higher'], 'Court : the -est.'),
    Q('She is ___ singer. (good)', ['the best', 'the goodest', 'the most good'], 'Irrégulier.'),
    Q('It was ___ day of my life. (bad)', ['the worst', 'the baddest', 'the most bad'], 'Bad → worst.'),
    PAIR('Relie.', [['good', 'better'], ['bad', 'worse'], ['big', 'bigger']], 'Les comparatifs.'),
  ]),
  LVL('🟰', 'L’égalité', 'Aussi … que', [
    ['🟰', 'As … as', 'Aussi … que : <b>as tall as</b> (aussi grand que).', 'As … as.', 'twins'],
    ['🚫', 'Not as … as', 'Pas aussi … que : He is <b>not as fast as</b> me.', 'Not as … as.', 'race'],
    ['🔽', 'Less … than', 'Moins … que : <b>less expensive than</b>.', 'Less … than.', 'price'],
  ], [
    Q('« as old as » veut dire…', ['aussi vieux que', 'plus vieux que', 'le plus vieux'], 'Égalité.'),
    Q('This bag is ___ expensive than that one. (moins)', ['less', 'more', 'as'], 'Less … than.'),
    Q('He is not ___ strong ___ his father.', ['as / as', 'more / than', 'the / est'], 'Not as … as.'),
    TRI('Comparatif ou superlatif ?', ['Comparatif', 'Superlatif'], [['faster than', 0], ['the fastest', 1], ['more famous than', 0], ['the most famous', 1]], 'Than ou the.'),
  ]),
], final: [
  Q('London is ___ than Paris. (big)', ['bigger', 'more big', 'biggest'], 'Bigger.'),
  Q('This is ___ book. (good)', ['the best', 'the better', 'the goodest'], 'Best.'),
  Q('Maths is ___ difficult than art. (plus)', ['more', 'most', 'as'], 'More … than.'),
  Q('Superlatif de « funny » ?', ['the funniest', 'the most funny', 'the funnyest'], 'y → iest.'),
  Q('« as fast as » = ?', ['aussi rapide que', 'plus rapide que', 'le plus rapide'], 'Égalité.'),
  Q('Comparatif de « bad » ?', ['worse', 'badder', 'more bad'], 'Worse.'),
] },
])(BIBH))
