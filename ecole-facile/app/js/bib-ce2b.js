// Izi School : bibliothèque — CE2 (2e lot)
BIB_RAW.push(...(({ Q, TRI, PAIR, ORD, LVL }) => [
{ id: 'ce2-futur', e: '🚀', t: 'Le futur', mat: 'Français', cl: 'CE2', levels: [
  LVL('🚀', 'Parler de demain', 'À quoi sert le futur', [
    ['🚀', 'Plus tard', 'Le <b>futur</b> dit ce qui va arriver : « Demain, je <b>jouerai</b> au foot. »', 'Demain → futur.', 'football kid'],
    ['🔮', 'Les mots indices', 'demain, bientôt, plus tard, la semaine prochaine.', 'Les indices.', 'calendar'],
    ['👂', 'On entend « r »', 'Au futur, on entend presque toujours un <b>r</b> : je chante<b>r</b>ai.', 'Le r du futur.', 'listening'],
  ], [
    Q('« Bientôt, il neigera. » C’est…', ['le futur', 'le passé', 'le présent'], 'Bientôt.'),
    Q('Quel mot annonce le futur ?', ['la semaine prochaine', 'hier', 'autrefois'], 'Prochaine.'),
    Q('Quelle phrase est au futur ?', ['Nous partirons.', 'Nous partons.', 'Nous sommes partis.'], 'Partirons.'),
    Q('Au futur, on entend souvent la lettre…', ['r', 'z', 'm'], 'Le r.'),
  ]),
  LVL('✍️', 'Les terminaisons', '-ai, -as, -a, -ons, -ez, -ont', [
    ['✍️', 'Verbes en -er', 'je jouer<b>ai</b>, tu jouer<b>as</b>, il jouer<b>a</b>, nous jouer<b>ons</b>, vous jouer<b>ez</b>, ils jouer<b>ont</b>.', 'Infinitif + terminaison.', 'notebook'],
    ['🔵', 'Verbes en -ir', 'je finir<b>ai</b>, nous finir<b>ons</b>.', 'Finir + ai.', 'finish line'],
    ['🧠', 'Comme avoir', 'Les terminaisons ressemblent au présent du verbe avoir : ai, as, a, (av)ons, (av)ez, ont.', 'Comme avoir.', 'brain'],
  ], [
    Q('Tu (manger) → au futur :', ['mangeras', 'mangerai', 'mangera'], 'Tu → as.'),
    Q('Ils (danser) → au futur :', ['danseront', 'danserons', 'dansaient'], 'Ils → ont.'),
    Q('Nous (finir) → au futur :', ['finirons', 'finissons', 'finirez'], 'Nous → ons.'),
    PAIR('Relie.', [['je', '-ai'], ['vous', '-ez'], ['il', '-a']], 'Les terminaisons.'),
  ]),
  LVL('⭐', 'Les verbes spéciaux', 'Être, avoir, aller, faire', [
    ['⭐', 'Être et avoir', 'je <b>serai</b>, tu seras… / j’<b>aurai</b>, tu auras…', 'Ser-, aur-.', 'star'],
    ['🚶', 'Aller', 'j’<b>irai</b>, tu iras, il ira, nous irons, vous irez, ils iront.', 'Ir-.', 'walking'],
    ['🛠️', 'Faire et venir', 'je <b>ferai</b>, je <b>viendrai</b>.', 'Fer-, viendr-.', 'tools'],
  ], [
    Q('Nous (être) → au futur :', ['serons', 'sommes', 'étions'], 'Ser-.'),
    Q('Tu (aller) → au futur :', ['iras', 'alleras', 'vas'], 'Ir-.'),
    Q('Elle (avoir) → au futur :', ['aura', 'avera', 'a'], 'Aur-.'),
    Q('Je (faire) → au futur :', ['ferai', 'fairai', 'fais'], 'Fer-.'),
  ]),
], final: [
  Q('Il (chanter) → au futur :', ['chantera', 'chantait', 'chante'], 'Il → a.'),
  Q('Vous (aller) → au futur :', ['irez', 'allez', 'allerez'], 'Ir-.'),
  Q('Je (être) → au futur :', ['serai', 'suis', 'étais'], 'Ser-.'),
  Q('« Demain » indique…', ['le futur', 'le passé'], 'Futur.'),
  Q('Elles (finir) → au futur :', ['finiront', 'finissent', 'finirons'], 'Elles → ont.'),
  Q('Tu (venir) → au futur :', ['viendras', 'veniras', 'viens'], 'Viendr-.'),
] },

{ id: 'ce2-gn', e: '🧩', t: 'Le groupe nominal et les accords', mat: 'Français', cl: 'CE2', levels: [
  LVL('🧩', 'Le groupe nominal', 'Déterminant + nom (+ adjectif)', [
    ['🧩', 'Les morceaux', '« <b>le petit chat noir</b> » : déterminant (le) + adjectif (petit) + nom (chat) + adjectif (noir).', 'Le nom est le chef.', 'black cat'],
    ['👑', 'Le chef', 'Le <b>nom</b> est le chef : il donne son genre et son nombre aux autres mots.', 'Le nom commande.', 'crown'],
    ['🔎', 'Le trouver', 'On cherche d’abord le nom, puis on regarde s’il est féminin ou pluriel.', 'D’abord le nom.', 'magnifying glass'],
  ], [
    Q('Dans « une grande maison », le nom est…', ['maison', 'grande', 'une'], 'Le nom.'),
    Q('Dans « les jolis oiseaux », l’adjectif est…', ['jolis', 'oiseaux', 'les'], 'Il décrit.'),
    Q('Qui commande l’accord ?', ['le nom', 'l’adjectif'], 'Le chef.'),
    Q('Dans « mon vélo rouge », le déterminant est…', ['mon', 'vélo', 'rouge'], 'Mon.'),
  ]),
  LVL('👧', 'Le féminin', 'Ajouter un e', [
    ['👧', '+ e', 'petit → petit<b>e</b>, grand → grand<b>e</b>, vert → vert<b>e</b>.', 'Souvent + e.', 'girl'],
    ['🔁', 'Déjà un e', 'rouge, jaune, triste : pas de changement.', 'Déjà un e.', 'red'],
    ['⚠️', 'Les spéciaux', 'beau → <b>belle</b>, blanc → <b>blanche</b>, gentil → <b>gentille</b>, heureux → <b>heureuse</b>.', 'À apprendre.', 'warning'],
  ], [
    Q('Une robe (vert) →', ['verte', 'vert', 'vertes'], '+ e.'),
    Q('Une (beau) journée →', ['belle', 'beaue', 'beau'], 'Beau → belle.'),
    Q('Une fille (gentil) →', ['gentille', 'gentile', 'gentil'], 'Deux l.'),
    Q('Une pomme (rouge) →', ['rouge', 'rougee', 'rouges'], 'Déjà un e.'),
  ]),
  LVL('👥', 'Le pluriel', 'Ajouter un s', [
    ['👥', '+ s', 'un chat noir → des chat<b>s</b> noir<b>s</b>. Le nom et l’adjectif prennent un s.', 'Tous les mots.', 'black cats'],
    ['🦊', '+ x', 'Les mots en -eau, -eu prennent un <b>x</b> : des chap<b>eaux</b>, des jeu<b>x</b>. Les mots en -al font souvent -aux : un cheval → des chev<b>aux</b>.', 'eau → eaux, al → aux.', 'horses'],
    ['🔤', 'Les deux', 'des fleurs blanch<b>es</b> : féminin + pluriel = <b>es</b>.', 'Féminin pluriel.', 'white flowers'],
  ], [
    Q('un gâteau → des…', ['gâteaux', 'gâteaus', 'gâteau'], 'eau → eaux.'),
    Q('un journal → des…', ['journaux', 'journals', 'journales'], 'al → aux.'),
    Q('des maisons (petit) →', ['petites', 'petits', 'petite'], 'Féminin pluriel.'),
    TRI('Bien accordé ?', ['Oui', 'Non'], [['des chiens gentils', 0], ['des fleurs jolis', 1], ['de beaux jeux', 0], ['une voiture bleu', 1]], 'Regarde le nom.'),
  ]),
], final: [
  Q('Une maison (blanc) →', ['blanche', 'blance', 'blanc'], 'Blanche.'),
  Q('un jeu → des…', ['jeux', 'jeus', 'jeu'], 'eu → eux.'),
  Q('des amies (content) →', ['contentes', 'contents', 'contente'], 'Féminin pluriel.'),
  Q('Dans un GN, le chef est…', ['le nom', 'le déterminant'], 'Le nom.'),
  Q('un animal → des…', ['animaux', 'animals', 'animales'], 'al → aux.'),
  Q('une (petit) souris →', ['petite', 'petit', 'petites'], 'Féminin.'),
] },

{ id: 'ce2-sujet', e: '🎯', t: 'Le sujet et le verbe', mat: 'Français', cl: 'CE2', levels: [
  LVL('⚡', 'Le verbe', 'L’action', [
    ['⚡', 'Le trouver', 'Le <b>verbe</b> change quand on change le temps : « Il mange » → « Hier, il mangeait ».', 'Change le temps.', 'eating'],
    ['🚫', 'L’encadrer', 'On peut l’encadrer par <b>ne… pas</b> : il <b>ne</b> mange <b>pas</b>.', 'Ne… pas.', 'no sign'],
    ['🔤', 'L’infinitif', 'Le verbe a un nom : son <b>infinitif</b> (manger, finir, prendre).', 'Son nom.', 'dictionary'],
  ], [
    Q('Dans « Le chien court », le verbe est…', ['court', 'chien', 'le'], 'Il ne court pas.'),
    Q('L’infinitif de « nous chantons » ?', ['chanter', 'chant', 'chanson'], 'Chanter.'),
    Q('Dans « Mes amis jouent au parc », le verbe est…', ['jouent', 'amis', 'parc'], 'Ils ne jouent pas.'),
    Q('Pour trouver le verbe, on peut ajouter…', ['ne… pas', 'très', 'un'], 'Ne… pas.'),
  ]),
  LVL('🎯', 'Le sujet', 'Qui fait l’action ?', [
    ['🎯', 'C’est qui ?', 'Le <b>sujet</b> dit qui fait l’action : « <b>Léa</b> chante. » → Qui chante ? Léa.', 'Qui est-ce qui… ?', 'girl singing'],
    ['🧱', 'C’est… qui', 'On l’encadre : « C’est <b>Léa</b> qui chante. »', 'C’est… qui.', 'frame'],
    ['👤', 'Un pronom', 'Le sujet peut être un pronom : je, tu, il, elle, nous, vous, ils, elles.', 'Pronoms.', 'people'],
  ], [
    Q('Dans « Le soleil brille », le sujet est…', ['le soleil', 'brille'], 'Qui brille ?'),
    Q('Dans « Nous dansons », le sujet est…', ['nous', 'dansons'], 'Pronom.'),
    Q('Dans « Les oiseaux construisent un nid », le sujet est…', ['les oiseaux', 'un nid', 'construisent'], 'C’est les oiseaux qui…'),
    Q('On trouve le sujet avec…', ['C’est… qui', 'C’est… que', 'Il y a…'], 'C’est… qui.'),
  ]),
  LVL('🤝', 'L’accord', 'Le verbe suit le sujet', [
    ['🤝', 'Singulier, pluriel', 'Le chat dort. Les chat<b>s</b> dor<b>ment</b>. Le verbe s’accorde avec le sujet.', 'Il suit son sujet.', 'sleeping cats'],
    ['🔁', 'Remplacer', 'Remplace le sujet par il ou ils : « Les enfants » = ils → verbe en -ent.', 'Les enfants = ils.', 'kids'],
    ['➕', 'Deux sujets', '« Tom et Léa » = ils : Tom et Léa jou<b>ent</b>.', 'Deux = pluriel.', 'two friends'],
  ], [
    Q('Les élèves (écouter) →', ['écoutent', 'écoute', 'écoutes'], 'Ils.'),
    Q('Ma sœur (lire) →', ['lit', 'lisent', 'lis'], 'Elle.'),
    Q('Papa et maman (partir) →', ['partent', 'part', 'pars'], 'Ils.'),
    PAIR('Relie.', [['Le lion', 'rugit'], ['Les lions', 'rugissent'], ['Toi et moi', 'rugissons']], 'Accord.'),
  ]),
], final: [
  Q('Dans « Le vent souffle fort », le verbe est…', ['souffle', 'vent', 'fort'], 'Ne souffle pas.'),
  Q('Dans « Tu ranges ta chambre », le sujet est…', ['tu', 'ta chambre', 'ranges'], 'Tu.'),
  Q('Les fleurs (pousser) →', ['poussent', 'pousse', 'pousses'], 'Elles.'),
  Q('L’infinitif de « ils prennent » ?', ['prendre', 'prenner', 'pris'], 'Prendre.'),
  Q('Le chien et le chat (dormir) →', ['dorment', 'dort', 'dors'], 'Ils.'),
  Q('Le sujet dit…', ['qui fait l’action', 'où', 'quand'], 'Qui.'),
] },

{ id: 'ce2-tables2', e: '✖️', t: 'Les tables de 6, 7, 8 et 9', mat: 'Maths', cl: 'CE2', levels: [
  LVL('6️⃣', 'Table de 6', '6, 12, 18…', [
    ['6️⃣', 'La table', '6, 12, 18, 24, 30, 36, 42, 48, 54, 60.', '+6.', 'eggs carton'],
    ['🔁', 'Astuce', '6 × 4 = le double de 3 × 4 = 24.', 'Double de la table de 3.', 'brain'],
    ['🥚', 'Dans la vie', 'Une boîte de 6 œufs : 3 boîtes = 18 œufs.', '× 6.', 'eggs'],
  ], [
    Q('6 × 7 = ?', ['42', '36', '48'], '6, 12, 18, 24, 30, 36, 42.'),
    Q('6 × 6 = ?', ['36', '30', '42'], '6 × 6.'),
    Q('6 × 9 = ?', ['54', '56', '63'], '6 × 9.'),
    Q('5 boîtes de 6 œufs = ?', ['30', '11', '35'], '5 × 6.'),
  ]),
  LVL('7️⃣', 'Tables de 7 et 8', 'Les plus dures', [
    ['7️⃣', 'Table de 7', '7, 14, 21, 28, 35, 42, 49, 56, 63, 70.', '+7.', 'week calendar'],
    ['8️⃣', 'Table de 8', '8, 16, 24, 32, 40, 48, 56, 64, 72, 80.', 'Double du double du double.', 'spider'],
    ['🎵', 'La phrase magique', '5, 6, 7, 8 : <b>56 = 7 × 8</b>.', '56 = 7 × 8.', 'music'],
  ], [
    Q('7 × 8 = ?', ['56', '54', '64'], '5, 6, 7, 8.'),
    Q('7 × 7 = ?', ['49', '42', '56'], '7 × 7.'),
    Q('8 × 4 = ?', ['32', '24', '36'], 'Double de 16.'),
    Q('Une araignée a 8 pattes. 3 araignées ont…', ['24 pattes', '11 pattes', '32 pattes'], '3 × 8.'),
  ]),
  LVL('9️⃣', 'Table de 9', 'Le truc des doigts', [
    ['9️⃣', 'La table', '9, 18, 27, 36, 45, 54, 63, 72, 81, 90.', '+9.', 'numbers'],
    ['🖐️', 'Les doigts', 'Pour 9 × 3 : baisse le 3e doigt. À gauche 2, à droite 7 → <b>27</b>.', 'Le truc des doigts.', 'hands'],
    ['➕', 'Les chiffres font 9', '18 (1+8), 27 (2+7), 36 (3+6)… la somme des chiffres fait 9.', 'Toujours 9.', 'magic'],
  ], [
    Q('9 × 4 = ?', ['36', '32', '45'], '3 + 6 = 9.'),
    Q('9 × 8 = ?', ['72', '81', '64'], '7 + 2 = 9.'),
    Q('9 × 9 = ?', ['81', '99', '72'], '8 + 1 = 9.'),
    PAIR('Relie.', [['9 × 2', '18'], ['9 × 5', '45'], ['9 × 7', '63']], 'Table de 9.'),
  ]),
], final: [
  Q('8 × 6 = ?', ['48', '42', '56'], 'Table de 8.'),
  Q('7 × 9 = ?', ['63', '72', '56'], 'Table de 9.'),
  Q('6 × 8 = ?', ['48', '46', '54'], '6 × 8.'),
  Q('8 × 8 = ?', ['64', '56', '72'], '8 × 8.'),
  Q('7 × 6 = ?', ['42', '36', '48'], '7 × 6.'),
  Q('9 × 6 = ?', ['54', '45', '63'], '5 + 4 = 9.'),
] },

{ id: 'ce2-division', e: '🍪', t: 'Partager : découvrir la division', mat: 'Maths', cl: 'CE2', levels: [
  LVL('🍪', 'Partager', 'Des parts égales', [
    ['🍪', 'Partager', '12 cookies pour 3 enfants : chacun en a <b>4</b>. On écrit 12 ÷ 3 = 4.', '÷ veut dire partager.', 'cookies'],
    ['🖐️', 'Distribuer', 'On distribue un par un jusqu’à ce qu’il n’y en ait plus.', 'Un par un.', 'cards dealing'],
    ['✖️', 'Le lien', '12 ÷ 3 = 4 car 3 × 4 = 12.', 'Les tables aident.', 'times table'],
  ], [
    Q('10 ÷ 2 = ?', ['5', '8', '20'], '2 × 5 = 10.'),
    Q('15 bonbons pour 3 enfants : chacun a…', ['5', '3', '12'], '3 × 5 = 15.'),
    Q('20 ÷ 4 = ?', ['5', '4', '16'], '4 × 5 = 20.'),
    Q('18 ÷ 6 = ?', ['3', '6', '12'], '6 × 3 = 18.'),
  ]),
  LVL('🧺', 'Faire des groupes', 'Combien de paquets ?', [
    ['🧺', 'Des paquets', '24 œufs, boîtes de 6 : combien de boîtes ? 24 ÷ 6 = <b>4</b>.', 'Combien de groupes ?', 'egg cartons'],
    ['🔎', 'Chercher dans la table', '« Combien de fois 6 dans 24 ? » → 6 × 4 = 24.', 'Combien de fois ?', 'search'],
    ['🚌', 'Exemple', '30 enfants, 5 par voiture : 30 ÷ 5 = 6 voitures.', 'Des groupes.', 'cars'],
  ], [
    Q('28 élèves, équipes de 4 : combien d’équipes ?', ['7', '24', '32'], '4 × 7 = 28.'),
    Q('Combien de fois 5 dans 35 ?', ['7', '5', '30'], '5 × 7.'),
    Q('40 billes en sacs de 8 : combien de sacs ?', ['5', '32', '8'], '8 × 5.'),
    Q('36 ÷ 9 = ?', ['4', '9', '27'], '9 × 4.'),
  ]),
  LVL('🍬', 'Il en reste', 'Le reste', [
    ['🍬', 'Il en reste', '13 bonbons pour 4 enfants : chacun a <b>3</b>, il en <b>reste 1</b>.', 'Le reste.', 'candies'],
    ['📏', 'Toujours plus petit', 'Le reste est toujours plus petit que le nombre de parts.', 'Reste < diviseur.', 'ruler'],
    ['✅', 'Vérifier', '4 × 3 + 1 = 13 ✔️.', 'Vérifier.', 'check'],
  ], [
    Q('17 bonbons pour 5 enfants : chacun a… et il reste…', ['3 et 2', '2 et 7', '4 et 0'], '5 × 3 = 15.'),
    Q('11 ÷ 2 = ?', ['5 reste 1', '6 reste 0', '4 reste 3'], '2 × 5 = 10.'),
    Q('Le reste est toujours…', ['plus petit que le nombre de parts', 'plus grand', 'égal à 10'], 'Plus petit.'),
    Q('23 ÷ 4 = ?', ['5 reste 3', '6 reste 0', '4 reste 7'], '4 × 5 = 20.'),
  ]),
], final: [
  Q('24 ÷ 3 = ?', ['8', '7', '21'], '3 × 8.'),
  Q('45 ÷ 5 = ?', ['9', '8', '40'], '5 × 9.'),
  Q('14 ÷ 3 = ?', ['4 reste 2', '5 reste 0', '3 reste 5'], '3 × 4 = 12.'),
  Q('42 enfants, 6 par table : combien de tables ?', ['7', '36', '6'], '6 × 7.'),
  Q('« Partager équitablement » veut dire…', ['parts égales', 'au hasard', 'tout pour un seul'], 'Égales.'),
  Q('56 ÷ 8 = ?', ['7', '6', '8'], '8 × 7.'),
] },

{ id: 'ce2-heure', e: '🕐', t: 'L’heure et les durées', mat: 'Maths', cl: 'CE2', levels: [
  LVL('🕐', 'Lire l’heure', 'Heures et minutes', [
    ['🕐', 'Les aiguilles', 'Petite aiguille = <b>heures</b>. Grande aiguille = <b>minutes</b> (de 5 en 5 sur chaque chiffre).', 'Grande = minutes.', 'clock'],
    ['🔢', 'Exemple', 'Grande sur 4, petite après 9 : <b>9 h 20</b> (4 × 5 = 20).', 'Chiffre × 5.', 'clock face'],
    ['🌙', 'Après midi', '3 h de l’après-midi = <b>15 h</b>. On ajoute 12.', '+ 12 l’après-midi.', 'afternoon'],
  ], [
    Q('Grande aiguille sur 6 : combien de minutes ?', ['30', '6', '60'], '6 × 5.'),
    Q('Grande sur 3, petite après 10 : il est…', ['10 h 15', '3 h 10', '10 h 3'], '3 × 5 = 15.'),
    Q('4 h de l’après-midi = ?', ['16 h', '14 h', '4 h'], '4 + 12.'),
    Q('Grande sur 12, petite sur 7 : il est…', ['7 h', '12 h 7', '7 h 12'], 'Heure pile.'),
  ]),
  LVL('⏱️', 'Les unités', 'Secondes, minutes, heures', [
    ['⏱️', 'Les liens', '1 minute = <b>60 secondes</b>. 1 heure = <b>60 minutes</b>. 1 jour = <b>24 heures</b>.', '60, 60, 24.', 'stopwatch'],
    ['🔁', 'Demi et quart', 'Une demi-heure = 30 min. Un quart d’heure = 15 min. Trois quarts d’heure = 45 min.', '30, 15, 45.', 'clock quarters'],
    ['📅', 'Plus long', '1 semaine = 7 jours. 1 an = 12 mois = 365 jours.', 'Les grandes durées.', 'calendar'],
  ], [
    Q('1 heure = ? minutes', ['60', '100', '30'], '60.'),
    Q('Trois quarts d’heure = ?', ['45 min', '30 min', '75 min'], '3 × 15.'),
    Q('2 heures = ? minutes', ['120', '200', '60'], '2 × 60.'),
    Q('1 minute = ? secondes', ['60', '100', '10'], '60.'),
  ]),
  LVL('🧮', 'Calculer une durée', 'Début → fin', [
    ['🧮', 'Fin − début', 'Le film commence à 14 h et finit à 16 h : il dure <b>2 h</b>.', 'Fin − début.', 'cinema'],
    ['🦘', 'Par bonds', 'De 9 h 40 à 10 h 15 : 9 h 40 → 10 h (20 min) → 10 h 15 (15 min) = <b>35 min</b>.', 'Passer par l’heure pile.', 'kangaroo'],
    ['➕', 'Heure de fin', 'Départ 8 h 30, trajet 45 min : arrivée 9 h 15.', 'Ajouter la durée.', 'bus'],
  ], [
    Q('De 10 h à 13 h : combien de temps ?', ['3 h', '23 h', '13 h'], '13 − 10.'),
    Q('De 8 h 45 à 9 h 15 :', ['30 min', '70 min', '15 min'], '15 + 15.'),
    Q('Départ 15 h 20, trajet 40 min : arrivée ?', ['16 h', '15 h 60', '16 h 20'], '15 h 20 + 40 min.'),
    Q('La récré dure de 10 h 15 à 10 h 30 :', ['15 min', '30 min', '45 min'], '30 − 15.'),
  ]),
], final: [
  Q('Grande aiguille sur 9 : combien de minutes ?', ['45', '9', '90'], '9 × 5.'),
  Q('20 h = quelle heure du soir ?', ['8 h', '10 h', '2 h'], '20 − 12.'),
  Q('Une demi-heure = ?', ['30 min', '50 min', '20 min'], '30.'),
  Q('De 7 h 30 à 8 h 10 :', ['40 min', '80 min', '20 min'], '30 + 10.'),
  Q('1 jour = ? heures', ['24', '12', '60'], '24.'),
  Q('90 minutes = ?', ['1 h 30', '1 h 50', '9 h'], '60 + 30.'),
] },

{ id: 'ce2-chaines', e: '🦊', t: 'Les animaux et leurs milieux', mat: 'SVT', cl: 'CE2', levels: [
  LVL('🏞️', 'Les milieux de vie', 'Où vivent-ils ?', [
    ['🌲', 'Les milieux', 'La forêt, la mare, la mer, le désert, la montagne : chaque animal vit dans un <b>milieu</b> adapté.', 'Un milieu = un lieu de vie.', 'forest'],
    ['🐫', 'S’adapter', 'Le chameau stocke des réserves dans ses bosses et résiste au manque d’eau. L’ours polaire a une épaisse fourrure.', 'Adapté au milieu.', 'camel desert'],
    ['🐸', 'La mare', 'Grenouilles, libellules, poissons vivent dans la mare.', 'La mare.', 'pond'],
  ], [
    Q('Où vit le chameau ?', ['dans le désert', 'dans la banquise', 'dans la mare'], 'Le désert.'),
    Q('Pourquoi l’ours polaire a-t-il une épaisse fourrure ?', ['pour avoir chaud', 'pour nager vite', 'pour se cacher dans le désert'], 'Il fait froid.'),
    PAIR('Relie l’animal à son milieu.', [['poisson', 'mer'], ['écureuil', 'forêt'], ['grenouille', 'mare']], 'Les milieux.'),
    Q('Un animal adapté à son milieu…', ['peut y vivre facilement', 'y meurt', 'n’y va jamais'], 'Adapté.'),
  ]),
  LVL('🍃', 'Qui mange qui ?', 'La chaîne alimentaire', [
    ['🍃', 'La chaîne', 'Herbe → <b>est mangée par</b> → lapin → est mangé par → renard. C’est une <b>chaîne alimentaire</b>.', 'Qui mange qui.', 'fox rabbit'],
    ['🌱', 'Au début', 'Une chaîne commence toujours par un <b>végétal</b>.', 'Toujours une plante.', 'grass'],
    ['➡️', 'La flèche', 'La flèche veut dire « est mangé par ».', '→ = est mangé par.', 'arrow'],
  ], [
    Q('Une chaîne alimentaire commence par…', ['un végétal', 'un lion', 'un humain'], 'Une plante.'),
    ORD('Remets la chaîne dans l’ordre.', ['feuille', 'chenille', 'mésange', 'chat'], 'Qui mange qui.'),
    Q('Dans « herbe → vache », la flèche veut dire…', ['est mangée par', 'mange', 'devient'], 'Est mangée par.'),
    Q('Le renard mange…', ['le lapin', 'l’herbe seulement', 'le soleil'], 'Carnivore.'),
  ]),
  LVL('⚖️', 'L’équilibre', 'Tout est lié', [
    ['⚖️', 'Tout est lié', 'Si les lapins disparaissent, les renards n’ont plus à manger.', 'Un maillon manque, tout change.', 'balance'],
    ['🐝', 'Les petits comptent', 'Insectes et vers de terre sont très utiles : ils nourrissent d’autres animaux et aèrent le sol.', 'Les petits sont utiles.', 'earthworm'],
    ['🚯', 'Protéger', 'La pollution et la chasse excessive cassent l’équilibre.', 'Protéger les milieux.', 'nature protection'],
  ], [
    Q('Si on supprime les lapins, les renards…', ['manquent de nourriture', 'sont plus nombreux', 'ne changent pas'], 'Tout est lié.'),
    Q('Les vers de terre…', ['aèrent le sol', 'polluent', 'sont inutiles'], 'Utiles.'),
    Q('Ce qui casse l’équilibre :', ['la pollution', 'la pluie normale', 'les saisons'], 'La pollution.'),
    TRI('Végétal ou animal ?', ['Végétal', 'Animal'], [['herbe', 0], ['hibou', 1], ['gland', 0], ['souris', 1]], 'Les êtres vivants.'),
  ]),
], final: [
  Q('Où vit le dauphin ?', ['dans la mer', 'dans la forêt', 'dans le désert'], 'La mer.'),
  Q('Une chaîne alimentaire commence par…', ['une plante', 'un carnivore'], 'Une plante.'),
  ORD('Remets dans l’ordre.', ['algue', 'petit poisson', 'requin'], 'Qui mange qui.'),
  Q('Le hibou mange…', ['des souris', 'de l’herbe', 'du pain'], 'Carnivore.'),
  Q('« s’adapter » veut dire…', ['être fait pour vivre dans un milieu', 'déménager', 'dormir'], 'Adapté.'),
  Q('La chouette chasse surtout…', ['la nuit', 'le midi', 'jamais'], 'La nuit.'),
] },

{ id: 'ce2-paysages', e: '🏞️', t: 'Les paysages', mat: 'Histoire-Géo', cl: 'CE2', levels: [
  LVL('🏙️', 'La ville', 'Beaucoup d’habitants', [
    ['🏙️', 'La ville', 'Beaucoup d’<b>immeubles</b>, de magasins, de routes, de transports (bus, métro, tram).', 'Beaucoup de monde.', 'city street'],
    ['🚇', 'Les transports', 'En ville, on peut se déplacer en métro, bus, tram, vélo.', 'Transports en commun.', 'metro'],
    ['🏢', 'Les services', 'Hôpitaux, cinémas, universités sont souvent en ville.', 'Les services.', 'hospital'],
  ], [
    Q('En ville, on trouve beaucoup…', ['d’immeubles', 'de champs', 'de vaches'], 'Immeubles.'),
    Q('Le métro est un…', ['transport en commun', 'champ', 'arbre'], 'Transport.'),
    Q('Une grande ville française ?', ['Marseille', 'un village de 100 habitants', 'le Mont Blanc'], 'Marseille.'),
    Q('Les hôpitaux sont souvent…', ['en ville', 'dans la forêt', 'à la montagne'], 'En ville.'),
  ]),
  LVL('🌾', 'La campagne', 'Champs et villages', [
    ['🌾', 'La campagne', 'Des <b>champs</b>, des <b>fermes</b>, des <b>villages</b>, moins d’habitants.', 'Champs et fermes.', 'countryside'],
    ['🚜', 'L’agriculture', 'Les agriculteurs cultivent (blé, maïs) et élèvent des animaux.', 'Cultiver, élever.', 'tractor'],
    ['🏡', 'Le village', 'Un village a peu d’habitants, une mairie, parfois une école.', 'Petit.', 'village'],
  ], [
    Q('À la campagne, on trouve…', ['des champs', 'des gratte-ciels', 'le métro'], 'Champs.'),
    Q('L’agriculteur…', ['cultive et élève', 'conduit le métro', 'construit des immeubles'], 'Cultiver.'),
    TRI('Ville ou campagne ?', ['Ville', 'Campagne'], [['métro', 0], ['tracteur', 1], ['immeuble', 0], ['champ de blé', 1]], 'Les paysages.'),
    Q('Un village a…', ['peu d’habitants', 'des millions d’habitants'], 'Peu.'),
  ]),
  LVL('⛰️', 'Montagne et littoral', 'D’autres paysages', [
    ['⛰️', 'La montagne', 'Des sommets, des vallées, des stations de ski. Il fait plus froid en altitude.', 'Plus haut = plus froid.', 'mountains'],
    ['🏖️', 'Le littoral', 'Le <b>littoral</b>, c’est le bord de mer : plages, ports, falaises.', 'Bord de mer.', 'beach'],
    ['⚓', 'Le port', 'Dans un port arrivent les bateaux de pêche et de marchandises.', 'Les bateaux.', 'harbor'],
  ], [
    Q('Le littoral, c’est…', ['le bord de mer', 'le sommet d’une montagne', 'une forêt'], 'Bord de mer.'),
    Q('Plus on monte en montagne, plus il fait…', ['froid', 'chaud'], 'Froid.'),
    Q('Un port accueille…', ['des bateaux', 'des avions', 'des trains seulement'], 'Bateaux.'),
    PAIR('Relie.', [['station de ski', 'montagne'], ['plage', 'littoral'], ['ferme', 'campagne']], 'Les paysages.'),
  ]),
], final: [
  Q('Le tram se trouve plutôt…', ['en ville', 'à la campagne'], 'Ville.'),
  Q('Une falaise est sur…', ['le littoral', 'la plaine'], 'Bord de mer.'),
  Q('Le blé pousse dans…', ['les champs', 'les immeubles'], 'Champs.'),
  Q('On fait du ski…', ['à la montagne', 'à la plage'], 'Montagne.'),
  Q('Un village est…', ['petit', 'très grand'], 'Petit.'),
  Q('Le paysage de bord de mer s’appelle…', ['le littoral', 'la vallée', 'la plaine'], 'Littoral.'),
] },

{ id: 'ce2-anglais', e: '👕', t: 'Les vêtements et la météo (anglais)', mat: 'Anglais', cl: 'CE2', levels: [
  LVL('👕', 'Clothes', 'Les vêtements', [
    ['👕', 'Le haut', '<b>T-shirt</b>, <b>sweater</b> (pull), <b>coat</b> (manteau), <b>dress</b> (robe).', 'Coat = manteau.', 'clothes'],
    ['👖', 'Le bas', '<b>trousers</b> (pantalon), <b>skirt</b> (jupe), <b>shorts</b>, <b>shoes</b> (chaussures).', 'Shoes = chaussures.', 'trousers'],
    ['🧢', 'Les accessoires', '<b>cap</b> (casquette), <b>hat</b> (chapeau), <b>scarf</b> (écharpe).', 'Scarf = écharpe.', 'cap'],
  ], [
    Q('« Coat » = ?', ['manteau', 'chapeau', 'chaussure'], 'Coat.'),
    Q('Comment dit-on « pantalon » ?', ['trousers', 'skirt', 'shoes'], 'Trousers.'),
    PAIR('Relie.', [['dress', 'robe'], ['scarf', 'écharpe'], ['shoes', 'chaussures']], 'Vêtements.'),
    Q('« I’m wearing a cap » = ?', ['je porte une casquette', 'j’ai un chat', 'je mange'], 'Cap.'),
  ]),
  LVL('☀️', 'The weather', 'Quel temps fait-il ?', [
    ['☀️', 'Il fait beau', 'What’s the weather like? — It’s <b>sunny</b> (ensoleillé).', 'Sunny.', 'sunny sky'],
    ['🌧️', 'Il pleut', 'It’s <b>rainy</b> (pluvieux), it’s <b>cloudy</b> (nuageux), it’s <b>windy</b> (venteux).', 'Rainy, cloudy, windy.', 'rain'],
    ['❄️', 'Il fait froid', 'It’s <b>snowy</b> (il neige), it’s <b>cold</b> (froid), it’s <b>hot</b> (chaud).', 'Cold / hot.', 'snow'],
  ], [
    Q('« It’s rainy » = ?', ['il pleut', 'il fait beau', 'il neige'], 'Rainy.'),
    Q('Comment dit-on « il fait chaud » ?', ['It’s hot.', 'It’s cold.', 'It’s windy.'], 'Hot.'),
    Q('« It’s cloudy » = ?', ['c’est nuageux', 'c’est venteux', 'c’est ensoleillé'], 'Cloud = nuage.'),
    PAIR('Relie.', [['sunny', 'ensoleillé'], ['snowy', 'neigeux'], ['windy', 'venteux']], 'La météo.'),
  ]),
  LVL('🧥', 'S’habiller selon la météo', 'Logique !', [
    ['🧥', 'Il fait froid', 'It’s cold, I put on my <b>coat</b> and my <b>scarf</b>.', 'Froid → manteau.', 'winter clothes'],
    ['🩳', 'Il fait chaud', 'It’s hot, I wear <b>shorts</b> and a <b>T-shirt</b>.', 'Chaud → short.', 'summer clothes'],
    ['☂️', 'Il pleut', 'It’s rainy, I take my <b>umbrella</b> (parapluie).', 'Umbrella.', 'umbrella'],
  ], [
    Q('It’s snowy. I wear…', ['a coat', 'shorts', 'a T-shirt only'], 'Froid.'),
    Q('« Umbrella » = ?', ['parapluie', 'parasol', 'pull'], 'Umbrella.'),
    Q('It’s hot. I wear…', ['shorts', 'a scarf', 'a coat'], 'Chaud.'),
    TRI('Chaud ou froid ?', ['hot', 'cold'], [['shorts', 0], ['scarf', 1], ['T-shirt', 0], ['coat', 1]], 'Les vêtements.'),
  ]),
], final: [
  Q('« Sweater » = ?', ['pull', 'jupe', 'chaussette'], 'Sweater.'),
  Q('« It’s windy » = ?', ['il y a du vent', 'il neige', 'il pleut'], 'Wind = vent.'),
  Q('« Skirt » = ?', ['jupe', 'chemise', 'short'], 'Skirt.'),
  Q('« It’s sunny » = ?', ['il fait soleil', 'il fait nuit', 'il pleut'], 'Sun.'),
  Q('Comment dit-on « chapeau » ?', ['hat', 'cap', 'coat'], 'Hat.'),
  Q('« It’s cold » = ?', ['il fait froid', 'il fait chaud'], 'Cold.'),
] },
])(BIBH))
