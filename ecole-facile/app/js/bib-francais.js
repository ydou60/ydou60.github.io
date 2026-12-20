// Izi School : bibliothèque, partie 2 — Français (6e et 5e)
BIB_RAW.push(...(({ Q, TRI, PAIR, ORD, LVL }) => [
{ id: 'futur', e: '🚀', t: 'Le futur simple', mat: 'Français', cl: '6e', levels: [
  LVL('🚀', 'À quoi il sert', 'Parler de demain', [
    ['🚀', 'Ce qui va arriver', 'Le <b>futur simple</b> sert à dire ce qui <b>se passera plus tard</b> : « Demain, je <b>partirai</b> en vacances. »', 'Demain, plus tard, l’an prochain → futur.', 'rocket launch'],
    ['🔮', 'Des projets et des prévisions', 'On l’utilise pour les projets (« Je <b>serai</b> pilote ») et les prévisions (« Il <b>pleuvra</b> ce soir »).', 'Projet ou prévision.', 'weather forecast'],
    ['🧭', 'Les mots qui l’annoncent', 'Demain, bientôt, plus tard, la semaine prochaine, dans dix ans…', 'Ces mots appellent le futur.', 'calendar future'],
  ], [
    Q('« Demain, nous irons à la plage. » Le verbe est au…', ['futur', 'présent', 'passé'], 'Demain → futur.'),
    Q('Quel mot annonce le futur ?', ['bientôt', 'hier', 'autrefois'], 'Bientôt = plus tard.'),
    TRI('Passé ou futur ?', ['Passé', 'Futur'], [['hier', 0], ['demain', 1], ['l’an dernier', 0], ['dans dix ans', 1]], 'Les mots de temps aident à choisir.'),
    Q('« Il neigera cette nuit. » C’est…', ['une prévision', 'une habitude passée', 'un ordre'], 'On prévoit ce qui va arriver.'),
  ]),
  LVL('✍️', 'Les terminaisons', 'Infinitif + terminaison', [
    ['✍️', 'La recette', 'On garde l’<b>infinitif</b> et on ajoute : <b>-ai, -as, -a, -ons, -ez, -ont</b>. Je chanter<b>ai</b>, tu finir<b>as</b>, ils parler<b>ont</b>.', 'Infinitif + AI, AS, A, ONS, EZ, ONT.', 'recipe book'],
    ['🔤', 'On entend le r', 'Au futur, on entend toujours le son <b>r</b> avant la terminaison : je mange<b>r</b>ai, nous fini<b>r</b>ons.', 'Toujours un r.', 'speaking kid'],
    ['✂️', 'Les verbes en -re', 'Pour les verbes en <b>-re</b>, on enlève le e : prendre → je prend<b>rai</b>, dire → je di<b>rai</b>.', 'Prendre → prendrai.', 'scissors paper'],
  ], [
    Q('Je (manger) une pizza. Au futur :', ['je mangerai', 'je mangeras', 'je mangeai'], 'Infinitif + ai.'),
    Q('Ils (finir) tôt. Au futur :', ['ils finiront', 'ils finirent', 'ils finissent'], 'Ils → -ont.'),
    Q('Tu (prendre) le bus. Au futur :', ['tu prendras', 'tu prenderas', 'tu prends'], 'On enlève le e de prendre.'),
    PAIR('Relie chaque pronom à sa terminaison du futur.', [['nous', '-ons'], ['vous', '-ez'], ['il', '-a']], 'AI, AS, A, ONS, EZ, ONT.'),
  ]),
  LVL('⭐', 'Les verbes irréguliers', 'À apprendre par cœur', [
    ['⭐', 'Être et avoir', 'Être → je <b>serai</b>. Avoir → j’<b>aurai</b>.', 'Serai, aurai.', 'star trophy'],
    ['🚶', 'Aller, faire, venir', 'Aller → j’<b>irai</b>. Faire → je <b>ferai</b>. Venir → je <b>viendrai</b>.', 'Irai, ferai, viendrai.', 'kid walking'],
    ['👀', 'Voir, pouvoir, vouloir', 'Voir → je <b>verrai</b> (deux r). Pouvoir → je <b>pourrai</b> (deux r). Vouloir → je <b>voudrai</b>.', 'Verrai, pourrai : deux r.', 'binoculars'],
  ], [
    Q('Nous (être) en vacances. Au futur :', ['nous serons', 'nous êterons', 'nous sommes'], 'Être → ser-.'),
    Q('J’(aller) au cinéma. Au futur :', ['j’irai', 'j’allerai', 'j’allai'], 'Aller → ir-.'),
    Q('Vous (pouvoir) venir. Au futur :', ['vous pourrez', 'vous pouvrez', 'vous pourez'], 'Pouvoir → pourr- (deux r).'),
    PAIR('Relie chaque verbe à son futur avec « je ».', [['faire', 'je ferai'], ['avoir', 'j’aurai'], ['voir', 'je verrai']], 'Ferai, aurai, verrai.'),
  ]),
], final: [
  Q('Elle (chanter) demain. Au futur :', ['elle chantera', 'elle chantra', 'elle chantait'], 'Infinitif + a.'),
  Q('Ils (faire) du vélo. Au futur :', ['ils feront', 'ils fairont', 'ils font'], 'Faire → fer-.'),
  Q('Tu (venir) avec moi. Au futur :', ['tu viendras', 'tu veniras', 'tu viens'], 'Venir → viendr-.'),
  Q('Le futur sert à parler…', ['de ce qui arrivera', 'de ce qui est arrivé', 'd’une habitude passée'], 'Plus tard.'),
  TRI('Présent ou futur ?', ['Présent', 'Futur'], [['je chante', 0], ['je chanterai', 1], ['nous lisons', 0], ['nous lirons', 1]], 'Le r avant la terminaison = futur.'),
  Q('Je (voir) mes cousins. Au futur :', ['je verrai', 'je voirai', 'je verai'], 'Voir → verr-.'),
] },

{ id: 'accordgn', e: '🧩', t: 'Les accords dans le groupe nominal', mat: 'Français', cl: '6e', levels: [
  LVL('🧩', 'Le groupe nominal', 'Nom + déterminant + adjectif', [
    ['🧩', 'C’est quoi ?', 'Le <b>groupe nominal</b> (GN) est un nom avec les mots qui l’accompagnent : « <b>un petit chat noir</b> ».', 'Le nom est le chef du groupe.', 'black cat'],
    ['👑', 'Le nom commande', 'Le <b>nom</b> donne son <b>genre</b> (masculin/féminin) et son <b>nombre</b> (singulier/pluriel) aux autres mots du groupe.', 'Le nom décide.', 'king crown'],
    ['🔎', 'Trouver le nom', 'Pour accorder, on cherche d’abord le nom, puis on regarde s’il est au féminin et au pluriel.', 'D’abord le nom.', 'magnifying glass'],
  ], [
    Q('Dans « une belle maison », quel mot commande l’accord ?', ['maison', 'belle', 'une'], 'Le nom commande.'),
    Q('« Des chiens » : le nom est…', ['masculin pluriel', 'féminin singulier', 'masculin singulier'], 'Chien est masculin, des = pluriel.'),
    TRI('Masculin ou féminin ?', ['Masculin', 'Féminin'], [['un arbre', 0], ['une fleur', 1], ['le soleil', 0], ['la lune', 1]], 'Le déterminant aide : un/le, une/la.'),
    Q('Combien de mots dans le GN « mes deux grands frères » s’accordent au pluriel ?', ['3 : mes, grands, frères', '1 : frères', '2 : mes, frères'], 'Deux ne prend jamais de s.'),
  ]),
  LVL('🎨', 'Accorder l’adjectif', 'Féminin et pluriel', [
    ['👧', 'Le féminin', 'En général, on ajoute un <b>-e</b> : grand → grand<b>e</b>. Attention : beau → <b>belle</b>, blanc → <b>blanche</b>, heureux → <b>heureuse</b>.', 'Souvent + e, mais pas toujours.', 'girl smiling'],
    ['👥', 'Le pluriel', 'En général, on ajoute un <b>-s</b> : petit → petit<b>s</b>. Les adjectifs en -eau prennent un <b>x</b> : beaux, nouveaux.', 'Souvent + s.', 'group of friends'],
    ['🎯', 'Les deux à la fois', 'Une robe verte, des robes vert<b>es</b> : féminin <b>et</b> pluriel → <b>-es</b>.', 'Féminin pluriel = -es.', 'green dresses'],
  ], [
    Q('Des fleurs (joli). Accorde :', ['jolies', 'jolis', 'joli'], 'Féminin pluriel : -es.'),
    Q('Une maison (blanc). Accorde :', ['blanche', 'blance', 'blanc'], 'Blanc → blanche.'),
    Q('Des (beau) jardins. Accorde :', ['beaux', 'beaus', 'belles'], '-eau → -eaux au pluriel.'),
    Q('Une fille (heureux). Accorde :', ['heureuse', 'heureuxe', 'heureux'], '-eux → -euse.'),
  ]),
  LVL('🎯', 'Les pièges', 'Ne pas se faire avoir', [
    ['🔢', 'Les nombres', 'Les nombres comme <b>deux, trois, dix</b> sont invariables : « trois chats », jamais « troiss ».', 'Deux, trois : pas de s.', 'numbers'],
    ['🧭', 'L’adjectif loin du nom', 'Même placé loin, l’adjectif s’accorde avec son nom : « des pommes rouges et très sucré<b>es</b> ».', 'Remonte jusqu’au nom.', 'red apples'],
    ['🎨', 'Les couleurs « fruits »', 'Les couleurs qui viennent d’un nom (orange, marron) ne s’accordent pas : des pulls <b>marron</b>.', 'Orange, marron : invariables.', 'orange sweaters'],
  ], [
    Q('Quelle écriture est correcte ?', ['des chaussures marron', 'des chaussures marrons', 'des chaussures marronnes'], 'Marron vient d’un nom : invariable.'),
    Q('« Des histoires longues et (passionnant) ». Accorde :', ['passionnantes', 'passionnants', 'passionnant'], 'Il se rapporte à « histoires » : féminin pluriel.'),
    Q('Quelle écriture est correcte ?', ['quatre chiens', 'quatres chiens', 'quatre chien'], 'Quatre est invariable, chiens au pluriel.'),
    TRI('Bien accordé ou mal accordé ?', ['Correct', 'Faux'], [['des voitures rapides', 0], ['une jupe vert', 1], ['de beaux oiseaux', 0], ['des amies gentils', 1]], 'Vérifie le genre et le nombre du nom.'),
  ]),
], final: [
  Q('Des chansons (gai). Accorde :', ['gaies', 'gais', 'gaie'], 'Féminin pluriel.'),
  Q('Un (beau) vélo / une (beau) robe :', ['beau / belle', 'beau / beaue', 'bel / belle'], 'Beau → belle au féminin.'),
  Q('Dans un groupe nominal, qui commande l’accord ?', ['le nom', 'l’adjectif', 'le verbe'], 'Le nom.'),
  Q('Des yeux (bleu). Accorde :', ['bleus', 'bleues', 'bleu'], 'Yeux est masculin pluriel.'),
  Q('Quelle écriture est correcte ?', ['des tee-shirts orange', 'des tee-shirts oranges', 'des tee-shirt orange'], 'Orange : invariable.'),
  Q('Des (nouveau) élèves. Accorde :', ['nouveaux', 'nouveaus', 'nouvelles'], '-eau → -eaux.'),
] },

{ id: 'accordsv', e: '🤝', t: 'L’accord sujet-verbe', mat: 'Français', cl: '6e', levels: [
  LVL('🔎', 'Trouver le sujet', 'Qui fait l’action ?', [
    ['🔎', 'La question magique', 'Pour trouver le <b>sujet</b>, on pose la question « <b>Qui est-ce qui</b> + verbe ? ». « Le chat dort » → Qui est-ce qui dort ? <b>Le chat</b>.', 'Qui est-ce qui… ?', 'sleeping cat'],
    ['🧱', 'L’encadrement', 'On peut encadrer le sujet par « <b>C’est … qui</b> » : « C’est le chat qui dort. »', 'C’est … qui.', 'picture frame'],
    ['👤', 'Le sujet peut être un pronom', 'Je, tu, il, elle, nous, vous, ils, elles, on peuvent être sujets : « <b>Nous</b> chantons. »', 'Les pronoms aussi.', 'kids singing'],
  ], [
    Q('« Les oiseaux chantent. » Quel est le sujet ?', ['Les oiseaux', 'chantent', 'Les'], 'Qui est-ce qui chante ? Les oiseaux.'),
    Q('« Demain, mon frère partira. » Quel est le sujet ?', ['mon frère', 'Demain', 'partira'], 'C’est mon frère qui partira.'),
    Q('« Vous jouez bien. » Quel est le sujet ?', ['Vous', 'jouez', 'bien'], 'Un pronom peut être sujet.'),
    Q('Quelle question permet de trouver le sujet ?', ['Qui est-ce qui… ?', 'Où… ?', 'Quand… ?'], 'Qui est-ce qui + verbe.'),
  ]),
  LVL('🤝', 'Accorder le verbe', 'Le verbe suit son sujet', [
    ['🤝', 'La règle', 'Le verbe s’accorde avec son sujet : sujet au singulier → verbe au singulier ; sujet au pluriel → verbe au pluriel.', 'Le verbe suit son sujet.', 'handshake'],
    ['🔁', 'Remplacer par un pronom', 'Pour accorder, remplace le sujet par il, elle, ils ou elles : « Les enfants (jouer) » → <b>ils</b> jouent.', 'Les enfants = ils.', 'children playing'],
    ['➕', 'Deux sujets', 'Deux sujets au singulier font un pluriel : « Léa et Tom <b>jouent</b>. » (= ils).', 'Léa + Tom = ils.', 'two friends'],
  ], [
    Q('Les filles (danser). Quelle forme ?', ['dansent', 'danse', 'dansez'], 'Les filles = elles → -ent.'),
    Q('Mon père et ma mère (travailler). Quelle forme ?', ['travaillent', 'travaille', 'travailles'], 'Deux sujets = ils.'),
    Q('Le chien de mes voisins (aboyer). Quelle forme ?', ['aboie', 'aboient', 'aboies'], 'Le sujet est « le chien » (singulier).'),
    PAIR('Relie chaque sujet à son verbe.', [['Le bébé', 'pleure'], ['Les bébés', 'pleurent'], ['Toi et moi', 'pleurons']], 'Toi et moi = nous.'),
  ]),
  LVL('🎯', 'Les pièges', 'Sujet loin, sujet inversé', [
    ['↔️', 'Le sujet est loin', '« Les élèves de la classe de 6e B <b>sortent</b>. » Le sujet est « les élèves », pas « la classe ».', 'Cherche le vrai chef.', 'students leaving school'],
    ['🔄', 'Le sujet après le verbe', '« Dans la forêt vivent des loups. » Qui est-ce qui vit ? <b>Des loups</b> → vivent.', 'Le sujet peut être derrière.', 'wolves forest'],
    ['🧲', 'Les pronoms « les, leur »', '« Je les <b>regarde</b>. » « Les » n’est pas le sujet : le sujet est « je ».', 'Les, leur devant le verbe ne sont pas sujets.', 'looking binoculars'],
  ], [
    Q('« Le bruit des voitures (gêner) les voisins. » Quelle forme ?', ['gêne', 'gênent', 'gênes'], 'Le sujet est « le bruit ».'),
    Q('« Sur la branche (chanter) deux oiseaux. » Quelle forme ?', ['chantent', 'chante', 'chantes'], 'Sujet inversé : deux oiseaux.'),
    Q('« Tu les (appeler). » Quelle forme ?', ['appelles', 'appellent', 'appelle'], 'Le sujet est « tu ».'),
    Q('« Les jouets de mon frère (traîner) partout. » Quelle forme ?', ['traînent', 'traîne', 'traînes'], 'Le sujet est « les jouets ».'),
  ]),
], final: [
  Q('« Les nuages (cacher) le soleil. » Quelle forme ?', ['cachent', 'cache', 'caches'], 'Les nuages = ils.'),
  Q('« Paul et toi (venir). » Quelle forme ?', ['venez', 'viennent', 'vient'], 'Paul et toi = vous.'),
  Q('« Au fond du jardin pousse un arbre. » Quel est le sujet ?', ['un arbre', 'le jardin', 'pousse'], 'Qui est-ce qui pousse ?'),
  Q('« La mère des chatons (dormir). » Quelle forme ?', ['dort', 'dorment', 'dors'], 'Le sujet est « la mère ».'),
  Q('« Je leur (parler). » Quelle forme ?', ['parle', 'parlent', 'parles'], 'Le sujet est « je ».'),
  Q('Pour trouver le sujet, on dit…', ['C’est … qui', 'C’est … que', 'Il y a …'], 'L’encadrement « c’est … qui ».'),
] },

{ id: 'homophones', e: '🎧', t: 'Les homophones (a/à, et/est, son/sont)', mat: 'Français', cl: '6e', levels: [
  LVL('🅰️', 'a ou à', 'Le verbe ou la préposition', [
    ['🅰️', '« a » sans accent', '<b>a</b> est le verbe avoir. On peut le remplacer par <b>avait</b> : « Il <b>a</b> un chat » → « Il avait un chat ».', 'a = avait.', 'boy with cat'],
    ['➡️', '« à » avec accent', '<b>à</b> est une préposition : « Je vais <b>à</b> l’école. » On ne peut pas dire « je vais avait l’école ».', 'Si « avait » ne marche pas → à.', 'school building'],
    ['🧪', 'Le test', 'Remplace toujours par « avait ». Si la phrase a du sens, c’est <b>a</b>. Sinon, c’est <b>à</b>.', 'Teste avec « avait ».', 'test tube'],
  ], [
    Q('Elle … faim.', ['a', 'à'], 'Elle avait faim → a.'),
    Q('Nous partons … la mer.', ['à', 'a'], 'Partons avait la mer : non → à.'),
    Q('Il … mal … la tête.', ['a / à', 'à / a', 'a / a'], 'Il avait mal, mal à la tête.'),
    TRI('a ou à ?', ['a', 'à'], [['Tom … gagné.', 0], ['un verre … eau', 1], ['Elle … dix ans.', 0], ['Je pense … toi.', 1]], 'Teste avec « avait ».'),
  ]),
  LVL('➕', 'et ou est', 'Relier ou être', [
    ['➕', '« et » pour relier', '<b>et</b> relie deux mots ou deux idées. On peut le remplacer par <b>et puis</b> : « du pain <b>et</b> du beurre ».', 'et = et puis.', 'bread butter'],
    ['🟰', '« est » le verbe être', '<b>est</b> est le verbe être. On peut le remplacer par <b>était</b> : « Il <b>est</b> content » → « Il était content ».', 'est = était.', 'happy boy'],
    ['🧪', 'Le test', 'Remplace par « était ». Si ça marche : <b>est</b>. Sinon : <b>et</b>.', 'Teste avec « était ».', 'magnifying glass'],
  ], [
    Q('Le ciel … bleu.', ['est', 'et'], 'Le ciel était bleu.'),
    Q('J’ai un chien … un chat.', ['et', 'est'], 'Un chien et puis un chat.'),
    Q('Ma sœur … grande … gentille.', ['est / et', 'et / est', 'est / est'], 'Était grande, et puis gentille.'),
    TRI('et ou est ?', ['et', 'est'], [['Papa … maman', 0], ['Elle … partie.', 1], ['rouge … noir', 0], ['C’… facile.', 1]], 'Teste avec « était ».'),
  ]),
  LVL('👥', 'son ou sont', 'À lui ou être', [
    ['🎒', '« son » à lui', '<b>son</b> est un déterminant : on peut dire <b>mon</b> à la place. « Il prend <b>son</b> sac » → « mon sac ».', 'son = mon.', 'school bag'],
    ['🟰', '« sont » le verbe être', '<b>sont</b> est le verbe être au pluriel. On peut dire <b>étaient</b> : « Ils <b>sont</b> là » → « ils étaient là ».', 'sont = étaient.', 'group of kids'],
    ['🔁', 'Même famille', 'Même astuce que pour a/à et et/est : on remplace par l’imparfait.', 'avait, était, étaient.', 'repeat arrows'],
  ], [
    Q('Les enfants … dans la cour.', ['sont', 'son'], 'Ils étaient dans la cour.'),
    Q('Elle range … bureau.', ['son', 'sont'], 'Elle range mon bureau.'),
    Q('Ses amis … venus avec … frère.', ['sont / son', 'son / sont', 'sont / sont'], 'Étaient venus, avec mon frère.'),
    PAIR('Relie chaque mot à son test.', [['a', 'avait'], ['est', 'était'], ['sont', 'étaient']], 'On remplace par l’imparfait.'),
  ]),
], final: [
  Q('Il … un vélo neuf.', ['a', 'à'], 'Il avait.'),
  Q('Le gâteau … délicieux.', ['est', 'et'], 'Était délicieux.'),
  Q('Mes cousins … en retard.', ['sont', 'son'], 'Étaient en retard.'),
  Q('Je vais … Paris.', ['à', 'a'], 'Pas « avait Paris ».'),
  Q('Il a perdu … ballon.', ['son', 'sont'], 'Mon ballon.'),
  TRI('Range chaque phrase.', ['a', 'à', 'est'], [['Elle … peur.', 0], ['Il pense … moi.', 1], ['Le chat … noir.', 2], ['Léo … sept ans.', 0]], 'Avait, avait ne marche pas, était.'),
] },

{ id: 'phrases', e: '❗', t: 'Les types et formes de phrases', mat: 'Français', cl: '6e', levels: [
  LVL('📝', 'Les 4 types de phrases', 'Déclarer, demander, ordonner, s’exclamer', [
    ['📝', 'Déclarative', 'Elle donne une information et finit par un <b>point</b> : « Il fait beau. »', 'On déclare = on informe.', 'sunny day'],
    ['❓', 'Interrogative', 'Elle pose une question et finit par un <b>?</b> : « Tu viens ? »', 'Question → ?', 'question mark'],
    ['📢', 'Injonctive et exclamative', '<b>Injonctive</b> : un ordre ou un conseil (« Range ta chambre. »). <b>Exclamative</b> : une émotion, avec un <b>!</b> (« Quelle chance ! »).', 'Ordre ou émotion.', 'kid cleaning room'],
  ], [
    Q('« Ferme la porte. » Quel type ?', ['injonctive', 'interrogative', 'exclamative'], 'C’est un ordre.'),
    Q('« Quel beau dessin ! » Quel type ?', ['exclamative', 'déclarative', 'injonctive'], 'Une émotion avec !'),
    TRI('Quel type de phrase ?', ['Déclarative', 'Interrogative', 'Injonctive'], [['Le train part à 8 h.', 0], ['As-tu faim ?', 1], ['Mange ta soupe.', 2], ['J’aime le foot.', 0]], 'Informer, demander, ordonner.'),
    Q('Une phrase interrogative finit par…', ['?', '.', '!'], 'Le point d’interrogation.'),
  ]),
  LVL('❓', 'Poser une question', '3 façons', [
    ['🎵', 'Avec l’intonation', 'À l’oral, on monte la voix : « Tu viens ? »', 'Façon familière.', 'girl talking'],
    ['❔', 'Avec « est-ce que »', '« <b>Est-ce que</b> tu viens ? »', 'Façon courante.', 'conversation'],
    ['🔄', 'Avec l’inversion', 'On inverse le sujet et le verbe, avec un trait d’union : « <b>Viens-tu</b> ? »', 'Façon soutenue.', 'formal letter'],
  ], [
    Q('Quelle question est la plus soutenue ?', ['Viens-tu ?', 'Tu viens ?', 'Est-ce que tu viens ?'], 'L’inversion est soutenue.'),
    Q('« Est-ce que tu as fini ? » Quelle façon ?', ['avec est-ce que', 'avec l’inversion', 'avec l’intonation'], 'Est-ce que.'),
    Q('Comment écrire l’inversion de « tu veux » ?', ['Veux-tu ?', 'Veux tu ?', 'Tu-veux ?'], 'Trait d’union entre verbe et sujet.'),
    PAIR('Relie chaque question à sa façon.', [['Tu dors ?', 'intonation'], ['Est-ce que tu dors ?', 'est-ce que'], ['Dors-tu ?', 'inversion']], 'Trois façons de demander.'),
  ]),
  LVL('🚫', 'La forme négative', 'Dire non', [
    ['🚫', 'Ne … pas', 'La forme négative encadre le verbe avec <b>ne … pas</b> : « Je <b>ne</b> mange <b>pas</b>. »', 'Le verbe au milieu.', 'no sign'],
    ['🧩', 'Les autres négations', 'Ne … jamais, ne … plus, ne … rien, ne … personne : « Il <b>ne</b> ment <b>jamais</b>. »', 'Jamais, plus, rien, personne.', 'empty box'],
    ['✍️', 'N’oublie pas le « ne »', 'À l’oral on dit « je sais pas », mais à l’écrit on écrit « je <b>ne</b> sais <b>pas</b> ».', 'À l’écrit, toujours « ne ».', 'notebook writing'],
  ], [
    Q('Mets à la forme négative : « Il pleut. »', ['Il ne pleut pas.', 'Il pleut pas.', 'Il ne pleut.'], 'Ne … pas autour du verbe.'),
    Q('« Je ne vois personne. » La négation est…', ['ne … personne', 'ne … pas', 'ne … rien'], 'Personne.'),
    Q('Quelle phrase est correcte à l’écrit ?', ['Je ne sais pas.', 'Je sais pas.', 'Je ne sais.'], 'Le « ne » est obligatoire à l’écrit.'),
    Q('« Il n’a plus faim. » La phrase est…', ['négative', 'interrogative', 'exclamative'], 'Ne … plus.'),
  ]),
], final: [
  Q('« Sors d’ici ! » Quel type ?', ['injonctive', 'déclarative', 'interrogative'], 'Un ordre.'),
  Q('« Partira-t-il demain ? » C’est une question…', ['avec inversion', 'avec est-ce que', 'avec intonation'], 'Verbe et sujet inversés.'),
  Q('Forme négative de « Elle chante » :', ['Elle ne chante pas.', 'Elle chante pas.', 'Elle ne chante.'], 'Ne … pas.'),
  Q('« Comme il est grand ! » Quel type ?', ['exclamative', 'injonctive', 'déclarative'], 'Une émotion.'),
  Q('Une phrase déclarative finit par…', ['un point', 'un ?', 'des guillemets'], 'Un point.'),
  Q('« Je ne veux rien. » La négation est…', ['ne … rien', 'ne … jamais', 'ne … plus'], 'Rien.'),
] },

{ id: 'complements', e: '🎯', t: 'Les compléments du verbe (COD, COI)', mat: 'Français', cl: '5e', levels: [
  LVL('🎯', 'Le COD', 'Complément d’objet direct', [
    ['🎯', 'C’est quoi ?', 'Le <b>COD</b> complète le verbe <b>sans préposition</b>. Il répond à « <b>quoi ?</b> » ou « <b>qui ?</b> » après le verbe : « Léa mange <b>une pomme</b>. » → mange quoi ?', 'Verbe + quoi/qui ?', 'girl eating apple'],
    ['🚫', 'On ne peut pas l’enlever', 'Souvent, le COD est essentiel : « Léa mange une pomme » → on ne peut pas toujours le supprimer ni le déplacer.', 'Il reste près du verbe.', 'glue'],
    ['🔁', 'Le remplacer', 'On remplace le COD par <b>le, la, les, l’</b> : « Léa <b>la</b> mange. »', 'COD → le, la, les.', 'arrows'],
  ], [
    Q('« Tom lit un livre. » Quel est le COD ?', ['un livre', 'Tom', 'lit'], 'Lit quoi ? Un livre.'),
    Q('« J’appelle ma sœur. » Le COD est…', ['ma sœur', 'J’', 'appelle'], 'J’appelle qui ? Ma sœur.'),
    Q('Par quel pronom remplace-t-on « les fleurs » (COD) ?', ['les', 'leur', 'lui'], 'Je les arrose.'),
    Q('Le COD répond à la question…', ['quoi ? ou qui ? après le verbe', 'où ?', 'quand ?'], 'Sans préposition.'),
  ]),
  LVL('🎁', 'Le COI', 'Complément d’objet indirect', [
    ['🎁', 'C’est quoi ?', 'Le <b>COI</b> complète le verbe <b>avec une préposition</b> (à, de) : « Je parle <b>à mon frère</b>. » → parle à qui ?', 'Verbe + à qui ? de quoi ?', 'kids talking'],
    ['🔁', 'Le remplacer', 'On remplace le COI par <b>lui, leur, en, y</b> : « Je <b>lui</b> parle. »', 'COI → lui, leur.', 'phone call'],
    ['⚖️', 'COD ou COI ?', 'Pas de préposition → COD. Une préposition à/de → COI.', 'La préposition fait la différence.', 'balance scale'],
  ], [
    Q('« Il pense à ses vacances. » Quel est le COI ?', ['à ses vacances', 'Il', 'pense'], 'Pense à quoi ?'),
    Q('« Elle obéit à ses parents. » Par quel pronom remplacer le COI ?', ['leur', 'les', 'la'], 'Elle leur obéit.'),
    TRI('COD ou COI ?', ['COD', 'COI'], [['Je regarde la télé.', 0], ['Je parle de mon jeu.', 1], ['Il aime le chocolat.', 0], ['Il téléphone à sa mère.', 1]], 'Avec à/de → COI.'),
    Q('« Nous écrivons à notre tante. » Le complément est…', ['un COI', 'un COD', 'un sujet'], 'Préposition « à ».'),
  ]),
  LVL('📍', 'Les compléments circonstanciels', 'Où, quand, comment', [
    ['📍', 'Lieu, temps, manière', 'Le <b>complément circonstanciel</b> (CC) dit <b>où</b> (lieu), <b>quand</b> (temps) ou <b>comment</b> (manière) : « <b>Ce soir</b>, je lis <b>dans mon lit</b>. »', 'Où ? Quand ? Comment ?', 'reading in bed'],
    ['✂️', 'On peut l’enlever', 'Le CC est souvent <b>supprimable</b> et <b>déplaçable</b> : « Je lis dans mon lit » → « Dans mon lit, je lis. »', 'Il bouge, il s’enlève.', 'moving boxes'],
    ['🧠', 'Ne pas confondre', '« Il va <b>à Paris</b> » : où ? → CC de lieu (pas un COI).', 'Où → CC de lieu.', 'eiffel tower'],
  ], [
    Q('« Demain, je partirai. » « Demain » est un CC de…', ['temps', 'lieu', 'manière'], 'Quand ? Demain.'),
    Q('« Il court vite. » « vite » est un CC de…', ['manière', 'lieu', 'temps'], 'Comment ? Vite.'),
    TRI('Lieu, temps ou manière ?', ['Lieu', 'Temps', 'Manière'], [['dans le jardin', 0], ['à midi', 1], ['avec soin', 2], ['sous la table', 0]], 'Où, quand, comment.'),
    Q('Quel complément peut-on supprimer ?', ['le complément circonstanciel', 'le COD de « Je mange une pomme »', 'le sujet'], 'Le CC est supprimable.'),
  ]),
], final: [
  Q('« Le chat attrape la souris. » COD ?', ['la souris', 'Le chat', 'attrape'], 'Attrape quoi ?'),
  Q('« Je me souviens de cette journée. » C’est un…', ['COI', 'COD', 'CC de lieu'], 'Se souvenir de quoi ?'),
  Q('« Pendant les vacances, nous jouons. » CC de…', ['temps', 'lieu', 'manière'], 'Quand ?'),
  Q('Le COI est introduit par…', ['une préposition', 'un déterminant', 'un adverbe'], 'À, de.'),
  Q('« Il offre des fleurs à sa mère. » COD et COI :', ['des fleurs / à sa mère', 'à sa mère / des fleurs', 'Il / des fleurs'], 'Offre quoi ? À qui ?'),
  Q('Remplace le COD : « Je vois mes amis. »', ['Je les vois.', 'Je leur vois.', 'Je lui vois.'], 'COD pluriel → les.'),
] },

{ id: 'figures', e: '🌈', t: 'Comparaison et métaphore', mat: 'Français', cl: '5e', levels: [
  LVL('🔍', 'La comparaison', 'Avec un outil', [
    ['🔍', 'C’est quoi ?', 'La <b>comparaison</b> rapproche deux choses qui se ressemblent, avec un <b>outil de comparaison</b> : « Ses yeux brillent <b>comme</b> des étoiles. »', 'Avec « comme ».', 'starry sky'],
    ['🧰', 'Les outils', 'Comme, tel, pareil à, semblable à, ressembler à…', 'Comme, tel, pareil à.', 'toolbox'],
    ['🧩', 'Les 3 éléments', 'Le comparé (ses yeux), l’outil (comme), le comparant (des étoiles).', 'Comparé + outil + comparant.', 'puzzle'],
  ], [
    Q('« Il est fort comme un lion. » L’outil de comparaison est…', ['comme', 'fort', 'lion'], 'Comme relie.'),
    Q('Dans « La neige est blanche comme du lait », le comparant est…', ['du lait', 'la neige', 'blanche'], 'On compare la neige au lait.'),
    Q('Lequel est un outil de comparaison ?', ['pareil à', 'mais', 'donc'], 'Pareil à compare.'),
    Q('« Rapide comme l’éclair » est…', ['une comparaison', 'une métaphore', 'une question'], 'Il y a « comme ».'),
  ]),
  LVL('🌈', 'La métaphore', 'Sans outil', [
    ['🌈', 'C’est quoi ?', 'La <b>métaphore</b> rapproche deux choses <b>sans outil</b> : « Ses yeux sont <b>des étoiles</b>. »', 'Comparaison sans « comme ».', 'rainbow'],
    ['💡', 'Pourquoi ?', 'Elle crée une image forte et rend le texte plus vivant.', 'Une image dans la tête.', 'light bulb idea'],
    ['🗣️', 'Dans la vie', 'On en dit souvent sans le savoir : « Tu es un ange », « une pluie de cadeaux ».', 'Tu es un ange.', 'gifts'],
  ], [
    Q('« Cet homme est un roc. » C’est…', ['une métaphore', 'une comparaison', 'une négation'], 'Pas d’outil.'),
    TRI('Comparaison ou métaphore ?', ['Comparaison', 'Métaphore'], [['Il nage comme un poisson.', 0], ['Ma chambre est un champ de bataille.', 1], ['Doux tel un agneau.', 0], ['La lune est une lampe.', 1]], 'Avec outil ou sans.'),
    Q('Quelle phrase est une métaphore ?', ['Le temps est un voleur.', 'Il court comme le vent.', 'Il fait beau.'], 'Pas d’outil.'),
    Q('La métaphore sert à…', ['créer une image forte', 'poser une question', 'donner un ordre'], 'Elle rend vivant.'),
  ]),
  LVL('🎨', 'La personnification', 'Les objets prennent vie', [
    ['🎨', 'C’est quoi ?', 'La <b>personnification</b> donne des actions ou des sentiments humains à un objet ou un animal : « Le vent <b>chante</b>. »', 'L’objet agit comme un humain.', 'windy trees'],
    ['📚', 'Dans les fables', 'Dans les fables de La Fontaine, les animaux <b>parlent</b> : c’est une personnification.', 'Le corbeau et le renard parlent.', 'fox and crow'],
    ['✍️', 'Pour écrire', 'Elle rend une description plus vivante : « La maison <b>dormait</b> sous la neige. »', 'Fais vivre tes objets.', 'snowy house'],
  ], [
    Q('« Les étoiles nous sourient. » C’est…', ['une personnification', 'une comparaison', 'une question'], 'Les étoiles sourient comme des humains.'),
    Q('Dans quelle phrase y a-t-il une personnification ?', ['Le soleil se réveille.', 'Le soleil est chaud.', 'Le soleil brille comme de l’or.'], 'Se réveiller est humain.'),
    PAIR('Relie chaque phrase à sa figure.', [['Fort comme un bœuf', 'comparaison'], ['Tu es mon soleil', 'métaphore'], ['La forêt murmure', 'personnification']], 'Trois figures de style.'),
    Q('Dans les fables, les animaux qui parlent sont…', ['une personnification', 'une métaphore', 'une négation'], 'Ils agissent comme des humains.'),
  ]),
], final: [
  Q('« Sa voix est une caresse. » C’est…', ['une métaphore', 'une comparaison', 'une personnification'], 'Sans outil.'),
  Q('« Léger comme une plume » est…', ['une comparaison', 'une métaphore', 'une personnification'], 'Avec comme.'),
  Q('« La pluie pleure sur la ville. » C’est…', ['une personnification', 'une comparaison', 'une négation'], 'Pleurer est humain.'),
  Q('Quelle est la différence entre comparaison et métaphore ?', ['l’outil de comparaison', 'la longueur', 'le temps du verbe'], 'Comme ou pas.'),
  Q('Le comparant dans « jolie comme une fleur » est…', ['une fleur', 'jolie', 'comme'], 'On compare à une fleur.'),
  Q('Lequel n’est PAS un outil de comparaison ?', ['donc', 'comme', 'tel'], 'Donc est une conjonction.'),
] },
])(BIBH))
