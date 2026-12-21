// Izi School : bibliothèque — CP (2e lot)
BIB_RAW.push(...(({ Q, TRI, PAIR, ORD, LVL }) => [
{ id: 'cp-sons2', e: '🎵', t: 'Les sons ch, oi, ai, eu', mat: 'Français', cl: 'CP', levels: [
  LVL('🐱', 'Le son « ch »', 'c + h', [
    ['🐱', 'c + h = ch', 'Quand <b>c</b> et <b>h</b> sont collés, on entend <b>ch</b> : un <b>ch</b>at, une <b>ch</b>aise.', 'ch comme chat.', 'cat'],
    ['🍫', 'Dans le mot', 'On peut l’entendre au milieu ou à la fin : <b>ch</b>ocolat, va<b>ch</b>e, bou<b>ch</b>e.', 'Partout dans le mot.', 'chocolate'],
    ['👂', 'Ne pas confondre', '<b>ch</b> (chat) et <b>j</b> (jupe) se ressemblent. Écoute bien !', 'ch / j.', 'listening'],
  ], [
    Q('Quel mot contient le son « ch » ?', ['cheval', 'jardin', 'cerise'], 'Ch-eval.'),
    Q('c + h + a = ?', ['cha', 'ca', 'ha'], 'ch + a.'),
    TRI('J’entends « ch » ou « j » ?', ['ch', 'j'], [['chien', 0], ['jouet', 1], ['vache', 0], ['jaune', 1]], 'Écoute bien.'),
    Q('Combien de fois entends-tu « ch » dans « chouchou » ?', ['2', '1', '3'], 'chou-chou.'),
  ]),
  LVL('👑', 'Le son « oi »', 'o + i', [
    ['👑', 'o + i = oi', '<b>o</b> et <b>i</b> ensemble font <b>oi</b> : un r<b>oi</b>, une <b>oi</b>e, le s<b>oi</b>r.', 'oi comme roi.', 'king crown'],
    ['⭐', 'Des mots', 'une ét<b>oi</b>le, une p<b>oi</b>re, un m<b>oi</b>s, tr<b>oi</b>s.', 'Étoile, poire.', 'star'],
    ['🎶', 'Lire', 'v + oi = <b>voi</b> (voiture). b + oi = <b>boi</b> (boire).', 'Consonne + oi.', 'car toy'],
  ], [
    Q('Quel mot contient « oi » ?', ['poisson', 'pomme', 'piano'], 'P-oi-sson.'),
    Q('t + oi = ?', ['toi', 'tio', 'to'], 'toi.'),
    Q('Quel mot contient « oi » ?', ['noir', 'nez', 'nid'], 'N-oi-r.'),
    PAIR('Relie la syllabe au mot.', [['roi', 'couronne'], ['poire', 'fruit'], ['étoile', 'ciel']], 'Le son oi.'),
  ]),
  LVL('🍯', 'Les sons « ai » et « eu »', 'Deux lettres, un son', [
    ['🍯', 'ai = è', '<b>a</b> + <b>i</b> se lit <b>è</b> : du l<b>ai</b>t, une m<b>ai</b>son, la cr<b>ai</b>e.', 'ai comme lait.', 'milk glass'],
    ['🔥', 'eu', '<b>e</b> + <b>u</b> fait <b>eu</b> : le f<b>eu</b>, bl<b>eu</b>, une fl<b>eu</b>r.', 'eu comme feu.', 'fire'],
    ['📖', 'Lire des mots', 'mai-son, che-veu, frai-se.', 'Découpe en syllabes.', 'strawberry'],
  ], [
    Q('Quel mot contient le son « ai » ?', ['maison', 'moto', 'mur'], 'M-ai-son.'),
    Q('Quel mot contient « eu » ?', ['jeu', 'jus', 'joue'], 'J-eu.'),
    TRI('« ai » ou « eu » ?', ['ai', 'eu'], [['fraise', 0], ['bleu', 1], ['lait', 0], ['feu', 1]], 'Écoute.'),
    Q('« ai » se prononce comme…', ['è', 'a', 'i'], 'Lait, mai.'),
  ]),
], final: [
  Q('Quel mot contient « ch » ?', ['chaussure', 'jupe', 'sac'], 'Ch-aussure.'),
  Q('Quel mot contient « oi » ?', ['boire', 'barbe', 'bébé'], 'B-oi-re.'),
  Q('Quel mot contient « eu » ?', ['cheveu', 'cheval', 'chat'], 'Che-veu.'),
  Q('m + ai = ?', ['mai', 'ma', 'mi'], 'mai.'),
  Q('Quel mot contient « ai » ?', ['craie', 'cri', 'car'], 'Cr-ai-e.'),
  PAIR('Relie le son au mot.', [['ch', 'vache'], ['oi', 'roi'], ['eu', 'feu']], 'Les sons.'),
] },

{ id: 'cp-genre', e: '👫', t: 'Un ou une, le ou la', mat: 'Français', cl: 'CP', levels: [
  LVL('👦', 'Masculin', 'un, le', [
    ['👦', 'Les mots masculins', 'On dit <b>un</b> ou <b>le</b> : <b>un</b> garçon, <b>le</b> ballon, <b>un</b> chat.', 'un / le', 'boy ball'],
    ['🔎', 'Le test', 'Essaie avec « un » : « un vélo » ✔️.', 'Ça sonne bien ?', 'bicycle'],
    ['🦁', 'Des animaux', 'un lion, un chien, un lapin.', 'Un.', 'lion'],
  ], [
    Q('… ballon', ['un', 'une'], 'Un ballon.'),
    Q('… chien', ['le', 'la'], 'Le chien.'),
    Q('… vélo', ['un', 'une'], 'Un vélo.'),
    Q('Lequel est masculin ?', ['un livre', 'une table', 'une poule'], 'Un livre.'),
  ]),
  LVL('👧', 'Féminin', 'une, la', [
    ['👧', 'Les mots féminins', 'On dit <b>une</b> ou <b>la</b> : <b>une</b> fille, <b>la</b> lune, <b>une</b> pomme.', 'une / la', 'girl moon'],
    ['🐔', 'Des animaux', 'une poule, une vache, une souris.', 'Une.', 'hen'],
    ['🧪', 'Le test', 'Essaie avec « une » : « une table » ✔️.', 'Ça sonne bien ?', 'table'],
  ], [
    Q('… fleur', ['une', 'un'], 'Une fleur.'),
    Q('… maison', ['la', 'le'], 'La maison.'),
    Q('Lequel est féminin ?', ['une chaise', 'un lit', 'un stylo'], 'Une chaise.'),
    TRI('un ou une ?', ['un', 'une'], [['gâteau', 0], ['tarte', 1], ['chat', 0], ['souris', 1]], 'Essaie à voix haute.'),
  ]),
  LVL('👥', 'Plusieurs', 'des, les', [
    ['👥', 'Le pluriel', 'Quand il y en a <b>plusieurs</b>, on dit <b>des</b> ou <b>les</b> : <b>des</b> chats, <b>les</b> fleurs.', 'Plusieurs → des, les.', 'many cats'],
    ['🔤', 'Le s', 'Souvent, on ajoute un <b>s</b> à la fin du mot : un chat → des chat<b>s</b>.', 'On ajoute un s.', 'letter s'],
    ['🤫', 'Il ne se dit pas', 'Le <b>s</b> du pluriel ne s’entend pas, mais on l’écrit.', 'Muet.', 'quiet'],
  ], [
    Q('un chat → des…', ['chats', 'chat', 'chate'], 'On ajoute s.'),
    Q('… pommes', ['les', 'la', 'le'], 'Plusieurs.'),
    Q('Quel mot est au pluriel ?', ['des livres', 'un livre', 'le livre'], 'Des livres.'),
    TRI('Un seul ou plusieurs ?', ['Un seul', 'Plusieurs'], [['la poule', 0], ['les poules', 1], ['un œuf', 0], ['des œufs', 1]], 'Le petit mot aide.'),
  ]),
], final: [
  Q('… soleil', ['le', 'la'], 'Le soleil.'),
  Q('… voiture', ['une', 'un'], 'Une voiture.'),
  Q('une fleur → des…', ['fleurs', 'fleur', 'fleure'], 's.'),
  Q('Lequel est féminin ?', ['la lune', 'le ciel', 'un nuage'], 'La lune.'),
  Q('… arbres', ['des', 'un', 'une'], 'Plusieurs.'),
  PAIR('Relie.', [['un', 'garçon'], ['une', 'fille'], ['des', 'enfants']], 'Un, une, des.'),
] },

{ id: 'cp-histoire', e: '📖', t: 'Comprendre une histoire', mat: 'Français', cl: 'CP', levels: [
  LVL('🦊', 'Les personnages', 'Qui ?', [
    ['🦊', 'Qui est dans l’histoire ?', 'Les <b>personnages</b> sont ceux qui vivent l’histoire : un renard, une petite fille, un roi…', 'Qui ?', 'fox'],
    ['⭐', 'Le héros', 'Le <b>héros</b> est le personnage principal : on le suit du début à la fin.', 'Le plus important.', 'hero kid'],
    ['😈', 'Gentil ou méchant', 'Dans les contes, il y a souvent un <b>méchant</b> : le loup, la sorcière.', 'Le méchant.', 'wolf'],
  ], [
    Q('« Le petit lapin cherche sa maman. » Qui est le personnage ?', ['le petit lapin', 'la maison', 'la forêt'], 'Celui qui agit.'),
    Q('Dans « Le Petit Chaperon rouge », le méchant est…', ['le loup', 'la grand-mère', 'le chasseur'], 'Le loup.'),
    Q('Le héros, c’est…', ['le personnage principal', 'le titre', 'le dernier mot'], 'Le principal.'),
    Q('Qui sont les personnages des « Trois petits cochons » ?', ['les cochons et le loup', 'un roi et une reine', 'des chats'], 'Les cochons et le loup.'),
  ]),
  LVL('🌲', 'Où et quand ?', 'Le lieu et le moment', [
    ['🌲', 'Le lieu', 'L’histoire se passe dans un <b>lieu</b> : une forêt, un château, une école.', 'Où ?', 'forest'],
    ['🌙', 'Le moment', 'Elle se passe à un <b>moment</b> : le matin, la nuit, en hiver, « il était une fois ».', 'Quand ?', 'night sky'],
    ['🔎', 'Chercher les indices', 'Les mots « dans », « sous », « près de » donnent le lieu.', 'Les indices.', 'magnifying glass'],
  ], [
    Q('« Un soir, dans la forêt, un hibou chantait. » Où ?', ['dans la forêt', 'un soir', 'un hibou'], 'Le lieu.'),
    Q('Même phrase : quand ?', ['un soir', 'dans la forêt', 'un hibou'], 'Le moment.'),
    Q('« Il était une fois » commence souvent…', ['un conte', 'une recette', 'une lettre'], 'Un conte.'),
    TRI('Lieu ou moment ?', ['Lieu', 'Moment'], [['à la plage', 0], ['le matin', 1], ['dans le château', 0], ['en hiver', 1]], 'Où ou quand.'),
  ]),
  LVL('🔁', 'Le début, le milieu, la fin', 'L’ordre de l’histoire', [
    ['1️⃣', 'Le début', 'Au <b>début</b>, on découvre les personnages.', 'On présente.', 'book open'],
    ['⚡', 'Le problème', 'Au <b>milieu</b>, il arrive un <b>problème</b> : le loup souffle sur la maison !', 'Il se passe quelque chose.', 'wolf blowing'],
    ['🎉', 'La fin', 'À la <b>fin</b>, le problème est réglé : « Ils vécurent heureux ».', 'Ça se termine.', 'happy end'],
  ], [
    ORD('Remets l’histoire dans l’ordre.', ['Les cochons construisent leurs maisons.', 'Le loup souffle sur les maisons.', 'Le loup s’enfuit.'], 'Début, milieu, fin.'),
    Q('Au milieu d’une histoire, souvent…', ['il y a un problème', 'on lit le titre', 'tout est fini'], 'Un problème.'),
    Q('« Ils vécurent heureux » est…', ['une fin', 'un début', 'un titre'], 'Une fin.'),
    Q('Au début, on découvre…', ['les personnages', 'la fin', 'la morale'], 'Les personnages.'),
  ]),
], final: [
  Q('Le personnage principal s’appelle…', ['le héros', 'le lieu', 'le titre'], 'Le héros.'),
  Q('« Dans la cuisine, maman prépare un gâteau. » Où ?', ['dans la cuisine', 'maman', 'un gâteau'], 'Le lieu.'),
  Q('Les contes commencent souvent par…', ['Il était une fois', 'Bonjour', 'Fin'], 'Il était une fois.'),
  Q('Dans « Blanche-Neige », la méchante est…', ['la reine', 'un nain', 'le prince'], 'La reine.'),
  Q('« La nuit tombait » dit…', ['le moment', 'le lieu', 'le personnage'], 'Quand.'),
  ORD('Remets dans l’ordre.', ['début', 'problème', 'fin'], 'L’histoire.'),
] },

{ id: 'cp-doubles', e: '🪞', t: 'Doubles et moitiés', mat: 'Maths', cl: 'CP', levels: [
  LVL('🪞', 'Les doubles', '1 + 1, 2 + 2…', [
    ['🪞', 'Le double', 'Le <b>double</b>, c’est ajouter un nombre à lui-même : le double de 3 = 3 + 3 = <b>6</b>.', 'Deux fois pareil.', 'mirror'],
    ['🎲', 'À connaître', '1+1=2, 2+2=4, 3+3=6, 4+4=8, 5+5=10.', 'Les doubles jusqu’à 10.', 'dice'],
    ['🔟', 'Plus grands', '10+10=20, 20+20=40, 50+50=100.', 'Avec les dizaines.', 'coins'],
  ], [
    Q('Le double de 4 ?', ['8', '6', '44'], '4 + 4.'),
    Q('Le double de 5 ?', ['10', '15', '55'], '5 + 5.'),
    Q('Le double de 10 ?', ['20', '11', '100'], '10 + 10.'),
    PAIR('Relie le nombre à son double.', [['2', '4'], ['3', '6'], ['6', '12']], 'Les doubles.'),
  ]),
  LVL('✂️', 'Les moitiés', 'Partager en deux', [
    ['✂️', 'La moitié', 'La <b>moitié</b>, c’est partager en <b>2 parts égales</b> : la moitié de 8 = <b>4</b>.', 'Deux parts égales.', 'cookie half'],
    ['🔁', 'Le lien', 'Si le double de 4 est 8, alors la moitié de 8 est 4.', 'Double ↔ moitié.', 'arrows'],
    ['🍬', 'Partager', '10 bonbons pour 2 enfants : chacun en a 5.', 'Partage juste.', 'candies'],
  ], [
    Q('La moitié de 6 ?', ['3', '12', '2'], '3 + 3 = 6.'),
    Q('La moitié de 10 ?', ['5', '20', '2'], '5 + 5.'),
    Q('12 billes pour 2 amis : chacun en a…', ['6', '10', '24'], 'La moitié.'),
    Q('La moitié de 20 ?', ['10', '40', '2'], '10 + 10.'),
  ]),
  LVL('🧠', 'Calculer vite', 'Presque des doubles', [
    ['🧠', 'Presque double', '6 + 7 = 6 + 6 + 1 = <b>13</b>.', 'Double + 1.', 'brain'],
    ['➕', 'Encore', '5 + 4 = 4 + 4 + 1 = <b>9</b>.', 'Cherche le double caché.', 'plus'],
    ['🏃', 'Plus vite', 'Les doubles aident à calculer de tête très vite.', 'Ton super pouvoir.', 'running kid'],
  ], [
    Q('5 + 6 = ?', ['11', '10', '12'], '5 + 5 + 1.'),
    Q('7 + 8 = ?', ['15', '14', '16'], '7 + 7 + 1.'),
    Q('3 + 4 = ?', ['7', '6', '8'], '3 + 3 + 1.'),
    Q('8 + 9 = ?', ['17', '16', '18'], '8 + 8 + 1.'),
  ]),
], final: [
  Q('Le double de 7 ?', ['14', '12', '77'], '7 + 7.'),
  Q('La moitié de 4 ?', ['2', '8', '1'], '2 + 2.'),
  Q('6 + 6 = ?', ['12', '11', '66'], 'Double.'),
  Q('La moitié de 16 ?', ['8', '32', '6'], '8 + 8.'),
  Q('4 + 5 = ?', ['9', '8', '10'], '4 + 4 + 1.'),
  Q('Le double de 50 ?', ['100', '55', '25'], '50 + 50.'),
] },

{ id: 'cp-suites', e: '🐸', t: 'Compter de 2 en 2, de 5 en 5, de 10 en 10', mat: 'Maths', cl: 'CP', levels: [
  LVL('🐸', 'De 2 en 2', 'La grenouille saute', [
    ['🐸', 'Sauter de 2', 'La grenouille saute de 2 en 2 : 0, 2, 4, 6, 8, 10…', '+2 à chaque saut.', 'frog jumping'],
    ['🧦', 'Les paires', 'Les chaussettes vont par 2 : 3 paires = 6 chaussettes.', 'Par 2.', 'socks'],
    ['🔢', 'Les nombres pairs', '2, 4, 6, 8, 10 sont des nombres <b>pairs</b>.', 'Pairs.', 'numbers'],
  ], [
    Q('Quel nombre suit : 2, 4, 6, … ?', ['8', '7', '10'], '+2.'),
    Q('Quel nombre suit : 10, 12, 14, … ?', ['16', '15', '18'], '+2.'),
    Q('4 paires de chaussettes = combien de chaussettes ?', ['8', '4', '6'], '2, 4, 6, 8.'),
    Q('Lequel est pair ?', ['6', '5', '7'], '6.'),
  ]),
  LVL('🖐️', 'De 5 en 5', 'Comme les mains', [
    ['🖐️', 'Les mains', 'Chaque main a 5 doigts : 5, 10, 15, 20…', '+5.', 'hands'],
    ['🕐', 'L’horloge', 'Sur l’horloge, la grande aiguille compte de 5 en 5.', '5, 10, 15 minutes.', 'clock'],
    ['🪙', 'Les pièces', 'Les pièces de 5 centimes : 5, 10, 15, 20.', '+5.', 'coins'],
  ], [
    Q('Quel nombre suit : 5, 10, 15, … ?', ['20', '16', '25'], '+5.'),
    Q('3 mains = combien de doigts ?', ['15', '10', '8'], '5, 10, 15.'),
    Q('Quel nombre suit : 30, 35, 40, … ?', ['45', '41', '50'], '+5.'),
    Q('De 5 en 5, les nombres finissent par…', ['0 ou 5', '1 ou 2', '3'], '0 ou 5.'),
  ]),
  LVL('🔟', 'De 10 en 10', 'Les dizaines', [
    ['🔟', 'Les dizaines', '10, 20, 30, 40, 50, 60, 70, 80, 90, 100.', '+10.', 'ten blocks'],
    ['🗣️', 'Les noms', 'dix, vingt, trente, quarante, cinquante, soixante, soixante-dix, quatre-vingts, quatre-vingt-dix, cent.', 'Les dizaines.', 'kids counting'],
    ['➕', 'À partir de n’importe où', '3, 13, 23, 33 : seul le chiffre des dizaines change.', '+10 = +1 dizaine.', 'number chart'],
  ], [
    Q('Quel nombre suit : 40, 50, 60, … ?', ['70', '61', '80'], '+10.'),
    Q('Quel nombre suit : 7, 17, 27, … ?', ['37', '28', '47'], '+10.'),
    Q('Comment dit-on 60 ?', ['soixante', 'six', 'sept'], 'Soixante.'),
    ORD('Range de 10 en 10.', ['20', '30', '40', '50'], '+10.'),
  ]),
], final: [
  Q('Après 8, 10, 12 vient…', ['14', '13', '16'], '+2.'),
  Q('Après 25, 30, 35 vient…', ['40', '36', '45'], '+5.'),
  Q('Après 70, 80, 90 vient…', ['100', '91', '99'], '+10.'),
  Q('Lequel est pair ?', ['10', '9', '3'], '10.'),
  Q('Après 4, 14, 24 vient…', ['34', '25', '44'], '+10.'),
  Q('4 mains = combien de doigts ?', ['20', '16', '9'], '5, 10, 15, 20.'),
] },

{ id: 'cp-problemes', e: '🧩', t: 'Résoudre des petits problèmes', mat: 'Maths', cl: 'CP', levels: [
  LVL('📖', 'Bien lire', 'Comprendre l’histoire', [
    ['📖', 'Lire deux fois', 'On lit le problème <b>deux fois</b>. On cherche : qu’est-ce qu’on me demande ?', 'La question.', 'reading kid'],
    ['✏️', 'Dessiner', 'On peut dessiner des ronds ou des traits pour représenter les objets.', 'Un dessin aide.', 'drawing'],
    ['🔍', 'Les nombres', 'On entoure les nombres utiles.', 'Entourer.', 'circle'],
  ], [
    Q('Que faut-il faire en premier ?', ['lire le problème', 'écrire la réponse', 'dessiner un chat'], 'Lire.'),
    Q('Pour s’aider, on peut…', ['dessiner', 'fermer les yeux', 'deviner'], 'Dessiner.'),
    Q('« Léa a 3 bonbons. Tom en a 2. Combien en ont-ils ? » La question est…', ['combien en ont-ils ensemble', 'qui est Léa', 'quelle couleur'], 'Ensemble.'),
    Q('Lire deux fois sert à…', ['bien comprendre', 'perdre du temps', 'rien'], 'Comprendre.'),
  ]),
  LVL('➕', 'Ajouter', 'Réunir, gagner', [
    ['🍎', 'Réunir', 'J’ai 4 pommes et 3 poires : j’ai 4 + 3 = <b>7</b> fruits.', 'Ensemble → +.', 'fruits'],
    ['🎁', 'Gagner', 'Tom a 5 billes, il en gagne 4 : 5 + 4 = <b>9</b>.', 'Gagner → +.', 'marbles'],
    ['🗣️', 'La phrase réponse', 'On répond par une phrase : « Tom a 9 billes. »', 'Une phrase.', 'speech'],
  ], [
    Q('Il y a 6 filles et 4 garçons. Combien d’enfants ?', ['10', '2', '64'], '6 + 4.'),
    Q('Sam a 7 images, on lui en donne 2. Il en a…', ['9', '5', '72'], '7 + 2.'),
    Q('3 chats et 3 chiens : combien d’animaux ?', ['6', '3', '9'], '3 + 3.'),
    Q('Il y a 10 voitures, 5 de plus arrivent. Combien ?', ['15', '5', '105'], '10 + 5.'),
  ]),
  LVL('➖', 'Enlever', 'Perdre, donner', [
    ['🎈', 'Perdre', 'J’ai 8 ballons, 3 s’envolent : 8 − 3 = <b>5</b>.', 'Perdre → −.', 'balloons'],
    ['🤲', 'Donner', 'Léa a 10 bonbons, elle en donne 4 : il lui en reste 6.', 'Donner → −.', 'sharing'],
    ['🔍', 'Combien de plus ?', 'Tom a 7 cartes, Léa 4 : Tom en a 3 de plus (7 − 4).', 'La différence.', 'cards'],
  ], [
    Q('9 oiseaux, 4 s’envolent. Il en reste…', ['5', '13', '4'], '9 − 4.'),
    Q('Léa a 12 perles, elle en perd 2. Il lui en reste…', ['10', '14', '2'], '12 − 2.'),
    Q('Tom a 8 ans, sa sœur 5. Combien d’années de plus a Tom ?', ['3', '13', '5'], '8 − 5.'),
    TRI('Ajouter ou enlever ?', ['+', '−'], [['il en gagne', 0], ['elle en mange', 1], ['ils arrivent', 0], ['ils partent', 1]], 'Les mots indices.'),
  ]),
], final: [
  Q('5 vaches et 4 moutons : combien d’animaux ?', ['9', '1', '54'], '5 + 4.'),
  Q('J’ai 10 €, j’achète un jouet à 3 €. Il me reste…', ['7 €', '13 €', '3 €'], '10 − 3.'),
  Q('On répond à un problème par…', ['une phrase', 'un dessin seulement', 'rien'], 'Une phrase.'),
  Q('Il y a 7 crayons, j’en casse 2. Il en reste…', ['5', '9', '2'], '7 − 2.'),
  Q('Sami a 6 billes et gagne 6 billes. Il en a…', ['12', '0', '66'], '6 + 6.'),
  Q('Le mot « reste » indique souvent…', ['une soustraction', 'une addition'], 'Enlever.'),
] },

{ id: 'cp-matieres', e: '🧱', t: 'Les objets et leurs matières', mat: 'Physique-Chimie', cl: 'CP', levels: [
  LVL('🪵', 'Les matières', 'Bois, métal, plastique, verre', [
    ['🪵', 'Le bois', 'Le <b>bois</b> vient des arbres : une table, un crayon.', 'Des arbres.', 'wooden table'],
    ['🔩', 'Le métal', 'Le <b>métal</b> est dur et froid : une clé, une cuillère.', 'Dur et froid.', 'metal spoon'],
    ['🥤', 'Plastique et verre', 'Le <b>plastique</b> : une bouteille, un jouet. Le <b>verre</b> est transparent et peut casser : un verre, une vitre.', 'Le verre casse.', 'glass bottle'],
  ], [
    Q('Une cuillère est souvent en…', ['métal', 'papier', 'tissu'], 'Métal.'),
    Q('Une vitre est en…', ['verre', 'bois', 'laine'], 'Verre.'),
    TRI('Quelle matière ?', ['Bois', 'Métal', 'Verre'], [['crayon de papier', 0], ['clé', 1], ['fenêtre', 2], ['chaise de jardin en bois', 0]], 'Observe.'),
    Q('Le bois vient…', ['des arbres', 'de la mer', 'des cailloux'], 'Des arbres.'),
  ]),
  LVL('✋', 'Les propriétés', 'Dur, mou, lisse, rugueux', [
    ['✋', 'Toucher', 'Une éponge est <b>molle</b>, un caillou est <b>dur</b>.', 'Mou / dur.', 'sponge'],
    ['🪨', 'Lisse ou rugueux', 'Un miroir est <b>lisse</b>, une écorce est <b>rugueuse</b>.', 'Lisse / rugueux.', 'tree bark'],
    ['💧', 'L’eau', 'Le papier <b>absorbe</b> l’eau. Le plastique la laisse couler : il est <b>imperméable</b>.', 'Imperméable.', 'raincoat'],
  ], [
    Q('Une éponge est…', ['molle', 'dure', 'en verre'], 'Molle.'),
    Q('Un imperméable sert à…', ['ne pas être mouillé', 'avoir chaud seulement', 'courir vite'], 'L’eau ne passe pas.'),
    Q('Une écorce d’arbre est…', ['rugueuse', 'lisse', 'molle'], 'Rugueuse.'),
    TRI('Dur ou mou ?', ['Dur', 'Mou'], [['caillou', 0], ['coussin', 1], ['clé', 0], ['pâte à modeler', 1]], 'Appuie dessus.'),
  ]),
  LVL('♻️', 'Trier', 'Recycler les déchets', [
    ['♻️', 'Le tri', 'On trie les déchets pour les <b>recycler</b> : le verre dans le conteneur à verre, les bouteilles en plastique et le papier dans la poubelle de tri.', 'Trier = recycler.', 'recycling bins'],
    ['🌍', 'Pourquoi ?', 'Recycler protège la nature : on fabrique de nouveaux objets avec les anciens.', 'Protéger la planète.', 'earth'],
    ['🍌', 'Le compost', 'Les épluchures vont au <b>compost</b>.', 'Épluchures → compost.', 'compost'],
  ], [
    Q('Une bouteille en verre va…', ['dans le conteneur à verre', 'par terre', 'dans la rivière'], 'Le verre.'),
    Q('Recycler sert à…', ['protéger la planète', 'salir', 'rien'], 'Protéger.'),
    Q('Les épluchures de banane vont…', ['au compost', 'dans le conteneur à verre', 'dans la rue'], 'Compost.'),
    Q('Un journal est en…', ['papier', 'métal', 'verre'], 'Papier.'),
  ]),
], final: [
  Q('Un verre peut…', ['casser', 'fondre dans la main', 'pousser'], 'Fragile.'),
  Q('Une clé est en…', ['métal', 'bois', 'papier'], 'Métal.'),
  Q('Le coton est…', ['doux', 'piquant', 'dur'], 'Doux.'),
  Q('On recycle le papier…', ['dans la poubelle de tri', 'dans le compost toujours', 'dans la mer'], 'Le tri.'),
  Q('Le bois vient…', ['des arbres', 'du sable', 'du pétrole'], 'Des arbres.'),
  Q('Des bottes de pluie doivent être…', ['imperméables', 'en papier', 'en verre'], 'L’eau ne passe pas.'),
] },

{ id: 'cp-anglais', e: '🐶', t: 'Les animaux et les couleurs (anglais)', mat: 'Anglais', cl: 'CP', levels: [
  LVL('🐶', 'Les animaux', 'Dog, cat, bird', [
    ['🐶', 'À la maison', '<b>dog</b> = chien, <b>cat</b> = chat, <b>fish</b> = poisson, <b>bird</b> = oiseau.', 'Dog, cat.', 'dog cat'],
    ['🐮', 'À la ferme', '<b>cow</b> = vache, <b>pig</b> = cochon, <b>horse</b> = cheval, <b>duck</b> = canard.', 'Cow, pig.', 'farm animals'],
    ['🦁', 'Au zoo', '<b>lion</b>, <b>tiger</b> (tigre), <b>elephant</b>, <b>monkey</b> (singe).', 'Monkey = singe.', 'zoo'],
  ], [
    Q('« Dog » = ?', ['chien', 'chat', 'canard'], 'Dog.'),
    Q('Comment dit-on « chat » ?', ['cat', 'cow', 'pig'], 'Cat.'),
    PAIR('Relie.', [['pig', 'cochon'], ['horse', 'cheval'], ['monkey', 'singe']], 'Les animaux.'),
    Q('« Bird » = ?', ['oiseau', 'poisson', 'vache'], 'Bird.'),
  ]),
  LVL('🎨', 'Les couleurs', 'Red, blue, yellow', [
    ['🔴', 'Couleurs', '<b>red</b> rouge, <b>blue</b> bleu, <b>yellow</b> jaune, <b>green</b> vert.', 'Red, blue.', 'crayons'],
    ['🖤', 'Encore', '<b>black</b> noir, <b>white</b> blanc, <b>brown</b> marron, <b>pink</b> rose.', 'Black, white.', 'paint'],
    ['🐸', 'Ensemble', 'A <b>green</b> frog. A <b>pink</b> pig.', 'Couleur avant l’animal.', 'green frog'],
  ], [
    Q('« Yellow » = ?', ['jaune', 'vert', 'rouge'], 'Yellow.'),
    Q('Comment dit-on « noir » ?', ['black', 'blue', 'brown'], 'Black.'),
    Q('« A white cat » = ?', ['un chat blanc', 'un chien noir', 'un chat rose'], 'White = blanc.'),
    PAIR('Relie.', [['red', 'rouge'], ['green', 'vert'], ['pink', 'rose']], 'Les couleurs.'),
  ]),
  LVL('🗣️', 'Dire ce qu’on aime', 'I like…', [
    ['❤️', 'I like', '<b>I like</b> dogs = j’aime les chiens.', 'I like.', 'kid with dog'],
    ['🚫', 'I don’t like', '<b>I don’t like</b> spiders = je n’aime pas les araignées.', 'I don’t like.', 'spider'],
    ['🌈', 'Ma couleur préférée', 'My favourite colour is <b>blue</b>.', 'Favourite = préféré.', 'rainbow'],
  ], [
    Q('« I like cats » = ?', ['j’aime les chats', 'je n’aime pas les chats', 'j’ai un chat'], 'I like.'),
    Q('Comment dire « je n’aime pas » ?', ['I don’t like', 'I like', 'I am'], 'Don’t.'),
    Q('« My favourite colour is red » = ?', ['ma couleur préférée est le rouge', 'j’ai un pull rouge', 'le rouge est moche'], 'Favourite.'),
    Q('« I like horses » = ?', ['j’aime les chevaux', 'j’aime les cochons', 'je suis un cheval'], 'Horse = cheval.'),
  ]),
], final: [
  Q('« Cow » = ?', ['vache', 'chat', 'cochon'], 'Cow.'),
  Q('« Blue » = ?', ['bleu', 'noir', 'vert'], 'Blue.'),
  Q('« Fish » = ?', ['poisson', 'oiseau', 'chien'], 'Fish.'),
  Q('« I don’t like » = ?', ['je n’aime pas', 'j’aime', 'je veux'], 'Négatif.'),
  Q('Comment dit-on « marron » ?', ['brown', 'black', 'blue'], 'Brown.'),
  PAIR('Relie.', [['duck', 'canard'], ['tiger', 'tigre'], ['elephant', 'éléphant']], 'Animaux.'),
] },

{ id: 'cp-vivreensemble', e: '🤝', t: 'Vivre ensemble à l’école', mat: 'EMC', cl: 'CP', levels: [
  LVL('🙋', 'La politesse', 'Les mots magiques', [
    ['🙋', 'Les mots magiques', '<b>Bonjour</b>, <b>s’il te plaît</b>, <b>merci</b>, <b>pardon</b>, <b>au revoir</b>.', 'Les mots magiques.', 'polite kids'],
    ['✋', 'Lever le doigt', 'En classe, on lève le doigt pour parler et on attend son tour.', 'Chacun son tour.', 'raised hand'],
    ['👂', 'Écouter', 'Quand quelqu’un parle, on l’écoute sans couper la parole.', 'Écouter.', 'listening'],
  ], [
    Q('Quand on reçoit un cadeau, on dit…', ['merci', 'bonjour', 'au revoir'], 'Merci.'),
    Q('En classe, pour parler, on…', ['lève le doigt', 'crie', 'tape sur la table'], 'Le doigt.'),
    Q('Quand on bouscule quelqu’un, on dit…', ['pardon', 'bravo', 'merci'], 'Pardon.'),
    TRI('Poli ou pas poli ?', ['Poli', 'Pas poli'], [['dire bonjour', 0], ['couper la parole', 1], ['dire s’il te plaît', 0], ['se moquer', 1]], 'Le respect.'),
  ]),
  LVL('📜', 'Les règles', 'Pourquoi des règles ?', [
    ['📜', 'Les règles de la classe', 'Les <b>règles</b> permettent de bien vivre ensemble et d’être en sécurité.', 'Pour tous.', 'class rules'],
    ['🏃', 'Dans la cour', 'On ne frappe pas, on partage les jeux, on aide un camarade tombé.', 'Respect.', 'playground'],
    ['⚖️', 'Si on ne respecte pas', 'Si on ne respecte pas une règle, il y a une <b>sanction</b> pour réparer.', 'Réparer.', 'scale'],
  ], [
    Q('Les règles servent à…', ['bien vivre ensemble', 'embêter les élèves', 'rien'], 'Vivre ensemble.'),
    Q('Un camarade tombe dans la cour. Que fais-tu ?', ['je l’aide et je préviens un adulte', 'je me moque', 'je pars'], 'Aider.'),
    Q('Dans la cour, on…', ['partage les jeux', 'frappe', 'pousse'], 'Partager.'),
    Q('Si on casse le crayon d’un ami, on…', ['s’excuse et répare', 'cache le crayon', 'accuse un autre'], 'Réparer.'),
  ]),
  LVL('💛', 'Les émotions', 'Dire ce qu’on ressent', [
    ['😊', 'Les émotions', 'On peut être <b>joyeux</b>, <b>triste</b>, en <b>colère</b> ou avoir <b>peur</b>. C’est normal.', 'Toutes les émotions sont normales.', 'emotions faces'],
    ['🗣️', 'En parler', 'Quand on ne va pas bien, on en parle à un adulte : maîtresse, parents.', 'Parler.', 'child adult talking'],
    ['🫂', 'Aider les autres', 'Si un ami est triste, on peut le consoler.', 'Consoler.', 'hug friends'],
  ], [
    Q('Quand on est triste, on peut…', ['en parler à un adulte', 'tout garder pour soi toujours', 'taper quelqu’un'], 'En parler.'),
    PAIR('Relie le visage à l’émotion.', [['😢', 'triste'], ['😠', 'en colère'], ['😃', 'joyeux']], 'Les émotions.'),
    Q('Avoir peur, c’est…', ['normal', 'interdit', 'méchant'], 'Normal.'),
    Q('Un ami pleure. Tu peux…', ['le consoler', 'te moquer', 'partir en riant'], 'Consoler.'),
  ]),
], final: [
  Q('Pour demander quelque chose, on dit…', ['s’il te plaît', 'vite !', 'rien'], 'S’il te plaît.'),
  Q('En classe, on parle…', ['chacun son tour', 'tous en même temps', 'jamais'], 'Chacun son tour.'),
  Q('Se moquer d’un camarade, c’est…', ['pas gentil', 'drôle', 'obligatoire'], 'Pas gentil.'),
  Q('Les émotions…', ['sont normales', 'sont interdites', 'n’existent pas'], 'Normales.'),
  Q('Quand on arrive le matin, on dit…', ['bonjour', 'au revoir', 'bonne nuit'], 'Bonjour.'),
  Q('Les règles de la classe sont faites pour…', ['tout le monde', 'seulement la maîtresse', 'personne'], 'Pour tous.'),
] },
])(BIBH))
