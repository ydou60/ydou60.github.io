// Izi School : bibliothèque — CM2 et 4e
BIB_RAW.push(...(({ Q, TRI, PAIR, ORD, LVL }) => [
// ═════════════ CM2 ═════════════
{ id: 'cm2-passecompose', e: '✅', t: 'Le passé composé', mat: 'Français', cl: 'CM2', levels: [
  LVL('🧩', 'Deux morceaux', 'Avoir ou être + participe', [
    ['🧩', 'La formation', 'Passé composé = <b>avoir</b> ou <b>être</b> au présent + <b>participe passé</b> : j’<b>ai joué</b>, je <b>suis parti</b>.', 'Deux mots.', 'puzzle pieces'],
    ['🔤', 'Les participes', '-er → <b>é</b> (joué). -ir → <b>i</b> (fini). Et des irréguliers : <b>pris, fait, vu, dit, venu</b>.', 'é, i, et les irréguliers.', 'notebook'],
    ['✅', 'Une action finie', 'Il raconte une action <b>terminée</b> : « Hier, j’ai gagné le match. »', 'C’est fini.', 'football trophy'],
  ], [
    Q('Nous (finir) au passé composé :', ['avons fini', 'sommes finis', 'avons finis'], 'Avoir + fini.'),
    Q('Le participe passé de « voir » ?', ['vu', 'voit', 'voyé'], 'J’ai vu.'),
    Q('J’(prendre) le bus :', ['ai pris', 'ai prit', 'ai prendu'], 'Pris.'),
    PAIR('Relie le verbe au participe.', [['faire', 'fait'], ['dire', 'dit'], ['venir', 'venu']], 'Les irréguliers.'),
  ]),
  LVL('🚪', 'Avec être', 'Les verbes de mouvement', [
    ['🚪', 'Les verbes avec être', 'Aller, venir, partir, arriver, entrer, sortir, monter, descendre, tomber, rester, naître, mourir.', 'Mouvement → être.', 'door'],
    ['➕', 'L’accord', 'Avec <b>être</b>, on accorde avec le sujet : elle est all<b>ée</b>, ils sont all<b>és</b>.', 'Être → on accorde.', 'girls walking'],
    ['🅰️', 'Avec avoir', 'Avec <b>avoir</b>, on n’accorde pas avec le sujet : elles <b>ont mangé</b>.', 'Avoir → pas d’accord avec le sujet.', 'kids eating'],
  ], [
    Q('Elle (arriver) :', ['est arrivée', 'a arrivé', 'est arrivé'], 'Être + accord.'),
    Q('Ils (tomber) :', ['sont tombés', 'ont tombé', 'sont tombé'], 'Être + accord pluriel.'),
    Q('Les filles (manger) :', ['ont mangé', 'sont mangées', 'ont mangées'], 'Avoir : pas d’accord.'),
    TRI('Être ou avoir ?', ['être', 'avoir'], [['partir', 0], ['chanter', 1], ['venir', 0], ['dessiner', 1]], 'Mouvement → être.'),
  ]),
  LVL('🎯', 'é ou er ?', 'Le grand piège', [
    ['🔁', 'Le truc', 'Remplace par <b>vendu / vendre</b> : « Il a mang… » → il a vendu → <b>é</b>. « Il va mang… » → il va vendre → <b>er</b>.', 'Vendu = é, vendre = er.', 'market'],
    ['🚫', 'Après avoir', 'Jamais d’infinitif juste après avoir : « il a <b>joué</b> ».', 'A + é.', 'red cross'],
    ['✍️', 'S’entraîner', 'Relis toujours tes verbes en -é / -er dans tes rédactions.', 'Relire.', 'reading'],
  ], [
    Q('« J’ai (regarder) un film. »', ['regardé', 'regarder', 'regardais'], 'J’ai vendu → é.'),
    Q('« Je vais (regarder) un film. »', ['regarder', 'regardé', 'regardez'], 'Je vais vendre → er.'),
    Q('« Il faut (ranger) ta chambre. »', ['ranger', 'rangé', 'rangez'], 'Il faut vendre → er.'),
    Q('« Tu as (oublier) ton sac. »', ['oublié', 'oublier', 'oubliais'], 'Tu as vendu → é.'),
  ]),
], final: [
  Q('Vous (voir) ce film ?', ['avez vu', 'êtes vus', 'avez vus'], 'Avoir + vu.'),
  Q('Elles (partir) :', ['sont parties', 'ont parti', 'sont parti'], 'Être + accord.'),
  Q('« Il a (gagner). »', ['gagné', 'gagner', 'gagnait'], 'A vendu → é.'),
  Q('Le participe de « mettre » ?', ['mis', 'mit', 'metté'], 'Mis.'),
  Q('Je (naître) en 2015 :', ['suis né(e)', 'ai né', 'suis naît'], 'Naître → être.'),
  Q('Le passé composé raconte…', ['une action terminée', 'une habitude passée', 'un projet'], 'Terminée.'),
] },

{ id: 'cm2-decimaux', e: '🔢', t: 'Les nombres décimaux', mat: 'Maths', cl: 'CM2', levels: [
  LVL('🔢', 'Comprendre', 'Avant et après la virgule', [
    ['🔢', 'Deux parties', 'Dans <b>4,75</b> : 4 est la partie entière, 75 la partie décimale.', 'La virgule sépare.', 'price tag'],
    ['🔟', 'Dixièmes, centièmes', '1 dixième = 1/10 = 0,1. 1 centième = 1/100 = 0,01.', '0,1 et 0,01.', 'ruler mm'],
    ['💶', 'Comme l’argent', '4,75 € = 4 euros et 75 centimes.', 'Centimes = centièmes.', 'euro coins'],
  ], [
    Q('Dans 12,8, la partie entière est…', ['12', '8', '128'], 'Avant la virgule.'),
    Q('7/10 = ?', ['0,7', '7,10', '0,07'], '7 dixièmes.'),
    Q('Dans 3,46, le chiffre des centièmes ?', ['6', '4', '3'], '2e après la virgule.'),
    Q('3 € et 5 centimes = ?', ['3,05 €', '3,5 €', '35 €'], '5 centièmes.'),
  ]),
  LVL('⚖️', 'Comparer', 'Le piège des longueurs', [
    ['⚖️', 'Rang par rang', 'On compare la partie entière, puis les dixièmes, puis les centièmes.', 'De gauche à droite.', 'scale'],
    ['🎭', 'Le piège', '2,5 > 2,45 ! Écris 2,50 et 2,45 pour comparer.', 'Ajoute des zéros.', 'magic trick'],
    ['📍', 'Sur une droite', 'Entre 1 et 2, il y a 1,1 ; 1,2 ; … ; 1,9.', 'Des graduations.', 'number line'],
  ], [
    Q('Le plus grand ?', ['3,7', '3,65', '3,09'], '3,70 > 3,65.'),
    ORD('Range du plus petit au plus grand.', ['0,08', '0,8', '0,85', '1,2'], 'Rang par rang.'),
    Q('Vrai ou faux : 5,3 = 5,30', ['Vrai', 'Faux'], 'Le 0 final ne change rien.'),
    Q('Quel nombre est entre 6,2 et 6,3 ?', ['6,25', '6,35', '6,02'], '6,20 < 6,25 < 6,30.'),
  ]),
  LVL('➕', 'Calculer', 'Aligner les virgules', [
    ['➕', 'Additionner', 'On aligne les <b>virgules</b> : 3,5 + 1,25 = 3,50 + 1,25 = <b>4,75</b>.', 'Virgule sous virgule.', 'math notebook'],
    ['➖', 'Soustraire', '10 − 2,4 = 10,0 − 2,4 = <b>7,6</b>.', 'Ajoute ,0 si besoin.', 'subtraction'],
    ['✖️', '× 10', '× 10 : la virgule va d’un rang vers la droite. 2,35 × 10 = 23,5.', '× 10 → 1 rang.', 'arrow'],
  ], [
    Q('1,5 + 2,5 = ?', ['4', '3,10', '4,10'], '1,5 + 2,5 = 4.'),
    Q('6,8 − 1,3 = ?', ['5,5', '5,1', '7,1'], '6,8 − 1,3.'),
    Q('0,75 × 100 = ?', ['75', '7,5', '750'], 'Deux rangs.'),
    Q('Un cahier à 2,50 € et un stylo à 1,20 € : total ?', ['3,70 €', '3,07 €', '2,70 €'], '2,50 + 1,20.'),
  ]),
], final: [
  Q('3/100 = ?', ['0,03', '0,3', '3,100'], '3 centièmes.'),
  Q('Le plus petit ?', ['0,5', '0,55', '0,505'], '0,500 < 0,505 < 0,550.'),
  Q('4,2 + 0,8 = ?', ['5', '4,10', '5,1'], '4,2 + 0,8 = 5.'),
  Q('8,6 × 10 = ?', ['86', '860', '8,60'], 'Un rang.'),
  Q('Dans 9,37, les dixièmes ?', ['3', '7', '9'], '1er après la virgule.'),
  Q('12 − 0,5 = ?', ['11,5', '11,05', '7'], '12 − 0,5.'),
] },

{ id: 'cm2-aires', e: '📐', t: 'Périmètres et aires', mat: 'Maths', cl: 'CM2', levels: [
  LVL('🧵', 'Le périmètre', 'Le tour', [
    ['🧵', 'Le tour', 'Le <b>périmètre</b> est la longueur du tour de la figure.', 'Le tour.', 'fence'],
    ['⬜', 'Carré, rectangle', 'Carré : 4 × côté. Rectangle : 2 × (longueur + largeur).', 'Formules.', 'rectangle'],
    ['📏', 'Unités', 'Le périmètre est une longueur : cm, m, km.', 'Longueur.', 'ruler'],
  ], [
    Q('Périmètre d’un carré de 6 cm ?', ['24 cm', '36 cm', '12 cm'], '4 × 6.'),
    Q('Périmètre d’un rectangle 5 m × 3 m ?', ['16 m', '15 m', '8 m'], '2 × (5 + 3).'),
    Q('Triangle 4 cm, 4 cm, 5 cm : périmètre ?', ['13 cm', '80 cm', '9 cm'], 'On additionne.'),
    Q('Le périmètre se mesure en…', ['cm', 'cm²', 'kg'], 'Une longueur.'),
  ]),
  LVL('🟩', 'L’aire', 'La surface', [
    ['🟩', 'La surface', 'L’<b>aire</b> est la surface intérieure. On peut compter les carreaux.', 'L’intérieur.', 'grid paper'],
    ['✖️', 'Formules', 'Carré : côté × côté. Rectangle : longueur × largeur.', 'L × l.', 'tiles'],
    ['▦', 'Unités', 'On mesure l’aire en <b>cm²</b>, <b>m²</b>.', 'Unité au carré.', 'square'],
  ], [
    Q('Aire d’un carré de 5 cm ?', ['25 cm²', '20 cm²', '10 cm²'], '5 × 5.'),
    Q('Aire d’un rectangle 8 m × 2 m ?', ['16 m²', '20 m²', '10 m²'], '8 × 2.'),
    Q('Une figure de 12 carreaux de 1 cm² a une aire de…', ['12 cm²', '12 cm', '24 cm²'], 'On compte les carreaux.'),
    Q('L’aire se mesure en…', ['m²', 'm', 'L'], 'Au carré.'),
  ]),
  LVL('🤔', 'Ne pas confondre', 'Tour ou surface ?', [
    ['🤔', 'Bien lire', 'Clôture, bordure, ruban → périmètre. Peinture, moquette, gazon → aire.', 'Tour ou surface ?', 'paint roller'],
    ['🔀', 'Différents', 'Deux figures peuvent avoir le même périmètre mais pas la même aire.', 'Pas liés.', 'shapes'],
    ['📏', 'Mêmes unités', 'Convertis d’abord : 1 m et 50 cm → 100 cm et 50 cm.', 'Convertir.', 'tape measure'],
  ], [
    TRI('Périmètre ou aire ?', ['Périmètre', 'Aire'], [['mettre une clôture', 0], ['poser du carrelage', 1], ['faire le tour du stade', 0], ['peindre un mur', 1]], 'Tour ou surface.'),
    Q('Jardin carré de 10 m : longueur de grillage ?', ['40 m', '100 m', '20 m'], 'Le périmètre.'),
    Q('Même jardin : surface de gazon ?', ['100 m²', '40 m²', '20 m²'], 'L’aire.'),
    Q('Rectangle 1 m × 50 cm : périmètre ?', ['300 cm', '150 cm', '51 cm'], '2 × (100 + 50).'),
  ]),
], final: [
  Q('Périmètre d’un carré de 9 m ?', ['36 m', '81 m', '18 m'], '4 × 9.'),
  Q('Aire d’un rectangle 7 cm × 4 cm ?', ['28 cm²', '22 cm²', '11 cm²'], '7 × 4.'),
  Q('Pour poser une moquette, on calcule…', ['l’aire', 'le périmètre'], 'La surface.'),
  Q('Aire d’un carré de 10 cm ?', ['100 cm²', '40 cm²', '20 cm²'], '10 × 10.'),
  Q('Périmètre d’un rectangle 10 cm × 4 cm ?', ['28 cm', '40 cm', '14 cm'], '2 × 14.'),
  Q('cm² est une unité…', ['d’aire', 'de longueur', 'de masse'], 'Aire.'),
] },

{ id: 'cm2-republique', e: '🇫🇷', t: 'La République française', mat: 'Histoire-Géo', cl: 'CM2', levels: [
  LVL('🇫🇷', 'Les symboles', 'Ce qui représente la France', [
    ['🇫🇷', 'Le drapeau et l’hymne', 'Le drapeau est <b>bleu, blanc, rouge</b>. L’hymne national est <b>La Marseillaise</b>.', 'Bleu, blanc, rouge.', 'french flag'],
    ['🗽', 'La devise', 'La devise de la France : <b>Liberté, Égalité, Fraternité</b>.', '3 mots.', 'town hall'],
    ['🎆', 'La fête nationale', 'Le <b>14 juillet</b>, on fête la prise de la Bastille (1789). Marianne est un symbole de la République.', '14 juillet.', 'fireworks'],
  ], [
    Q('La devise de la France ?', ['Liberté, Égalité, Fraternité', 'Paix, Amour, Joie', 'Travail, Famille, Patrie'], 'Écrite sur les mairies.'),
    Q('L’hymne national s’appelle…', ['La Marseillaise', 'La Parisienne', 'Frère Jacques'], 'La Marseillaise.'),
    Q('La fête nationale est le…', ['14 juillet', '25 décembre', '1er janvier'], '14 juillet.'),
    Q('Les couleurs du drapeau ?', ['bleu, blanc, rouge', 'vert, blanc, rouge', 'noir, rouge, jaune'], 'Bleu, blanc, rouge.'),
  ]),
  LVL('🗳️', 'La démocratie', 'Voter', [
    ['🗳️', 'Voter', 'En France, les citoyens de <b>18 ans</b> et plus votent pour choisir leurs représentants.', 'Vote à 18 ans.', 'ballot box'],
    ['🏛️', 'Le président', 'Le <b>président de la République</b> est élu pour <b>5 ans</b>.', '5 ans.', 'elysee palace'],
    ['📜', 'Les lois', 'Les lois sont votées par le <b>Parlement</b> : l’Assemblée nationale et le Sénat.', 'Le Parlement.', 'parliament'],
  ], [
    Q('À quel âge peut-on voter en France ?', ['18 ans', '12 ans', '25 ans'], '18 ans.'),
    Q('Le président est élu pour…', ['5 ans', '10 ans', '1 an'], '5 ans.'),
    Q('Qui vote les lois ?', ['le Parlement', 'le maire seulement', 'les enfants'], 'Assemblée et Sénat.'),
    Q('Le Parlement est formé de l’Assemblée nationale et du…', ['Sénat', 'conseil de classe', 'tribunal'], 'Le Sénat.'),
  ]),
  LVL('🏫', 'La commune', 'Près de chez moi', [
    ['🏫', 'La mairie', 'La commune est dirigée par le <b>maire</b> et le <b>conseil municipal</b>, élus par les habitants.', 'Le maire.', 'town hall'],
    ['🛝', 'Ses missions', 'La commune s’occupe des écoles primaires, des parcs, de la cantine, de l’état civil (naissances, mariages).', 'Au quotidien.', 'playground'],
    ['🤝', 'Le citoyen', 'Être citoyen : respecter les lois, voter, participer à la vie de la commune.', 'Droits et devoirs.', 'community'],
  ], [
    Q('Qui dirige la commune ?', ['le maire', 'le président', 'le directeur d’école'], 'Le maire.'),
    Q('La commune s’occupe…', ['des écoles primaires', 'de l’armée', 'de la monnaie'], 'Les écoles.'),
    PAIR('Relie.', [['commune', 'maire'], ['France', 'président'], ['lois', 'Parlement']], 'Qui fait quoi.'),
    Q('Le maire est…', ['élu par les habitants', 'nommé par le roi', 'tiré au sort'], 'Élu.'),
  ]),
], final: [
  Q('Marianne est…', ['un symbole de la République', 'une reine', 'une ville'], 'Un symbole.'),
  Q('Le 14 juillet rappelle…', ['la prise de la Bastille', 'Noël', 'la fin de l’école'], '1789.'),
  Q('Le président est élu pour…', ['5 ans', '7 ans', '2 ans'], '5 ans aujourd’hui.'),
  Q('La mairie est dirigée par…', ['le maire', 'le préfet', 'le président'], 'Le maire.'),
  Q('« Égalité » veut dire…', ['les mêmes droits pour tous', 'tout le monde est pareil physiquement', 'il n’y a pas de lois'], 'Mêmes droits.'),
  Q('On vote à partir de…', ['18 ans', '16 ans', '21 ans'], '18 ans.'),
] },

{ id: 'cm2-espace', e: '🪐', t: 'Le système solaire', mat: 'Physique-Chimie', cl: 'CM2', levels: [
  LVL('☀️', 'Le Soleil et les planètes', 'Notre système', [
    ['☀️', 'Le Soleil', 'Le <b>Soleil</b> est une <b>étoile</b> : une énorme boule de gaz très chaude qui produit sa propre lumière.', 'Une étoile.', 'sun'],
    ['🪐', '8 planètes', 'Mercure, Vénus, <b>Terre</b>, Mars, Jupiter, Saturne, Uranus, Neptune tournent autour du Soleil.', '8 planètes.', 'solar system'],
    ['🧠', 'Pour retenir', '« <b>M</b>e <b>V</b>oici <b>T</b>oute <b>M</b>ouillée, <b>J</b>’ai <b>S</b>uivi <b>U</b>n <b>N</b>uage » : Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune.', 'La phrase magique.', 'rain cloud'],
  ], [
    Q('Le Soleil est…', ['une étoile', 'une planète', 'un satellite'], 'Une étoile.'),
    Q('Combien de planètes dans le système solaire ?', ['8', '9', '12'], 'Huit.'),
    Q('La plus grande planète ?', ['Jupiter', 'la Terre', 'Mars'], 'Jupiter.'),
    ORD('Remets dans l’ordre depuis le Soleil.', ['Mercure', 'Vénus', 'Terre', 'Mars'], 'Me Voici Toute Mouillée.'),
  ]),
  LVL('🌍', 'La Terre bouge', 'Jours et saisons', [
    ['🌗', 'Le jour et la nuit', 'La Terre <b>tourne sur elle-même</b> en <b>24 h</b> : la face éclairée est en jour, l’autre en nuit.', 'Rotation = 24 h.', 'earth night day'],
    ['🔄', 'L’année', 'La Terre fait le <b>tour du Soleil</b> en <b>365 jours</b> environ : c’est une année.', 'Révolution = 1 an.', 'earth orbit'],
    ['🍂', 'Les saisons', 'Les saisons existent car l’axe de la Terre est <b>penché</b>.', 'Axe penché.', 'seasons'],
  ], [
    Q('La Terre tourne sur elle-même en…', ['24 heures', '365 jours', '1 mois'], 'Un jour.'),
    Q('Le tour du Soleil dure…', ['environ 365 jours', '24 heures', '7 jours'], 'Une année.'),
    Q('Pourquoi y a-t-il le jour et la nuit ?', ['la Terre tourne sur elle-même', 'le Soleil s’éteint', 'la Lune cache le Soleil'], 'La rotation.'),
    Q('Les saisons existent car l’axe de la Terre est…', ['penché', 'droit', 'cassé'], 'Penché.'),
  ]),
  LVL('🌙', 'La Lune', 'Notre satellite', [
    ['🌙', 'Un satellite', 'La <b>Lune</b> tourne autour de la Terre en environ <b>28 jours</b>. C’est un <b>satellite</b> naturel.', 'Satellite.', 'full moon'],
    ['🌓', 'Les phases', 'La Lune ne brille pas toute seule : elle est éclairée par le Soleil. On voit des <b>phases</b> : nouvelle lune, croissant, pleine lune.', 'Éclairée par le Soleil.', 'moon phases'],
    ['👨‍🚀', 'Les astronautes', 'En <b>1969</b>, des astronautes américains ont marché sur la Lune.', '1969.', 'astronaut moon'],
  ], [
    Q('La Lune est…', ['un satellite de la Terre', 'une étoile', 'une planète'], 'Satellite.'),
    Q('La Lune brille car…', ['le Soleil l’éclaire', 'elle produit sa lumière', 'elle est en feu'], 'Elle réfléchit la lumière.'),
    Q('Les premiers pas sur la Lune datent de…', ['1969', '1789', '2020'], '1969.'),
    Q('La Lune fait le tour de la Terre en environ…', ['28 jours', '24 heures', '1 an'], 'Environ 28 jours.'),
  ]),
], final: [
  Q('Quelle planète est la 3e depuis le Soleil ?', ['la Terre', 'Mars', 'Vénus'], 'Me Voici Toute.'),
  Q('Une étoile produit…', ['sa propre lumière', 'de l’eau', 'des planètes chaque jour'], 'Sa lumière.'),
  Q('Une journée dure…', ['24 heures', '12 heures', '365 jours'], '24 h.'),
  Q('La planète aux anneaux célèbres ?', ['Saturne', 'Mercure', 'Mars'], 'Saturne.'),
  Q('La Terre tourne autour…', ['du Soleil', 'de la Lune', 'de Mars'], 'Du Soleil.'),
  Q('La planète rouge ?', ['Mars', 'Vénus', 'Neptune'], 'Mars.'),
] },

{ id: 'cm2-anglais', e: '⏰', t: 'Ma journée (anglais)', mat: 'Anglais', cl: 'CM2', levels: [
  LVL('⏰', 'Daily routine', 'Les actions du jour', [
    ['⏰', 'Le matin', 'I <b>wake up</b> (je me réveille), I <b>get up</b> (je me lève), I <b>have breakfast</b> (je prends le petit-déjeuner).', 'Wake up, get up.', 'alarm clock'],
    ['🏫', 'La journée', 'I <b>go to school</b>. I <b>have lunch</b> (je déjeune).', 'Go to school.', 'school bus'],
    ['🌙', 'Le soir', 'I <b>do my homework</b>, I <b>have dinner</b>, I <b>go to bed</b>.', 'Go to bed.', 'kid sleeping'],
  ], [
    Q('« I go to bed » veut dire…', ['je vais me coucher', 'je me lève', 'je vais à l’école'], 'Bed = lit.'),
    Q('Comment dit-on « je prends le petit-déjeuner » ?', ['I have breakfast', 'I have dinner', 'I go to school'], 'Breakfast.'),
    ORD('Remets la journée dans l’ordre.', ['I wake up', 'I have breakfast', 'I go to school', 'I go to bed'], 'Du matin au soir.'),
    Q('« Homework » veut dire…', ['devoirs', 'maison', 'travail du papa'], 'Les devoirs.'),
  ]),
  LVL('🕐', 'What time is it?', 'L’heure en anglais', [
    ['🕐', 'Heure pile', 'It’s <b>seven o’clock</b> = il est 7 h pile.', 'O’clock = pile.', 'clock'],
    ['🕢', 'Et demie', 'It’s <b>half past</b> seven = 7 h 30.', 'Half past = et demie.', 'clock half'],
    ['🕖', 'Et quart', 'It’s <b>quarter past</b> seven = 7 h 15.', 'Quarter = quart.', 'clock quarter'],
  ], [
    Q('« It’s three o’clock » = ?', ['3 h', '3 h 30', '13 h 15'], 'Pile.'),
    Q('« Half past eight » = ?', ['8 h 30', '8 h 15', '7 h 30'], 'Et demie.'),
    Q('Comment dire 9 h 15 ?', ['quarter past nine', 'half past nine', 'nine o’clock'], 'Et quart.'),
    Q('« What time is it? » veut dire…', ['quelle heure est-il ?', 'quel temps fait-il ?', 'quel âge as-tu ?'], 'L’heure.'),
  ]),
  LVL('📅', 'Les jours', 'Monday, Tuesday…', [
    ['📅', 'La semaine', '<b>Monday</b>, <b>Tuesday</b>, <b>Wednesday</b>, <b>Thursday</b>, <b>Friday</b>, <b>Saturday</b>, <b>Sunday</b>.', 'Une majuscule en anglais !', 'calendar'],
    ['🔠', 'La majuscule', 'En anglais, les jours prennent une <b>majuscule</b> : Monday.', 'Toujours une majuscule.', 'capital letter'],
    ['🏊', 'On Monday', 'On Monday, I go swimming. (Le lundi, je vais nager.)', 'On + jour.', 'swimming pool'],
  ], [
    Q('« Wednesday » = ?', ['mercredi', 'mardi', 'jeudi'], 'Mercredi.'),
    Q('Comment dit-on « vendredi » ?', ['Friday', 'Saturday', 'Thursday'], 'Friday.'),
    PAIR('Relie.', [['Monday', 'lundi'], ['Sunday', 'dimanche'], ['Tuesday', 'mardi']], 'Les jours.'),
    Q('En anglais, les jours s’écrivent…', ['avec une majuscule', 'sans majuscule'], 'Monday.'),
  ]),
], final: [
  Q('« I get up » = ?', ['je me lève', 'je me couche', 'je mange'], 'Get up.'),
  Q('« Saturday » = ?', ['samedi', 'dimanche', 'lundi'], 'Samedi.'),
  Q('7 h pile en anglais ?', ['seven o’clock', 'half past seven', 'quarter past seven'], 'O’clock.'),
  Q('« Dinner » = ?', ['le dîner', 'le déjeuner', 'le goûter'], 'Le dîner.'),
  Q('« Half past ten » = ?', ['10 h 30', '10 h 15', '9 h 30'], 'Et demie.'),
  Q('« Thursday » = ?', ['jeudi', 'mardi', 'vendredi'], 'Jeudi.'),
] },

// ═════════════ 4e ═════════════
{ id: 'pythagore', e: '📐', t: 'Le théorème de Pythagore', mat: 'Maths', cl: '4e', levels: [
  LVL('📐', 'Le théorème', 'Dans un triangle rectangle', [
    ['📐', 'L’hypoténuse', 'Dans un triangle rectangle, le côté opposé à l’angle droit est l’<b>hypoténuse</b> : c’est le plus long.', 'Le plus long côté.', 'right triangle'],
    ['🧮', 'La formule', 'Si ABC est rectangle en A : <b>BC² = AB² + AC²</b>.', 'Hypoténuse² = somme des carrés.', 'math formula'],
    ['🔢', 'Exemple', 'AB = 3, AC = 4 : BC² = 9 + 16 = 25, donc BC = <b>5</b>.', '3, 4, 5.', 'calculator'],
  ], [
    Q('L’hypoténuse est…', ['le côté opposé à l’angle droit', 'le plus petit côté', 'n’importe quel côté'], 'Le plus long.'),
    Q('Côtés de l’angle droit 6 et 8 : hypoténuse ?', ['10', '14', '48'], '36 + 64 = 100.'),
    Q('ABC rectangle en A. La formule est…', ['BC² = AB² + AC²', 'AB² = BC² + AC²', 'BC = AB + AC'], 'BC est l’hypoténuse.'),
    Q('5² = ?', ['25', '10', '55'], '5 × 5.'),
  ]),
  LVL('🔍', 'Calculer un côté', 'L’hypoténuse ou un autre côté', [
    ['➕', 'Trouver l’hypoténuse', 'On additionne les carrés, puis on prend la <b>racine carrée</b> : √25 = 5.', 'Additionner puis √.', 'square root'],
    ['➖', 'Trouver un autre côté', 'Si BC = 13 et AB = 5 : AC² = 169 − 25 = 144, AC = <b>12</b>.', 'Soustraire puis √.', 'math notebook'],
    ['🧮', 'La calculatrice', 'La touche √ donne la racine carrée. Arrondis si besoin.', 'Touche √.', 'calculator'],
  ], [
    Q('√49 = ?', ['7', '24,5', '49'], '7 × 7 = 49.'),
    Q('Hypoténuse 10, un côté 6 : l’autre côté ?', ['8', '4', '16'], '100 − 36 = 64.'),
    Q('Côtés 5 et 12 : hypoténuse ?', ['13', '17', '60'], '25 + 144 = 169.'),
    Q('√100 = ?', ['10', '50', '1 000'], '10 × 10.'),
  ]),
  LVL('✅', 'La réciproque', 'Est-il rectangle ?', [
    ['✅', 'Vérifier', 'Si le carré du plus grand côté = la somme des carrés des deux autres, le triangle est <b>rectangle</b>.', 'On teste l’égalité.', 'check mark'],
    ['❌', 'Sinon', 'Si l’égalité est fausse, le triangle n’est <b>pas</b> rectangle.', 'Pas d’égalité, pas rectangle.', 'cross'],
    ['🏗️', 'Dans la vie', 'Les maçons utilisent 3-4-5 pour vérifier un angle droit.', 'La corde à nœuds.', 'construction'],
  ], [
    Q('Triangle 3, 4, 5 : est-il rectangle ?', ['oui', 'non'], '9 + 16 = 25.'),
    Q('Triangle 4, 5, 6 : est-il rectangle ?', ['non', 'oui'], '16 + 25 = 41 ≠ 36.'),
    Q('Pour la réciproque, on compare le carré du…', ['plus grand côté', 'plus petit côté', 'côté du milieu'], 'Le plus grand.'),
    Q('Triangle 6, 8, 10 rectangle ?', ['oui', 'non'], '36 + 64 = 100.'),
  ]),
], final: [
  Q('Côtés de l’angle droit 9 et 12 : hypoténuse ?', ['15', '21', '108'], '81 + 144 = 225.'),
  Q('√64 = ?', ['8', '32', '6'], '8 × 8.'),
  Q('Triangle 5, 12, 13 rectangle ?', ['oui', 'non'], '25 + 144 = 169.'),
  Q('L’hypoténuse est toujours…', ['le plus long côté', 'le plus court', 'égale aux autres'], 'Le plus long.'),
  Q('Hypoténuse 5, un côté 3 : l’autre ?', ['4', '2', '8'], '25 − 9 = 16.'),
  Q('Le théorème de Pythagore s’applique aux triangles…', ['rectangles', 'équilatéraux seulement', 'tous'], 'Rectangles.'),
] },

{ id: 'puissances', e: '⚡', t: 'Les puissances', mat: 'Maths', cl: '4e', levels: [
  LVL('⚡', 'C’est quoi ?', 'Multiplier plusieurs fois', [
    ['⚡', 'La notation', '<b>2⁴ = 2 × 2 × 2 × 2 = 16</b>. 2 est la base, 4 l’<b>exposant</b>.', 'L’exposant compte les facteurs.', 'lightning'],
    ['🟦', 'Carré et cube', 'a² = « a au carré », a³ = « a au cube ».', 'Carré, cube.', 'cube'],
    ['1️⃣', 'Cas spéciaux', 'a¹ = a et a⁰ = 1 (pour a ≠ 0).', 'Puissance 0 = 1.', 'number one'],
  ], [
    Q('3² = ?', ['9', '6', '32'], '3 × 3.'),
    Q('2³ = ?', ['8', '6', '9'], '2 × 2 × 2.'),
    Q('7⁰ = ?', ['1', '0', '7'], 'Puissance 0 = 1.'),
    Q('Dans 5⁴, l’exposant est…', ['4', '5', '20'], 'En haut.'),
  ]),
  LVL('🔟', 'Puissances de 10', 'Les grands et petits nombres', [
    ['🔟', 'Positives', '10³ = 1 000 (3 zéros). 10⁶ = 1 000 000.', 'Exposant = nombre de zéros.', 'big number'],
    ['🔬', 'Négatives', '10⁻² = 0,01. 10⁻³ = 0,001.', 'Négatif = petit.', 'microscope'],
    ['🌌', 'L’écriture scientifique', '300 000 = 3 × 10⁵. On écrit un nombre entre 1 et 10 × une puissance de 10.', 'a × 10ⁿ.', 'galaxy'],
  ], [
    Q('10⁴ = ?', ['10 000', '40', '1 000'], '4 zéros.'),
    Q('10⁻¹ = ?', ['0,1', '−10', '1'], 'Un dixième.'),
    Q('5 000 = 5 × 10^?', ['3', '4', '5'], '5 × 1 000.'),
    Q('Un million = ?', ['10⁶', '10³', '10⁹'], '6 zéros.'),
  ]),
  LVL('🧮', 'Les règles de calcul', 'Exposants qui s’additionnent', [
    ['➕', 'Produit', 'aᵐ × aⁿ = <b>aᵐ⁺ⁿ</b> : 2³ × 2² = 2⁵.', 'On additionne les exposants.', 'plus'],
    ['➗', 'Quotient', 'aᵐ ÷ aⁿ = <b>aᵐ⁻ⁿ</b> : 10⁵ ÷ 10² = 10³.', 'On soustrait.', 'division'],
    ['⚠️', 'Le piège', '2³ ≠ 2 × 3 ! 2³ = 8, 2 × 3 = 6.', 'Ne pas multiplier base et exposant.', 'warning'],
  ], [
    Q('10² × 10³ = ?', ['10⁵', '10⁶', '100⁵'], '2 + 3.'),
    Q('3⁵ ÷ 3² = ?', ['3³', '3⁷', '1³'], '5 − 2.'),
    Q('Vrai ou faux : 4² = 8', ['Faux', 'Vrai'], '4² = 16.'),
    Q('(−2)² = ?', ['4', '−4', '0'], '(−2) × (−2) = 4.'),
  ]),
], final: [
  Q('4³ = ?', ['64', '12', '16'], '4 × 4 × 4.'),
  Q('10⁻³ = ?', ['0,001', '−1 000', '0,01'], 'Trois rangs.'),
  Q('2⁴ × 2³ = ?', ['2⁷', '2¹²', '4⁷'], '4 + 3.'),
  Q('Écriture scientifique de 45 000 ?', ['4,5 × 10⁴', '45 × 10³', '4,5 × 10³'], 'Entre 1 et 10.'),
  Q('9⁰ = ?', ['1', '0', '9'], 'Toujours 1.'),
  Q('5² = ?', ['25', '10', '7'], '5 × 5.'),
] },

{ id: 'fractions4', e: '➗', t: 'Calculer avec les fractions', mat: 'Maths', cl: '4e', levels: [
  LVL('➕', 'Additionner', 'Même dénominateur', [
    ['➕', 'Même dénominateur', '2/7 + 3/7 = <b>5/7</b>.', 'On garde le bas.', 'pie chart'],
    ['🔁', 'Dénominateurs différents', '1/2 + 1/4 = 2/4 + 1/4 = <b>3/4</b> : on met au même dénominateur.', 'Même bas d’abord.', 'pizza'],
    ['✂️', 'Simplifier', '6/8 = 3/4 : on divise haut et bas par 2.', 'Diviser par le même nombre.', 'scissors'],
  ], [
    Q('3/5 + 1/5 = ?', ['4/5', '4/10', '3/25'], 'On garde le bas.'),
    Q('1/3 + 1/6 = ?', ['1/2', '2/9', '2/6'], '2/6 + 1/6 = 3/6 = 1/2.'),
    Q('Simplifie 10/15.', ['2/3', '1/5', '5/3'], 'Divise par 5.'),
    Q('5/6 − 1/6 = ?', ['2/3', '4/0', '4/12'], '4/6 = 2/3.'),
  ]),
  LVL('✖️', 'Multiplier', 'Haut × haut, bas × bas', [
    ['✖️', 'La règle', '(a/b) × (c/d) = (a × c)/(b × d) : 2/3 × 4/5 = <b>8/15</b>.', 'Haut × haut, bas × bas.', 'multiply'],
    ['🍫', 'Fraction d’une fraction', 'La moitié de 3/4 = 1/2 × 3/4 = 3/8.', '« de » = ×.', 'chocolate'],
    ['✂️', 'Simplifier avant', '3/4 × 4/9 : on simplifie les 4 et le 3 avec le 9 → 1/3.', 'Simplifie d’abord.', 'scissors'],
  ], [
    Q('2/3 × 3/4 = ?', ['1/2', '6/7', '5/7'], '6/12 = 1/2.'),
    Q('1/2 × 1/2 = ?', ['1/4', '1', '2/4'], 'Haut × haut, bas × bas.'),
    Q('3 × 2/5 = ?', ['6/5', '6/15', '5/5'], '3/1 × 2/5.'),
    Q('Le tiers de 3/7 = ?', ['1/7', '9/7', '3/7'], '1/3 × 3/7 = 3/21 = 1/7.'),
  ]),
  LVL('➗', 'Diviser', 'Multiplier par l’inverse', [
    ['🔄', 'L’inverse', 'L’inverse de 3/4 est <b>4/3</b>. L’inverse de 5 est 1/5.', 'On retourne.', 'flip'],
    ['➗', 'Diviser', 'Diviser par une fraction = <b>multiplier par son inverse</b> : 2/3 ÷ 4/5 = 2/3 × 5/4 = 10/12 = 5/6.', '÷ = × l’inverse.', 'division'],
    ['🧠', 'Retenir', '« Diviser, c’est multiplier par l’inverse. »', 'Une phrase à retenir.', 'brain'],
  ], [
    Q('L’inverse de 2/7 ?', ['7/2', '−2/7', '2/7'], 'On retourne.'),
    Q('1/2 ÷ 1/4 = ?', ['2', '1/8', '1/2'], '1/2 × 4 = 2.'),
    Q('3/5 ÷ 3 = ?', ['1/5', '9/5', '1/15'], '3/5 × 1/3 = 3/15 = 1/5.'),
    Q('Diviser par 1/2 revient à…', ['multiplier par 2', 'diviser par 2', 'ajouter 2'], 'L’inverse de 1/2 est 2.'),
  ]),
], final: [
  Q('1/4 + 2/4 = ?', ['3/4', '3/8', '2/16'], 'Même bas.'),
  Q('3/4 × 2/3 = ?', ['1/2', '5/7', '6/7'], '6/12.'),
  Q('L’inverse de 5 ?', ['1/5', '−5', '5/5'], '1/5.'),
  Q('2/3 ÷ 2 = ?', ['1/3', '4/3', '1/6'], '2/3 × 1/2 = 2/6 = 1/3.'),
  Q('Simplifie 12/18.', ['2/3', '3/2', '6/9'], 'Divise par 6.'),
  Q('1/2 + 1/3 = ?', ['5/6', '2/5', '1/5'], '3/6 + 2/6.'),
] },

{ id: 'subordonnees', e: '🔗', t: 'Les propositions subordonnées', mat: 'Français', cl: '4e', levels: [
  LVL('🔗', 'Phrase simple, phrase complexe', 'Compter les verbes', [
    ['1️⃣', 'Phrase simple', 'Une phrase <b>simple</b> a <b>un seul verbe conjugué</b> : « Le chat dort. »', '1 verbe = 1 proposition.', 'sleeping cat'],
    ['2️⃣', 'Phrase complexe', 'Une phrase <b>complexe</b> a plusieurs verbes conjugués, donc plusieurs <b>propositions</b>.', 'Autant de propositions que de verbes.', 'puzzle'],
    ['🔗', 'Relier', 'Juxtaposées (virgule), coordonnées (mais, et, donc…), ou subordonnées (qui, que, quand, parce que…).', '3 façons de relier.', 'chain'],
  ], [
    Q('Combien de propositions : « Il pleut et je reste à la maison. » ?', ['2', '1', '3'], 'Deux verbes conjugués.'),
    Q('« Je pense, donc je suis. » Les propositions sont…', ['coordonnées', 'subordonnées', 'juxtaposées'], 'Donc = coordination.'),
    Q('« Il rit, elle pleure. » Les propositions sont…', ['juxtaposées', 'coordonnées', 'subordonnées'], 'Une virgule.'),
    Q('Une phrase simple contient…', ['un seul verbe conjugué', 'deux verbes', 'aucun verbe'], 'Un seul.'),
  ]),
  LVL('👤', 'La relative', 'Qui, que, dont, où', [
    ['👤', 'Le pronom relatif', 'La subordonnée <b>relative</b> commence par un pronom relatif : <b>qui, que, quoi, dont, où, lequel</b>.', 'Qui, que, dont, où.', 'person'],
    ['🎯', 'Elle complète un nom', '« Le livre <b>que je lis</b> est passionnant. » Elle complète « livre » (l’antécédent).', 'Elle décrit un nom.', 'book'],
    ['🔍', 'L’antécédent', 'Le nom que remplace le pronom relatif est l’<b>antécédent</b>.', 'Le nom d’avant.', 'magnifying glass'],
  ], [
    Q('Dans « La fille qui chante est ma sœur », la relative est…', ['qui chante', 'La fille', 'est ma sœur'], 'Introduite par qui.'),
    Q('Dans « La ville où je suis né », l’antécédent est…', ['la ville', 'je', 'né'], 'Où remplace la ville.'),
    Q('Lequel est un pronom relatif ?', ['dont', 'mais', 'parce que'], 'Dont.'),
    Q('La relative complète…', ['un nom', 'un verbe', 'un adverbe'], 'L’antécédent.'),
  ]),
  LVL('⏱️', 'Conjonctives et circonstancielles', 'Que, quand, parce que', [
    ['📢', 'La conjonctive', '« Je pense <b>que tu as raison</b>. » Elle est souvent COD du verbe, introduite par <b>que</b>.', 'Que + COD.', 'thinking'],
    ['⏱️', 'La circonstancielle', 'Elle donne une circonstance : <b>temps</b> (quand), <b>cause</b> (parce que), <b>but</b> (pour que)…', 'Quand, parce que, pour que.', 'clock'],
    ['⚠️', 'Que relatif / que conjonction', '« Le film <b>que</b> j’aime » (relatif, après un nom) ≠ « Je dis <b>que</b> j’aime » (conjonction, après un verbe).', 'Après un nom ou un verbe ?', 'warning'],
  ], [
    Q('« Je sors quand il fait beau. » La subordonnée exprime…', ['le temps', 'la cause', 'le but'], 'Quand.'),
    Q('« Il reste parce qu’il pleut. » Elle exprime…', ['la cause', 'le temps', 'la condition'], 'Parce que.'),
    Q('« Je crois que tu viendras. » C’est une subordonnée…', ['conjonctive', 'relative', 'juxtaposée'], 'Que après un verbe.'),
    TRI('Relative ou conjonctive ?', ['Relative', 'Conjonctive'], [['l’ami qui vient', 0], ['je sais que tu viens', 1], ['la maison où il vit', 0], ['il dit que c’est vrai', 1]], 'Après un nom ou un verbe ?'),
  ]),
], final: [
  Q('Combien de propositions : « Quand il arriva, tout le monde applaudit. » ?', ['2', '1', '3'], 'Deux verbes.'),
  Q('« Le gâteau que tu as fait » : « que » est…', ['un pronom relatif', 'une conjonction', 'un adverbe'], 'Après un nom.'),
  Q('« Bien qu’il soit fatigué, il court. » exprime…', ['l’opposition', 'le temps', 'la cause'], 'Bien que.'),
  Q('Les propositions juxtaposées sont reliées par…', ['une virgule ou un point-virgule', 'qui', 'parce que'], 'Ponctuation.'),
  Q('« Je travaille pour que tu réussisses. » exprime…', ['le but', 'la cause', 'le temps'], 'Pour que.'),
  Q('L’antécédent est…', ['le nom remplacé par le pronom relatif', 'le verbe principal', 'le sujet'], 'Le nom.'),
] },

{ id: 'discours', e: '💬', t: 'Le discours direct et indirect', mat: 'Français', cl: '4e', levels: [
  LVL('💬', 'Le discours direct', 'Les paroles exactes', [
    ['💬', 'Les paroles exactes', 'Le discours <b>direct</b> rapporte les paroles <b>telles quelles</b>, entre guillemets : Il dit : « Je suis fatigué. »', 'Guillemets.', 'speech bubble'],
    ['➖', 'La ponctuation', 'Deux-points, guillemets, tirets pour les changements de personnage.', ': « » —', 'punctuation'],
    ['🗣️', 'Le verbe de parole', 'dire, répondre, s’exclamer, murmurer, demander…', 'Varier les verbes.', 'kids talking'],
  ], [
    Q('Le discours direct utilise…', ['des guillemets', 'que + subordonnée', 'aucune ponctuation'], 'Les paroles exactes.'),
    Q('Lequel est un verbe de parole ?', ['répliquer', 'courir', 'dormir'], 'Répliquer.'),
    Q('Dans un dialogue, le tiret indique…', ['un changement de personnage', 'la fin du texte', 'une question'], 'Qui parle.'),
    Q('« Il cria : “Au secours !” » est au discours…', ['direct', 'indirect'], 'Paroles exactes.'),
  ]),
  LVL('🔄', 'Le discours indirect', 'Rapporter avec que', [
    ['🔄', 'Rapporter', 'Le discours <b>indirect</b> intègre les paroles dans la phrase : Il dit <b>qu’il est fatigué</b>.', 'Pas de guillemets.', 'news report'],
    ['👤', 'Les pronoms changent', '« <b>Je</b> viens » → Il dit qu’<b>il</b> vient.', 'Je → il.', 'person'],
    ['❓', 'Les questions', '« Viens-tu ? » → Il demande <b>si</b> je viens.', 'Question → si.', 'question'],
  ], [
    Q('Transforme : Elle dit : « J’ai faim. »', ['Elle dit qu’elle a faim.', 'Elle dit : j’ai faim.', 'Elle dit si elle a faim.'], 'Que + changement de pronom.'),
    Q('Transforme : Il demande : « Tu viens ? »', ['Il demande si je viens.', 'Il demande que tu viens.', 'Il demande tu viens.'], 'Question → si.'),
    Q('Au discours indirect, il n’y a pas de…', ['guillemets', 'verbes', 'sujets'], 'Pas de guillemets.'),
    TRI('Direct ou indirect ?', ['Direct', 'Indirect'], [['Il dit : « Je pars. »', 0], ['Il dit qu’il part.', 1], ['Elle demande : « Où ? »', 0], ['Elle demande où il va.', 1]], 'Guillemets ou pas.'),
  ]),
  LVL('⏰', 'La concordance des temps', 'Quand le verbe est au passé', [
    ['⏰', 'Au passé', 'Si le verbe de parole est au passé, les temps changent : présent → <b>imparfait</b>. Il dit « Je pars » → Il <b>a dit</b> qu’il <b>partait</b>.', 'Présent → imparfait.', 'old clock'],
    ['🚀', 'Le futur', 'Futur → <b>conditionnel</b> : « Je viendrai » → Il a dit qu’il <b>viendrait</b>.', 'Futur → conditionnel.', 'rocket'],
    ['📍', 'Les indicateurs', 'aujourd’hui → <b>ce jour-là</b>, demain → <b>le lendemain</b>, ici → <b>là</b>.', 'Demain → le lendemain.', 'calendar'],
  ], [
    Q('Il a dit : « Je suis malade. » →', ['Il a dit qu’il était malade.', 'Il a dit qu’il est malade.', 'Il a dit que je suis malade.'], 'Présent → imparfait.'),
    Q('Elle a dit : « Je viendrai. » →', ['Elle a dit qu’elle viendrait.', 'Elle a dit qu’elle viendra.', 'Elle a dit qu’elle venait demain.'], 'Futur → conditionnel.'),
    Q('« Demain » devient au discours indirect passé…', ['le lendemain', 'hier', 'aujourd’hui'], 'Le lendemain.'),
    Q('« Ici » devient…', ['là', 'ailleurs', 'partout'], 'Là.'),
  ]),
], final: [
  Q('Le discours indirect est introduit souvent par…', ['que ou si', 'des guillemets', 'un tiret'], 'Que, si.'),
  Q('Il dit : « Je t’aime. » → Il dit…', ['qu’il m’aime', 'qu’il t’aime', 'que je t’aime'], 'Je → il, te → me.'),
  Q('Il a demandé : « Où vas-tu ? » →', ['Il a demandé où j’allais.', 'Il a demandé où tu vas.', 'Il a demandé si où j’allais.'], 'Imparfait.'),
  Q('Futur au discours indirect passé →', ['conditionnel', 'passé simple', 'présent'], 'Conditionnel.'),
  Q('Le discours direct rapporte…', ['les paroles exactes', 'un résumé', 'les pensées seulement'], 'Exactes.'),
  Q('« Aujourd’hui » devient…', ['ce jour-là', 'demain', 'la veille'], 'Ce jour-là.'),
] },

{ id: 'revolution', e: '🗽', t: 'La Révolution française', mat: 'Histoire-Géo', cl: '4e', levels: [
  LVL('👑', 'Avant 1789', 'L’Ancien Régime', [
    ['👑', 'Un roi absolu', 'Avant 1789, le roi <b>Louis XVI</b> a tous les pouvoirs : c’est la <b>monarchie absolue</b>.', 'Tous les pouvoirs.', 'versailles palace'],
    ['⚖️', 'Trois ordres', 'La société est divisée : <b>clergé</b>, <b>noblesse</b> (privilégiés) et <b>tiers état</b> (98 % de la population) qui paie les impôts.', 'Les privilèges.', 'medieval society'],
    ['💸', 'La crise', 'En 1789, les caisses sont vides et le pain est cher. Le roi réunit les <b>États généraux</b>.', 'Crise financière.', 'bread'],
  ], [
    Q('Qui est roi en 1789 ?', ['Louis XVI', 'Louis XIV', 'Napoléon'], 'Louis XVI.'),
    Q('Le tiers état représente environ…', ['98 % de la population', '10 %', '50 %'], 'La très grande majorité.'),
    Q('Les deux ordres privilégiés sont…', ['le clergé et la noblesse', 'les paysans et les bourgeois', 'le roi et la reine'], 'Clergé et noblesse.'),
    Q('En 1789, le roi réunit…', ['les États généraux', 'le Sénat', 'l’ONU'], 'Pour trouver de l’argent.'),
  ]),
  LVL('🔥', '1789', 'L’année qui change tout', [
    ['🔥', 'La prise de la Bastille', 'Le <b>14 juillet 1789</b>, le peuple de Paris prend la Bastille, une prison symbole du pouvoir du roi.', '14 juillet 1789.', 'bastille'],
    ['🚫', 'Fin des privilèges', 'Dans la nuit du <b>4 août 1789</b>, les privilèges sont abolis.', '4 août.', 'broken chains'],
    ['📜', 'La Déclaration', 'Le <b>26 août 1789</b> : <b>Déclaration des droits de l’homme et du citoyen</b>. « Les hommes naissent et demeurent libres et égaux en droits. »', 'Libres et égaux.', 'old declaration'],
  ], [
    Q('La prise de la Bastille a lieu le…', ['14 juillet 1789', '4 août 1789', '21 janvier 1793'], '14 juillet.'),
    Q('Les privilèges sont abolis le…', ['4 août 1789', '14 juillet 1789', '1er janvier 1800'], 'Nuit du 4 août.'),
    Q('La Déclaration de 1789 affirme que les hommes sont…', ['libres et égaux en droits', 'tous nobles', 'soumis au roi'], 'Libres et égaux.'),
    ORD('Remets dans l’ordre.', ['États généraux', 'Prise de la Bastille', 'Abolition des privilèges', 'Déclaration des droits'], 'Mai, juillet, août 1789.'),
  ]),
  LVL('🗳️', 'Vers la République', '1792 et après', [
    ['🗳️', 'La République', 'En <b>1792</b>, la monarchie est abolie : la <b>Ière République</b> est proclamée.', '1792.', 'french flag'],
    ['⚔️', 'Les guerres', 'La France révolutionnaire est en guerre contre les rois d’Europe.', 'Guerres.', 'battle'],
    ['🏛️', 'L’héritage', 'La Révolution laisse les <b>droits de l’homme</b>, le drapeau tricolore, la Marseillaise, l’égalité devant la loi.', 'Un héritage durable.', 'marianne statue'],
  ], [
    Q('La Ière République est proclamée en…', ['1792', '1789', '1815'], '1792.'),
    Q('Quel symbole vient de la Révolution ?', ['le drapeau tricolore', 'la tour Eiffel', 'l’euro'], 'Bleu, blanc, rouge.'),
    Q('La monarchie absolue, c’est quand…', ['le roi a tous les pouvoirs', 'le peuple vote', 'il n’y a pas de chef'], 'Absolue.'),
    PAIR('Relie la date à l’événement.', [['14 juillet 1789', 'prise de la Bastille'], ['26 août 1789', 'Déclaration des droits'], ['1792', 'République']], 'Les dates clés.'),
  ]),
], final: [
  Q('La Bastille était…', ['une prison', 'un palais', 'une église'], 'Une prison.'),
  Q('La Déclaration des droits date de…', ['1789', '1792', '1848'], '1789.'),
  Q('Le tiers état…', ['payait les impôts', 'était privilégié', 'n’existait pas'], 'Il payait.'),
  Q('La République est proclamée en…', ['1792', '1789', '1804'], '1792.'),
  Q('Les privilèges sont abolis…', ['la nuit du 4 août 1789', 'le 14 juillet 1789', 'en 1792'], '4 août.'),
  Q('Qui était roi pendant la Révolution ?', ['Louis XVI', 'Louis XIV', 'Henri IV'], 'Louis XVI.'),
] },

{ id: 'presentperfect', e: '✔️', t: 'Le present perfect (anglais)', mat: 'Anglais', cl: '4e', levels: [
  LVL('✔️', 'La forme', 'Have + participe passé', [
    ['✔️', 'Formation', '<b>have/has + participe passé</b> : I <b>have visited</b> London. She <b>has eaten</b>.', 'Have/has + V-ed.', 'london'],
    ['⭐', 'Participes irréguliers', 'be → <b>been</b>, go → <b>gone</b>, see → <b>seen</b>, eat → <b>eaten</b>, do → <b>done</b>.', 'Been, gone, seen.', 'stars'],
    ['✂️', 'Forme courte', 'I’ve, you’ve, she’s, we’ve, they’ve.', 'She’s = she has.', 'scissors'],
  ], [
    Q('She ___ finished her homework.', ['has', 'have', 'is'], 'She → has.'),
    Q('Participe passé de « see » ?', ['seen', 'saw', 'seed'], 'See, saw, seen.'),
    Q('They ___ (go) to Spain.', ['have gone', 'has gone', 'have went'], 'They have + gone.'),
    PAIR('Relie le verbe au participe.', [['eat', 'eaten'], ['do', 'done'], ['be', 'been']], 'Participes irréguliers.'),
  ]),
  LVL('🌍', 'Les expériences', 'Ever, never', [
    ['🌍', 'Expérience de vie', '<b>Have you ever</b> been to Japan? (Es-tu déjà allé au Japon ?)', 'Ever = déjà.', 'japan'],
    ['🚫', 'Never', 'I have <b>never</b> eaten sushi. (Je n’ai jamais mangé de sushis.)', 'Never = jamais.', 'sushi'],
    ['📅', 'Pas de date', 'On n’utilise pas de date précise avec le present perfect (pas « yesterday »).', 'Sans date.', 'calendar'],
  ], [
    Q('« Have you ever seen a whale? » veut dire…', ['As-tu déjà vu une baleine ?', 'Vois-tu une baleine ?', 'Verras-tu une baleine ?'], 'Ever = déjà.'),
    Q('I have ___ been to Canada. (jamais)', ['never', 'ever', 'yet'], 'Never.'),
    Q('Quelle phrase est correcte ?', ['I have visited Rome.', 'I have visited Rome yesterday.', 'I visited Rome since.'], 'Pas de date précise.'),
    Q('« She has never flown » veut dire…', ['elle n’a jamais pris l’avion', 'elle vole souvent', 'elle volera'], 'Never.'),
  ]),
  LVL('⚖️', 'Present perfect ou prétérit ?', 'Le grand choix', [
    ['📅', 'Prétérit', 'Action terminée avec une <b>date</b> : I <b>went</b> to Paris <b>last year</b>.', 'Date → prétérit.', 'paris'],
    ['🔗', 'Present perfect', 'Lien avec le présent, sans date : I <b>have lost</b> my keys (je ne les ai toujours pas).', 'Lien avec maintenant.', 'keys'],
    ['⏳', 'For / since', 'I have lived here <b>for</b> 3 years / <b>since</b> 2020. (J’habite ici depuis…)', 'For = durée, since = point de départ.', 'house'],
  ], [
    Q('I ___ to London in 2019.', ['went', 'have gone', 'have been'], 'Date → prétérit.'),
    Q('I have known him ___ 2015.', ['since', 'for', 'ago'], 'Point de départ.'),
    Q('She has studied English ___ five years.', ['for', 'since', 'ago'], 'Durée.'),
    TRI('Present perfect ou prétérit ?', ['Present perfect', 'Prétérit'], [['I have just finished.', 0], ['I finished yesterday.', 1], ['Have you ever won?', 0], ['We won last week.', 1]], 'Date ou pas.'),
  ]),
], final: [
  Q('He ___ (eat) all the cake!', ['has eaten', 'have eaten', 'has ate'], 'Has + eaten.'),
  Q('« Have you ever…? » veut dire…', ['As-tu déjà… ?', 'Veux-tu… ?', 'Pourras-tu… ?'], 'Déjà.'),
  Q('We have lived here ___ 10 years.', ['for', 'since', 'ago'], 'Durée.'),
  Q('Participe de « go » ?', ['gone', 'went', 'goed'], 'Go, went, gone.'),
  Q('I ___ him yesterday.', ['saw', 'have seen', 'has seen'], 'Yesterday → prétérit.'),
  Q('She’s finished = ?', ['She has finished', 'She is finished', 'She was finish'], 'She’s = she has.'),
] },

{ id: 'volcans', e: '🌋', t: 'Volcans et séismes', mat: 'SVT', cl: '4e', levels: [
  LVL('🌍', 'Les plaques', 'La Terre bouge', [
    ['🌍', 'Des plaques', 'La surface de la Terre est découpée en grandes <b>plaques</b> qui bougent de quelques <b>centimètres par an</b>.', 'Comme un puzzle qui bouge.', 'tectonic plates'],
    ['💥', 'Les frontières', 'Les volcans et séismes se trouvent surtout aux <b>frontières des plaques</b>.', 'Aux limites.', 'world map'],
    ['🔥', 'L’intérieur', 'Sous les plaques, les roches sont très chaudes. Parfois elles fondent : c’est le <b>magma</b>.', 'Magma = roche fondue.', 'lava'],
  ], [
    Q('Les plaques bougent d’environ…', ['quelques cm par an', 'quelques km par jour', 'pas du tout'], 'Quelques cm par an.'),
    Q('Les volcans sont surtout…', ['aux frontières des plaques', 'au centre des plaques', 'partout de façon égale'], 'Aux limites.'),
    Q('Le magma est…', ['de la roche fondue', 'de l’eau', 'du gaz seulement'], 'Roche fondue.'),
    Q('La surface de la Terre est formée de…', ['plaques', 'un seul bloc', 'liquide'], 'Des plaques.'),
  ]),
  LVL('🌋', 'Les volcans', 'Deux types d’éruption', [
    ['🌋', 'Effusive', 'Éruption <b>effusive</b> : la lave est fluide et coule en coulées (ex. Piton de la Fournaise, à La Réunion).', 'Lave qui coule.', 'lava flow'],
    ['💨', 'Explosive', 'Éruption <b>explosive</b> : lave épaisse, explosions, nuages de cendres (ex. Vésuve).', 'Ça explose.', 'volcano explosion'],
    ['🔎', 'Surveiller', 'Les <b>volcanologues</b> surveillent les volcans pour prévenir les habitants.', 'Prévenir.', 'scientist volcano'],
  ], [
    Q('Une éruption avec coulées de lave fluide est…', ['effusive', 'explosive'], 'La lave coule.'),
    Q('Le Vésuve a des éruptions plutôt…', ['explosives', 'effusives'], 'Pompéi, en 79.'),
    Q('Qui étudie les volcans ?', ['les volcanologues', 'les astronomes', 'les dentistes'], 'Volcanologues.'),
    Q('La lave, c’est…', ['le magma sorti en surface', 'de la neige', 'du charbon'], 'Magma en surface.'),
  ]),
  LVL('📳', 'Les séismes', 'Quand la terre tremble', [
    ['📳', 'Un séisme', 'Un <b>séisme</b> (tremblement de terre) se produit quand les roches cassent brutalement en profondeur.', 'Rupture des roches.', 'earthquake'],
    ['🎯', 'Foyer et épicentre', 'Le <b>foyer</b> est le point de rupture en profondeur ; l’<b>épicentre</b> est le point de la surface juste au-dessus.', 'Foyer en bas, épicentre en haut.', 'target'],
    ['🛡️', 'Se protéger', 'Constructions parasismiques, se mettre sous une table solide, s’éloigner des vitres.', 'Les bons gestes.', 'table shelter'],
  ], [
    Q('L’épicentre est…', ['à la surface, au-dessus du foyer', 'au centre de la Terre', 'dans le ciel'], 'En surface.'),
    Q('Pendant un séisme, il faut…', ['se mettre sous une table solide', 'courir vers les vitres', 'prendre l’ascenseur'], 'S’abriter.'),
    Q('Un séisme est dû à…', ['une rupture brutale des roches', 'la pluie', 'le vent'], 'Les roches cassent.'),
    PAIR('Relie.', [['foyer', 'point de rupture en profondeur'], ['épicentre', 'point en surface'], ['magma', 'roche fondue']], 'Le vocabulaire.'),
  ]),
], final: [
  Q('Les séismes et volcans sont surtout…', ['aux limites des plaques', 'au milieu des océans uniquement', 'en Antarctique'], 'Limites des plaques.'),
  Q('Une éruption explosive produit…', ['des nuages de cendres', 'seulement des coulées calmes', 'de la neige'], 'Cendres.'),
  Q('Le foyer d’un séisme est…', ['en profondeur', 'en surface', 'dans le ciel'], 'En profondeur.'),
  Q('Le Piton de la Fournaise est à…', ['La Réunion', 'Paris', 'Lyon'], 'La Réunion.'),
  Q('Une construction parasismique…', ['résiste aux séismes', 'attire la foudre', 'flotte'], 'Elle résiste.'),
  Q('Les plaques bougent…', ['lentement', 'jamais', 'à 100 km/h'], 'Quelques cm par an.'),
] },
])(BIBH))
