// Izi School : bibliothèque — 5e (2e lot)
BIB_RAW.push(...(({ Q, TRI, PAIR, ORD, LVL }) => [
{ id: 'parallelo', e: '▱', t: 'Le parallélogramme', mat: 'Maths', cl: '5e', levels: [
  LVL('▱', 'Définition', 'Côtés opposés parallèles', [
    ['▱', 'Ce que c’est', 'Un <b>parallélogramme</b> est un quadrilatère dont les côtés opposés sont <b>parallèles</b> deux à deux.', 'Parallèles deux à deux.', 'parallelogram'],
    ['📏', 'Les côtés', 'Ses côtés opposés ont la <b>même longueur</b>.', 'Même longueur.', 'ruler'],
    ['🎯', 'Le centre', 'Ses diagonales se coupent en leur <b>milieu</b> : c’est son centre de symétrie.', 'Diagonales → milieu.', 'target'],
  ], [
    Q('Un parallélogramme a ses côtés opposés…', ['parallèles', 'perpendiculaires'], 'Parallèles.'),
    Q('Ses diagonales se coupent…', ['en leur milieu', 'à angle droit toujours', 'jamais'], 'En leur milieu.'),
    Q('ABCD parallélogramme, AB = 6 cm. CD = ?', ['6 cm', '3 cm', '12 cm'], 'Côtés opposés égaux.'),
    Q('Un parallélogramme a un centre de…', ['symétrie', 'gravité seulement'], 'Symétrie.'),
  ]),
  LVL('📐', 'Les angles', 'Opposés égaux', [
    ['📐', 'Angles opposés', 'Ses angles opposés sont <b>égaux</b>.', 'Opposés égaux.', 'angles'],
    ['➕', 'Angles consécutifs', 'Deux angles consécutifs font <b>180°</b> ensemble.', 'Somme 180°.', 'plus'],
    ['🔢', 'Exemple', 'Si un angle fait 70°, l’angle voisin fait 110°, l’opposé 70°.', '70 et 110.', 'calculator'],
  ], [
    Q('Un angle fait 65°. L’angle opposé fait…', ['65°', '115°', '25°'], 'Opposés égaux.'),
    Q('Un angle fait 65°. Un angle consécutif fait…', ['115°', '65°', '295°'], '180 − 65.'),
    Q('La somme des 4 angles d’un parallélogramme ?', ['360°', '180°', '90°'], 'Quadrilatère.'),
    Q('Deux angles consécutifs sont…', ['supplémentaires (180°)', 'égaux toujours'], '180°.'),
  ]),
  LVL('🔷', 'Les cas particuliers', 'Rectangle, losange, carré', [
    ['▭', 'Rectangle', 'Parallélogramme avec un <b>angle droit</b> (diagonales de même longueur).', 'Un angle droit.', 'rectangle'],
    ['🔶', 'Losange', 'Parallélogramme avec <b>deux côtés consécutifs égaux</b> (diagonales perpendiculaires).', 'Côtés égaux.', 'diamond'],
    ['⬜', 'Carré', 'À la fois rectangle et losange.', 'Les deux.', 'square'],
  ], [
    Q('Un parallélogramme avec un angle droit est…', ['un rectangle', 'un losange', 'un trapèze'], 'Rectangle.'),
    Q('Les diagonales d’un losange sont…', ['perpendiculaires', 'parallèles'], 'Perpendiculaires.'),
    Q('Un carré est…', ['rectangle et losange', 'ni l’un ni l’autre'], 'Les deux.'),
    PAIR('Relie.', [['rectangle', 'diagonales de même longueur'], ['losange', 'diagonales perpendiculaires'], ['parallélogramme', 'diagonales de même milieu']], 'Les propriétés.'),
  ]),
], final: [
  Q('Dans un parallélogramme, les côtés opposés sont…', ['parallèles et égaux', 'perpendiculaires'], 'Parallèles et égaux.'),
  Q('Un angle de 100° : son consécutif ?', ['80°', '100°', '260°'], '180 − 100.'),
  Q('Les diagonales d’un rectangle sont…', ['de même longueur', 'perpendiculaires toujours'], 'Même longueur.'),
  Q('Un losange a…', ['4 côtés égaux', '4 angles droits'], '4 côtés égaux.'),
  Q('Les diagonales d’un parallélogramme se coupent…', ['en leur milieu', 'au tiers'], 'Milieu.'),
  Q('Somme des angles d’un parallélogramme ?', ['360°', '180°'], '360°.'),
] },

{ id: 'cercle', e: '⭕', t: 'Le cercle : périmètre et aire', mat: 'Maths', cl: '5e', levels: [
  LVL('⭕', 'Le vocabulaire', 'Centre, rayon, diamètre', [
    ['⭕', 'Centre et rayon', 'Tous les points du cercle sont à la même distance du <b>centre</b> : le <b>rayon</b> r.', 'Rayon.', 'circle'],
    ['↔️', 'Le diamètre', 'Le <b>diamètre</b> traverse le cercle en passant par le centre : <b>d = 2 × r</b>.', 'd = 2r.', 'diameter'],
    ['🥧', 'Le nombre π', '<b>π ≈ 3,14</b>. C’est le rapport entre le périmètre et le diamètre de tout cercle.', 'π ≈ 3,14.', 'pi'],
  ], [
    Q('Rayon 5 cm → diamètre ?', ['10 cm', '2,5 cm', '25 cm'], 'd = 2r.'),
    Q('Diamètre 12 cm → rayon ?', ['6 cm', '24 cm', '12 cm'], 'r = d ÷ 2.'),
    Q('π vaut environ…', ['3,14', '2,71', '1,41'], 'π ≈ 3,14.'),
    Q('Le diamètre passe par…', ['le centre', 'le bord seulement'], 'Le centre.'),
  ]),
  LVL('🧵', 'Le périmètre', 'P = 2πr', [
    ['🧵', 'La formule', 'Périmètre du cercle : <b>P = 2 × π × r</b> (ou π × d).', '2πr.', 'string circle'],
    ['🔢', 'Exemple', 'r = 10 cm : P ≈ 2 × 3,14 × 10 = <b>62,8 cm</b>.', 'Calcul.', 'calculator'],
    ['🚲', 'Dans la vie', 'Une roue de diamètre 60 cm avance de 188,4 cm à chaque tour.', 'Un tour de roue.', 'bicycle wheel'],
  ], [
    Q('r = 5 cm. P ≈ ?', ['31,4 cm', '15,7 cm', '78,5 cm'], '2 × 3,14 × 5.'),
    Q('d = 10 cm. P ≈ ?', ['31,4 cm', '62,8 cm', '10 cm'], 'π × d.'),
    Q('La formule du périmètre ?', ['2 × π × r', 'π × r²', 'r × r'], '2πr.'),
    Q('Une roue de 1 m de diamètre fait un tour : distance ≈ ?', ['3,14 m', '1 m', '6,28 m'], 'π × 1.'),
  ]),
  LVL('🟢', 'L’aire du disque', 'A = πr²', [
    ['🟢', 'La formule', 'Aire du disque : <b>A = π × r × r</b> (π r²).', 'π r².', 'pizza'],
    ['🔢', 'Exemple', 'r = 3 cm : A ≈ 3,14 × 9 = <b>28,26 cm²</b>.', 'r² d’abord.', 'calculator'],
    ['⚠️', 'Ne pas confondre', 'Périmètre = 2πr (cm). Aire = πr² (cm²).', 'Unités différentes.', 'warning'],
  ], [
    Q('r = 10 cm. A ≈ ?', ['314 cm²', '62,8 cm²', '31,4 cm²'], '3,14 × 100.'),
    Q('r = 2 cm. A ≈ ?', ['12,56 cm²', '6,28 cm²', '4 cm²'], '3,14 × 4.'),
    TRI('Périmètre ou aire ?', ['Périmètre', 'Aire'], [['2πr', 0], ['πr²', 1], ['en cm', 0], ['en cm²', 1]], 'Les formules.'),
    Q('Une pizza de rayon 15 cm a une aire ≈ ?', ['706,5 cm²', '94,2 cm²', '47,1 cm²'], '3,14 × 225.'),
  ]),
], final: [
  Q('Rayon 4 cm : diamètre ?', ['8 cm', '2 cm', '16 cm'], '2r.'),
  Q('r = 1 m. P ≈ ?', ['6,28 m', '3,14 m', '1 m'], '2πr.'),
  Q('r = 1 m. A ≈ ?', ['3,14 m²', '6,28 m²', '1 m²'], 'πr².'),
  Q('L’aire du disque se calcule avec…', ['π × r²', '2 × π × r'], 'πr².'),
  Q('π est environ égal à…', ['3,14', '31,4'], '3,14.'),
  Q('d = 20 cm. P ≈ ?', ['62,8 cm', '31,4 cm', '125,6 cm'], 'π × 20.'),
] },

{ id: 'decouvertes', e: '⛵', t: 'Les grandes découvertes', mat: 'Histoire-Géo', cl: '5e', levels: [
  LVL('⛵', 'Pourquoi partir ?', 'XVe siècle', [
    ['⛵', 'Les épices', 'Les Européens veulent atteindre l’<b>Asie</b> par la mer pour acheter <b>épices</b> et soie sans intermédiaires.', 'Les épices.', 'spices'],
    ['🧭', 'Les progrès', 'La <b>caravelle</b> (bateau rapide), la <b>boussole</b> et l’astrolabe permettent de naviguer loin.', 'Caravelle, boussole.', 'caravel'],
    ['👑', 'Les rois', 'Les rois d’Espagne et du Portugal financent les expéditions.', 'Espagne, Portugal.', 'kings'],
  ], [
    Q('Les Européens cherchaient surtout…', ['les épices d’Asie', 'du pétrole', 'des ordinateurs'], 'Épices.'),
    Q('Le bateau des grandes découvertes :', ['la caravelle', 'le paquebot', 'le sous-marin'], 'Caravelle.'),
    Q('Quels pays lancent les expéditions ?', ['Espagne et Portugal', 'Japon et Chine', 'Suède et Norvège'], 'Espagne, Portugal.'),
    Q('La boussole sert à…', ['trouver le nord', 'mesurer la vitesse'], 'Le nord.'),
  ]),
  LVL('🌎', 'Les voyages', 'Colomb, Vasco de Gama, Magellan', [
    ['🌎', 'Christophe Colomb', 'En <b>1492</b>, Colomb, financé par l’Espagne, atteint l’<b>Amérique</b> en croyant arriver en Inde.', '1492.', 'columbus ship'],
    ['🌍', 'Vasco de Gama', 'En 1498, le Portugais <b>Vasco de Gama</b> atteint l’Inde en contournant l’Afrique.', '1498.', 'africa coast'],
    ['🔄', 'Magellan', 'L’expédition de <b>Magellan</b> (1519-1522) fait le premier <b>tour du monde</b>.', 'Tour du monde.', 'world map'],
  ], [
    Q('Christophe Colomb atteint l’Amérique en…', ['1492', '1789', '1066'], '1492.'),
    Q('Colomb pensait arriver…', ['en Inde', 'en Amérique', 'en Afrique'], 'Aux Indes.'),
    Q('Le premier tour du monde est l’expédition de…', ['Magellan', 'Colomb', 'Napoléon'], 'Magellan.'),
    PAIR('Relie.', [['Colomb', 'Amérique'], ['Vasco de Gama', 'route de l’Inde'], ['Magellan', 'tour du monde']], 'Les navigateurs.'),
  ]),
  LVL('⚖️', 'Les conséquences', 'Un monde transformé', [
    ['⚔️', 'Les conquêtes', 'Les Espagnols conquièrent les empires <b>aztèque</b> et <b>inca</b>. Les populations amérindiennes sont décimées (guerres, maladies).', 'Aztèques, Incas.', 'aztec temple'],
    ['🔁', 'Les échanges', 'Nouveaux produits en Europe : <b>pomme de terre</b>, tomate, maïs, cacao.', 'Pomme de terre, cacao.', 'potatoes'],
    ['⛓️', 'L’esclavage', 'Plus tard se met en place la <b>traite</b> des Africains réduits en esclavage vers l’Amérique.', 'La traite.', 'chains'],
  ], [
    Q('Quel aliment vient d’Amérique ?', ['la pomme de terre', 'le blé', 'le riz'], 'Pomme de terre.'),
    Q('L’empire aztèque se trouvait…', ['au Mexique', 'en Inde', 'en Égypte'], 'Mexique.'),
    Q('Les populations amérindiennes ont beaucoup souffert à cause…', ['des guerres et des maladies', 'des tempêtes seulement'], 'Guerres, maladies.'),
    ORD('Remets dans l’ordre.', ['Colomb en Amérique', 'Vasco de Gama en Inde', 'Tour du monde de Magellan'], '1492, 1498, 1522.'),
  ]),
], final: [
  Q('1492 est l’année…', ['du premier voyage de Colomb vers l’Amérique', 'de la Révolution'], 'Colomb.'),
  Q('Le cacao vient…', ['d’Amérique', 'd’Europe'], 'Amérique.'),
  Q('L’empire inca se trouvait…', ['au Pérou', 'en Chine'], 'Pérou.'),
  Q('Magellan a réalisé…', ['le premier tour du monde', 'la découverte de la Lune'], 'Tour du monde.'),
  Q('La caravelle est…', ['un navire', 'un instrument de musique'], 'Navire.'),
  Q('Vasco de Gama a atteint…', ['l’Inde', 'l’Amérique'], 'L’Inde.'),
] },

{ id: 'renaissance', e: '🎨', t: 'La Renaissance', mat: 'Histoire-Géo', cl: '5e', levels: [
  LVL('🎨', 'Un renouveau', 'XVe-XVIe siècles', [
    ['🎨', 'Renaître', 'La <b>Renaissance</b> (XVe-XVIe siècles) est un renouveau des arts et des sciences, né en <b>Italie</b>.', 'Né en Italie.', 'florence'],
    ['🏛️', 'L’Antiquité', 'Les artistes et savants redécouvrent les œuvres de la Grèce et de Rome.', 'Retour aux Anciens.', 'statue'],
    ['🧑‍🎨', 'L’humanisme', 'Les <b>humanistes</b> (comme Érasme) placent l’homme et le savoir au centre.', 'L’homme au centre.', 'books'],
  ], [
    Q('La Renaissance commence en…', ['Italie', 'Russie', 'Chine'], 'Italie.'),
    Q('Les humanistes s’intéressent…', ['à l’homme et au savoir', 'à la guerre seulement'], 'Homme et savoir.'),
    Q('La Renaissance redécouvre…', ['l’Antiquité', 'la Préhistoire'], 'Grèce et Rome.'),
    Q('La Renaissance se situe aux…', ['XVe-XVIe siècles', 'XXe siècle'], 'XVe-XVIe.'),
  ]),
  LVL('🖼️', 'Les artistes', 'Léonard, Michel-Ange', [
    ['🖼️', 'Léonard de Vinci', 'Peintre (la <b>Joconde</b>), ingénieur, inventeur : un génie universel.', 'La Joconde.', 'mona lisa louvre'],
    ['🗿', 'Michel-Ange', 'Sculpteur (le <b>David</b>) et peintre du plafond de la chapelle Sixtine.', 'David.', 'david statue'],
    ['🏰', 'En France', 'François Ier fait venir Léonard en France. Châteaux de la Loire : Chambord.', 'Chambord.', 'chambord'],
  ], [
    Q('Qui a peint la Joconde ?', ['Léonard de Vinci', 'Michel-Ange', 'Picasso'], 'Léonard.'),
    Q('Le David est une sculpture de…', ['Michel-Ange', 'Léonard'], 'Michel-Ange.'),
    Q('Quel roi français accueille Léonard de Vinci ?', ['François Ier', 'Louis XIV', 'Napoléon'], 'François Ier.'),
    PAIR('Relie.', [['Léonard de Vinci', 'la Joconde'], ['Michel-Ange', 'le David'], ['François Ier', 'Chambord']], 'Les grands noms.'),
  ]),
  LVL('📚', 'L’imprimerie', 'Les livres se répandent', [
    ['📚', 'Gutenberg', 'Vers <b>1450</b>, <b>Gutenberg</b> met au point l’<b>imprimerie</b> à caractères mobiles.', '1450.', 'printing press'],
    ['📖', 'Les idées circulent', 'Les livres deviennent plus nombreux et moins chers : les idées se diffusent vite.', 'Plus de livres.', 'books'],
    ['🔭', 'Les sciences', 'Copernic affirme que la Terre tourne autour du Soleil.', 'Copernic.', 'telescope'],
  ], [
    Q('Qui invente l’imprimerie en Europe ?', ['Gutenberg', 'Copernic', 'Colomb'], 'Gutenberg.'),
    Q('L’imprimerie permet…', ['de diffuser les idées plus vite', 'de construire des bateaux'], 'Diffusion.'),
    Q('Copernic affirme que…', ['la Terre tourne autour du Soleil', 'le Soleil tourne autour de la Terre'], 'Héliocentrisme.'),
    Q('L’imprimerie date d’environ…', ['1450', '1950', '800'], '1450.'),
  ]),
], final: [
  Q('La Renaissance naît en…', ['Italie', 'Angleterre'], 'Italie.'),
  Q('La Joconde est au musée…', ['du Louvre', 'd’Orsay'], 'Louvre.'),
  Q('L’humanisme place au centre…', ['l’homme', 'la guerre'], 'L’homme.'),
  Q('Gutenberg a inventé…', ['l’imprimerie', 'la boussole'], 'Imprimerie.'),
  Q('Chambord est…', ['un château de la Loire', 'une église de Rome'], 'Château.'),
  Q('Michel-Ange a peint…', ['le plafond de la chapelle Sixtine', 'la Joconde'], 'Sixtine.'),
] },

{ id: 'islam', e: '🕌', t: 'Naissance et expansion de l’islam', mat: 'Histoire-Géo', cl: '5e', levels: [
  LVL('🕋', 'Les débuts', 'L’Arabie au VIIe siècle', [
    ['🕋', 'Mahomet', 'Au début du VIIe siècle, à <b>La Mecque</b> en Arabie, <b>Mahomet</b> (Muhammad) prêche une religion monothéiste : l’<b>islam</b>.', 'La Mecque.', 'mecca'],
    ['📅', 'L’Hégire', 'En <b>622</b>, il part pour <b>Médine</b> : c’est l’<b>Hégire</b>, début du calendrier musulman.', '622.', 'desert caravan'],
    ['📖', 'Le Coran', 'Le <b>Coran</b> est le livre sacré des musulmans.', 'Le Coran.', 'quran book'],
  ], [
    Q('L’islam naît à…', ['La Mecque', 'Rome', 'Jérusalem'], 'La Mecque.'),
    Q('L’Hégire a lieu en…', ['622', '1492', '800'], '622.'),
    Q('Le livre sacré des musulmans :', ['le Coran', 'la Bible', 'la Torah'], 'Le Coran.'),
    Q('L’islam est une religion…', ['monothéiste', 'polythéiste'], 'Un seul Dieu.'),
  ]),
  LVL('🕌', 'Les piliers', 'Les pratiques', [
    ['🕌', 'Les cinq piliers', 'La profession de foi, la prière, l’aumône, le jeûne du ramadan et le pèlerinage à La Mecque.', '5 piliers.', 'mosque'],
    ['🌙', 'Le ramadan', 'Pendant le mois de <b>ramadan</b>, les croyants jeûnent du lever au coucher du soleil.', 'Le jeûne.', 'crescent moon'],
    ['🕌', 'La mosquée', 'Le lieu de prière est la <b>mosquée</b>.', 'Mosquée.', 'mosque interior'],
  ], [
    Q('Combien de piliers de l’islam ?', ['5', '3', '10'], '5.'),
    Q('Le jeûne du mois de ramadan est…', ['un des piliers', 'interdit'], 'Un pilier.'),
    Q('Le lieu de prière musulman :', ['la mosquée', 'la synagogue', 'le temple grec'], 'Mosquée.'),
    Q('Le pèlerinage se fait à…', ['La Mecque', 'Paris'], 'La Mecque.'),
  ]),
  LVL('🗺️', 'L’empire et la civilisation', 'De l’Espagne à l’Inde', [
    ['🗺️', 'Une expansion rapide', 'En un siècle, les califes étendent l’empire de l’<b>Espagne</b> jusqu’à l’<b>Inde</b>.', 'Très vaste.', 'map'],
    ['🏙️', 'De grandes villes', '<b>Bagdad</b>, <b>Damas</b>, <b>Cordoue</b> sont de grands centres de savoir et de commerce.', 'Bagdad, Cordoue.', 'cordoba mosque'],
    ['🔢', 'Les savoirs', 'Les savants arabes transmettent et développent les mathématiques (algèbre), la médecine, l’astronomie. Nos chiffres sont dits « arabes ».', 'Algèbre.', 'astrolabe'],
  ], [
    Q('Une grande ville de l’empire musulman :', ['Bagdad', 'Londres', 'Moscou'], 'Bagdad.'),
    Q('Le mot « algèbre » vient…', ['de l’arabe', 'du chinois'], 'Al-jabr.'),
    Q('Nos chiffres (0, 1, 2…) sont appelés…', ['chiffres arabes', 'chiffres romains'], 'Arabes.'),
    PAIR('Relie.', [['La Mecque', 'naissance de l’islam'], ['Médine', 'Hégire'], ['Cordoue', 'Espagne musulmane']], 'Les lieux.'),
  ]),
], final: [
  Q('Le prophète de l’islam est…', ['Mahomet', 'Moïse', 'Jésus'], 'Mahomet.'),
  Q('622 correspond à…', ['l’Hégire', 'la mort de Charlemagne'], 'Hégire.'),
  Q('Le Coran est…', ['le livre sacré de l’islam', 'un poème grec'], 'Livre sacré.'),
  Q('Les savants de l’empire ont développé…', ['l’algèbre', 'Internet'], 'Algèbre.'),
  Q('L’empire s’étendait jusqu’en…', ['Espagne', 'Amérique'], 'Espagne.'),
  Q('Les piliers de l’islam sont au nombre de…', ['5', '7'], '5.'),
] },

{ id: 'presentbeing', e: '🏃', t: 'Le présent en be + -ing (anglais)', mat: 'Anglais', cl: '5e', levels: [
  LVL('🏃', 'En ce moment', 'Une action en cours', [
    ['🏃', 'La forme', '<b>be + verbe-ing</b> : I <b>am playing</b>, she <b>is reading</b>, they <b>are running</b>.', 'Be + -ing.', 'running kids'],
    ['⏱️', 'Maintenant', 'Il décrit ce qui se passe <b>maintenant</b> : Look! It’s raining.', 'Now, look!', 'rain window'],
    ['✂️', 'Forme courte', 'I’m, he’s, she’s, we’re, they’re.', 'I’m playing.', 'scissors'],
  ], [
    Q('She ___ (read) a book now.', ['is reading', 'reads', 'are reading'], 'Be + -ing.'),
    Q('They ___ (play) football at the moment.', ['are playing', 'is playing', 'play'], 'They are.'),
    Q('Le présent en -ing décrit…', ['une action en cours', 'une habitude'], 'En cours.'),
    Q('« I’m eating » = ?', ['je suis en train de manger', 'je mange tous les jours'], 'En cours.'),
  ]),
  LVL('🔤', 'L’orthographe', 'Ajouter -ing', [
    ['🔤', 'Le e final', 'On enlève le e : dance → danc<b>ing</b>, write → writ<b>ing</b>.', 'Sans e.', 'dancing'],
    ['🔁', 'La consonne doublée', 'swim → swi<b>mm</b>ing, run → ru<b>nn</b>ing, sit → si<b>tt</b>ing.', 'Consonne doublée.', 'swimming'],
    ['🐝', 'Les autres', 'play → playing, study → studying.', 'Juste -ing.', 'studying'],
  ], [
    Q('-ing de « swim » ?', ['swimming', 'swiming', 'swimeing'], 'Double m.'),
    Q('-ing de « make » ?', ['making', 'makeing', 'makking'], 'Sans e.'),
    Q('-ing de « run » ?', ['running', 'runing', 'runeing'], 'Double n.'),
    Q('-ing de « study » ?', ['studying', 'studing', 'studiing'], 'Juste -ing.'),
  ]),
  LVL('⚖️', 'Simple ou -ing ?', 'Habitude ou maintenant', [
    ['📅', 'Habitude', 'I <b>play</b> tennis every Sunday. (présent simple)', 'Every… → simple.', 'tennis'],
    ['👀', 'Maintenant', 'Look! I <b>am playing</b> tennis now. (be + -ing)', 'Now → -ing.', 'look'],
    ['❓', 'Négation, question', 'She <b>isn’t</b> sleeping. <b>Are</b> you listening?', 'Isn’t, are you…?', 'question'],
  ], [
    Q('Every morning, I ___ (drink) milk.', ['drink', 'am drinking'], 'Habitude.'),
    Q('Listen! The baby ___ (cry).', ['is crying', 'cries'], 'Maintenant.'),
    TRI('Simple ou -ing ?', ['Présent simple', 'Be + -ing'], [['usually', 0], ['right now', 1], ['every day', 0], ['look!', 1]], 'Les indices.'),
    Q('« Are you sleeping? » — « No, I … »', ['’m not', 'don’t', 'isn’t'], 'I’m not.'),
  ]),
], final: [
  Q('He ___ (watch) TV now.', ['is watching', 'watches', 'are watching'], 'Now.'),
  Q('-ing de « sit » ?', ['sitting', 'siting', 'siteing'], 'Double t.'),
  Q('I usually ___ (walk) to school.', ['walk', 'am walking'], 'Habitude.'),
  Q('We ___ (have) lunch at the moment.', ['are having', 'have', 'is having'], 'En cours.'),
  Q('-ing de « write » ?', ['writing', 'writting', 'writeing'], 'Sans e.'),
  Q('Négation de « She is singing » :', ['She isn’t singing.', 'She doesn’t singing.', 'She not singing.'], 'Isn’t.'),
] },
])(BIBH))
