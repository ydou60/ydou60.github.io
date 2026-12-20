// Izi School : bibliothèque, partie 4 — Anglais, Histoire-Géo, SVT, Physique-Chimie, EMC
BIB_RAW.push(...(({ Q, TRI, PAIR, ORD, LVL }) => [
// ═════════════ ANGLAIS ═════════════
{ id: 'can', e: '💪', t: 'Can et must', mat: 'Anglais', cl: '6e', levels: [
  LVL('💪', 'Can', 'Savoir, pouvoir', [
    ['💪', 'Can = savoir / pouvoir', '<b>Can</b> exprime une capacité : I <b>can</b> swim (je sais nager). Ou une permission : <b>Can</b> I go out? (je peux sortir ?).', 'Can = je sais, je peux.', 'kid swimming'],
    ['🚫', 'Can’t', 'La négation : <b>can’t</b> (cannot). She can’t dance.', 'Can’t = ne peut pas.', 'no sign'],
    ['⭐', 'Pas de -s, pas de to', 'Après can, le verbe reste nu, et pas de -s avec he : He <b>can play</b> (pas « cans plays »).', 'Can + verbe nu.', 'guitar boy'],
  ], [
    Q('« I can ride a bike » veut dire…', ['je sais faire du vélo', 'j’ai un vélo', 'je dois faire du vélo'], 'Can = savoir.'),
    Q('He ___ play the guitar.', ['can', 'cans', 'can to'], 'Can ne prend jamais de -s.'),
    Q('Négation de « She can sing » :', ['She can’t sing.', 'She don’t can sing.', 'She can sings not.'], 'Can’t.'),
    Q('« Can I have a glass of water? » demande…', ['une permission', 'une capacité', 'un ordre'], 'Je peux avoir… ?'),
  ]),
  LVL('⚠️', 'Must', 'L’obligation', [
    ['⚠️', 'Must = devoir', '<b>Must</b> exprime une obligation : You <b>must</b> wear a helmet (tu dois porter un casque).', 'Must = il faut.', 'bike helmet'],
    ['⛔', 'Mustn’t = interdit', '<b>Mustn’t</b> = c’est interdit : You <b>mustn’t</b> run in the corridor.', 'Mustn’t = interdit.', 'school corridor'],
    ['⭐', 'Même règle que can', 'Après must, le verbe reste nu, et pas de -s : She must go.', 'Must + verbe nu.', 'school rules'],
  ], [
    Q('« You mustn’t eat in class » veut dire…', ['il est interdit de manger en classe', 'tu peux manger en classe', 'tu dois manger en classe'], 'Mustn’t = interdit.'),
    Q('She ___ do her homework.', ['must', 'musts', 'must to'], 'Pas de -s, pas de to.'),
    TRI('Obligation ou interdiction ?', ['Obligation', 'Interdiction'], [['You must listen.', 0], ['You mustn’t shout.', 1], ['You must be on time.', 0], ['You mustn’t cheat.', 1]], 'Must / mustn’t.'),
    Q('« Must » se traduit par…', ['devoir', 'savoir', 'aimer'], 'Must = devoir.'),
  ]),
  LVL('🏫', 'Le règlement de la classe', 'Classroom rules', [
    ['🏫', 'Les règles', 'You must raise your hand. You mustn’t use your phone. You can ask questions.', 'Must, mustn’t, can.', 'raised hand classroom'],
    ['🗣️', 'Demander poliment', '<b>Can</b> I go to the toilet, please? <b>Can</b> you repeat, please?', 'Can … please?', 'polite kid'],
    ['📋', 'Écrire des règles', 'Pour écrire un règlement : must pour ce qui est obligatoire, mustn’t pour ce qui est interdit.', 'Le règlement.', 'rules board'],
  ], [
    Q('Comment demander poliment à répéter ?', ['Can you repeat, please?', 'You must repeat!', 'Repeat you can?'], 'Can … please?'),
    Q('Quelle règle est une interdiction ?', ['You mustn’t chew gum.', 'You must sit down.', 'You can read.'], 'Mustn’t.'),
    PAIR('Relie chaque mot à son sens.', [['can', 'pouvoir, savoir'], ['must', 'devoir'], ['mustn’t', 'interdit']], 'Trois modaux.'),
    Q('« You can ask questions » exprime…', ['une permission', 'une interdiction', 'une obligation'], 'Tu as le droit.'),
  ]),
], final: [
  Q('My brother ___ swim very well.', ['can', 'cans', 'can to'], 'Can + verbe nu.'),
  Q('You ___ cross the road when it’s red!', ['mustn’t', 'must', 'can'], 'Interdit.'),
  Q('« I can’t come » veut dire…', ['je ne peux pas venir', 'je dois venir', 'je viens'], 'Can’t.'),
  Q('We ___ wear a uniform at school. (obligation)', ['must', 'can', 'mustn’t'], 'Obligation.'),
  Q('Quelle phrase est correcte ?', ['She can speak English.', 'She can speaks English.', 'She cans speak English.'], 'Verbe nu, pas de -s.'),
  Q('« Can I open the window? » est…', ['une demande de permission', 'un ordre', 'une interdiction'], 'Puis-je… ?'),
] },

{ id: 'preterit', e: '⏪', t: 'Le prétérit (anglais)', mat: 'Anglais', cl: '5e', levels: [
  LVL('⏪', 'À quoi il sert', 'Le passé terminé', [
    ['⏪', 'Un passé terminé', 'Le <b>prétérit</b> raconte une action <b>terminée</b> dans le passé, souvent avec une date : I <b>played</b> football <b>yesterday</b>.', 'Yesterday, last week, ago.', 'football match'],
    ['📅', 'Les mots du passé', 'Yesterday (hier), last week (la semaine dernière), two days ago (il y a deux jours), in 2010.', 'Ago = il y a.', 'old calendar'],
    ['🔤', 'Verbes réguliers', 'On ajoute <b>-ed</b> : play → play<b>ed</b>, watch → watch<b>ed</b>, live → liv<b>ed</b>.', 'Verbe + ed.', 'watching tv'],
  ], [
    Q('I ___ (watch) a film yesterday.', ['watched', 'watch', 'watchs'], 'Verbe régulier + ed.'),
    Q('« Two years ago » veut dire…', ['il y a deux ans', 'dans deux ans', 'pendant deux ans'], 'Ago = il y a.'),
    Q('She ___ (live) in London in 2015.', ['lived', 'liveed', 'lives'], 'Live + d.'),
    Q('Le prétérit raconte…', ['une action terminée dans le passé', 'une habitude actuelle', 'le futur'], 'Passé terminé.'),
  ]),
  LVL('⭐', 'Les verbes irréguliers', 'À apprendre', [
    ['⭐', 'Les plus utiles', 'go → <b>went</b>, have → <b>had</b>, see → <b>saw</b>, eat → <b>ate</b>, buy → <b>bought</b>, make → <b>made</b>.', 'Go → went.', 'shopping bags'],
    ['🙂', 'Be au prétérit', 'I/he/she/it <b>was</b>, we/you/they <b>were</b>.', 'Was / were.', 'old photo'],
    ['🧠', 'Une astuce', 'Apprends-les en petites listes de 5, et redis-les à voix haute.', '5 par jour.', 'flashcards'],
  ], [
    Q('Yesterday, I ___ (go) to the park.', ['went', 'goed', 'go'], 'Go → went.'),
    Q('They ___ (be) tired.', ['were', 'was', 'be'], 'They → were.'),
    PAIR('Relie chaque verbe à son prétérit.', [['eat', 'ate'], ['see', 'saw'], ['buy', 'bought']], 'Verbes irréguliers.'),
    Q('He ___ (have) a dog.', ['had', 'haved', 'has'], 'Have → had.'),
  ]),
  LVL('❓', 'Négation et question', 'Did', [
    ['🚫', 'La négation', 'I <b>didn’t</b> play. Après didn’t, le verbe reprend sa forme normale : didn’t <b>go</b> (pas « didn’t went »).', 'Didn’t + verbe nu.', 'no sign'],
    ['❓', 'La question', '<b>Did</b> you see the match? — Yes, I did. / No, I didn’t.', 'Did au début.', 'question mark'],
    ['🎯', 'Un seul passé', 'Le passé est déjà dans <b>did</b> : le verbe reste nu.', 'Did + verbe nu.', 'target'],
  ], [
    Q('Quelle phrase est correcte ?', ['I didn’t go to school.', 'I didn’t went to school.', 'I not went to school.'], 'Didn’t + verbe nu.'),
    Q('___ you like the film?', ['Did', 'Do', 'Were'], 'Question au prétérit.'),
    Q('« Did she call you? » — « No, she ___ »', ['didn’t', 'doesn’t', 'wasn’t'], 'Réponse courte.'),
    Q('Did they ___ (eat) pizza?', ['eat', 'ate', 'eated'], 'Verbe nu après did.'),
  ]),
], final: [
  Q('We ___ (visit) Paris last summer.', ['visited', 'visit', 'visitted'], '+ ed.'),
  Q('She ___ (see) a whale.', ['saw', 'seed', 'seen'], 'See → saw.'),
  Q('I was / you ___', ['were', 'was', 'are'], 'You → were.'),
  Q('He didn’t ___ (buy) the book.', ['buy', 'bought', 'buys'], 'Verbe nu.'),
  Q('« Last week » veut dire…', ['la semaine dernière', 'la semaine prochaine', 'toute la semaine'], 'Last = dernier.'),
  TRI('Régulier ou irrégulier ?', ['Régulier (-ed)', 'Irrégulier'], [['play', 0], ['go', 1], ['walk', 0], ['eat', 1]], 'Go et eat sont irréguliers.'),
] },

// ═════════════ HISTOIRE-GÉO ═════════════
{ id: 'prehistoire', e: '🦣', t: 'La Préhistoire', mat: 'Histoire-Géo', cl: '6e', levels: [
  LVL('🦴', 'Les premiers humains', 'Une très longue histoire', [
    ['🌍', 'Origine en Afrique', 'Les plus anciens ancêtres de l’humain ont été trouvés en <b>Afrique</b>. Puis les humains ont peuplé toute la Terre.', 'Tout commence en Afrique.', 'african savanna'],
    ['🔥', 'Le feu', 'La maîtrise du <b>feu</b> (il y a environ 400 000 ans) permet de se chauffer, cuire, se protéger.', 'Le feu change tout.', 'campfire'],
    ['🎨', 'L’art', 'Les hommes préhistoriques peignaient sur les parois des grottes : <b>Lascaux</b> et <b>Chauvet</b> en France.', 'Lascaux, Chauvet.', 'cave painting'],
  ], [
    Q('Sur quel continent ont été trouvés les plus anciens ancêtres de l’humain ?', ['l’Afrique', 'l’Europe', 'l’Amérique'], 'L’Afrique.'),
    Q('Lascaux est célèbre pour…', ['ses peintures dans une grotte', 'ses pyramides', 'son château'], 'L’art pariétal.'),
    Q('Le feu permettait…', ['de cuire et de se chauffer', 'de voler', 'd’écrire'], 'Cuire, chauffer, protéger.'),
    Q('La Préhistoire se termine avec…', ['l’invention de l’écriture', 'l’invention du feu', 'la naissance de Rome'], 'Vers 3 300 av. J.-C.'),
  ]),
  LVL('🏹', 'Le Paléolithique', 'Chasseurs-cueilleurs', [
    ['🏹', 'Chasser et cueillir', 'Au <b>Paléolithique</b>, les hommes sont <b>chasseurs-cueilleurs</b> : ils chassent, pêchent et ramassent des fruits.', 'Chasse + cueillette.', 'hunter bow'],
    ['🚶', 'Nomades', 'Ils sont <b>nomades</b> : ils se déplacent pour suivre les animaux.', 'Nomade = se déplace.', 'nomad tent'],
    ['🪨', 'Les outils', 'Ils taillent la pierre pour fabriquer des outils : bifaces, pointes de flèche.', 'Pierre taillée.', 'stone tools'],
  ], [
    Q('Un nomade…', ['se déplace souvent', 'vit toujours au même endroit', 'vit en ville'], 'Il suit les animaux.'),
    Q('Au Paléolithique, on fabrique des outils en…', ['pierre taillée', 'fer', 'plastique'], 'La pierre taillée.'),
    Q('Les chasseurs-cueilleurs…', ['chassent et ramassent leur nourriture', 'cultivent des champs', 'achètent leur nourriture'], 'Ils ne cultivent pas encore.'),
    Q('Paléolithique veut dire…', ['âge de la pierre ancienne', 'âge du fer', 'âge des villes'], 'Paléo = ancien, lithos = pierre.'),
  ]),
  LVL('🌾', 'Le Néolithique', 'Les premiers agriculteurs', [
    ['🌾', 'L’agriculture', 'Vers 10 000 av. J.-C. au Proche-Orient, les hommes commencent à <b>cultiver</b> (blé, orge) et à <b>élever</b> des animaux.', 'Cultiver et élever.', 'wheat field'],
    ['🏘️', 'Sédentaires', 'Ils deviennent <b>sédentaires</b> : ils construisent des villages et restent au même endroit.', 'Sédentaire = reste sur place.', 'ancient village'],
    ['🏺', 'Les inventions', 'Ils inventent la <b>poterie</b> pour stocker les récoltes, et le tissage.', 'Poterie, tissage.', 'clay pottery'],
  ], [
    Q('Au Néolithique, les hommes deviennent…', ['sédentaires', 'nomades', 'chasseurs seulement'], 'Ils restent au même endroit.'),
    Q('Où commence l’agriculture ?', ['au Proche-Orient', 'en Amérique', 'en Australie'], 'Dans le Croissant fertile.'),
    TRI('Paléolithique ou Néolithique ?', ['Paléolithique', 'Néolithique'], [['chasseurs-cueilleurs', 0], ['agriculteurs', 1], ['nomades', 0], ['villages', 1]], 'Avant / après l’agriculture.'),
    Q('La poterie servait surtout à…', ['stocker les récoltes', 'chasser', 'faire du feu'], 'Conserver les céréales.'),
  ]),
], final: [
  Q('Les hommes du Paléolithique étaient…', ['nomades', 'sédentaires', 'citadins'], 'Ils se déplaçaient.'),
  Q('L’agriculture apparaît au…', ['Néolithique', 'Paléolithique', 'Moyen Âge'], 'Vers 10 000 av. J.-C.'),
  ORD('Remets dans l’ordre.', ['Premiers humains en Afrique', 'Maîtrise du feu', 'Débuts de l’agriculture', 'Invention de l’écriture'], 'Du plus ancien au plus récent.'),
  Q('Les peintures de Lascaux sont…', ['dans une grotte', 'sur un temple', 'sur des papyrus'], 'Art pariétal.'),
  Q('Sédentaire veut dire…', ['qui reste au même endroit', 'qui voyage', 'qui chasse'], 'Le contraire de nomade.'),
  Q('Quelle invention marque la fin de la Préhistoire ?', ['l’écriture', 'la roue', 'le feu'], 'L’écriture.'),
] },

{ id: 'egypte', e: '🐫', t: 'L’Égypte ancienne', mat: 'Histoire-Géo', cl: '6e', levels: [
  LVL('🌊', 'Le Nil', 'Un don du fleuve', [
    ['🌊', 'Un fleuve vital', 'L’Égypte est un désert, mais le <b>Nil</b> la traverse. Chaque année, sa <b>crue</b> dépose un limon fertile sur les champs.', 'Le Nil nourrit l’Égypte.', 'nile river'],
    ['🌾', 'Les cultures', 'Grâce au limon, les paysans cultivent le blé, l’orge et le lin sur les rives.', 'Limon = engrais naturel.', 'egypt farmland'],
    ['🚣', 'Une route', 'Le Nil sert aussi de route : on y transporte des pierres et des marchandises en bateau.', 'Une autoroute d’eau.', 'felucca boat'],
  ], [
    Q('Quel fleuve traverse l’Égypte ?', ['le Nil', 'le Rhin', 'l’Amazone'], 'Le Nil.'),
    Q('La crue du Nil apporte…', ['du limon fertile', 'du sable', 'du sel'], 'Le limon enrichit les champs.'),
    Q('Sans le Nil, l’Égypte serait surtout…', ['un désert', 'une forêt', 'une banquise'], 'Le désert du Sahara.'),
    Q('Le Nil servait aussi…', ['à transporter des marchandises', 'à fabriquer du papier seulement', 'à rien d’autre'], 'Une route d’eau.'),
  ]),
  LVL('👑', 'Le pharaon', 'Roi et dieu', [
    ['👑', 'Un roi puissant', 'Le <b>pharaon</b> dirige l’Égypte. Les Égyptiens le considèrent comme un <b>dieu vivant</b>.', 'Pharaon = roi-dieu.', 'pharaoh statue'],
    ['🔺', 'Les pyramides', 'Les <b>pyramides</b> de Gizeh sont les <b>tombeaux</b> de pharaons, comme Khéops (vers 2 600 av. J.-C.).', 'Pyramide = tombeau.', 'giza pyramids'],
    ['⚱️', 'La momification', 'On momifie le corps pour qu’il traverse l’au-delà. Les Égyptiens croient en une vie après la mort.', 'Momie = vie éternelle.', 'egyptian sarcophagus'],
  ], [
    Q('Les pyramides de Gizeh sont…', ['des tombeaux', 'des palais', 'des marchés'], 'Pour les pharaons.'),
    Q('Le pharaon était considéré comme…', ['un dieu vivant', 'un simple paysan', 'un esclave'], 'Roi et dieu.'),
    Q('Pourquoi momifier les morts ?', ['pour la vie après la mort', 'pour les exposer', 'pour les vendre'], 'Croyance en l’au-delà.'),
    Q('La plus grande pyramide est celle de…', ['Khéops', 'Toutânkhamon', 'Cléopâtre'], 'Khéops, à Gizeh.'),
  ]),
  LVL('📜', 'L’écriture', 'Les hiéroglyphes', [
    ['📜', 'Les hiéroglyphes', 'Les Égyptiens écrivent avec des <b>hiéroglyphes</b> : des petits dessins. On écrit sur du <b>papyrus</b>.', 'Hiéroglyphes sur papyrus.', 'hieroglyphs'],
    ['✍️', 'Les scribes', 'Les <b>scribes</b> savent lire et écrire. Ils comptent les récoltes et les impôts.', 'Scribe = celui qui écrit.', 'scribe statue'],
    ['🗿', 'Champollion', 'En 1822, le Français <b>Champollion</b> déchiffre les hiéroglyphes grâce à la <b>pierre de Rosette</b>.', 'Champollion, 1822.', 'rosetta stone'],
  ], [
    Q('Qui a déchiffré les hiéroglyphes ?', ['Champollion', 'Napoléon', 'Homère'], 'En 1822.'),
    Q('Le papyrus est…', ['un support pour écrire', 'un dieu', 'une arme'], 'Fait à partir d’une plante.'),
    PAIR('Relie chaque mot à sa définition.', [['scribe', 'celui qui écrit'], ['pharaon', 'roi d’Égypte'], ['papyrus', 'feuille pour écrire']], 'Le vocabulaire égyptien.'),
    Q('Champollion a utilisé…', ['la pierre de Rosette', 'une pyramide', 'une momie'], 'Un texte en trois écritures.'),
  ]),
], final: [
  Q('Le limon du Nil rend les terres…', ['fertiles', 'sèches', 'salées'], 'Fertiles.'),
  Q('Qui dirige l’Égypte ?', ['le pharaon', 'le sénat', 'le scribe'], 'Le pharaon.'),
  Q('Les hiéroglyphes sont…', ['une écriture', 'des pyramides', 'des bateaux'], 'Une écriture en dessins.'),
  Q('Les pyramides servaient de…', ['tombeaux', 'greniers', 'maisons'], 'Tombeaux royaux.'),
  Q('Champollion a déchiffré les hiéroglyphes en…', ['1822', '1492', '2000'], '1822.'),
  Q('Les Égyptiens croyaient…', ['à une vie après la mort', 'qu’il n’y avait qu’un dieu', 'que le Nil était dangereux'], 'D’où la momification.'),
] },

{ id: 'rome', e: '🏛️', t: 'Rome, de la République à l’Empire', mat: 'Histoire-Géo', cl: '6e', levels: [
  LVL('🐺', 'Les débuts de Rome', 'Légende et histoire', [
    ['🐺', 'La légende', 'Selon la légende, <b>Romulus</b> fonde Rome en <b>753 av. J.-C.</b>. Lui et son frère Rémus auraient été nourris par une louve.', '753 av. J.-C.', 'she wolf statue'],
    ['👑', 'Les rois', 'Rome est d’abord dirigée par des <b>rois</b>. Le dernier est chassé en 509 av. J.-C.', 'Des rois au début.', 'roman king'],
    ['🗳️', 'La République', 'Rome devient une <b>République</b> : deux <b>consuls</b> élus et le <b>Sénat</b> dirigent.', 'Consuls + Sénat.', 'roman senate'],
  ], [
    Q('Selon la légende, qui fonde Rome ?', ['Romulus', 'César', 'Auguste'], 'Romulus.'),
    Q('Rome aurait été fondée en…', ['753 av. J.-C.', '1789', '476'], '753 av. J.-C.'),
    Q('Sous la République, Rome est dirigée par…', ['deux consuls et le Sénat', 'un pharaon', 'un empereur'], 'Consuls élus.'),
    Q('Qui aurait nourri Romulus et Rémus ?', ['une louve', 'une ourse', 'une lionne'], 'La louve.'),
  ]),
  LVL('👑', 'L’Empire', 'Auguste et ses successeurs', [
    ['⚔️', 'Jules César', '<b>Jules César</b>, grand général, conquiert la <b>Gaule</b> (52 av. J.-C. : victoire d’Alésia contre Vercingétorix).', 'César bat Vercingétorix.', 'roman legion'],
    ['👑', 'Auguste', 'En 27 av. J.-C., <b>Auguste</b> devient le <b>premier empereur</b> : il a tous les pouvoirs.', 'Auguste = 1er empereur.', 'augustus statue'],
    ['🕊️', 'La paix romaine', 'L’Empire connaît une longue paix, la <b>Pax romana</b>, qui favorise le commerce.', 'Pax romana.', 'roman road'],
  ], [
    Q('Qui est le premier empereur romain ?', ['Auguste', 'Jules César', 'Romulus'], 'En 27 av. J.-C.'),
    Q('À Alésia, César bat…', ['Vercingétorix', 'Hannibal', 'Cléopâtre'], 'Le chef gaulois.'),
    Q('La Pax romana est…', ['une longue période de paix', 'une guerre', 'une loi sur les impôts'], 'La paix romaine.'),
    ORD('Remets dans l’ordre.', ['Fondation de Rome', 'Début de la République', 'Conquête de la Gaule', 'Auguste empereur'], '753, 509, 52, 27 av. J.-C.'),
  ]),
  LVL('🏟️', 'La vie à Rome', 'Une ville immense', [
    ['🏟️', 'Les loisirs', 'Les Romains vont au <b>Colisée</b> voir des combats de gladiateurs, et aux <b>thermes</b> (bains publics).', 'Colisée et thermes.', 'colosseum'],
    ['🛣️', 'Les constructions', 'Les Romains construisent des routes, des ponts et des <b>aqueducs</b> pour apporter l’eau dans les villes, comme le pont du Gard.', 'Aqueduc = pont pour l’eau.', 'pont du gard'],
    ['🗣️', 'Le latin', 'On parle <b>latin</b> dans l’Empire. Le français vient en grande partie du latin.', 'Le français vient du latin.', 'latin inscription'],
  ], [
    Q('Le Colisée servait à…', ['voir des combats de gladiateurs', 'prier', 'voter'], 'Un amphithéâtre.'),
    Q('Un aqueduc sert à…', ['transporter l’eau', 'faire passer des chars', 'se défendre'], 'L’eau vers les villes.'),
    Q('Le français vient surtout…', ['du latin', 'du grec', 'de l’anglais'], 'Langue romane.'),
    PAIR('Relie chaque lieu à son usage.', [['thermes', 'bains publics'], ['Colisée', 'spectacles'], ['forum', 'place publique']], 'La vie romaine.'),
  ]),
], final: [
  Q('Le premier empereur romain est…', ['Auguste', 'Néron', 'César'], 'Auguste.'),
  Q('Le pont du Gard est…', ['un aqueduc', 'un temple', 'un arc de triomphe'], 'Il portait l’eau.'),
  Q('La langue des Romains est…', ['le latin', 'le grec', 'l’italien'], 'Le latin.'),
  Q('Sous la République, qui est élu ?', ['les consuls', 'l’empereur', 'le pharaon'], 'Deux consuls.'),
  Q('Vercingétorix était…', ['un chef gaulois', 'un empereur romain', 'un pharaon'], 'Battu à Alésia.'),
  Q('Les thermes sont…', ['des bains publics', 'des champs', 'des écoles'], 'Pour se laver et se détendre.'),
] },

{ id: 'feodalite', e: '🏰', t: 'Seigneurs et paysans au Moyen Âge', mat: 'Histoire-Géo', cl: '5e', levels: [
  LVL('🏰', 'Le seigneur', 'Le château et la seigneurie', [
    ['🏰', 'Le château fort', 'Au Moyen Âge, le <b>seigneur</b> vit dans un <b>château fort</b> qui protège les habitants. Les premiers sont en bois, puis en pierre.', 'Château = protection.', 'medieval castle'],
    ['🗺️', 'La seigneurie', 'La <b>seigneurie</b> est le territoire du seigneur : son château, ses terres et les villages.', 'Le domaine du seigneur.', 'medieval landscape'],
    ['🛡️', 'Les chevaliers', 'Le seigneur est un <b>chevalier</b> : il combat à cheval, avec une armure, une lance et une épée.', 'Combattant à cheval.', 'knight armor'],
  ], [
    Q('Où vit le seigneur ?', ['dans un château fort', 'dans une cabane', 'dans un monastère'], 'Le château.'),
    Q('La seigneurie, c’est…', ['le territoire du seigneur', 'un repas', 'une arme'], 'Ses terres.'),
    Q('Un chevalier combat…', ['à cheval', 'en bateau', 'à pied seulement'], 'D’où son nom.'),
    Q('Les premiers châteaux étaient en…', ['bois', 'verre', 'béton'], 'Puis en pierre.'),
  ]),
  LVL('👨‍🌾', 'Les paysans', 'La vie au village', [
    ['👨‍🌾', 'Travailler la terre', 'La plupart des gens sont <b>paysans</b>. Ils cultivent la terre du seigneur.', '9 personnes sur 10.', 'medieval farmers'],
    ['💰', 'Les obligations', 'Ils doivent au seigneur des <b>redevances</b> (une partie des récoltes) et des <b>corvées</b> (travail gratuit).', 'Redevances et corvées.', 'harvest basket'],
    ['🛡️', 'En échange', 'Le seigneur les <b>protège</b> en cas d’attaque et rend la justice.', 'Protection contre travail.', 'castle walls'],
  ], [
    Q('Une corvée est…', ['un travail gratuit pour le seigneur', 'une fête', 'un impôt en argent'], 'Travail gratuit.'),
    Q('En échange de leur travail, les paysans sont…', ['protégés par le seigneur', 'payés en or', 'libres de partir'], 'Protection.'),
    TRI('Qui fait quoi ?', ['Seigneur', 'Paysan'], [['protège', 0], ['cultive la terre', 1], ['rend la justice', 0], ['fait les corvées', 1]], 'Des rôles différents.'),
    Q('Au Moyen Âge, la majorité de la population est…', ['paysanne', 'noble', 'marchande'], 'Environ 9 sur 10.'),
  ]),
  LVL('🤝', 'Les liens entre seigneurs', 'Vassaux et suzerains', [
    ['🤝', 'L’hommage', 'Un seigneur peut devenir le <b>vassal</b> d’un seigneur plus puissant, son <b>suzerain</b>, lors de la cérémonie de l’<b>hommage</b>.', 'Vassal → suzerain.', 'medieval ceremony'],
    ['🌍', 'Le fief', 'Le suzerain donne un <b>fief</b> (une terre) à son vassal. En échange, le vassal lui doit fidélité et aide militaire.', 'Fief contre fidélité.', 'medieval map'],
    ['👑', 'Le roi', 'Tout en haut se trouve le <b>roi</b>. C’est la <b>féodalité</b>.', 'Une pyramide de liens.', 'king crown'],
  ], [
    Q('Le suzerain donne à son vassal…', ['un fief', 'un château gratuit', 'une couronne'], 'Une terre.'),
    Q('La cérémonie qui unit vassal et suzerain s’appelle…', ['l’hommage', 'le baptême', 'le sacre'], 'L’hommage.'),
    Q('Le vassal doit à son suzerain…', ['fidélité et aide militaire', 'rien', 'de l’argent seulement'], 'Le service armé.'),
    PAIR('Relie chaque mot à sa définition.', [['fief', 'terre donnée au vassal'], ['vassal', 'seigneur qui doit fidélité'], ['suzerain', 'seigneur plus puissant']], 'La féodalité.'),
  ]),
], final: [
  Q('Le château fort sert à…', ['protéger', 'cultiver', 'prier'], 'Protection.'),
  Q('Les redevances sont…', ['une partie des récoltes donnée au seigneur', 'des fêtes', 'des armes'], 'Payées en nature.'),
  Q('Un vassal reçoit un…', ['fief', 'pharaon', 'aqueduc'], 'Une terre.'),
  Q('Au sommet de la société féodale se trouve…', ['le roi', 'le paysan', 'le chevalier'], 'Le roi.'),
  Q('La corvée est…', ['un travail gratuit', 'un impôt en argent', 'une récompense'], 'Gratuit.'),
  TRI('Seigneur ou paysan ?', ['Seigneur', 'Paysan'], [['vit au château', 0], ['vit au village', 1], ['combat à cheval', 0], ['laboure les champs', 1]], 'Deux mondes.'),
] },

{ id: 'continents', e: '🌍', t: 'Continents et océans', mat: 'Histoire-Géo', cl: '6e', levels: [
  LVL('🌍', 'Les continents', 'Les grandes terres', [
    ['🌍', 'Six continents', 'On compte souvent <b>6 continents</b> : l’Afrique, l’Amérique, l’Antarctique, l’Asie, l’Europe et l’Océanie.', 'A, A, A, A, E, O.', 'world map'],
    ['📏', 'Le plus grand', 'L’<b>Asie</b> est le plus grand continent et le plus peuplé (la Chine, l’Inde…).', 'Asie = le plus grand.', 'asia map'],
    ['🧊', 'L’Antarctique', 'L’<b>Antarctique</b>, au pôle Sud, est couvert de glace et n’a pas d’habitants permanents.', 'Le continent glacé.', 'antarctica ice'],
  ], [
    Q('Quel est le plus grand continent ?', ['l’Asie', 'l’Europe', 'l’Afrique'], 'L’Asie.'),
    Q('Sur quel continent est la France ?', ['l’Europe', 'l’Asie', 'l’Afrique'], 'L’Europe.'),
    Q('Quel continent est au pôle Sud ?', ['l’Antarctique', 'l’Arctique', 'l’Océanie'], 'L’Arctique est un océan glacé, pas un continent.'),
    PAIR('Relie chaque pays à son continent.', [['Brésil', 'Amérique'], ['Égypte', 'Afrique'], ['Australie', 'Océanie']], 'Les continents.'),
  ]),
  LVL('🌊', 'Les océans', 'Les grandes eaux', [
    ['🌊', 'Cinq océans', 'Les océans sont le <b>Pacifique</b>, l’<b>Atlantique</b>, l’<b>Indien</b>, l’<b>Arctique</b> et l’<b>Austral</b>.', 'Pacifique = le plus grand.', 'ocean waves'],
    ['💧', 'La planète bleue', 'Les océans couvrent environ <b>70 %</b> de la Terre : c’est pour ça qu’on l’appelle la planète bleue.', '70 % d’eau.', 'earth from space'],
    ['🇫🇷', 'Autour de la France', 'La France est bordée par l’océan <b>Atlantique</b>, la Manche, la mer du Nord et la mer <b>Méditerranée</b>.', 'Atlantique et Méditerranée.', 'french coast'],
  ], [
    Q('Quel est le plus grand océan ?', ['le Pacifique', 'l’Atlantique', 'l’Indien'], 'Le Pacifique.'),
    Q('Les océans couvrent environ … de la Terre.', ['70 %', '30 %', '10 %'], 'Planète bleue.'),
    Q('Quel océan borde la France à l’ouest ?', ['l’Atlantique', 'le Pacifique', 'l’Indien'], 'L’Atlantique.'),
    TRI('Continent ou océan ?', ['Continent', 'Océan'], [['Asie', 0], ['Pacifique', 1], ['Afrique', 0], ['Indien', 1]], 'Terre ou eau.'),
  ]),
  LVL('🧭', 'Se repérer', 'Équateur et points cardinaux', [
    ['🧭', 'Les points cardinaux', 'Nord, Sud, Est, Ouest. Sur une carte, le <b>nord</b> est en général en haut.', 'Le nord en haut.', 'compass'],
    ['🌐', 'L’équateur', 'L’<b>équateur</b> est une ligne imaginaire qui coupe la Terre en deux : l’hémisphère <b>Nord</b> et l’hémisphère <b>Sud</b>.', 'Deux hémisphères.', 'globe'],
    ['🔥', 'Les climats', 'Près de l’équateur, il fait chaud ; près des pôles, il fait froid.', 'Équateur chaud, pôles froids.', 'tropical beach'],
  ], [
    Q('Sur une carte, le nord est souvent…', ['en haut', 'en bas', 'à gauche'], 'En haut.'),
    Q('L’équateur sépare…', ['l’hémisphère Nord et l’hémisphère Sud', 'l’Europe et l’Asie', 'l’Est et l’Ouest'], 'Nord et Sud.'),
    Q('Près de l’équateur, le climat est plutôt…', ['chaud', 'glacé', 'tempéré froid'], 'Chaud.'),
    Q('La France est dans l’hémisphère…', ['Nord', 'Sud'], 'Au-dessus de l’équateur.'),
  ]),
], final: [
  Q('Combien d’océans compte-t-on ?', ['5', '3', '7'], 'Pacifique, Atlantique, Indien, Arctique, Austral.'),
  Q('Le continent le plus peuplé est…', ['l’Asie', 'l’Europe', 'l’Océanie'], 'L’Asie.'),
  Q('La mer au sud de la France est…', ['la Méditerranée', 'la mer du Nord', 'la Manche'], 'La Méditerranée.'),
  Q('L’Australie est en…', ['Océanie', 'Asie', 'Amérique'], 'Océanie.'),
  Q('L’équateur est…', ['une ligne imaginaire', 'un fleuve', 'une montagne'], 'Imaginaire.'),
  Q('L’Antarctique est…', ['couvert de glace', 'une forêt tropicale', 'un désert de sable'], 'Le continent glacé.'),
] },

// ═════════════ SVT ═════════════
{ id: 'classification', e: '🐾', t: 'Classer les êtres vivants', mat: 'SVT', cl: '6e', levels: [
  LVL('🐾', 'Vivant ou non ?', 'Les caractères du vivant', [
    ['🌱', 'Ce qui est vivant', 'Un être vivant <b>naît</b>, <b>grandit</b>, se <b>nourrit</b>, <b>respire</b>, se <b>reproduit</b> et <b>meurt</b>.', 'Naître, grandir, se reproduire.', 'growing plant'],
    ['🪨', 'Ce qui ne l’est pas', 'Un caillou ne se nourrit pas et ne se reproduit pas : il n’est pas vivant.', 'Pas de reproduction = pas vivant.', 'rocks'],
    ['🍄', 'Animaux, végétaux…', 'Le vivant comprend les animaux, les végétaux, les champignons et des êtres minuscules (bactéries).', 'Plusieurs grands groupes.', 'mushrooms forest'],
  ], [
    TRI('Vivant ou non vivant ?', ['Vivant', 'Non vivant'], [['un arbre', 0], ['un caillou', 1], ['un champignon', 0], ['l’eau', 1]], 'Se nourrit et se reproduit ?'),
    Q('Lequel est un caractère du vivant ?', ['se reproduire', 'être dur', 'être coloré'], 'Se reproduire.'),
    Q('Un champignon est…', ['un être vivant', 'un minéral', 'un objet'], 'Il se nourrit et se reproduit.'),
    Q('Une plante respire-t-elle ?', ['oui', 'non'], 'Tous les êtres vivants respirent.'),
  ]),
  LVL('🔎', 'Classer selon ce qu’on voit', 'Les attributs', [
    ['🔎', 'Observer', 'On classe les êtres vivants selon ce qu’ils <b>possèdent</b> (attributs) : des plumes, des poils, des écailles, 4 membres…', 'Ce qu’ils ont, pas ce qu’ils font.', 'magnifying glass'],
    ['🦅', 'Exemples', 'Plumes → <b>oiseaux</b>. Poils + mamelles → <b>mammifères</b>. Écailles + nageoires → <b>poissons</b>.', 'Plumes, poils, écailles.', 'bird feathers'],
    ['🚫', 'Pas selon le lieu', 'On ne classe pas selon l’endroit où ils vivent : la baleine vit dans l’eau mais c’est un <b>mammifère</b>.', 'La baleine a des mamelles.', 'whale'],
  ], [
    Q('La baleine est…', ['un mammifère', 'un poisson', 'un oiseau'], 'Elle allaite ses petits.'),
    Q('Les animaux à plumes sont…', ['les oiseaux', 'les poissons', 'les insectes'], 'Plumes = oiseaux.'),
    PAIR('Relie chaque attribut à son groupe.', [['poils et mamelles', 'mammifères'], ['plumes', 'oiseaux'], ['écailles et nageoires', 'poissons']], 'Classer selon les attributs.'),
    Q('Pour classer, on regarde…', ['ce que les êtres possèdent', 'où ils vivent', 'leur couleur préférée'], 'Les attributs.'),
  ]),
  LVL('📦', 'Les groupes emboîtés', 'Comme des boîtes', [
    ['📦', 'Des boîtes dans des boîtes', 'Les groupes s’emboîtent : tous les animaux avec un <b>squelette interne</b> (vertébrés) sont dans une grande boîte, et dedans il y a les mammifères, les oiseaux…', 'Boîtes emboîtées.', 'nested boxes'],
    ['🦴', 'Les vertébrés', 'Les <b>vertébrés</b> ont une colonne vertébrale : poissons, amphibiens, reptiles, oiseaux, mammifères.', 'Colonne vertébrale.', 'skeleton'],
    ['🐛', 'Les autres', 'Les insectes (6 pattes), les araignées (8 pattes) n’ont pas de squelette interne.', 'Insecte = 6 pattes.', 'ladybug'],
  ], [
    Q('Un insecte a…', ['6 pattes', '8 pattes', '4 pattes'], 'Six pattes.'),
    Q('Une araignée a…', ['8 pattes', '6 pattes', '10 pattes'], 'Ce n’est pas un insecte.'),
    Q('L’humain est…', ['un mammifère vertébré', 'un insecte', 'un reptile'], 'Poils, mamelles, squelette.'),
    TRI('Vertébré ou non ?', ['Vertébré', 'Sans colonne vertébrale'], [['chat', 0], ['fourmi', 1], ['grenouille', 0], ['escargot', 1]], 'Colonne vertébrale ?'),
  ]),
], final: [
  Q('Le dauphin est…', ['un mammifère', 'un poisson', 'un reptile'], 'Il allaite.'),
  Q('La chauve-souris est…', ['un mammifère', 'un oiseau', 'un insecte'], 'Poils et mamelles.'),
  Q('On classe les êtres vivants selon…', ['leurs attributs', 'leur taille', 'leur pays'], 'Ce qu’ils possèdent.'),
  Q('Un être vivant…', ['se reproduit', 'ne change jamais', 'ne se nourrit pas'], 'Il se reproduit.'),
  Q('Combien de pattes a un insecte ?', ['6', '8', '4'], 'Six.'),
  TRI('Quel groupe ?', ['Oiseau', 'Mammifère', 'Poisson'], [['pingouin', 0], ['vache', 1], ['requin', 2], ['autruche', 0]], 'Plumes, mamelles, nageoires.'),
] },

{ id: 'respiration', e: '🫁', t: 'La respiration', mat: 'SVT', cl: '5e', levels: [
  LVL('🫁', 'Le trajet de l’air', 'Des narines aux poumons', [
    ['👃', 'L’entrée de l’air', 'L’air entre par le nez ou la bouche, passe dans la <b>trachée</b>, puis dans les <b>bronches</b> jusqu’aux <b>poumons</b>.', 'Nez → trachée → bronches → poumons.', 'nose breathing'],
    ['🫁', 'Les poumons', 'Nous avons <b>deux poumons</b>, protégés par les côtes. Ils se gonflent quand on inspire.', 'Deux poumons.', 'lungs anatomy'],
    ['🎈', 'Inspirer, expirer', '<b>Inspirer</b> = faire entrer l’air. <b>Expirer</b> = le faire sortir.', 'Inspire / expire.', 'balloon'],
  ], [
    ORD('Remets le trajet de l’air dans l’ordre.', ['nez', 'trachée', 'bronches', 'poumons'], 'De l’extérieur vers l’intérieur.'),
    Q('Combien avons-nous de poumons ?', ['2', '1', '4'], 'Deux.'),
    Q('Faire entrer l’air, c’est…', ['inspirer', 'expirer', 'digérer'], 'Inspirer.'),
    Q('Qu’est-ce qui protège les poumons ?', ['les côtes', 'l’estomac', 'le crâne'], 'La cage thoracique.'),
  ]),
  LVL('🔄', 'Les échanges de gaz', 'Oxygène et CO₂', [
    ['🟢', 'L’oxygène', 'L’air inspiré contient du <b>dioxygène</b> (O₂). Dans les poumons, il passe dans le <b>sang</b>.', 'L’oxygène entre dans le sang.', 'fresh air forest'],
    ['🔴', 'Le CO₂', 'Le sang rejette du <b>dioxyde de carbone</b> (CO₂), un déchet, que nous expirons.', 'Le CO₂ sort.', 'breath fog'],
    ['🎈', 'Les alvéoles', 'Ces échanges se font dans des millions de petits sacs : les <b>alvéoles pulmonaires</b>.', 'Alvéoles = petits sacs.', 'grapes cluster'],
  ], [
    Q('Quel gaz passe de l’air au sang ?', ['le dioxygène', 'le dioxyde de carbone', 'l’azote seulement'], 'O₂.'),
    Q('Quel déchet est rejeté quand on expire ?', ['le dioxyde de carbone', 'le dioxygène', 'l’eau salée'], 'CO₂.'),
    Q('Les échanges se font dans…', ['les alvéoles', 'la trachée', 'le nez'], 'Les alvéoles pulmonaires.'),
    TRI('Air inspiré ou air expiré ?', ['Plus riche en O₂', 'Plus riche en CO₂'], [['air inspiré', 0], ['air expiré', 1]], 'On garde l’oxygène, on rejette le CO₂.'),
  ]),
  LVL('🏃', 'Respiration et effort', 'Protéger ses poumons', [
    ['🏃', 'Pendant l’effort', 'Quand on court, les muscles ont besoin de plus d’oxygène : on respire <b>plus vite</b> et le cœur bat plus vite.', 'Effort = respiration rapide.', 'kid running'],
    ['🚭', 'Le tabac', 'La fumée du tabac abîme les poumons et les alvéoles. Elle provoque des maladies graves.', 'Le tabac abîme les poumons.', 'no smoking sign'],
    ['🌳', 'Bien respirer', 'Faire du sport, aérer sa chambre et éviter les fumées aide à garder des poumons en bonne santé.', 'Sport et air frais.', 'park sport'],
  ], [
    Q('Pendant un effort, la respiration…', ['accélère', 'ralentit', 's’arrête'], 'Les muscles demandent plus d’O₂.'),
    Q('Pourquoi respire-t-on plus vite en courant ?', ['les muscles ont besoin de plus d’oxygène', 'il fait froid', 'on a faim'], 'Besoin d’O₂.'),
    Q('La fumée de tabac…', ['abîme les poumons', 'protège les poumons', 'n’a aucun effet'], 'Elle est dangereuse.'),
    Q('Pour garder des poumons en forme, il faut…', ['faire du sport et éviter les fumées', 'ne jamais bouger', 'respirer de la fumée'], 'Sport et air sain.'),
  ]),
], final: [
  Q('L’air passe des bronches aux…', ['poumons', 'intestins', 'reins'], 'Les poumons.'),
  Q('L’oxygène passe dans…', ['le sang', 'l’estomac', 'les os'], 'Le sang le transporte.'),
  Q('Expirer sert à rejeter…', ['le dioxyde de carbone', 'le dioxygène', 'la nourriture'], 'Le CO₂.'),
  Q('Les alvéoles sont dans…', ['les poumons', 'le cœur', 'le cerveau'], 'Les poumons.'),
  Q('Après un sprint, le rythme respiratoire est…', ['plus rapide', 'plus lent', 'identique'], 'Plus rapide.'),
  Q('La trachée relie…', ['la gorge aux bronches', 'le cœur aux poumons', 'l’estomac à l’intestin'], 'Le tuyau de l’air.'),
] },

// ═════════════ PHYSIQUE-CHIMIE ═════════════
{ id: 'melanges', e: '🧪', t: 'Les mélanges', mat: 'Physique-Chimie', cl: '5e', levels: [
  LVL('🧪', 'Homogène ou hétérogène', 'Ce qu’on voit', [
    ['🥛', 'Homogène', 'Un mélange <b>homogène</b> : on ne distingue <b>pas</b> ses constituants à l’œil nu (eau sucrée, sirop).', 'On ne voit qu’une seule chose.', 'glass of syrup'],
    ['🥗', 'Hétérogène', 'Un mélange <b>hétérogène</b> : on <b>voit</b> plusieurs constituants (eau + sable, huile + eau).', 'On voit plusieurs choses.', 'oil and water'],
    ['🔍', 'Observer', 'Pour savoir, on regarde bien le mélange, parfois après l’avoir laissé reposer.', 'Regarder et attendre.', 'magnifying glass'],
  ], [
    Q('L’eau salée est un mélange…', ['homogène', 'hétérogène'], 'On ne voit plus le sel.'),
    Q('L’eau boueuse est un mélange…', ['hétérogène', 'homogène'], 'On voit la terre.'),
    TRI('Homogène ou hétérogène ?', ['Homogène', 'Hétérogène'], [['sirop de menthe', 0], ['eau + huile', 1], ['eau sucrée', 0], ['eau + sable', 1]], 'Voit-on plusieurs choses ?'),
    Q('Dans un mélange homogène, on voit…', ['une seule phase', 'plusieurs couches', 'des grains'], 'Une seule phase.'),
  ]),
  LVL('🧂', 'La dissolution', 'Faire disparaître… en apparence', [
    ['🧂', 'Dissoudre', 'Le sel se <b>dissout</b> dans l’eau : il ne disparaît pas, il est toujours là ! L’eau a d’ailleurs un goût salé.', 'Dissous ≠ disparu.', 'salt water'],
    ['🔤', 'Le vocabulaire', 'Le sel est le <b>soluté</b>, l’eau est le <b>solvant</b>, le mélange est la <b>solution</b>.', 'Soluté + solvant = solution.', 'chemistry beaker'],
    ['⚖️', 'La masse se conserve', '200 g d’eau + 10 g de sel = <b>210 g</b> d’eau salée. Rien ne se perd !', 'Les masses s’additionnent.', 'kitchen scale'],
  ], [
    Q('Dans l’eau sucrée, le sucre est…', ['le soluté', 'le solvant', 'la solution'], 'Il est dissous.'),
    Q('500 g d’eau + 20 g de sucre dissous = ?', ['520 g', '500 g', '480 g'], 'La masse se conserve.'),
    Q('Quand le sel se dissout, il…', ['est toujours là', 'disparaît vraiment', 'se transforme en eau'], 'On le goûte encore.'),
    Q('Une solution saturée, c’est quand…', ['on ne peut plus dissoudre de soluté', 'il n’y a pas d’eau', 'l’eau bout'], 'Il en reste au fond.'),
  ]),
  LVL('🔧', 'Séparer un mélange', 'Les techniques', [
    ['⏳', 'La décantation', 'On laisse <b>reposer</b> : les particules lourdes tombent au fond.', 'Laisser reposer.', 'muddy water glass'],
    ['☕', 'La filtration', 'On fait passer le mélange dans un <b>filtre</b> : les particules restent, le liquide passe (filtrat).', 'Comme un filtre à café.', 'coffee filter'],
    ['🔥', 'L’évaporation', 'Pour récupérer le sel dissous, on fait <b>évaporer</b> l’eau : le sel reste. C’est ce qu’on fait dans les marais salants.', 'Marais salants.', 'salt marsh'],
  ], [
    Q('Pour séparer l’eau et le sable, on peut…', ['filtrer', 'agiter', 'ajouter du sel'], 'Le filtre retient le sable.'),
    Q('Comment récupérer le sel dissous dans l’eau ?', ['par évaporation', 'par filtration', 'par décantation'], 'Le filtre ne retient pas le sel dissous.'),
    PAIR('Relie chaque technique à son principe.', [['décantation', 'laisser reposer'], ['filtration', 'passer dans un filtre'], ['évaporation', 'chauffer pour enlever l’eau']], 'Trois techniques.'),
    Q('Le liquide qui sort du filtre s’appelle…', ['le filtrat', 'le soluté', 'le dépôt'], 'Le filtrat.'),
  ]),
], final: [
  Q('Le jus d’orange avec pulpe est un mélange…', ['hétérogène', 'homogène'], 'On voit la pulpe.'),
  Q('Dans l’eau salée, l’eau est…', ['le solvant', 'le soluté', 'le filtrat'], 'Elle dissout.'),
  Q('300 g d’eau + 15 g de sel = ?', ['315 g', '300 g', '285 g'], 'Conservation de la masse.'),
  Q('La filtration retient…', ['les particules non dissoutes', 'le sel dissous', 'le sucre dissous'], 'Pas ce qui est dissous.'),
  Q('Les marais salants utilisent…', ['l’évaporation', 'la filtration', 'la congélation'], 'Le soleil évapore l’eau.'),
  ORD('Pour obtenir de l’eau claire puis du sel, dans l’ordre :', ['décanter', 'filtrer', 'évaporer'], 'Du plus gros au plus fin.'),
] },

{ id: 'electricite', e: '💡', t: 'Les circuits électriques', mat: 'Physique-Chimie', cl: '5e', levels: [
  LVL('💡', 'Le circuit simple', 'Une boucle fermée', [
    ['🔋', 'Les éléments', 'Un circuit simple : un <b>générateur</b> (pile), une <b>lampe</b>, des <b>fils</b> et un <b>interrupteur</b>.', 'Pile + lampe + fils.', 'battery bulb'],
    ['🔁', 'Une boucle fermée', 'Le courant ne circule que si le circuit est une <b>boucle fermée</b>. Interrupteur ouvert → la lampe s’éteint.', 'Fermé = ça marche.', 'light switch'],
    ['➕', 'Le sens du courant', 'Par convention, le courant va de la borne <b>+</b> vers la borne <b>−</b> du générateur, à l’extérieur.', 'De + vers −.', 'arrow direction'],
  ], [
    Q('Pour que la lampe brille, le circuit doit être…', ['fermé', 'ouvert', 'coupé'], 'Une boucle fermée.'),
    Q('Quel élément fournit le courant ?', ['la pile', 'la lampe', 'l’interrupteur'], 'Le générateur.'),
    Q('Interrupteur ouvert → la lampe est…', ['éteinte', 'allumée'], 'Le circuit est ouvert.'),
    Q('Le courant sort de la pile par la borne…', ['+', '−'], 'De + vers −.'),
  ]),
  LVL('⚡', 'Conducteurs et isolants', 'Le courant passe ou pas', [
    ['🔩', 'Les conducteurs', 'Les <b>métaux</b> (cuivre, fer, aluminium) laissent passer le courant : ce sont des <b>conducteurs</b>.', 'Métaux = conducteurs.', 'copper wire'],
    ['🧤', 'Les isolants', 'Le plastique, le bois, le verre, le caoutchouc ne laissent pas passer le courant : ce sont des <b>isolants</b>.', 'Plastique = isolant.', 'rubber gloves'],
    ['🔌', 'Les câbles', 'Un câble électrique : du <b>cuivre</b> à l’intérieur (conducteur), du <b>plastique</b> autour (isolant) pour nous protéger.', 'Cuivre dedans, plastique dehors.', 'electric cable'],
  ], [
    TRI('Conducteur ou isolant ?', ['Conducteur', 'Isolant'], [['clé en fer', 0], ['règle en plastique', 1], ['fil de cuivre', 0], ['crayon en bois', 1]], 'Les métaux conduisent.'),
    Q('Pourquoi les câbles sont-ils entourés de plastique ?', ['pour nous protéger', 'pour la couleur', 'pour conduire mieux'], 'Le plastique isole.'),
    Q('Le cuivre est…', ['un conducteur', 'un isolant'], 'C’est un métal.'),
    Q('Le verre est…', ['un isolant', 'un conducteur'], 'Il ne laisse pas passer le courant.'),
  ]),
  LVL('🔀', 'Série ou dérivation', 'Brancher plusieurs lampes', [
    ['➡️', 'En série', 'En <b>série</b>, les lampes sont à la suite sur <b>une seule boucle</b>. Si une lampe grille, <b>toutes s’éteignent</b>.', 'Une boucle : tout s’éteint.', 'christmas lights'],
    ['🔀', 'En dérivation', 'En <b>dérivation</b>, chaque lampe a <b>sa propre boucle</b>. Si une grille, les autres restent allumées. C’est le cas dans la maison.', 'Plusieurs boucles.', 'house lights'],
    ['⚠️', 'Le court-circuit', 'Si le courant passe par un fil sans rien rencontrer, c’est un <b>court-circuit</b> : danger, ça chauffe !', 'Danger.', 'warning electricity'],
  ], [
    Q('Dans un circuit en série, si une lampe grille…', ['toutes s’éteignent', 'les autres brillent plus', 'rien ne change'], 'La boucle est coupée.'),
    Q('Les lampes d’une maison sont branchées…', ['en dérivation', 'en série'], 'Chaque lampe est indépendante.'),
    Q('Un court-circuit est…', ['dangereux', 'utile pour économiser', 'sans effet'], 'Le fil chauffe.'),
    PAIR('Relie chaque montage à sa propriété.', [['série', 'une seule boucle'], ['dérivation', 'plusieurs boucles'], ['court-circuit', 'danger']], 'Les montages.'),
  ]),
], final: [
  Q('Un circuit ouvert…', ['ne laisse pas passer le courant', 'fait briller la lampe', 'chauffe toujours'], 'La boucle est coupée.'),
  Q('Lequel est un isolant ?', ['le caoutchouc', 'l’aluminium', 'le fer'], 'Le caoutchouc.'),
  Q('En dérivation, si une lampe grille, les autres…', ['restent allumées', 's’éteignent'], 'Boucles indépendantes.'),
  Q('Le générateur du circuit est…', ['la pile', 'la lampe', 'le fil'], 'Il fournit l’énergie.'),
  Q('Les guirlandes anciennes en série…', ['s’éteignent toutes si une ampoule grille', 'ne s’éteignent jamais'], 'Une seule boucle.'),
  Q('À la maison, il ne faut jamais…', ['toucher une prise avec les mains mouillées', 'éteindre la lumière', 'utiliser un interrupteur'], 'L’eau conduit le courant : danger.'),
] },

// ═════════════ EMC ═════════════
{ id: 'droitsenfant', e: '🧒', t: 'Les droits de l’enfant', mat: 'EMC', cl: '6e', levels: [
  LVL('📜', 'La Convention', 'Un texte pour tous les enfants', [
    ['📜', 'Un texte mondial', 'En <b>1989</b>, l’ONU adopte la <b>Convention internationale des droits de l’enfant</b>. Presque tous les pays l’ont signée.', '1989.', 'united nations'],
    ['🧒', 'Qui est un enfant ?', 'Pour la Convention, un enfant est une personne de <b>moins de 18 ans</b>.', 'Moins de 18 ans.', 'children group'],
    ['🎂', 'Le 20 novembre', 'Le <b>20 novembre</b> est la journée internationale des droits de l’enfant.', '20 novembre.', 'birthday calendar'],
  ], [
    Q('La Convention des droits de l’enfant date de…', ['1989', '1789', '2020'], '1989.'),
    Q('Pour la Convention, un enfant a moins de…', ['18 ans', '12 ans', '25 ans'], '18 ans.'),
    Q('Quelle organisation a adopté la Convention ?', ['l’ONU', 'l’école', 'la mairie'], 'L’ONU.'),
    Q('La journée des droits de l’enfant est le…', ['20 novembre', '14 juillet', '1er mai'], '20 novembre.'),
  ]),
  LVL('🛡️', 'Les grands droits', 'Être protégé, grandir', [
    ['🏫', 'Aller à l’école', 'Tout enfant a le droit d’aller à l’<b>école</b> et d’apprendre.', 'Le droit à l’éducation.', 'school kids'],
    ['🏥', 'Être soigné et protégé', 'Droit d’être <b>soigné</b>, d’être <b>nourri</b>, d’être <b>protégé</b> contre la violence et le travail des enfants.', 'Santé et protection.', 'doctor child'],
    ['🎈', 'Jouer et s’exprimer', 'Droit de <b>jouer</b>, d’avoir des loisirs, d’avoir un nom et une nationalité, et de donner son <b>avis</b>.', 'Jouer et être écouté.', 'kids playing park'],
  ], [
    TRI('Droit de l’enfant ou non ?', ['C’est un droit', 'Ce n’en est pas un'], [['aller à l’école', 0], ['travailler à l’usine à 10 ans', 1], ['être soigné', 0], ['être maltraité', 1]], 'La Convention protège l’enfant.'),
    Q('Le droit de jouer fait-il partie des droits de l’enfant ?', ['oui', 'non'], 'Le droit aux loisirs.'),
    Q('Un enfant a le droit…', ['d’avoir un nom et une nationalité', 'de ne jamais aller à l’école', 'de conduire'], 'Une identité.'),
    Q('Le travail des enfants est…', ['interdit par la Convention', 'conseillé', 'obligatoire'], 'Ils doivent être protégés.'),
  ]),
  LVL('☎️', 'Être aidé', 'Droits et devoirs', [
    ['☎️', 'Le 119', 'Un enfant en danger, ou qui connaît un enfant en danger, peut appeler le <b>119</b> : c’est gratuit, 24 h sur 24.', '119 : Allô enfance en danger.', 'phone help'],
    ['🤝', 'Des devoirs aussi', 'Avoir des droits, c’est aussi <b>respecter ceux des autres</b> : respecter ses camarades, les règles de l’école.', 'Droits + respect.', 'friends respect'],
    ['🗣️', 'Les adultes de confiance', 'On peut aussi parler à ses parents, à un professeur, à l’infirmière scolaire ou au CPE.', 'Parler à un adulte.', 'teacher talking'],
  ], [
    Q('Quel numéro appeler pour un enfant en danger ?', ['119', '18', '112 seulement'], 'Le 119, gratuit.'),
    Q('Le 119 est disponible…', ['24 h sur 24', 'le matin seulement', 'le week-end seulement'], 'Tout le temps.'),
    Q('Avoir des droits veut dire aussi…', ['respecter les droits des autres', 'faire ce qu’on veut', 'ne plus obéir'], 'Droits et devoirs.'),
    Q('À l’école, à qui peut-on parler d’un problème ?', ['un professeur ou le CPE', 'personne', 'seulement un camarade'], 'Des adultes de confiance.'),
  ]),
], final: [
  Q('Combien de temps le 119 est-il ouvert ?', ['24 h sur 24', '8 h par jour', 'le lundi'], 'Toujours.'),
  Q('La Convention concerne les personnes de moins de…', ['18 ans', '10 ans', '16 ans'], '18 ans.'),
  Q('Lequel est un droit de l’enfant ?', ['être éduqué', 'travailler la nuit', 'ne pas avoir de nom'], 'L’éducation.'),
  Q('La Convention a été adoptée par…', ['l’ONU', 'une seule école', 'les enfants'], 'L’ONU, en 1989.'),
  Q('Respecter les autres est…', ['un devoir', 'un droit seulement', 'interdit'], 'Droits et devoirs vont ensemble.'),
  Q('Le droit aux loisirs, c’est le droit de…', ['jouer', 'travailler', 'voter'], 'Jouer.'),
] },
])(BIBH))
