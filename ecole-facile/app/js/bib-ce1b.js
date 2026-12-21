// Izi School : bibliothèque — CE1 (2e lot)
BIB_RAW.push(...(({ Q, TRI, PAIR, ORD, LVL }) => [
{ id: 'ce1-alpha', e: '🔤', t: 'L’ordre alphabétique et le dictionnaire', mat: 'Français', cl: 'CE1', levels: [
  LVL('🔤', 'L’alphabet', '26 lettres', [
    ['🔤', '26 lettres', 'L’alphabet a <b>26 lettres</b>, de A à Z : A B C D E F G H I J K L M N O P Q R S T U V W X Y Z.', 'De A à Z.', 'alphabet poster'],
    ['🎵', 'La chanson', 'Chanter l’alphabet aide à le retenir dans l’ordre.', 'Chante-le !', 'kids singing'],
    ['➡️', 'Avant, après', 'Avant D il y a C, après D il y a E.', 'Les voisins.', 'arrows'],
  ], [
    Q('Combien de lettres dans l’alphabet ?', ['26', '24', '20'], '26.'),
    Q('Quelle lettre vient après M ?', ['N', 'L', 'O'], 'M, N.'),
    Q('Quelle lettre vient avant G ?', ['F', 'H', 'E'], 'F, G.'),
    ORD('Range dans l’ordre.', ['B', 'E', 'K', 'R'], 'L’alphabet.'),
  ]),
  LVL('📚', 'Ranger des mots', 'Par la première lettre', [
    ['📚', 'La première lettre', 'Pour ranger des mots, on regarde leur <b>première lettre</b> : <b>a</b>rbre, <b>c</b>hat, <b>m</b>aison.', 'D’abord la 1re lettre.', 'books shelf'],
    ['2️⃣', 'Même première lettre', 'Si c’est la même, on regarde la <b>deuxième</b> : b<b>a</b>teau avant b<b>o</b>l.', 'Puis la 2e lettre.', 'boat'],
    ['🧠', 'Astuce', 'Les lettres du début (A–H), du milieu (I–P) et de la fin (Q–Z).', 'Début, milieu, fin.', 'brain'],
  ], [
    ORD('Range dans l’ordre alphabétique.', ['ballon', 'chat', 'lune', 'tomate'], 'Par la 1re lettre.'),
    ORD('Range dans l’ordre alphabétique.', ['pain', 'pied', 'poule', 'pull'], '2e lettre : a, i, o, u.'),
    Q('Quel mot vient en premier ?', ['avion', 'zèbre', 'manger'], 'A.'),
    Q('Quel mot vient en premier ?', ['robe', 'rat', 'rue'], 'ra avant ro et ru.'),
  ]),
  LVL('📖', 'Le dictionnaire', 'Chercher un mot', [
    ['📖', 'Dans l’ordre', 'Dans le dictionnaire, les mots sont rangés dans l’<b>ordre alphabétique</b>.', 'De A à Z.', 'dictionary'],
    ['🔍', 'Ce qu’on y trouve', 'Le sens du mot (la <b>définition</b>), sa classe (nom, verbe…) et des exemples.', 'Définition.', 'magnifying glass'],
    ['🗝️', 'Les mots-repères', 'En haut des pages, deux mots indiquent le premier et le dernier mot de la page.', 'Mots-repères.', 'key'],
  ], [
    Q('Dans le dictionnaire, les mots sont rangés…', ['dans l’ordre alphabétique', 'par taille', 'au hasard'], 'Alphabétique.'),
    Q('La définition, c’est…', ['le sens du mot', 'la première lettre', 'le numéro de page'], 'Le sens.'),
    Q('Le mot « zoo » est plutôt…', ['à la fin du dictionnaire', 'au début', 'au milieu'], 'Z est la dernière lettre.'),
    Q('Le mot « abeille » est plutôt…', ['au début du dictionnaire', 'à la fin', 'au milieu'], 'A.'),
  ]),
], final: [
  Q('Quelle lettre vient après S ?', ['T', 'R', 'U'], 'S, T.'),
  ORD('Range dans l’ordre.', ['ananas', 'banane', 'cerise', 'pomme'], 'A, B, C, P.'),
  Q('Quel mot vient en premier ?', ['lapin', 'lion', 'loup'], 'la avant li et lo.'),
  Q('Un dictionnaire donne…', ['la définition des mots', 'des recettes', 'des jeux vidéo'], 'Définitions.'),
  Q('Combien de lettres dans l’alphabet ?', ['26', '30', '10'], '26.'),
  Q('Le mot « nuage » est…', ['au milieu du dictionnaire', 'tout au début', 'tout à la fin'], 'N est au milieu.'),
] },

{ id: 'ce1-ortho', e: '🐍', t: 's ou ss, c ou ç, g ou ge', mat: 'Français', cl: 'CE1', levels: [
  LVL('🐍', 's ou ss', 'Le son « s »', [
    ['🐍', 'ss entre deux voyelles', 'Entre deux voyelles, pour faire le son <b>s</b>, on écrit <b>ss</b> : un poi<b>ss</b>on, une ca<b>ss</b>erole.', 'Voyelle + ss + voyelle.', 'fish'],
    ['🌹', 's entre deux voyelles = z', 'Un seul <b>s</b> entre deux voyelles fait <b>z</b> : une ro<b>s</b>e, une mai<b>s</b>on.', 's seul = z.', 'rose'],
    ['🧪', 'Écoute', 'poison (z) ≠ poisson (s) !', 'Un s ou deux s.', 'listening'],
  ], [
    Q('Le son « s » dans « poi…on » (fish) :', ['ss', 's'], 'Poisson.'),
    Q('Le son « z » dans « ro…e » :', ['s', 'ss'], 'Rose.'),
    TRI('s ou ss ?', ['s (son z)', 'ss (son s)'], [['chemise', 0], ['tasse', 1], ['cerise', 0], ['brosse', 1]], 'Écoute le son.'),
    Q('Lequel est un poisson ?', ['poisson', 'poison'], 'Deux s.'),
  ]),
  LVL('🍋', 'c ou ç', 'Le son « s » devant a, o, u', [
    ['🍋', 'c doux', 'Devant <b>e, i</b>, le c fait <b>s</b> : <b>c</b>erise, <b>c</b>itron.', 'ce, ci = s.', 'lemon'],
    ['🥁', 'c dur', 'Devant <b>a, o, u</b>, le c fait <b>k</b> : <b>c</b>arotte, <b>c</b>olle.', 'ca, co, cu = k.', 'carrot'],
    ['🪝', 'La cédille', 'Pour faire <b>s</b> devant a, o, u, on met une cédille : gar<b>ç</b>on, le<b>ç</b>on.', 'ç = s.', 'boy'],
  ], [
    Q('gar…on', ['ç', 'c'], 'Devant o, il faut ç pour faire s.'),
    Q('…itron', ['c', 'ç'], 'Devant i, c suffit.'),
    Q('Dans « carotte », le c se prononce…', ['k', 's'], 'Devant a.'),
    TRI('c ou ç ?', ['c', 'ç'], [['ci…', 0], ['le…on', 1], ['fa…ade', 1], ['ce…', 0]], 'Devant a, o, u → ç.'),
  ]),
  LVL('🦒', 'g ou ge', 'Le son « j » et le son « g »', [
    ['🦒', 'g doux', 'Devant <b>e, i</b>, le g fait <b>j</b> : <b>g</b>irafe, <b>g</b>enou.', 'ge, gi = j.', 'giraffe'],
    ['🎸', 'g dur', 'Devant <b>a, o, u</b>, le g fait <b>gue</b> : <b>g</b>âteau, <b>g</b>omme.', 'ga, go, gu = g.', 'guitar'],
    ['🍊', 'ge devant a, o', 'Pour faire <b>j</b> devant a ou o, on ajoute un e : une oran<b>ge</b>ade, un pi<b>ge</b>on.', 'ge = j.', 'pigeon'],
  ], [
    Q('Dans « girafe », le g se prononce…', ['j', 'gue'], 'Devant i.'),
    Q('Dans « gomme », le g se prononce…', ['gue', 'j'], 'Devant o.'),
    Q('pi…on (l’oiseau)', ['ge', 'g'], 'Pigeon.'),
    TRI('Son « j » ou son « gue » ?', ['j', 'gue'], [['nuage', 0], ['gare', 1], ['page', 0], ['légume', 1]], 'Regarde la lettre après g.'),
  ]),
], final: [
  Q('cou…in (pillow)', ['ss', 's'], 'Coussin.'),
  Q('ma…on (builder)', ['ç', 'c'], 'Maçon.'),
  Q('Dans « genou », le g fait…', ['j', 'gue'], 'Devant e.'),
  Q('vi…age (le visage)', ['s', 'ss'], 'Son z.'),
  Q('re…u (reçu)', ['ç', 'c'], 'Devant u.'),
  Q('Dans « garage », combien de sons « j » ?', ['1', '2', '0'], 'ga (gue) + ge (j).'),
] },

{ id: 'ce1-temps', e: '⏳', t: 'Hier, aujourd’hui, demain', mat: 'Français', cl: 'CE1', levels: [
  LVL('⏳', 'Les trois temps', 'Passé, présent, futur', [
    ['⏪', 'Le passé', 'Ce qui est déjà arrivé : « <b>Hier</b>, j’ai joué. »', 'Hier.', 'old clock'],
    ['▶️', 'Le présent', 'Ce qui se passe maintenant : « <b>Aujourd’hui</b>, je joue. »', 'Maintenant.', 'kid playing'],
    ['⏩', 'Le futur', 'Ce qui arrivera : « <b>Demain</b>, je jouerai. »', 'Demain.', 'calendar future'],
  ], [
    Q('« Hier, j’ai mangé une glace. » C’est…', ['le passé', 'le présent', 'le futur'], 'Hier.'),
    Q('« Demain, nous irons au zoo. » C’est…', ['le futur', 'le passé', 'le présent'], 'Demain.'),
    Q('« Maintenant, je lis. » C’est…', ['le présent', 'le passé', 'le futur'], 'Maintenant.'),
    TRI('Passé, présent ou futur ?', ['Passé', 'Présent', 'Futur'], [['autrefois', 0], ['en ce moment', 1], ['plus tard', 2], ['l’an dernier', 0]], 'Les mots du temps.'),
  ]),
  LVL('🔎', 'Les mots indices', 'Repérer le moment', [
    ['⏪', 'Passé', 'hier, autrefois, avant, l’an dernier, il y a longtemps.', 'Mots du passé.', 'old photo'],
    ['▶️', 'Présent', 'aujourd’hui, maintenant, en ce moment.', 'Mots du présent.', 'clock now'],
    ['⏩', 'Futur', 'demain, bientôt, plus tard, l’an prochain.', 'Mots du futur.', 'rocket'],
  ], [
    Q('Quel mot indique le futur ?', ['bientôt', 'hier', 'autrefois'], 'Bientôt.'),
    Q('Quel mot indique le passé ?', ['autrefois', 'demain', 'maintenant'], 'Autrefois.'),
    PAIR('Relie le mot au temps.', [['hier', 'passé'], ['maintenant', 'présent'], ['demain', 'futur']], 'Les indices.'),
    Q('« L’an prochain » indique…', ['le futur', 'le passé'], 'Prochain.'),
  ]),
  LVL('✍️', 'Changer de temps', 'Transformer la phrase', [
    ['✍️', 'Je joue', 'Présent : je <b>joue</b>. Passé : j’<b>ai joué</b>. Futur : je <b>jouerai</b>.', 'Le verbe change.', 'notebook'],
    ['🎵', 'Je chante', 'Je chante → j’ai chanté → je chanterai.', 'Écoute la fin.', 'singing'],
    ['🔁', 'Le verbe change', 'C’est le <b>verbe</b> qui change avec le temps.', 'Le verbe.', 'arrows'],
  ], [
    Q('« Je dessine » au futur :', ['je dessinerai', 'j’ai dessiné', 'je dessine'], 'Futur.'),
    Q('« Je parle » au passé :', ['j’ai parlé', 'je parlerai', 'je parle'], 'Passé composé.'),
    Q('Quel mot change avec le temps ?', ['le verbe', 'le nom', 'le déterminant'], 'Le verbe.'),
    Q('« Il mangera » est au…', ['futur', 'passé', 'présent'], '-ra.'),
  ]),
], final: [
  Q('« Autrefois, les gens écrivaient à la plume. » C’est…', ['le passé', 'le futur'], 'Autrefois.'),
  Q('« Je danserai » est au…', ['futur', 'passé', 'présent'], 'Futur.'),
  Q('« J’ai fini » est au…', ['passé', 'futur', 'présent'], 'Passé.'),
  Q('Quel mot indique le présent ?', ['maintenant', 'hier', 'demain'], 'Maintenant.'),
  Q('« Tu chantes » au futur :', ['tu chanteras', 'tu as chanté', 'tu chantes'], 'Futur.'),
  ORD('Remets dans l’ordre du temps.', ['hier', 'aujourd’hui', 'demain'], 'Passé, présent, futur.'),
] },

{ id: 'ce1-mille', e: '🔢', t: 'Les nombres jusqu’à 1 000', mat: 'Maths', cl: 'CE1', levels: [
  LVL('💯', 'Les centaines', '100, 200, 300…', [
    ['💯', 'Une centaine', '10 dizaines = <b>1 centaine</b> = 100.', '100 = 10 dizaines.', 'hundred blocks'],
    ['🔢', 'Lire 375', '<b>3</b> centaines, <b>7</b> dizaines, <b>5</b> unités : trois cent soixante-quinze.', 'C, D, U.', 'number cards'],
    ['🔟', 'Jusqu’à 1 000', '10 centaines = <b>1 000</b> (mille).', 'Mille.', 'thousand'],
  ], [
    Q('Dans 482, le chiffre des centaines ?', ['4', '8', '2'], 'À gauche.'),
    Q('2 centaines, 5 dizaines, 3 unités = ?', ['253', '235', '523'], 'C D U.'),
    Q('10 centaines = ?', ['1 000', '100', '10'], 'Mille.'),
    Q('Dans 609, combien de dizaines ?', ['0', '6', '9'], 'Le 0.'),
  ]),
  LVL('⚖️', 'Comparer', 'Plus grand, plus petit', [
    ['⚖️', 'Les centaines d’abord', '512 > 498 car 5 centaines > 4 centaines.', 'D’abord les centaines.', 'scale'],
    ['🔍', 'Puis les dizaines', '347 < 372 car 4 dizaines < 7 dizaines.', 'Puis les dizaines.', 'magnifying glass'],
    ['📍', 'Avant, après', 'Juste avant 400 : 399. Juste après : 401.', '−1 / +1.', 'number line'],
  ], [
    Q('Le plus grand ?', ['705', '570', '507'], '7 centaines.'),
    Q('Juste après 499 ?', ['500', '498', '410'], '+1.'),
    ORD('Range du plus petit au plus grand.', ['109', '190', '901', '910'], 'Compare rang par rang.'),
    Q('Quel signe : 628 … 682 ?', ['<', '>', '='], '2 dizaines < 8 dizaines.'),
  ]),
  LVL('🗣️', 'Lire et écrire', 'En lettres', [
    ['🗣️', 'Les dizaines', '70 = soixante-dix, 80 = quatre-vingts, 90 = quatre-vingt-dix.', 'Les nombres difficiles.', 'kids counting'],
    ['✍️', 'Les centaines', '200 = deux cents, 300 = trois cents. Mais 210 = deux cent dix (pas de s).', 'Cents avec s seulement à la fin.', 'notebook'],
    ['🔢', 'Mélanger', '984 = neuf cent quatre-vingt-quatre.', 'Lis bien chaque rang.', 'number'],
  ], [
    Q('« Quatre-vingt-dix » = ?', ['90', '94', '80'], '4 × 20 + 10.'),
    Q('« Trois cent douze » = ?', ['312', '302', '3012'], '3 C, 1 D, 2 U.'),
    Q('Comment écrit-on 700 ?', ['sept cents', 'sept cent', 'soixante-dix'], 'Cents avec s.'),
    Q('« Soixante-quinze » = ?', ['75', '65', '615'], '60 + 15.'),
  ]),
], final: [
  Q('Dans 356, le chiffre des dizaines ?', ['5', '3', '6'], 'Au milieu.'),
  Q('Le plus petit ?', ['299', '302', '320'], '2 centaines.'),
  Q('Juste avant 800 ?', ['799', '801', '790'], '−1.'),
  Q('« Quatre cent huit » = ?', ['408', '480', '48'], '0 dizaine.'),
  Q('5 centaines = ?', ['500', '50', '5 000'], '5 × 100.'),
  Q('« Quatre-vingts » = ?', ['80', '84', '20'], '4 × 20.'),
] },

{ id: 'ce1-additionposee', e: '➕', t: 'Additions et soustractions posées', mat: 'Maths', cl: 'CE1', levels: [
  LVL('📏', 'Bien aligner', 'Unités sous unités', [
    ['📏', 'Aligner', 'On écrit les unités sous les unités, les dizaines sous les dizaines.', 'Chaque chiffre à sa place.', 'math notebook'],
    ['➡️', 'De droite à gauche', 'On commence toujours par les <b>unités</b> (à droite).', 'Les unités d’abord.', 'arrow'],
    ['✅', 'Sans retenue', '23 + 45 : 3 + 5 = 8, 2 + 4 = 6 → <b>68</b>.', 'Facile.', 'check'],
  ], [
    Q('34 + 52 = ?', ['86', '76', '96'], '4 + 2 = 6, 3 + 5 = 8.'),
    Q('On commence par…', ['les unités', 'les dizaines', 'les centaines'], 'À droite.'),
    Q('41 + 37 = ?', ['78', '77', '88'], '1 + 7, 4 + 3.'),
    Q('120 + 230 = ?', ['350', '340', '450'], '0, 5, 3.'),
  ]),
  LVL('🎒', 'La retenue', 'Quand ça dépasse 9', [
    ['🎒', 'Je retiens', '27 + 15 : 7 + 5 = 12 → j’écris <b>2</b> et je retiens <b>1</b> dizaine.', 'Pose 2, retiens 1.', 'backpack'],
    ['➕', 'J’ajoute la retenue', 'Puis 2 + 1 + 1 (retenue) = 4 → <b>42</b>.', 'N’oublie pas la retenue !', 'plus'],
    ['🧠', 'Vérifier', '27 + 15 ≈ 30 + 15 = 45 : 42 est proche, c’est logique.', 'Estimer.', 'brain'],
  ], [
    Q('38 + 24 = ?', ['62', '52', '512'], '8 + 4 = 12, retenue.'),
    Q('56 + 29 = ?', ['85', '75', '715'], '6 + 9 = 15.'),
    Q('147 + 36 = ?', ['183', '173', '1 713'], '7 + 6 = 13.'),
    Q('Dans 9 + 5 = 14, on écrit… et on retient…', ['4, 1', '1, 4', '14, 0'], 'Unités 4, retenue 1.'),
  ]),
  LVL('➖', 'La soustraction posée', 'Enlever proprement', [
    ['➖', 'Sans retenue', '58 − 23 : 8 − 3 = 5, 5 − 2 = 3 → <b>35</b>.', 'Facile.', 'subtraction'],
    ['🔁', 'Avec retenue', '52 − 17 : 2 − 7 impossible → 12 − 7 = 5, et 5 − (1 + 1) = 3 → <b>35</b>.', 'On ajoute 10 en haut et 1 en bas.', 'arrows'],
    ['✅', 'Vérifier', '35 + 17 = 52 ✔️. L’addition vérifie la soustraction.', 'Vérifier par l’addition.', 'check'],
  ], [
    Q('76 − 34 = ?', ['42', '32', '110'], '6 − 4, 7 − 3.'),
    Q('63 − 28 = ?', ['35', '45', '25'], 'Avec retenue.'),
    Q('Pour vérifier 80 − 25 = 55, on calcule…', ['55 + 25', '80 + 25', '55 − 25'], 'L’addition.'),
    Q('100 − 45 = ?', ['55', '65', '45'], '100 − 45.'),
  ]),
], final: [
  Q('45 + 38 = ?', ['83', '73', '713'], 'Retenue.'),
  Q('90 − 36 = ?', ['54', '64', '66'], '90 − 36.'),
  Q('215 + 123 = ?', ['338', '328', '438'], 'Sans retenue.'),
  Q('Le résultat d’une addition s’appelle…', ['la somme', 'la différence', 'le produit'], 'La somme.'),
  Q('71 − 19 = ?', ['52', '62', '58'], 'Retenue.'),
  Q('99 + 1 = ?', ['100', '910', '99'], 'Que des retenues.'),
] },

{ id: 'ce1-solides', e: '🧊', t: 'Les solides et les figures', mat: 'Maths', cl: 'CE1', levels: [
  LVL('🧊', 'Les solides', 'Cube, pavé, boule…', [
    ['🎲', 'Le cube', 'Un <b>cube</b> a <b>6 faces carrées</b> toutes pareilles : comme un dé.', '6 faces carrées.', 'dice'],
    ['📦', 'Le pavé', 'Le <b>pavé</b> a 6 faces rectangles : comme une boîte à chaussures.', 'Une boîte.', 'shoe box'],
    ['⚽', 'Boule, cylindre, cône', 'La <b>boule</b> roule (ballon). Le <b>cylindre</b> (canette). Le <b>cône</b> (cornet de glace).', 'Ils roulent.', 'ice cream cone'],
  ], [
    Q('Un dé a la forme d’un…', ['cube', 'cône', 'cylindre'], 'Cube.'),
    Q('Combien de faces a un cube ?', ['6', '4', '8'], '6.'),
    PAIR('Relie l’objet au solide.', [['ballon', 'boule'], ['canette', 'cylindre'], ['cornet de glace', 'cône']], 'Les solides.'),
    Q('Une boîte à chaussures est un…', ['pavé', 'cube', 'cône'], 'Pavé.'),
  ]),
  LVL('📐', 'L’angle droit', 'L’équerre', [
    ['📐', 'L’équerre', 'L’<b>équerre</b> sert à vérifier ou tracer un <b>angle droit</b>.', 'Équerre = angle droit.', 'set square'],
    ['📄', 'Partout', 'Le coin d’une feuille, d’une porte, d’un livre : ce sont des angles droits.', 'Coin de feuille.', 'paper corner'],
    ['⬜', 'Carré et rectangle', 'Le carré et le rectangle ont <b>4 angles droits</b>.', '4 angles droits.', 'square'],
  ], [
    Q('Pour vérifier un angle droit, on utilise…', ['l’équerre', 'le compas', 'la gomme'], 'L’équerre.'),
    Q('Combien d’angles droits dans un rectangle ?', ['4', '2', '0'], '4.'),
    Q('Le coin d’une feuille est…', ['un angle droit', 'un cercle', 'un triangle'], 'Angle droit.'),
    Q('Un triangle peut avoir au maximum … angle(s) droit(s).', ['1', '3', '4'], 'Un seul.'),
  ]),
  LVL('⭕', 'Le cercle', 'Le compas', [
    ['⭕', 'Le compas', 'On trace un <b>cercle</b> avec un <b>compas</b>. La pointe est le <b>centre</b>.', 'Pointe = centre.', 'compass drawing'],
    ['📏', 'Le rayon', 'L’écart du compas s’appelle le <b>rayon</b>.', 'L’écart.', 'ruler'],
    ['🎯', 'Tous à la même distance', 'Tous les points du cercle sont à la <b>même distance</b> du centre.', 'Même distance.', 'target'],
  ], [
    Q('On trace un cercle avec…', ['un compas', 'une équerre', 'une règle seule'], 'Le compas.'),
    Q('La pointe du compas marque…', ['le centre', 'le bord', 'le rayon'], 'Le centre.'),
    Q('L’écart du compas est…', ['le rayon', 'le centre', 'la forme'], 'Le rayon.'),
    Q('Tous les points du cercle sont…', ['à la même distance du centre', 'au centre', 'n’importe où'], 'Même distance.'),
  ]),
], final: [
  Q('Une canette ressemble à un…', ['cylindre', 'cube', 'cône'], 'Cylindre.'),
  Q('Les faces d’un cube sont…', ['des carrés', 'des triangles', 'des cercles'], 'Carrés.'),
  Q('L’équerre sert à tracer…', ['un angle droit', 'un cercle', 'une boule'], 'Angle droit.'),
  Q('Un carré a … angles droits.', ['4', '3', '1'], '4.'),
  Q('Qu’est-ce qui roule ?', ['une boule', 'un cube', 'un pavé'], 'La boule.'),
  Q('Le compas sert à tracer…', ['un cercle', 'un carré', 'un angle droit'], 'Un cercle.'),
] },

{ id: 'ce1-aliments', e: '🥦', t: 'Bien manger', mat: 'SVT', cl: 'CE1', levels: [
  LVL('🥦', 'Les familles d’aliments', 'Chaque famille a son rôle', [
    ['🥦', 'Fruits et légumes', 'Ils apportent des <b>vitamines</b> et des fibres. Au moins 5 par jour !', '5 par jour.', 'vegetables'],
    ['🍝', 'Les féculents', 'Pâtes, riz, pain, pommes de terre : ils donnent de l’<b>énergie</b>.', 'Énergie.', 'pasta'],
    ['🥚', 'Les protéines', 'Viande, poisson, œufs, lentilles : ils construisent les <b>muscles</b>.', 'Muscles.', 'eggs'],
  ], [
    Q('Les pâtes sont des…', ['féculents', 'fruits', 'produits laitiers'], 'Féculents.'),
    Q('Les fruits apportent…', ['des vitamines', 'beaucoup de sucre ajouté', 'du sel'], 'Vitamines.'),
    TRI('Quelle famille ?', ['Fruits/légumes', 'Féculents', 'Protéines'], [['carotte', 0], ['riz', 1], ['poisson', 2], ['pain', 1]], 'Les familles.'),
    Q('Combien de fruits et légumes par jour ?', ['au moins 5', '1 par semaine', 'aucun'], '5 par jour.'),
  ]),
  LVL('🥛', 'Les autres familles', 'Laitages, matières grasses, sucres', [
    ['🥛', 'Les produits laitiers', 'Lait, yaourt, fromage : ils apportent du <b>calcium</b> pour les <b>os</b> et les dents.', 'Calcium = os.', 'milk cheese'],
    ['🧈', 'Les matières grasses', 'Beurre, huile : utiles mais <b>en petite quantité</b>.', 'Un peu.', 'butter'],
    ['🍭', 'Les produits sucrés', 'Bonbons, sodas : à manger <b>rarement</b>.', 'Rarement.', 'candy'],
  ], [
    Q('Le fromage apporte du calcium pour…', ['les os', 'les cheveux', 'les yeux'], 'Les os.'),
    Q('Les bonbons, on en mange…', ['rarement', 'à chaque repas', 'au petit-déjeuner tous les jours'], 'Rarement.'),
    Q('L’huile est une…', ['matière grasse', 'protéine', 'légume'], 'Matière grasse.'),
    Q('La meilleure boisson est…', ['l’eau', 'le soda', 'le sirop'], 'L’eau.'),
  ]),
  LVL('🍽️', 'Le repas équilibré', 'Un peu de tout', [
    ['🍽️', 'Équilibré', 'Un repas équilibré a un peu de <b>chaque famille</b> : légumes, féculent, protéine, laitage, fruit.', 'Un peu de tout.', 'balanced plate'],
    ['🌅', 'Le petit-déjeuner', 'Il est important : il donne de l’énergie pour la matinée.', 'Ne pas le sauter.', 'breakfast'],
    ['🦷', 'Après le repas', 'On se brosse les dents.', 'Brosser.', 'toothbrush'],
  ], [
    Q('Un repas équilibré contient…', ['un peu de chaque famille', 'que des frites', 'que des bonbons'], 'De tout.'),
    Q('Le petit-déjeuner sert à…', ['avoir de l’énergie le matin', 'rien', 'grossir'], 'Énergie.'),
    TRI('Équilibré ou pas ?', ['Équilibré', 'Pas équilibré'], [['poisson, riz, haricots, yaourt, pomme', 0], ['frites, soda, glace', 1]], 'Un peu de tout.'),
    Q('Après manger, on…', ['se brosse les dents', 'mange des bonbons', 'dort tout de suite'], 'Les dents.'),
  ]),
], final: [
  Q('Les lentilles apportent…', ['des protéines', 'du calcium', 'des matières grasses'], 'Protéines.'),
  Q('Le yaourt est un…', ['produit laitier', 'féculent', 'fruit'], 'Laitier.'),
  Q('Le pain est un…', ['féculent', 'légume', 'laitage'], 'Féculent.'),
  Q('Les sodas sont…', ['très sucrés', 'des légumes', 'riches en calcium'], 'Sucrés.'),
  Q('Les vitamines sont surtout dans…', ['les fruits et légumes', 'les bonbons', 'le beurre'], 'Fruits et légumes.'),
  Q('On boit surtout…', ['de l’eau', 'du soda', 'du sirop'], 'De l’eau.'),
] },

{ id: 'ce1-plan', e: '🗺️', t: 'Se repérer : plans et cartes', mat: 'Histoire-Géo', cl: 'CE1', levels: [
  LVL('🏫', 'Le plan', 'Vu du dessus', [
    ['🏫', 'Vu d’en haut', 'Un <b>plan</b> montre un lieu vu <b>du dessus</b>, comme un oiseau : la classe, l’école, le quartier.', 'Vue d’oiseau.', 'school aerial view'],
    ['🔣', 'La légende', 'La <b>légende</b> explique les symboles : ⬛ = bâtiment, 🟩 = parc.', 'Elle explique.', 'map legend'],
    ['📍', 'Se situer', 'On cherche où on est, puis on suit le chemin.', 'Trouver son chemin.', 'map pin'],
  ], [
    Q('Un plan montre un lieu vu…', ['du dessus', 'de côté', 'de l’intérieur'], 'Du dessus.'),
    Q('La légende sert à…', ['expliquer les symboles', 'décorer', 'écrire le titre'], 'Les symboles.'),
    Q('Sur un plan, un rectangle vert représente souvent…', ['un parc', 'une rivière', 'une route'], 'Vert = nature.'),
    Q('Le plan de la classe montre…', ['où sont les tables', 'la météo', 'les élèves en photo'], 'La disposition.'),
  ]),
  LVL('🧭', 'Les directions', 'Nord, sud, est, ouest', [
    ['🧭', 'La boussole', 'La <b>boussole</b> indique le <b>nord</b>.', 'Le nord.', 'compass'],
    ['⬆️', 'Sur la carte', 'En haut = <b>nord</b>, en bas = <b>sud</b>, à droite = <b>est</b>, à gauche = <b>ouest</b>.', 'N, S, E, O.', 'map'],
    ['☀️', 'Le soleil', 'Le soleil se lève à l’<b>est</b> et se couche à l’<b>ouest</b>.', 'Lever à l’est.', 'sunrise'],
  ], [
    Q('En haut d’une carte, c’est…', ['le nord', 'le sud', 'l’est'], 'Nord.'),
    Q('Le soleil se lève à…', ['l’est', 'l’ouest', 'le nord'], 'Est.'),
    Q('À gauche sur une carte, c’est…', ['l’ouest', 'l’est', 'le sud'], 'Ouest.'),
    PAIR('Relie.', [['haut', 'nord'], ['bas', 'sud'], ['droite', 'est']], 'Les points cardinaux.'),
  ]),
  LVL('🌍', 'Du plan à la carte', 'De plus en plus loin', [
    ['🏠', 'Ma maison, ma ville', 'Ma maison est dans une <b>rue</b>, dans une <b>ville</b>, dans un <b>pays</b> : la France.', 'Du plus petit au plus grand.', 'street'],
    ['🗺️', 'La carte', 'Une <b>carte</b> montre un grand territoire : la France, le monde.', 'Plus grand qu’un plan.', 'france map'],
    ['🌐', 'Le globe', 'Le <b>globe</b> est une boule qui représente la Terre.', 'La Terre en boule.', 'globe'],
  ], [
    ORD('Du plus petit au plus grand.', ['ma maison', 'ma rue', 'ma ville', 'mon pays'], 'On s’agrandit.'),
    Q('Le globe représente…', ['la Terre', 'la Lune', 'ma classe'], 'La Terre.'),
    Q('Pour voir toute la France, on utilise…', ['une carte', 'le plan de la classe', 'une photo de ma chambre'], 'Une carte.'),
    Q('Mon pays s’appelle…', ['la France', 'Paris', 'l’Europe'], 'La France (si tu vis en France).'),
  ]),
], final: [
  Q('Un plan est vu…', ['du dessus', 'de dessous', 'de loin'], 'Du dessus.'),
  Q('La boussole montre…', ['le nord', 'l’heure', 'la météo'], 'Le nord.'),
  Q('Le soleil se couche à…', ['l’ouest', 'l’est'], 'Ouest.'),
  Q('La légende explique…', ['les symboles', 'l’histoire', 'les règles'], 'Les symboles.'),
  Q('La capitale de la France est…', ['Paris', 'Marseille', 'Lyon'], 'Paris.'),
  Q('En bas d’une carte, c’est…', ['le sud', 'le nord'], 'Sud.'),
] },

{ id: 'ce1-planete', e: '🌍', t: 'Protéger la nature', mat: 'EMC', cl: 'CE1', levels: [
  LVL('🌳', 'La nature est fragile', 'Pourquoi la protéger', [
    ['🌳', 'Les êtres vivants', 'Les arbres, les animaux, les insectes ont besoin d’un environnement propre pour vivre.', 'Tout est lié.', 'forest'],
    ['🐝', 'Les abeilles', 'Les <b>abeilles</b> transportent le pollen des fleurs : sans elles, moins de fruits.', 'Elles pollinisent.', 'bee flower'],
    ['🌊', 'La mer', 'Les déchets plastiques dans la mer blessent les tortues et les poissons.', 'Pas de plastique dans la mer.', 'turtle ocean'],
  ], [
    Q('Les abeilles aident à…', ['faire pousser des fruits', 'faire du bruit', 'polluer'], 'Elles transportent le pollen.'),
    Q('Le plastique dans la mer…', ['blesse les animaux', 'nourrit les poissons', 'n’a aucun effet'], 'Il blesse.'),
    Q('Les arbres donnent…', ['de l’oxygène', 'du plastique', 'du pétrole'], 'L’oxygène.'),
    Q('Jeter ses déchets par terre…', ['abîme la nature', 'est utile', 'aide les animaux'], 'Ça abîme.'),
  ]),
  LVL('💡', 'Économiser', 'L’eau et l’énergie', [
    ['💧', 'L’eau', 'Fermer le robinet en se brossant les dents, prendre une douche plutôt qu’un bain.', 'Fermer le robinet.', 'tap water'],
    ['💡', 'L’électricité', 'Éteindre la lumière en sortant d’une pièce.', 'Éteindre.', 'light switch'],
    ['🚶', 'Se déplacer', 'Marcher, faire du vélo pour les petits trajets.', 'Moins de voiture.', 'kids biking'],
  ], [
    Q('En se brossant les dents, on…', ['ferme le robinet', 'laisse couler l’eau', 'prend un bain'], 'Fermer.'),
    Q('En sortant d’une pièce, on…', ['éteint la lumière', 'laisse tout allumé', 'ouvre la fenêtre'], 'Éteindre.'),
    TRI('Bon geste ou mauvais geste ?', ['Bon', 'Mauvais'], [['aller à l’école à vélo', 0], ['jeter un papier par terre', 1], ['trier ses déchets', 0], ['laisser l’eau couler', 1]], 'Protéger.'),
    Q('Pour économiser l’eau, on préfère…', ['la douche', 'le bain'], 'La douche.'),
  ]),
  LVL('♻️', 'Trier et réutiliser', 'Moins de déchets', [
    ['♻️', 'Trier', 'Papier, carton, bouteilles plastiques → poubelle jaune (souvent). Verre → conteneur à verre.', 'Trier.', 'recycling bins'],
    ['🔁', 'Réutiliser', 'Une boîte peut devenir une trousse, un pot de confiture un pot à crayons.', 'Deuxième vie.', 'upcycling'],
    ['🛍️', 'Moins jeter', 'Utiliser une gourde au lieu de bouteilles, un sac en tissu.', 'Gourde, sac en tissu.', 'water bottle'],
  ], [
    Q('Une bouteille en verre va…', ['dans le conteneur à verre', 'dans la nature', 'dans le compost'], 'Le verre.'),
    Q('Une gourde permet…', ['de jeter moins de bouteilles', 'de polluer plus', 'rien'], 'Moins de déchets.'),
    Q('Réutiliser un pot de confiture, c’est…', ['lui donner une deuxième vie', 'le gaspiller', 'interdit'], 'Deuxième vie.'),
    Q('Trier les déchets permet de…', ['les recycler', 'les cacher', 'les brûler tous'], 'Recycler.'),
  ]),
], final: [
  Q('Les arbres produisent…', ['de l’oxygène', 'du plastique'], 'Oxygène.'),
  Q('Pour un petit trajet, le mieux est…', ['marcher ou faire du vélo', 'prendre l’avion', 'prendre la voiture'], 'Marcher.'),
  Q('Les déchets plastiques dans la mer…', ['blessent les animaux', 'sont mangés sans danger'], 'Danger.'),
  Q('Recycler, c’est…', ['fabriquer du neuf avec du vieux', 'jeter n’importe où', 'brûler'], 'Du neuf avec du vieux.'),
  Q('Éteindre la lumière permet d’économiser…', ['l’électricité', 'l’eau', 'le papier'], 'L’électricité.'),
  Q('Les abeilles sont…', ['utiles à la nature', 'inutiles', 'des insectes nuisibles'], 'Utiles.'),
] },
])(BIBH))
