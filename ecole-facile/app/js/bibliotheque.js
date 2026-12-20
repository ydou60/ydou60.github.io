// Izi School : la bibliothèque de cours (6e et 5e), écrite pour l'appli.
// L'élève peut ouvrir n'importe quel cours pour prendre de l'avance, en plus des cours de l'école qu'il ajoute en photo.
// Format court : carte = [emoji, titre, texte, astuce, photo] · question : Q(énoncé, [bonne, fausse, fausse], pourquoi, indice)
const BIBLIO = (() => {
const Q = (q, o, why, hint) => ({ t: 'qcm', q, o, why, hint })
const TRI = (q, b, it, why) => ({ t: 'tri', q, b, it, why })
const PAIR = (q, p, why) => ({ t: 'pair', q, p, why })
const ORD = (q, it, why) => ({ t: 'ord', q, it, why })
const LVL = (e, t, s, cards, qs) => ({ e, t, s, cards: cards.map(([e, t, x, a, p]) => ({ e, t, x, a: a || '', p: p || '' })), qs })

const BIBLIO_RAW = [
// ═════════════ FRANÇAIS ═════════════
{ id: 'present', e: '⏱️', t: 'Le présent de l’indicatif', mat: 'Français', cl: '6e', levels: [
  LVL('🟢', 'Les verbes du 1er groupe', 'Les verbes en -er', [
    ['📅', 'À quoi sert le présent ?', 'Le <b>présent</b> sert à dire ce qui se passe <b>maintenant</b> (« Je mange ») ou ce qui est <b>toujours vrai</b> (« La Terre tourne »).', 'Présent = maintenant ou toujours.', 'child eating breakfast'],
    ['🟢', 'Le 1er groupe', 'Les verbes en <b>-er</b> (sauf aller) prennent les terminaisons : <b>-e, -es, -e, -ons, -ez, -ent</b>. Je chante, tu chantes, il chante, nous chantons, vous chantez, ils chantent.', 'E, ES, E, ONS, EZ, ENT.', 'girl singing'],
    ['👀', 'Les lettres muettes', 'On n’entend pas le <b>-es</b> de « tu chantes » ni le <b>-ent</b> de « ils chantent ». Il faut quand même les écrire !', 'Ils … ent : le -ent ne se prononce pas.', 'notebook handwriting'],
  ], [
    Q('Tu (jouer) au foot. Quelle est la bonne forme ?', ['tu joues', 'tu joue', 'tu jouent'], 'Avec « tu », la terminaison est -es : tu joues.', 'Tu → -es.'),
    Q('Ils (parler) fort. Quelle est la bonne forme ?', ['ils parlent', 'ils parle', 'ils parlons'], 'Avec « ils », on écrit -ent : ils parlent.', 'Ils → -ent, même si on ne l’entend pas.'),
    Q('Nous (regarder) la télé. Quelle est la bonne forme ?', ['nous regardons', 'nous regardez', 'nous regarde'], 'Avec « nous », la terminaison est -ons.'),
    PAIR('Relie chaque pronom à la bonne forme de « danser ».', [['je', 'danse'], ['vous', 'dansez'], ['nous', 'dansons']], 'Je danse, nous dansons, vous dansez.'),
  ]),
  LVL('🔵', 'Les verbes du 2e groupe', 'Les verbes en -ir (finir)', [
    ['🔵', 'Le 2e groupe', 'Les verbes en <b>-ir</b> qui font <b>-issons</b> avec « nous » sont du 2e groupe : finir → nous fin<b>issons</b>.', 'Le test : « nous …issons ».', 'finish line race'],
    ['✍️', 'Les terminaisons', 'Finir : je fin<b>is</b>, tu fin<b>is</b>, il fin<b>it</b>, nous fin<b>issons</b>, vous fin<b>issez</b>, ils fin<b>issent</b>.', 'IS, IS, IT, ISSONS, ISSEZ, ISSENT.', 'school desk writing'],
    ['🌱', 'D’autres verbes', 'Grandir, choisir, réussir, rougir, obéir se conjuguent comme finir. Attention : <b>partir</b> fait « nous partons » : il n’est pas du 2e groupe.', 'Partir, sortir, courir : 3e groupe.', 'plant growing'],
  ], [
    Q('Je (choisir) un livre. Quelle est la bonne forme ?', ['je choisis', 'je choisit', 'je choisie'], 'Avec « je », le 2e groupe prend -is : je choisis.', 'Je → -is.'),
    Q('Ils (grandir) vite. Quelle est la bonne forme ?', ['ils grandissent', 'ils grandisent', 'ils grandit'], 'Au pluriel, on ajoute -issent : ils grandissent.'),
    TRI('Range chaque verbe dans son groupe.', ['2e groupe', 'Pas du 2e groupe'], [['finir', 0], ['partir', 1], ['réussir', 0], ['courir', 1]], 'Le 2e groupe fait « nous …issons » : nous finissons, nous réussissons.'),
    Q('Elle (réussir) son contrôle. Quelle est la bonne forme ?', ['elle réussit', 'elle réussis', 'elle réussi'], 'Avec il ou elle, le 2e groupe prend -it.', 'Il/elle → -it.'),
  ]),
  LVL('🟣', 'Les verbes très utilisés', 'Être, avoir, aller, faire', [
    ['⭐', 'Être et avoir', 'Être : je suis, tu es, il est, nous sommes, vous êtes, ils sont. Avoir : j’ai, tu as, il a, nous avons, vous avez, ils ont.', 'Ils SONT (être), ils ONT (avoir).', 'friends smiling'],
    ['🚶', 'Aller', 'Je vais, tu vas, il va, nous allons, vous allez, ils vont. Aller est un verbe du 3e groupe, même s’il finit par -er.', 'Aller est le seul verbe en -er du 3e groupe.', 'kids walking to school'],
    ['🛠️', 'Faire', 'Je fais, tu fais, il fait, nous faisons, vous faites, ils font.', 'Vous faites (jamais « vous faisez »).', 'kid cooking'],
  ], [
    Q('Vous (faire) vos devoirs. Quelle est la bonne forme ?', ['vous faites', 'vous faisez', 'vous fait'], 'Faire est irrégulier : vous faites.', 'Pense à « vous êtes » et « vous dites ».'),
    Q('Ils (aller) au parc. Quelle est la bonne forme ?', ['ils vont', 'ils allent', 'ils vas'], 'Aller au présent : ils vont.'),
    PAIR('Relie chaque début de phrase à sa fin.', [['Nous sommes', 'en 6e.'], ['Ils ont', 'un chien.'], ['Tu vas', 'à la piscine.']], 'Sommes (être), ont (avoir), vas (aller).'),
    Q('Quelle phrase est correcte ?', ['Ils sont contents.', 'Ils ont contents.', 'Ils son contents.'], 'On peut dire « ils étaient contents » : c’est le verbe être → sont.', 'Remplace par « étaient ».'),
  ]),
], final: [
  Q('Tu (finir) ton dessin. Quelle est la bonne forme ?', ['tu finis', 'tu finit', 'tu fini'], 'Tu → -is au 2e groupe.'),
  Q('Elles (chanter) bien. Quelle est la bonne forme ?', ['elles chantent', 'elles chante', 'elles chantes'], 'Elles → -ent.'),
  Q('Nous (avoir) faim. Quelle est la bonne forme ?', ['nous avons', 'nous avont', 'nous sommes'], 'Avoir : nous avons.'),
  Q('Le présent sert à dire…', ['ce qui se passe maintenant ou est toujours vrai', 'ce qui s’est passé hier', 'ce qui se passera demain'], 'Présent = maintenant ou vérité générale.'),
  TRI('1er, 2e ou 3e groupe ?', ['1er groupe', '2e groupe', '3e groupe'], [['manger', 0], ['obéir', 1], ['aller', 2], ['prendre', 2]], 'Aller et prendre sont du 3e groupe.'),
  Q('Vous (dire) la vérité. Quelle est la bonne forme ?', ['vous dites', 'vous disez', 'vous dit'], 'Comme « vous faites » et « vous êtes » : vous dites.'),
] },

{ id: 'imparfait', e: '🕰️', t: 'L’imparfait', mat: 'Français', cl: '6e', levels: [
  LVL('🕰️', 'À quoi sert l’imparfait ?', 'Raconter le passé', [
    ['🏞️', 'Le décor du passé', 'L’<b>imparfait</b> sert à décrire le <b>décor</b> d’une histoire passée : « Il <b>faisait</b> beau, les oiseaux <b>chantaient</b>. »', 'Imparfait = le décor.', 'sunny countryside'],
    ['🔁', 'Les habitudes', 'Il sert aussi pour les <b>habitudes</b> du passé : « Quand j’étais petit, je <b>jouais</b> tous les jours au parc. »', 'Tous les jours, chaque été… → imparfait.', 'children playground'],
    ['🐢', 'Des actions qui durent', 'L’imparfait montre une action qui <b>dure</b>, qui n’a pas de fin précise : « Elle <b>lisait</b> dans sa chambre. »', 'Ça dure → imparfait.', 'girl reading book bed'],
  ], [
    Q('« Il pleuvait depuis le matin. » L’imparfait sert ici à…', ['décrire le décor', 'raconter une action soudaine', 'donner un ordre'], 'La pluie fait partie du décor de l’histoire.'),
    Q('« Chaque été, nous allions à la mer. » L’imparfait montre…', ['une habitude', 'une action d’une seconde', 'le futur'], '« Chaque été » : c’est une habitude du passé.', 'Cherche le mot « chaque ».'),
    TRI('Range chaque phrase.', ['Décor', 'Habitude'], [['Le ciel était gris.', 0], ['Tous les soirs, il lisait.', 1], ['La forêt semblait immense.', 0], ['Le samedi, je jouais au foot.', 1]], 'Décor = description. Habitude = ça se répétait.'),
    Q('L’imparfait est un temps…', ['du passé', 'du présent', 'du futur'], 'L’imparfait raconte le passé.'),
  ]),
  LVL('✍️', 'Les terminaisons', 'Les mêmes pour tous les verbes', [
    ['✨', 'Une règle magique', 'À l’imparfait, <b>tous les verbes</b> ont les mêmes terminaisons : <b>-ais, -ais, -ait, -ions, -iez, -aient</b>.', 'AIS, AIS, AIT, IONS, IEZ, AIENT.', 'magic stars'],
    ['🔎', 'Trouver le radical', 'On prend le verbe avec « nous » au présent et on enlève -ons : nous <b>chant</b>ons → je chant<b>ais</b>. Nous <b>finiss</b>ons → je finiss<b>ais</b>.', 'Nous …ons → on garde le début.', 'magnifying glass'],
    ['⭐', 'L’exception : être', 'Le verbe être a un radical spécial : j’<b>ét</b>ais, tu étais, il était, nous étions, vous étiez, ils étaient.', 'Être → ét-.', 'old photo album'],
  ], [
    Q('Je (jouer) dehors. À l’imparfait :', ['je jouais', 'je jouait', 'je jouai'], 'Avec « je » : -ais. Je jouais.', 'Je → -ais.'),
    Q('Ils (chanter) fort. À l’imparfait :', ['ils chantaient', 'ils chantait', 'ils chantais'], 'Avec « ils » : -aient.', 'Ils → -aient.'),
    PAIR('Relie chaque pronom à sa terminaison de l’imparfait.', [['nous', '-ions'], ['vous', '-iez'], ['il', '-ait']], 'Nous …ions, vous …iez, il …ait.'),
    Q('Nous (finir) tard. À l’imparfait :', ['nous finissions', 'nous finissons', 'nous finions'], 'Radical finiss- + ions = finissions.', 'Nous finissons → finiss-.'),
  ]),
  LVL('🎯', 'Les pièges', 'Ne pas se tromper', [
    ['🧠', 'Ne pas oublier le i', 'Avec nous et vous, il y a toujours un <b>i</b> : nous jou<b>i</b>ons, vous jou<b>i</b>ez. Sans le i, ce serait le présent !', 'Nous jouons (présent), nous jouions (imparfait).', 'pencil eraser'],
    ['🍝', 'Les verbes en -ger et -cer', 'Manger : je mang<b>e</b>ais (on garde le e pour le son « je »). Lancer : je lan<b>ç</b>ais (ç pour le son « se »).', 'Mangeait, lançait.', 'kid eating pasta'],
    ['👂', 'Le son « è » ', 'Il chantait, ils chantaient : on entend le même son, mais au pluriel on écrit <b>-aient</b>.', 'Ils → -aient, toujours.', 'kids talking'],
  ], [
    Q('Nous (manger) à la cantine. À l’imparfait :', ['nous mangions', 'nous mangeons', 'nous mangeions'], 'Devant i, pas besoin du e : nous mangions.', 'Le e n’est utile que devant a et o.'),
    Q('Il (lancer) le ballon. À l’imparfait :', ['il lançait', 'il lancait', 'il lancé'], 'Le ç garde le son « se » devant a.'),
    Q('Quelle phrase est à l’imparfait ?', ['Nous jouions dehors.', 'Nous jouons dehors.', 'Nous jouerons dehors.'], 'Le i de « jouions » montre l’imparfait.'),
    Q('Vous (être) en retard. À l’imparfait :', ['vous étiez', 'vous êtiez', 'vous étaient'], 'Être → ét- + iez = étiez.'),
  ]),
], final: [
  Q('Tu (avoir) peur. À l’imparfait :', ['tu avais', 'tu avait', 'tu a'], 'Tu → -ais.'),
  Q('Elles (danser) bien. À l’imparfait :', ['elles dansaient', 'elles dansait', 'elles dansais'], 'Elles → -aient.'),
  Q('« Autrefois, les gens écrivaient à la plume. » L’imparfait montre…', ['une habitude du passé', 'une action soudaine', 'un ordre'], 'Autrefois, c’était comme ça : une habitude.'),
  Q('Je (être) petit. À l’imparfait :', ['j’étais', 'j’était', 'j’êtais'], 'Être → ét- + ais.'),
  TRI('Imparfait ou présent ?', ['Imparfait', 'Présent'], [['nous chantions', 0], ['nous chantons', 1], ['vous riiez', 0], ['vous riez', 1]], 'Le i en plus avec nous et vous = imparfait.'),
  PAIR('Relie chaque pronom à sa terminaison de l’imparfait.', [['je', '-ais'], ['ils', '-aient'], ['vous', '-iez']], 'AIS, AIS, AIT, IONS, IEZ, AIENT.'),
] },

{ id: 'passecompose', e: '✅', t: 'Le passé composé', mat: 'Français', cl: '6e', levels: [
  LVL('🧩', 'Comment il se forme', 'Auxiliaire + participe passé', [
    ['🧩', 'Deux morceaux', 'Le <b>passé composé</b> est fait de <b>deux mots</b> : un auxiliaire (avoir ou être) au présent + le <b>participe passé</b>. « J’<b>ai mangé</b>. »', 'Passé COMPOSÉ = composé de 2 mots.', 'puzzle pieces'],
    ['✅', 'Une action terminée', 'Il raconte une action <b>terminée</b> dans le passé : « Hier, j’<b>ai fini</b> mon livre. »', 'C’est fini, c’est fait.', 'checklist done'],
    ['🔤', 'Les participes passés', '1er groupe : -é (mangé). 2e groupe : -i (fini). 3e groupe : ça change (pris, fait, vu, venu, dit).', 'Mangé, fini, pris.', 'school notebook'],
  ], [
    Q('« Nous avons gagné. » Quel est l’auxiliaire ?', ['avons', 'gagné', 'nous'], 'L’auxiliaire est avoir au présent : avons.'),
    Q('Quel est le participe passé de « finir » ?', ['fini', 'finit', 'finé'], '2e groupe → -i : fini.', 'Pense à « c’est fini ».'),
    Q('Quel est le participe passé de « prendre » ?', ['pris', 'prendu', 'prit'], 'Prendre → pris (j’ai pris).'),
    PAIR('Relie chaque verbe à son participe passé.', [['voir', 'vu'], ['faire', 'fait'], ['venir', 'venu']], 'Vu, fait, venu.'),
  ]),
  LVL('🧭', 'Avoir ou être ?', 'Choisir le bon auxiliaire', [
    ['🅰️', 'Avec avoir', 'La plupart des verbes utilisent <b>avoir</b> : j’ai joué, il a mangé, nous avons fini.', 'Presque toujours avoir.', 'boy playing'],
    ['🚪', 'Avec être', 'Les verbes de <b>mouvement</b> ou de changement prennent <b>être</b> : aller, venir, partir, arriver, entrer, sortir, monter, descendre, tomber, naître, mourir, rester.', 'Je suis allé, elle est partie.', 'door opening'],
    ['➕', 'L’accord avec être', 'Avec <b>être</b>, le participe s’accorde avec le sujet : elle est parti<b>e</b>, ils sont parti<b>s</b>, elles sont parti<b>es</b>.', 'Être → on accorde.', 'girls running'],
  ], [
    Q('Elle (partir) tôt. Au passé composé :', ['elle est partie', 'elle a parti', 'elle est parti'], 'Partir prend être, et on accorde avec « elle » : partie.'),
    TRI('Quel auxiliaire ?', ['avoir', 'être'], [['manger', 0], ['arriver', 1], ['jouer', 0], ['tomber', 1]], 'Arriver et tomber sont des verbes de mouvement : être.'),
    Q('Ils (venir) me voir. Au passé composé :', ['ils sont venus', 'ils ont venu', 'ils sont venu'], 'Venir prend être, accord au pluriel : venus.'),
    Q('Nous (regarder) un film. Au passé composé :', ['nous avons regardé', 'nous sommes regardés', 'nous avons regarder'], 'Regarder prend avoir, participe en -é.'),
  ]),
  LVL('🎯', 'Les pièges', 'é ou er ?', [
    ['🔁', 'Le truc de « vendre »', 'Hésites entre « mangé » et « manger » ? Remplace par <b>vendu / vendre</b>. « J’ai mangé » → « j’ai vendu » : on écrit <b>-é</b>.', 'Vendu → é. Vendre → er.', 'market stall'],
    ['🚫', 'Pas de -er après avoir', 'Après « avoir » ou « être », jamais d’infinitif : on écrit « il a joué », pas « il a jouer ».', 'Il a … é.', 'red cross mistake'],
    ['🧮', 'Les participes en -is et -it', 'Pour trouver la lettre finale, mets au féminin : pris → pri<b>s</b>e, fait → fai<b>t</b>e, dit → di<b>t</b>e.', 'Le féminin fait entendre la lettre.', 'thinking kid'],
  ], [
    Q('Quelle phrase est correcte ?', ['Il a mangé une pomme.', 'Il a manger une pomme.', 'Il a mangeait une pomme.'], 'Il a vendu → é : il a mangé.'),
    Q('J’ai (dire) la vérité. Quelle orthographe ?', ['dit', 'dis', 'di'], 'Au féminin : dite → on entend le t.'),
    Q('Elle a (prendre) son sac. Quelle orthographe ?', ['pris', 'prit', 'pri'], 'Au féminin : prise → on entend le s.'),
    Q('Elles sont (tomber). Quelle orthographe ?', ['tombées', 'tombé', 'tomber'], 'Avec être, accord avec « elles » : féminin pluriel.'),
  ]),
], final: [
  Q('Tu (finir) ton assiette. Au passé composé :', ['tu as fini', 'tu as finis', 'tu es fini'], 'Avoir + fini.'),
  Q('Elle (arriver) en retard. Au passé composé :', ['elle est arrivée', 'elle a arrivé', 'elle est arrivé'], 'Arriver prend être, accord au féminin.'),
  Q('Le passé composé raconte…', ['une action terminée', 'une habitude', 'un décor'], 'Action finie, faite.'),
  Q('Quel est le participe passé de « faire » ?', ['fait', 'fais', 'faisé'], 'Au féminin : faite.'),
  TRI('é ou er ?', ['-é', '-er'], [['J’ai mang…', 0], ['Je vais mang…', 1], ['Il a jou…', 0], ['Il faut jou…', 1]], 'Après avoir : -é. Après un autre verbe : -er.'),
  Q('Ils (aller) au cinéma. Au passé composé :', ['ils sont allés', 'ils ont allé', 'ils sont allé'], 'Aller prend être, accord au pluriel.'),
] },

{ id: 'classesmots', e: '🏷️', t: 'Les classes de mots', mat: 'Français', cl: '6e', levels: [
  LVL('📦', 'Nom, déterminant, adjectif', 'Le groupe nominal', [
    ['📦', 'Le nom', 'Le <b>nom</b> désigne une personne, un animal, une chose ou une idée : Léa, un chat, une table, la joie. Un <b>nom propre</b> commence par une majuscule.', 'On peut mettre « le », « la » ou « un » devant.', 'cat on table'],
    ['🔖', 'Le déterminant', 'Le <b>déterminant</b> est le petit mot avant le nom : le, la, les, un, une, des, mon, ce, ces…', 'Il annonce le nom.', 'labels tags'],
    ['🎨', 'L’adjectif', 'L’<b>adjectif</b> décrit le nom : un chat <b>noir</b>, une <b>grande</b> maison. Il s’accorde avec le nom.', 'Il répond à « comment est-il ? ».', 'colorful paint'],
  ], [
    Q('Dans « un vélo rouge », quel mot est l’adjectif ?', ['rouge', 'vélo', 'un'], 'Rouge décrit le vélo.'),
    Q('Dans « mes chaussures », quel mot est le déterminant ?', ['mes', 'chaussures', 'aucun'], 'Mes est placé avant le nom.'),
    TRI('Nom ou adjectif ?', ['Nom', 'Adjectif'], [['maison', 0], ['petit', 1], ['courage', 0], ['joyeux', 1]], 'Le nom désigne, l’adjectif décrit.'),
    Q('Lequel est un nom propre ?', ['Paris', 'ville', 'grande'], 'Un nom propre commence par une majuscule.'),
  ]),
  LVL('⚡', 'Le verbe et le pronom', 'Qui fait quoi', [
    ['⚡', 'Le verbe', 'Le <b>verbe</b> dit l’action ou l’état. Il se <b>conjugue</b> : il change avec le temps (je mange, je mangeais, je mangerai).', 'Change-le de temps : si ça marche, c’est un verbe.', 'boy jumping'],
    ['👤', 'Le pronom', 'Le <b>pronom</b> remplace un nom pour éviter de le répéter : « Léo arrive. <b>Il</b> est content. » Je, tu, il, elle, nous, vous, ils, elles…', 'Pronom = « à la place du nom ».', 'two friends'],
    ['🔍', 'Ne pas confondre', '« <b>la</b> porte » : déterminant (devant un nom). « Je <b>la</b> ferme » : pronom (devant un verbe).', 'Devant un nom = déterminant. Devant un verbe = pronom.', 'closed door'],
  ], [
    Q('Dans « Le chien aboie », quel mot est le verbe ?', ['aboie', 'chien', 'le'], 'On peut dire « le chien aboyait » : aboie change, c’est le verbe.'),
    Q('Dans « Marie chante. Elle est heureuse. », « Elle » est…', ['un pronom', 'un nom', 'un adjectif'], 'Elle remplace Marie.'),
    Q('Dans « Je la regarde », « la » est…', ['un pronom', 'un déterminant', 'un nom'], 'La est devant un verbe : c’est un pronom.'),
    TRI('Verbe ou nom ?', ['Verbe', 'Nom'], [['courir', 0], ['course', 1], ['manger', 0], ['repas', 1]], 'Le verbe se conjugue, le nom non.'),
  ]),
  LVL('🧷', 'Les mots invariables', 'Ils ne changent jamais', [
    ['🧷', 'L’adverbe', 'L’<b>adverbe</b> précise un verbe ou un adjectif : il court <b>vite</b>, <b>très</b> grand. Beaucoup finissent par -ment : doucement.', 'Il ne change jamais.', 'fast runner'],
    ['📍', 'La préposition', 'La <b>préposition</b> relie des mots : à, de, dans, sur, sous, avec, pour, sans, chez.', 'Une boîte À outils, un verre D’eau.', 'box with tools'],
    ['🔗', 'La conjonction', 'Les <b>conjonctions de coordination</b> relient deux mots ou deux phrases : <b>mais, ou, et, donc, or, ni, car</b>.', 'Mais où est donc Ornicar ?', 'chain links'],
  ], [
    Q('Dans « Il parle doucement », « doucement » est…', ['un adverbe', 'un adjectif', 'un verbe'], 'Doucement précise le verbe et finit par -ment.'),
    Q('Lequel est une conjonction de coordination ?', ['mais', 'dans', 'vite'], 'Mais, ou, et, donc, or, ni, car.'),
    Q('Dans « Le chat dort sous la table », « sous » est…', ['une préposition', 'un adverbe', 'un nom'], 'Sous relie « dort » et « la table ».'),
    PAIR('Relie chaque mot à sa classe.', [['et', 'conjonction'], ['avec', 'préposition'], ['souvent', 'adverbe']], 'Et relie, avec introduit, souvent précise.'),
  ]),
], final: [
  Q('Dans « une jolie fleur », quel est le nom ?', ['fleur', 'jolie', 'une'], 'Fleur désigne une chose.'),
  Q('« Ils » est…', ['un pronom', 'un déterminant', 'un verbe'], 'Ils remplace un nom.'),
  Q('Quel mot est un verbe ?', ['dormir', 'dortoir', 'endormi'], 'On peut conjuguer : je dors.'),
  TRI('Classe chaque mot.', ['Nom', 'Adjectif', 'Verbe'], [['soleil', 0], ['chaud', 1], ['briller', 2], ['plage', 0]], 'Désigner, décrire, agir.'),
  Q('Quelle phrase contient un adverbe ?', ['Il mange lentement.', 'Il mange une pomme.', 'Il mange à midi.'], 'Lentement précise comment il mange.'),
  Q('Dans « les grands arbres », combien y a-t-il de mots qui s’accordent ?', ['3', '1', '2'], 'Les, grands et arbres sont tous au pluriel.'),
] },

{ id: 'passesimple', e: '📜', t: 'Le passé simple', mat: 'Français', cl: '5e', levels: [
  LVL('📜', 'À quoi il sert', 'Le temps des récits', [
    ['📖', 'Le temps des contes', 'Le <b>passé simple</b> sert à raconter les <b>actions</b> principales d’une histoire passée, surtout à l’écrit : « Le loup <b>frappa</b> à la porte. »', 'On le trouve dans les livres.', 'old fairy tale book'],
    ['⚡', 'Actions courtes', 'Il raconte des actions <b>brèves</b> qui se suivent : « Il <b>entra</b>, <b>regarda</b> et <b>sortit</b>. »', 'Une action, puis une autre.', 'man opening door'],
    ['🤝', 'Avec l’imparfait', 'Dans un récit : imparfait pour le <b>décor</b>, passé simple pour les <b>actions</b>. « Il pleuvait quand l’orage <b>éclata</b>. »', 'Décor = imparfait, action = passé simple.', 'storm lightning'],
  ], [
    Q('« Soudain, la porte claqua. » « claqua » est au…', ['passé simple', 'imparfait', 'présent'], 'Action courte et soudaine : passé simple.'),
    Q('Dans un récit, l’imparfait sert surtout au…', ['décor', 'actions soudaines', 'futur'], 'Imparfait = décor, passé simple = actions.'),
    TRI('Décor ou action ?', ['Décor (imparfait)', 'Action (passé simple)'], [['Il faisait nuit.', 0], ['Le chevalier sauta.', 1], ['La lune brillait.', 0], ['Il cria.', 1]], 'Ce qui dure = décor ; ce qui arrive = action.'),
    Q('Le passé simple s’utilise surtout…', ['à l’écrit, dans les récits', 'dans les SMS', 'pour donner un ordre'], 'C’est le temps des livres et des contes.'),
  ]),
  LVL('🟢', 'Les verbes en -er', 'Le 1er groupe', [
    ['🟢', 'Les terminaisons en -a', '1er groupe : <b>-ai, -as, -a, -âmes, -âtes, -èrent</b>. Je chantai, tu chantas, il chanta, nous chantâmes, vous chantâtes, ils chantèrent.', 'AI, AS, A, ÂMES, ÂTES, ÈRENT.', 'choir singing'],
    ['🎩', 'Les accents chapeaux', 'Avec nous et vous, il y a un <b>accent circonflexe</b> : nous chant<b>â</b>mes, vous chant<b>â</b>tes.', 'Nous et vous portent le chapeau.', 'top hat'],
    ['🚫', 'Pas de s avec il', '« Il chanta » : jamais de -t ni de -s au 1er groupe avec il ou elle.', 'Il chanta, elle dansa.', 'dancing girl'],
  ], [
    Q('Il (marcher) longtemps. Au passé simple :', ['il marcha', 'il marchat', 'il marchait'], '1er groupe avec il : -a.'),
    Q('Ils (arriver) le soir. Au passé simple :', ['ils arrivèrent', 'ils arrivaient', 'ils arrivarent'], 'Ils → -èrent.'),
    Q('Nous (jouer) ensemble. Au passé simple :', ['nous jouâmes', 'nous jouames', 'nous jouions'], 'Nous → -âmes avec l’accent.'),
    Q('Je (parler) au roi. Au passé simple :', ['je parlai', 'je parlais', 'je parlas'], 'Je → -ai.'),
  ]),
  LVL('🔵', 'Les autres verbes', 'En -i, -u et les irréguliers', [
    ['🔵', 'Le passé simple en -i', 'Finir : je finis, tu finis, il fin<b>it</b>, nous finîmes, vous finîtes, ils fin<b>irent</b>. Aussi : prendre (il prit), faire (il fit), dire (il dit).', 'IS, IS, IT, ÎMES, ÎTES, IRENT.', 'finish flag'],
    ['🟣', 'Le passé simple en -u', 'Être : il <b>fut</b>, ils furent. Avoir : il <b>eut</b>, ils eurent. Courir : il courut. Vouloir : il voulut.', 'Être → fut, avoir → eut.', 'knight castle'],
    ['🌟', 'Venir et tenir', 'Venir : il <b>vint</b>, ils vinrent. Tenir : il <b>tint</b>, ils tinrent.', 'Vint, tint : des formes à part.', 'messenger horse'],
  ], [
    Q('Il (être) très surpris. Au passé simple :', ['il fut', 'il fût', 'il était'], 'Être au passé simple : il fut.'),
    Q('Elle (prendre) son épée. Au passé simple :', ['elle prit', 'elle prenda', 'elle prenait'], 'Prendre → il prit.'),
    Q('Ils (avoir) peur. Au passé simple :', ['ils eurent', 'ils avèrent', 'ils avaient'], 'Avoir → ils eurent.'),
    PAIR('Relie chaque verbe à sa forme avec « il ».', [['faire', 'il fit'], ['venir', 'il vint'], ['courir', 'il courut']], 'Fit, vint, courut.'),
  ]),
], final: [
  Q('Elle (chanter) une chanson. Au passé simple :', ['elle chanta', 'elle chantat', 'elle chantit'], '1er groupe : -a.'),
  Q('Ils (finir) le combat. Au passé simple :', ['ils finirent', 'ils finèrent', 'ils finissaient'], 'Finir → ils finirent.'),
  Q('Il (dire) la vérité. Au passé simple :', ['il dit', 'il disa', 'il disait'], 'Dire → il dit.'),
  Q('Dans un récit, le passé simple sert aux…', ['actions principales', 'descriptions', 'habitudes'], 'Actions = passé simple.'),
  TRI('Imparfait ou passé simple ?', ['Imparfait', 'Passé simple'], [['il marchait', 0], ['il marcha', 1], ['ils parlaient', 0], ['ils parlèrent', 1]], '-ait/-aient : imparfait.'),
  Q('Vous (aimer) ce conte. Au passé simple :', ['vous aimâtes', 'vous aimiez', 'vous aimates'], 'Vous → -âtes avec l’accent.'),
] },

// ═════════════ MATHS ═════════════
{ id: 'decimaux', e: '🔢', t: 'Les nombres décimaux', mat: 'Maths', cl: '6e', levels: [
  LVL('🔢', 'Lire un nombre décimal', 'Partie entière et partie décimale', [
    ['🪙', 'Deux parties', 'Dans <b>12,35</b> : 12 est la <b>partie entière</b>, 35 est la <b>partie décimale</b>. La virgule les sépare.', 'Avant la virgule : les entiers.', 'coins euro'],
    ['📊', 'Les rangs', 'Après la virgule : les <b>dixièmes</b>, puis les <b>centièmes</b>, puis les <b>millièmes</b>. Dans 4,27 : 2 dixièmes et 7 centièmes.', 'Dixièmes, centièmes, millièmes.', 'ruler centimeters'],
    ['💶', 'Comme l’argent', '3,50 € = 3 euros et 50 centimes. 1 centime = 1 centième d’euro.', '100 centimes = 1 euro.', 'price tag euro'],
  ], [
    Q('Dans 25,68 , quelle est la partie entière ?', ['25', '68', '25,68'], 'La partie entière est avant la virgule.'),
    Q('Dans 7,43 , quel est le chiffre des dixièmes ?', ['4', '3', '7'], 'Le 1er chiffre après la virgule : les dixièmes.', 'Juste après la virgule.'),
    Q('Dans 0,159 , quel est le chiffre des millièmes ?', ['9', '5', '1'], 'Le 3e chiffre après la virgule.'),
    Q('Comment écrit-on « trois unités et sept centièmes » ?', ['3,07', '3,7', '3,70'], 'Les centièmes sont au 2e rang : 3,07.', 'Il n’y a pas de dixièmes : mets un 0.'),
  ]),
  LVL('⚖️', 'Comparer', 'Lequel est le plus grand ?', [
    ['1️⃣', 'D’abord la partie entière', 'On compare d’abord les parties entières : 12,1 > 9,87 car 12 > 9.', 'Avant la virgule d’abord.', 'scale balance'],
    ['🔟', 'Puis chiffre par chiffre', 'Si c’est pareil, on compare les dixièmes, puis les centièmes : 3,52 > 3,48 car 5 > 4.', 'Rang par rang.', 'race podium'],
    ['🎭', 'Le piège des zéros', '2,5 = 2,50 = 2,500. Et 2,5 est <b>plus grand</b> que 2,45 ! Ajoute des zéros pour avoir autant de chiffres.', '2,50 > 2,45.', 'zero number'],
  ], [
    Q('Quel nombre est le plus grand ?', ['6,4', '6,38', '6,09'], '6,40 > 6,38 > 6,09 : compare les dixièmes.'),
    Q('Vrai ou faux : 3,7 = 3,70', ['Vrai', 'Faux'], 'Un zéro à la fin de la partie décimale ne change rien.'),
    ORD('Range du plus petit au plus grand.', ['1,05', '1,2', '1,25', '1,5'], 'Écris-les avec 2 chiffres : 1,05 ; 1,20 ; 1,25 ; 1,50.'),
    Q('Quel nombre est entre 4,1 et 4,2 ?', ['4,15', '4,25', '4,01'], '4,10 < 4,15 < 4,20.'),
  ]),
  LVL('➕', 'Calculer', 'Additionner et soustraire', [
    ['📏', 'Aligner les virgules', 'Pour poser une addition, on aligne les <b>virgules</b> les unes sous les autres, puis les chiffres de même rang.', 'Virgule sous virgule.', 'math notebook'],
    ['🧮', 'Compléter avec des zéros', '5,2 + 3,45 : on écrit 5,20 + 3,45 = 8,65.', 'Même nombre de chiffres après la virgule.', 'calculator'],
    ['✖️', 'Multiplier par 10, 100', '× 10 : la virgule recule d’un rang vers la droite. 3,45 × 10 = 34,5 ; 3,45 × 100 = 345.', '× 10 = 1 rang, × 100 = 2 rangs.', 'arrow right'],
  ], [
    Q('2,5 + 1,25 = ?', ['3,75', '3,30', '1,50'], '2,50 + 1,25 = 3,75.'),
    Q('7,4 − 2,15 = ?', ['5,25', '5,35', '5,15'], '7,40 − 2,15 = 5,25.'),
    Q('4,56 × 10 = ?', ['45,6', '456', '4,560'], 'La virgule se déplace d’un rang vers la droite.'),
    Q('0,8 × 100 = ?', ['80', '8', '800'], '0,8 = 0,80 → 80.'),
  ]),
], final: [
  Q('Dans 5,32 , le chiffre des centièmes est…', ['2', '3', '5'], '2e chiffre après la virgule.'),
  Q('Quel nombre est le plus petit ?', ['0,09', '0,1', '0,19'], '0,09 < 0,10 < 0,19.'),
  Q('3,6 + 2,7 = ?', ['6,3', '5,13', '6,13'], '3,6 + 2,7 = 6,3.'),
  Q('12,5 × 100 = ?', ['1 250', '125', '12 500'], 'Deux rangs : 1 250.'),
  ORD('Range du plus petit au plus grand.', ['0,7', '0,75', '0,8', '1,02'], 'Compare rang par rang.'),
  Q('1 € 25 centimes s’écrit…', ['1,25 €', '1,025 €', '12,5 €'], '25 centimes = 25 centièmes d’euro.'),
] },

{ id: 'perimetre', e: '📐', t: 'Périmètre et aire', mat: 'Maths', cl: '6e', levels: [
  LVL('🧵', 'Le périmètre', 'Le tour de la figure', [
    ['🧵', 'C’est quoi ?', 'Le <b>périmètre</b> est la longueur du <b>tour</b> d’une figure. Imagine une fourmi qui en fait le tour : c’est la distance parcourue.', 'Périmètre = le tour.', 'garden fence'],
    ['⬜', 'Carré et rectangle', 'Carré de côté c : P = 4 × c. Rectangle : P = 2 × (longueur + largeur).', 'Rectangle : (L + l) × 2.', 'rectangle table'],
    ['⭕', 'Le cercle', 'Le périmètre d’un cercle s’appelle aussi la circonférence : P = 2 × π × rayon (π ≈ 3,14).', 'π ≈ 3,14.', 'round clock'],
  ], [
    Q('Un carré a des côtés de 5 cm. Son périmètre ?', ['20 cm', '25 cm', '10 cm'], '4 × 5 = 20 cm.'),
    Q('Un rectangle mesure 6 cm sur 2 cm. Son périmètre ?', ['16 cm', '12 cm', '8 cm'], '(6 + 2) × 2 = 16 cm.'),
    Q('Le périmètre se mesure en…', ['cm, m, km', 'cm², m²', 'kg'], 'C’est une longueur.'),
    Q('Un triangle a des côtés de 3, 4 et 5 cm. Son périmètre ?', ['12 cm', '60 cm', '7 cm'], 'On additionne : 3 + 4 + 5 = 12 cm.'),
  ]),
  LVL('🟩', 'L’aire', 'La surface', [
    ['🟩', 'C’est quoi ?', 'L’<b>aire</b> est la <b>surface</b> à l’intérieur d’une figure. C’est ce qu’on peindrait ou recouvrirait de carrelage.', 'Aire = l’intérieur.', 'tiled floor'],
    ['▦', 'Les unités au carré', 'On mesure l’aire en <b>cm²</b>, m², km². 1 cm² = un carré de 1 cm de côté.', 'Aire → unité²', 'square grid paper'],
    ['✖️', 'Les formules', 'Carré : A = c × c. Rectangle : A = L × l. Triangle rectangle : A = (base × hauteur) ÷ 2.', 'Rectangle : longueur × largeur.', 'carpet room'],
  ], [
    Q('Un carré a des côtés de 4 cm. Son aire ?', ['16 cm²', '16 cm', '8 cm²'], '4 × 4 = 16 cm².'),
    Q('Un rectangle de 7 m sur 3 m. Son aire ?', ['21 m²', '20 m²', '10 m²'], '7 × 3 = 21 m².'),
    Q('Une pièce fait 5 m sur 4 m. Combien de m² de moquette faut-il ?', ['20 m²', '18 m²', '9 m²'], 'Aire = 5 × 4 = 20 m².'),
    Q('Un triangle rectangle a une base de 6 cm et une hauteur de 4 cm. Son aire ?', ['12 cm²', '24 cm²', '10 cm²'], '(6 × 4) ÷ 2 = 12 cm².', 'C’est la moitié d’un rectangle.'),
  ]),
  LVL('⚖️', 'Ne pas confondre', 'Périmètre ou aire ?', [
    ['🤔', 'Bien lire la question', 'Clôture, ruban, tour → <b>périmètre</b>. Peinture, carrelage, gazon → <b>aire</b>.', 'Le tour ou la surface ?', 'paint roller wall'],
    ['🔀', 'Pas liés', 'Deux figures peuvent avoir le même périmètre et pas la même aire ! Un rectangle 1 × 5 et un carré 3 × 3 ont tous les deux P = 12, mais A = 5 et A = 9.', 'Même tour ≠ même surface.', 'measuring tape'],
    ['📏', 'Mêmes unités', 'Avant de calculer, mets toutes les longueurs dans la <b>même unité</b> : 2 m et 50 cm → 200 cm et 50 cm.', 'Convertis d’abord.', 'tape measure'],
  ], [
    TRI('Périmètre ou aire ?', ['Périmètre', 'Aire'], [['Poser une clôture', 0], ['Repeindre un mur', 1], ['Faire le tour d’un stade', 0], ['Semer du gazon', 1]], 'Le tour → périmètre. La surface → aire.'),
    Q('Un rectangle de 2 m sur 50 cm. Son périmètre ?', ['500 cm', '104 cm', '52 cm'], '200 + 50 + 200 + 50 = 500 cm.'),
    Q('Vrai ou faux : deux figures de même périmètre ont la même aire.', ['Faux', 'Vrai'], '1 × 5 et 3 × 3 : même tour, surfaces différentes.'),
    Q('On veut entourer un jardin carré de 10 m de côté. Longueur de grillage ?', ['40 m', '100 m', '20 m'], 'C’est le périmètre : 4 × 10.'),
  ]),
], final: [
  Q('Périmètre d’un carré de 9 cm de côté ?', ['36 cm', '81 cm', '18 cm'], '4 × 9.'),
  Q('Aire d’un rectangle de 8 cm sur 5 cm ?', ['40 cm²', '26 cm²', '13 cm²'], '8 × 5.'),
  Q('L’aire se mesure en…', ['cm²', 'cm', 'L'], 'Une surface : unité au carré.'),
  Q('Aire d’un carré de 6 m de côté ?', ['36 m²', '24 m²', '12 m²'], '6 × 6.'),
  TRI('Quelle unité ?', ['Longueur', 'Aire'], [['km', 0], ['m²', 1], ['cm', 0], ['cm²', 1]], 'Le petit ² indique une aire.'),
  Q('Périmètre d’un rectangle de 10 cm sur 3 cm ?', ['26 cm', '30 cm', '13 cm'], '(10 + 3) × 2.'),
] },

{ id: 'proportion', e: '⚖️', t: 'La proportionnalité', mat: 'Maths', cl: '6e', levels: [
  LVL('🍎', 'Reconnaître', 'C’est proportionnel ou pas ?', [
    ['🍎', 'L’idée', 'Deux quantités sont <b>proportionnelles</b> si quand l’une double, l’autre double aussi. 1 pomme = 2 €, 3 pommes = 6 €.', 'Double → double.', 'apples market'],
    ['✖️', 'Le coefficient', 'On passe d’une ligne à l’autre en multipliant toujours par le <b>même nombre</b> : le coefficient de proportionnalité.', 'Toujours le même × .', 'multiplication table'],
    ['🚫', 'Contre-exemple', 'L’âge et la taille ne sont pas proportionnels : à 10 ans on ne mesure pas 2 fois plus qu’à 5 ans.', 'Pas toujours proportionnel !', 'child height measure'],
  ], [
    Q('1 cahier coûte 3 €. 4 cahiers coûtent…', ['12 €', '7 €', '10 €'], '4 × 3 = 12 €.'),
    Q('Un tableau proportionnel : 2 → 10 et 5 → ?', ['25', '13', '20'], 'Coefficient × 5 : 5 × 5 = 25.', 'Par combien multiplies-tu 2 pour avoir 10 ?'),
    TRI('Proportionnel ou pas ?', ['Proportionnel', 'Pas proportionnel'], [['Prix et nombre de baguettes', 0], ['Âge et taille', 1], ['Litres d’essence et prix', 0], ['Âge et pointure', 1]], 'Le prix suit la quantité ; l’âge ne suit pas la taille.'),
    Q('3 stylos coûtent 6 €. Combien coûte 1 stylo ?', ['2 €', '3 €', '18 €'], '6 ÷ 3 = 2 €.'),
  ]),
  LVL('🛠️', 'Calculer', 'Trouver une valeur', [
    ['1️⃣', 'Passer par 1', 'On cherche d’abord la valeur pour <b>une</b> unité. 4 croissants = 6 € → 1 croissant = 1,50 € → 7 croissants = 10,50 €.', 'Passe par 1.', 'croissants bakery'],
    ['➕', 'Additionner', 'Si 2 kg = 6 € et 3 kg = 9 €, alors 5 kg = 6 + 9 = 15 €.', '2 + 3 = 5, donc 6 + 9.', 'scale vegetables'],
    ['🍰', 'Les recettes', 'Une recette pour 4 personnes → pour 8 personnes, on <b>double</b> tout.', 'Recette ×2 = tout ×2.', 'baking cake ingredients'],
  ], [
    Q('Recette pour 4 : 200 g de farine. Pour 8 personnes ?', ['400 g', '208 g', '800 g'], '8 = 4 × 2, donc 200 × 2.'),
    Q('5 kg de pommes coûtent 10 €. 1 kg coûte…', ['2 €', '5 €', '50 €'], '10 ÷ 5 = 2 €.'),
    Q('Une voiture fait 60 km en 1 h. En 3 h ?', ['180 km', '63 km', '120 km'], '60 × 3 = 180 km.'),
    Q('2 places de cinéma = 14 €. 3 places ?', ['21 €', '17 €', '42 €'], '1 place = 7 € → 3 × 7 = 21 €.'),
  ]),
  LVL('💯', 'Les pourcentages', 'Sur 100', [
    ['💯', 'C’est quoi ?', '<b>25 %</b> veut dire « 25 sur 100 ». 50 % = la moitié, 25 % = le quart, 10 % = un dixième.', '% = sur 100.', 'sale discount sign'],
    ['🏷️', 'Les soldes', '−10 % sur 40 € : 10 % de 40 = 4 €. Nouveau prix : 40 − 4 = 36 €.', '10 % = diviser par 10.', 'shopping bags'],
    ['🧮', 'Calculer', 'Pour prendre 20 % d’un nombre : on le multiplie par 20 et on divise par 100.', 'x % de N = N × x ÷ 100.', 'calculator homework'],
  ], [
    Q('50 % de 30, c’est…', ['15', '50', '3'], '50 % = la moitié.'),
    Q('10 % de 70, c’est…', ['7', '10', '0,7'], '70 ÷ 10 = 7.'),
    Q('Un jeu à 20 € est soldé à −25 %. Combien économise-t-on ?', ['5 €', '25 €', '15 €'], '25 % = le quart de 20.'),
    Q('Dans une classe de 20 élèves, 10 sont des filles. Quel pourcentage ?', ['50 %', '10 %', '20 %'], '10 sur 20 = la moitié.'),
  ]),
], final: [
  Q('6 œufs pour 3 personnes. Pour 9 personnes ?', ['18 œufs', '12 œufs', '9 œufs'], '9 = 3 × 3.'),
  Q('25 % de 80, c’est…', ['20', '25', '40'], 'Le quart de 80.'),
  Q('8 bonbons = 2 €. 1 bonbon = ?', ['0,25 €', '4 €', '0,5 €'], '2 ÷ 8 = 0,25 €.'),
  Q('Vrai ou faux : l’âge et la taille sont proportionnels.', ['Faux', 'Vrai'], 'On ne grandit pas toujours au même rythme.'),
  Q('Un vélo roule à 15 km/h. En 2 h ?', ['30 km', '17 km', '15 km'], '15 × 2.'),
  Q('Prix 50 €, réduction −10 %. Nouveau prix ?', ['45 €', '40 €', '5 €'], '10 % de 50 = 5 → 45 €.'),
] },

{ id: 'relatifs', e: '🌡️', t: 'Les nombres relatifs', mat: 'Maths', cl: '5e', levels: [
  LVL('🌡️', 'Découvrir', 'Positifs et négatifs', [
    ['🌡️', 'Sous zéro', 'Un nombre <b>négatif</b> est plus petit que 0 : −5 °C en hiver. Un nombre <b>positif</b> est plus grand que 0 : +20 °C.', 'Négatif = sous zéro.', 'snow thermometer'],
    ['🏢', 'L’ascenseur', 'Étage −2 = 2 étages <b>sous</b> le rez-de-chaussée (0). Étage +3 = 3 étages au-dessus.', 'Le 0, c’est le rez-de-chaussée.', 'elevator buttons'],
    ['📏', 'La droite graduée', 'Sur une droite graduée, les négatifs sont à <b>gauche</b> de 0, les positifs à droite.', 'Gauche = négatif.', 'number line'],
  ], [
    Q('Il fait 3 degrés sous zéro. On écrit…', ['−3 °C', '+3 °C', '3 °C'], 'Sous zéro = négatif.'),
    Q('Sur une droite graduée, −4 est…', ['à gauche de 0', 'à droite de 0', 'sur 0'], 'Les négatifs sont à gauche.'),
    TRI('Positif ou négatif ?', ['Positif', 'Négatif'], [['+7', 0], ['−2', 1], ['12', 0], ['−0,5', 1]], 'Le signe − indique un négatif.'),
    Q('Un plongeur est à 10 m sous la mer. Son altitude ?', ['−10 m', '+10 m', '0 m'], 'Sous le niveau de la mer = négatif.'),
  ]),
  LVL('⚖️', 'Comparer', 'Le plus grand, le plus petit', [
    ['❄️', 'Plus froid = plus petit', '−8 °C est plus froid que −2 °C : donc <b>−8 < −2</b>.', 'Plus loin à gauche = plus petit.', 'frozen lake'],
    ['🏆', 'Un positif gagne toujours', 'Tout nombre positif est plus grand que tout nombre négatif : +1 > −100.', 'Positif > négatif.', 'trophy'],
    ['🪞', 'La distance à zéro', '−5 et +5 sont à la même distance de 0 : ce sont des nombres <b>opposés</b>.', 'L’opposé de 5, c’est −5.', 'mirror reflection'],
  ], [
    Q('Quel nombre est le plus petit ?', ['−9', '−3', '0'], '−9 est le plus à gauche.'),
    ORD('Range du plus petit au plus grand.', ['−7', '−2', '0', '4'], 'De gauche à droite sur la droite graduée.'),
    Q('Quel est l’opposé de −6 ?', ['6', '−6', '0'], 'Même distance à 0, de l’autre côté.'),
    Q('Vrai ou faux : −1 > −10', ['Vrai', 'Faux'], '−1 est plus près de 0, il est plus grand.'),
  ]),
  LVL('➕', 'Additionner', 'Gagner et perdre', [
    ['💰', 'Gagner, perdre', 'Pense à de l’argent : +5 = je gagne 5 €, −3 = je perds 3 €. (+5) + (−3) = +2.', 'Gains et dettes.', 'piggy bank coins'],
    ['🟰', 'Même signe', 'Même signe : on <b>additionne</b> et on garde le signe. (−4) + (−3) = −7.', 'Deux dettes = plus de dette.', 'debt bills'],
    ['⚔️', 'Signes différents', 'Signes différents : on fait la <b>différence</b> et on garde le signe du plus « fort ». (−9) + (+4) = −5.', 'Le plus loin de 0 l’emporte.', 'tug of war'],
  ], [
    Q('(+6) + (−2) = ?', ['+4', '+8', '−4'], 'Je gagne 6, je perds 2 : +4.'),
    Q('(−5) + (−5) = ?', ['−10', '0', '+10'], 'Deux pertes : −10.'),
    Q('(−8) + (+3) = ?', ['−5', '+5', '−11'], 'Différence 5, le signe de 8 : −5.'),
    Q('Il fait −2 °C, la température monte de 7 °C. Il fait…', ['+5 °C', '−9 °C', '+9 °C'], '(−2) + 7 = +5.'),
  ]),
], final: [
  Q('Quel nombre est le plus grand ?', ['−1', '−5', '−12'], 'Le plus proche de 0.'),
  Q('(−3) + (−4) = ?', ['−7', '+7', '−1'], 'Même signe : on additionne.'),
  Q('(+10) + (−6) = ?', ['+4', '−4', '+16'], 'Différence 4, signe de 10.'),
  Q('L’opposé de 8 est…', ['−8', '8', '0'], 'De l’autre côté de 0.'),
  ORD('Range du plus petit au plus grand.', ['−10', '−1', '1', '10'], 'De gauche à droite.'),
  Q('Un sous-marin à −50 m remonte de 20 m. Il est à…', ['−30 m', '−70 m', '+30 m'], '(−50) + 20 = −30.'),
] },

{ id: 'priorites', e: '🧮', t: 'Les priorités de calcul', mat: 'Maths', cl: '5e', levels: [
  LVL('✖️', 'Multiplication d’abord', '× et ÷ avant + et −', [
    ['✖️', 'La règle', 'Dans un calcul sans parenthèses, on fait d’abord les <b>multiplications et divisions</b>, puis les additions et soustractions.', '× ÷ avant + −.', 'math blackboard'],
    ['🧪', 'Exemple', '3 + 4 × 2 = 3 + 8 = <b>11</b> (et pas 14 !).', 'Souligne la multiplication.', 'pencil notebook'],
    ['➡️', 'De gauche à droite', 'S’il n’y a que des + et des −, on calcule de gauche à droite : 10 − 3 + 2 = 7 + 2 = 9.', 'Comme on lit.', 'reading arrow'],
  ], [
    Q('5 + 3 × 2 = ?', ['11', '16', '10'], '3 × 2 = 6, puis 5 + 6 = 11.'),
    Q('20 − 4 × 3 = ?', ['8', '48', '12'], '4 × 3 = 12, puis 20 − 12 = 8.'),
    Q('12 − 5 + 3 = ?', ['10', '4', '20'], 'De gauche à droite : 7 + 3.'),
    Q('18 ÷ 3 + 2 = ?', ['8', '3,6', '6'], '18 ÷ 3 = 6, puis + 2.'),
  ]),
  LVL('( )', 'Les parenthèses', 'Elles passent en premier', [
    ['🎁', 'Priorité absolue', 'Les calculs <b>entre parenthèses</b> se font en premier : (3 + 4) × 2 = 7 × 2 = 14.', 'Parenthèses = VIP.', 'gift box'],
    ['🪆', 'Parenthèses dans parenthèses', 'On commence par les parenthèses les plus à l’intérieur : 2 × (10 − (3 + 1)) = 2 × (10 − 4) = 12.', 'De l’intérieur vers l’extérieur.', 'russian dolls'],
    ['📝', 'Écrire les étapes', 'On écrit une ligne par étape, et on souligne ce qu’on calcule. Moins d’erreurs !', 'Une étape = une ligne.', 'homework writing'],
  ], [
    Q('(2 + 5) × 3 = ?', ['21', '17', '30'], '2 + 5 = 7, puis × 3.'),
    Q('4 × (6 − 1) = ?', ['20', '23', '24'], '6 − 1 = 5, puis 4 × 5.'),
    Q('(10 − 4) ÷ 2 = ?', ['3', '8', '−2'], '10 − 4 = 6, puis 6 ÷ 2.'),
    Q('3 × (2 + (4 − 1)) = ?', ['15', '21', '18'], '4 − 1 = 3, 2 + 3 = 5, 3 × 5 = 15.'),
  ]),
  LVL('🎯', 'S’entraîner', 'Tout mélanger', [
    ['📋', 'L’ordre complet', '1) Parenthèses. 2) × et ÷. 3) + et −, de gauche à droite.', 'P, puis × ÷, puis + −.', 'checklist'],
    ['🔍', 'Vérifier', 'Après le calcul, relis : as-tu oublié une multiplication cachée ?', 'Relis avant de répondre.', 'magnifying glass'],
    ['🛒', 'Dans la vie', '3 cahiers à 2 € et 1 stylo à 1 € : 3 × 2 + 1 = 7 €.', 'Le × vient naturellement.', 'school supplies'],
  ], [
    Q('2 + 3 × (4 + 1) = ?', ['17', '25', '15'], '4 + 1 = 5, 3 × 5 = 15, 2 + 15 = 17.'),
    ORD('Dans quel ordre calcule-t-on ?', ['Parenthèses', 'Multiplications et divisions', 'Additions et soustractions'], 'Parenthèses, puis × ÷, puis + −.'),
    Q('4 paquets de 3 bonbons et 2 bonbons en plus. Le bon calcul ?', ['4 × 3 + 2', '4 + 3 × 2', '(4 + 3) × 2'], '4 × 3 = 12, + 2 = 14 bonbons.'),
    Q('30 − 2 × (5 + 5) = ?', ['10', '280', '20'], '5 + 5 = 10, 2 × 10 = 20, 30 − 20 = 10.'),
  ]),
], final: [
  Q('6 + 2 × 5 = ?', ['16', '40', '13'], '× d’abord.'),
  Q('(6 + 2) × 5 = ?', ['40', '16', '13'], 'Parenthèses d’abord.'),
  Q('15 − 3 × 4 = ?', ['3', '48', '12'], '3 × 4 = 12.'),
  Q('24 ÷ (2 + 4) = ?', ['4', '16', '12'], '2 + 4 = 6.'),
  Q('8 − 3 + 1 = ?', ['6', '4', '12'], 'De gauche à droite.'),
  Q('2 × 3 + 4 × 5 = ?', ['26', '50', '70'], '6 + 20 = 26.'),
] },

// ═════════════ ANGLAIS ═════════════
{ id: 'tobe', e: '🇬🇧', t: 'To be et have got', mat: 'Anglais', cl: '6e', levels: [
  LVL('🙂', 'To be (être)', 'I am, you are…', [
    ['🙂', 'Les formes', 'I <b>am</b>, you <b>are</b>, he/she/it <b>is</b>, we <b>are</b>, they <b>are</b>.', 'I am, he is, they are.', 'smiling kids'],
    ['✂️', 'Les formes courtes', 'I’m, you’re, he’s, she’s, it’s, we’re, they’re. À l’oral, on dit presque toujours la forme courte.', 'I’m = I am.', 'friends chatting'],
    ['🚫', 'La négation', 'On ajoute <b>not</b> : I am not, he is not (isn’t), they are not (aren’t).', 'Isn’t, aren’t.', 'no sign'],
  ], [
    Q('She ___ my sister.', ['is', 'are', 'am'], 'He/she/it → is.'),
    Q('We ___ happy.', ['are', 'is', 'am'], 'We → are.'),
    PAIR('Relie la forme longue à la forme courte.', [['I am', 'I’m'], ['they are', 'they’re'], ['it is', 'it’s']], 'On remplace la lettre manquante par une apostrophe.'),
    Q('Quelle phrase est négative ?', ['He isn’t tired.', 'He is tired.', 'Is he tired?'], 'Isn’t = is not.'),
  ]),
  LVL('🎒', 'Have got (avoir)', 'I have got a dog', [
    ['🎒', 'Les formes', 'I <b>have got</b>, you have got, he/she/it <b>has got</b>, we have got, they have got.', 'He/she/it → has.', 'school backpack'],
    ['✂️', 'Formes courtes', 'I’ve got, he’s got, they’ve got. Attention : <b>he’s got</b> = he has got.', 'He’s got = il a.', 'dog pet'],
    ['❓', 'La question', 'On inverse : <b>Have</b> you got a pet? <b>Has</b> she got a bike? Réponse : Yes, I have / No, she hasn’t.', 'Have/Has au début.', 'bicycle'],
  ], [
    Q('He ___ a cat.', ['has got', 'have got', 'is got'], 'He → has got.'),
    Q('They ___ two brothers.', ['have got', 'has got', 'are got'], 'They → have got.'),
    Q('« Has she got a phone? » — « No, she ___ »', ['hasn’t', 'isn’t', 'haven’t'], 'Réponse courte avec has → hasn’t.'),
    Q('« I’ve got » veut dire…', ['j’ai', 'je suis', 'je vais'], 'I’ve got = I have got = j’ai.'),
  ]),
  LVL('🗣️', 'Se présenter', 'Hello, I’m…', [
    ['👋', 'Mon nom et mon âge', 'My name <b>is</b> Léa. I <b>am</b> eleven (years old). En anglais, l’âge se dit avec <b>to be</b> !', 'I am 11 (pas « I have 11 »).', 'girl waving hello'],
    ['🏠', 'D’où je viens', 'I’m from France. I live in Paris.', 'From = de.', 'eiffel tower'],
    ['🐶', 'Ce que j’ai', 'I’ve got a dog and a brother. I haven’t got a sister.', 'Have got pour ce qu’on possède.', 'family dog'],
  ], [
    Q('Comment dit-on « J’ai 12 ans » ?', ['I am twelve.', 'I have twelve.', 'I have got twelve.'], 'L’âge se dit avec to be.'),
    Q('« I’m from Spain » veut dire…', ['je viens d’Espagne', 'je vais en Espagne', 'j’aime l’Espagne'], 'From = de, origine.'),
    TRI('To be ou have got ?', ['to be', 'have got'], [['I ___ 11.', 0], ['I ___ a bike.', 1], ['She ___ French.', 0], ['He ___ two cats.', 1]], 'L’âge et la nationalité avec be ; la possession avec have got.'),
    Q('Complète : « My name ___ Tom. »', ['is', 'are', 'has'], 'My name → is.'),
  ]),
], final: [
  Q('I ___ eleven years old.', ['am', 'have', 'is'], 'L’âge avec to be.'),
  Q('She ___ got a sister.', ['has', 'have', 'is'], 'She → has got.'),
  Q('They ___ English.', ['are', 'is', 'am'], 'They → are.'),
  Q('Have you got a pet? — Yes, I ___', ['have', 'am', 'has'], 'Réponse courte avec have.'),
  Q('« He isn’t » veut dire…', ['il n’est pas', 'il n’a pas', 'il est'], 'Isn’t = is not.'),
  PAIR('Relie chaque sujet au verbe be.', [['I', 'am'], ['he', 'is'], ['we', 'are']], 'I am, he is, we are.'),
] },

{ id: 'presentsimple', e: '⏰', t: 'Le présent simple (anglais)', mat: 'Anglais', cl: '6e', levels: [
  LVL('⏰', 'À quoi il sert', 'Les habitudes', [
    ['⏰', 'Les habitudes', 'Le <b>present simple</b> sert à parler des <b>habitudes</b> et des vérités : I play football every Saturday.', 'Every day, always, usually…', 'alarm clock morning'],
    ['📆', 'Les mots qui l’annoncent', 'Always (toujours), usually (d’habitude), often (souvent), sometimes (parfois), never (jamais), every day.', 'Ces mots = présent simple.', 'calendar week'],
    ['🌍', 'Les vérités', 'The sun rises in the east. Water boils at 100 °C.', 'Toujours vrai.', 'sunrise'],
  ], [
    Q('« I usually walk to school. » La phrase parle…', ['d’une habitude', 'du passé', 'du futur'], 'Usually = d’habitude.'),
    Q('« Never » veut dire…', ['jamais', 'toujours', 'souvent'], 'Never = jamais.'),
    PAIR('Relie chaque mot à sa traduction.', [['always', 'toujours'], ['often', 'souvent'], ['sometimes', 'parfois']], 'Always, often, sometimes.'),
    Q('Quelle phrase est au présent simple ?', ['I play tennis every Sunday.', 'I played tennis.', 'I will play tennis.'], 'Every Sunday : une habitude.'),
  ]),
  LVL('🐍', 'Le -s de he, she, it', 'La règle d’or', [
    ['🐍', 'Le s qui siffle', 'Avec <b>he, she, it</b>, on ajoute un <b>-s</b> au verbe : I play → she play<b>s</b>.', 'He, she, it → -s !', 'snake'],
    ['🔤', '-es et -ies', 'Verbes en -o, -sh, -ch, -x, -ss : <b>-es</b> (he goes, she watches). Consonne + y : <b>-ies</b> (he studies).', 'Go → goes, study → studies.', 'boy studying'],
    ['⭐', 'Have → has', 'Le verbe have devient <b>has</b> : she has breakfast.', 'He has.', 'breakfast table'],
  ], [
    Q('She ___ (like) chocolate.', ['likes', 'like', 'liking'], 'She → -s.'),
    Q('He ___ (watch) TV.', ['watches', 'watchs', 'watch'], 'Verbe en -ch → -es.'),
    Q('My brother ___ (study) English.', ['studies', 'studys', 'study'], 'Consonne + y → -ies.'),
    TRI('Avec ou sans -s ?', ['Avec -s', 'Sans -s'], [['she', 0], ['they', 1], ['it', 0], ['I', 1]], 'Seulement he, she, it.'),
  ]),
  LVL('❓', 'Négation et question', 'Do et does', [
    ['🚫', 'La négation', 'I <b>don’t</b> like spinach. She <b>doesn’t</b> like spinach. Après doesn’t, plus de -s au verbe !', 'She doesn’t like (pas likes).', 'kid refusing food'],
    ['❓', 'La question', '<b>Do</b> you like pizza? <b>Does</b> he like pizza? Réponse : Yes, I do / No, he doesn’t.', 'Do/Does au début.', 'pizza slice'],
    ['🎯', 'Un seul -s', 'Le -s passe dans <b>does</b>, donc le verbe reste nu : Does she play? (pas « does she plays »).', 'Un seul s par phrase.', 'target'],
  ], [
    Q('He ___ like fish.', ['doesn’t', 'don’t', 'isn’t'], 'He → doesn’t.'),
    Q('___ they speak French?', ['Do', 'Does', 'Are'], 'They → Do.'),
    Q('Quelle phrase est correcte ?', ['Does she play the piano?', 'Does she plays the piano?', 'Do she play the piano?'], 'Le -s est dans does : le verbe reste nu.'),
    Q('« Do you like football? » — « No, I ___ »', ['don’t', 'doesn’t', 'not'], 'Réponse courte : No, I don’t.'),
  ]),
], final: [
  Q('My sister ___ (go) to school by bus.', ['goes', 'go', 'gos'], 'Go → goes.'),
  Q('I ___ (not like) rain.', ['don’t like', 'doesn’t like', 'not like'], 'I → don’t.'),
  Q('___ your dad work in Paris?', ['Does', 'Do', 'Is'], 'Your dad = he → does.'),
  Q('Le présent simple sert à parler…', ['des habitudes', 'du passé', 'de ce qui se passe en ce moment précis'], 'Habitudes et vérités.'),
  Q('It ___ (rain) a lot in England.', ['rains', 'rain', 'raines'], 'It → -s.'),
  Q('She doesn’t ___ coffee.', ['drink', 'drinks', 'drinking'], 'Après doesn’t, verbe nu.'),
] },

// ═════════════ HISTOIRE ═════════════
{ id: 'grece', e: '🏛️', t: 'La Grèce antique', mat: 'Histoire-Géo', cl: '6e', levels: [
  LVL('🏛️', 'Les cités grecques', 'Un même peuple, plusieurs cités', [
    ['🏛️', 'Les cités', 'Les Grecs vivaient dans des <b>cités</b> indépendantes : une ville et ses campagnes, avec ses lois. Les plus célèbres : <b>Athènes</b> et <b>Sparte</b>.', 'Cité = ville + campagne + lois.', 'ancient greek city ruins'],
    ['🤝', 'Un même monde', 'Même s’ils se faisaient parfois la guerre, les Grecs partageaient la même <b>langue</b>, les mêmes <b>dieux</b> et les mêmes récits.', 'Langue + dieux + récits communs.', 'greek temple'],
    ['🏅', 'Les Jeux olympiques', 'Tous les 4 ans, les Grecs se réunissaient à <b>Olympie</b> pour des jeux en l’honneur de <b>Zeus</b>. Les premiers datent de 776 av. J.-C.', 'Olympie, tous les 4 ans.', 'olympic stadium ancient'],
  ], [
    Q('Une cité grecque, c’est…', ['une ville et ses campagnes, avec ses lois', 'un pays entier', 'un temple'], 'Chaque cité était indépendante.'),
    Q('Les Jeux olympiques avaient lieu en l’honneur de…', ['Zeus', 'Jupiter', 'Ra'], 'Zeus, roi des dieux grecs.'),
    Q('Les Jeux olympiques avaient lieu tous les…', ['4 ans', 'ans', '10 ans'], 'Comme aujourd’hui !'),
    PAIR('Relie chaque cité à ce qui la rend célèbre.', [['Athènes', 'la démocratie'], ['Sparte', 'ses guerriers'], ['Olympie', 'les jeux']], 'Athènes invente la démocratie ; Sparte forme des soldats.'),
  ]),
  LVL('⚡', 'Les dieux et les héros', 'La mythologie', [
    ['⚡', 'Les dieux de l’Olympe', 'Les Grecs croyaient en <b>plusieurs dieux</b> (polythéisme). Ils vivaient sur le mont <b>Olympe</b> : Zeus (le ciel), Poséidon (la mer), Athéna (la sagesse).', 'Poly = plusieurs.', 'mount olympus'],
    ['🗡️', 'Les héros', 'Les <b>mythes</b> racontent les aventures de héros : <b>Ulysse</b> dans l’Odyssée, <b>Héraclès</b> et ses 12 travaux.', 'Ulysse = l’Odyssée.', 'ancient greek ship'],
    ['📜', 'Homère', 'L’<b>Iliade</b> et l’<b>Odyssée</b> sont attribuées au poète <b>Homère</b>. L’Iliade raconte la guerre de Troie.', 'Homère : Iliade et Odyssée.', 'ancient scroll'],
  ], [
    Q('Le dieu de la mer s’appelle…', ['Poséidon', 'Zeus', 'Apollon'], 'Poséidon et son trident.'),
    Q('Croire en plusieurs dieux s’appelle…', ['le polythéisme', 'le monothéisme', 'la démocratie'], 'Poly = plusieurs.'),
    Q('Qui est le héros de l’Odyssée ?', ['Ulysse', 'Héraclès', 'Achille'], 'L’Odyssée raconte le long retour d’Ulysse.'),
    PAIR('Relie chaque dieu à son domaine.', [['Zeus', 'le ciel et la foudre'], ['Athéna', 'la sagesse'], ['Poséidon', 'la mer']], 'Les dieux de l’Olympe.'),
  ]),
  LVL('🗳️', 'Athènes et la démocratie', 'Le pouvoir au peuple', [
    ['🗳️', 'La démocratie', 'Au Ve siècle av. J.-C., Athènes invente la <b>démocratie</b> : le pouvoir est aux <b>citoyens</b>. Ils votent les lois à l’<b>Ecclésia</b> (l’assemblée).', 'Démo = peuple, cratie = pouvoir.', 'ancient assembly vote'],
    ['👤', 'Qui est citoyen ?', 'Seuls les <b>hommes</b> libres, nés de parents athéniens, et majeurs. Les femmes, les esclaves et les étrangers (métèques) ne votent pas.', 'Une démocratie limitée.', 'greek statue'],
    ['🏺', 'Périclès', '<b>Périclès</b> dirige Athènes à son âge d’or. Il fait construire le <b>Parthénon</b> sur l’Acropole.', 'Parthénon = temple d’Athéna.', 'parthenon acropolis'],
  ], [
    Q('« Démocratie » veut dire…', ['le pouvoir au peuple', 'le pouvoir au roi', 'le pouvoir aux dieux'], 'Démos = peuple, kratos = pouvoir.'),
    TRI('Citoyen athénien ou non ?', ['Citoyen', 'Pas citoyen'], [['un homme libre né de parents athéniens', 0], ['une femme', 1], ['un esclave', 1], ['un étranger (métèque)', 1]], 'Seuls les hommes libres athéniens votaient.'),
    Q('Le Parthénon est un temple dédié à…', ['Athéna', 'Zeus', 'Poséidon'], 'Athéna, protectrice d’Athènes.'),
    Q('L’assemblée des citoyens s’appelle…', ['l’Ecclésia', 'le Sénat', 'l’Olympe'], 'L’Ecclésia votait les lois.'),
  ]),
], final: [
  Q('Quelle cité invente la démocratie ?', ['Athènes', 'Sparte', 'Rome'], 'Au Ve siècle av. J.-C.'),
  Q('Les dieux grecs vivaient sur…', ['le mont Olympe', 'l’Acropole', 'l’île de Crète'], 'Le mont Olympe.'),
  Q('Qui a écrit l’Iliade et l’Odyssée ?', ['Homère', 'Périclès', 'Ulysse'], 'Le poète Homère.'),
  Q('Les femmes votaient-elles à Athènes ?', ['Non', 'Oui', 'Seulement les riches'], 'Démocratie limitée aux hommes citoyens.'),
  Q('Les premiers Jeux olympiques datent de…', ['776 av. J.-C.', '1896', '476'], '776 av. J.-C. (1896 = les jeux modernes).'),
  PAIR('Relie chaque mot à sa définition.', [['cité', 'ville indépendante avec ses lois'], ['mythe', 'récit sur les dieux et les héros'], ['polythéisme', 'croire en plusieurs dieux']], 'Les mots-clés du chapitre.'),
] },

// ═════════════ SVT / PHYSIQUE ═════════════
{ id: 'digestion', e: '🍎', t: 'La digestion', mat: 'SVT', cl: '5e', levels: [
  LVL('👄', 'Le trajet des aliments', 'Le tube digestif', [
    ['👄', 'La bouche', 'La digestion commence dans la <b>bouche</b> : les dents broient, la <b>salive</b> commence à transformer les aliments.', 'Mâcher, c’est déjà digérer.', 'kid eating apple'],
    ['🛣️', 'Le tube digestif', 'Les aliments passent : bouche → <b>œsophage</b> → <b>estomac</b> → <b>intestin grêle</b> → gros intestin.', 'B, Œ, E, IG, GI.', 'human body anatomy'],
    ['🔬', 'L’intestin grêle', 'L’<b>intestin grêle</b> mesure environ 7 mètres ! C’est là que les nutriments passent dans le <b>sang</b>.', '7 m de long, replié.', 'microscope science'],
  ], [
    ORD('Remets le trajet des aliments dans l’ordre.', ['bouche', 'œsophage', 'estomac', 'intestin grêle', 'gros intestin'], 'Du haut vers le bas.'),
    Q('Où commence la digestion ?', ['dans la bouche', 'dans l’estomac', 'dans l’intestin'], 'Dents et salive commencent le travail.'),
    Q('L’intestin grêle mesure environ…', ['7 m', '7 cm', '70 m'], 'Il est très replié dans le ventre.'),
    Q('Le tube qui relie la bouche à l’estomac s’appelle…', ['l’œsophage', 'la trachée', 'l’intestin'], 'La trachée, elle, mène l’air aux poumons.'),
  ]),
  LVL('🧪', 'La transformation', 'Des aliments aux nutriments', [
    ['🧪', 'Les sucs digestifs', 'Des liquides, les <b>sucs digestifs</b> (salive, suc gastrique…), contiennent des <b>enzymes</b> qui découpent les aliments en tout petits morceaux.', 'Enzymes = ciseaux chimiques.', 'chemistry lab'],
    ['🧩', 'Les nutriments', 'Au bout de la digestion, les aliments deviennent des <b>nutriments</b> : assez petits pour passer dans le sang.', 'Aliments → nutriments.', 'healthy food plate'],
    ['🩸', 'L’absorption', 'Dans l’intestin grêle, les nutriments traversent la paroi et passent dans le <b>sang</b> : c’est l’<b>absorption</b>.', 'Absorption = passer dans le sang.', 'blood cells'],
  ], [
    Q('Les enzymes servent à…', ['découper les aliments en petits morceaux', 'colorer les aliments', 'refroidir l’estomac'], 'Ce sont des ciseaux chimiques.'),
    Q('Le passage des nutriments dans le sang s’appelle…', ['l’absorption', 'la respiration', 'la digestion de la bouche'], 'Absorption, dans l’intestin grêle.'),
    Q('Où se fait surtout l’absorption ?', ['dans l’intestin grêle', 'dans la bouche', 'dans l’œsophage'], 'Sa grande surface est faite pour ça.'),
    TRI('Aliment ou nutriment ?', ['Aliment', 'Nutriment'], [['une pomme', 0], ['le glucose', 1], ['un steak', 0], ['les acides aminés', 1]], 'Le nutriment est le tout petit morceau obtenu à la fin.'),
  ]),
  LVL('🥗', 'Bien manger', 'L’équilibre', [
    ['🥗', 'Manger varié', 'Pour être en forme, il faut des aliments de toutes les familles : fruits et légumes, féculents, protéines, produits laitiers.', 'Varié = équilibré.', 'balanced meal'],
    ['💧', 'L’eau', 'La seule boisson indispensable est l’<b>eau</b>. Les sodas contiennent beaucoup de sucre.', 'Eau à volonté.', 'glass of water'],
    ['🥖', 'Les fibres', 'Les <b>fibres</b> (légumes, fruits, pain complet) ne sont pas digérées mais aident le gros intestin à bien fonctionner.', 'Fibres = transit.', 'whole grain bread'],
  ], [
    Q('La seule boisson indispensable est…', ['l’eau', 'le jus d’orange', 'le soda'], 'L’eau suffit.'),
    Q('Un repas équilibré contient…', ['des aliments de plusieurs familles', 'seulement des féculents', 'seulement de la viande'], 'Varier, c’est la clé.'),
    Q('Les fibres sont surtout dans…', ['les fruits et légumes', 'les bonbons', 'l’huile'], 'Et dans le pain complet.'),
    Q('Les fibres aident…', ['le gros intestin', 'les poumons', 'les yeux'], 'Elles facilitent le transit.'),
  ]),
], final: [
  Q('Les nutriments passent dans le sang au niveau…', ['de l’intestin grêle', 'de l’estomac', 'de la bouche'], 'C’est l’absorption.'),
  Q('Quel organe vient juste après l’œsophage ?', ['l’estomac', 'l’intestin grêle', 'la bouche'], 'Bouche, œsophage, estomac.'),
  Q('La salive contient…', ['des enzymes', 'du sang', 'de l’air'], 'Elle commence la digestion.'),
  Q('À la fin de la digestion, les aliments deviennent…', ['des nutriments', 'des enzymes', 'des fibres'], 'Assez petits pour le sang.'),
  ORD('Remets dans l’ordre.', ['bouche', 'estomac', 'intestin grêle', 'gros intestin'], 'Le trajet des aliments.'),
  Q('Vrai ou faux : les fibres sont digérées et passent dans le sang.', ['Faux', 'Vrai'], 'Elles restent dans l’intestin et aident le transit.'),
] },

{ id: 'etatseau', e: '💧', t: 'Les états de l’eau', mat: 'Physique-Chimie', cl: '5e', levels: [
  LVL('🧊', 'Les 3 états', 'Solide, liquide, gaz', [
    ['🧊', 'Solide', 'La <b>glace</b> est de l’eau <b>solide</b> : elle a une forme propre, on peut la tenir.', 'Solide = forme fixe.', 'ice cubes'],
    ['💧', 'Liquide', 'L’eau <b>liquide</b> prend la forme du récipient. Sa surface est toujours <b>horizontale</b>.', 'Liquide = coule.', 'glass of water'],
    ['💨', 'Gaz', 'La <b>vapeur d’eau</b> est un gaz <b>invisible</b>. La « fumée » blanche au-dessus de la casserole, ce sont de minuscules gouttes : ce n’est pas de la vapeur !', 'La vapeur ne se voit pas.', 'boiling pot steam'],
  ], [
    Q('La glace est de l’eau…', ['solide', 'liquide', 'gazeuse'], 'Elle a une forme propre.'),
    Q('Vrai ou faux : la vapeur d’eau est visible.', ['Faux', 'Vrai'], 'La vapeur est invisible ; le nuage blanc, ce sont des gouttelettes.'),
    TRI('Dans quel état est l’eau ?', ['Solide', 'Liquide', 'Gaz'], [['un glaçon', 0], ['la pluie', 1], ['la vapeur', 2], ['la neige', 0]], 'Neige et glaçon : solide.'),
    Q('La surface d’un liquide au repos est…', ['horizontale', 'verticale', 'penchée'], 'Même quand on penche le verre.'),
  ]),
  LVL('🔁', 'Les changements d’état', 'Chauffer, refroidir', [
    ['🔥', 'Chauffer', 'Solide → liquide : <b>fusion</b> (le glaçon fond). Liquide → gaz : <b>vaporisation</b> (l’eau bout).', 'Fusion, vaporisation.', 'melting ice'],
    ['❄️', 'Refroidir', 'Liquide → solide : <b>solidification</b> (l’eau gèle). Gaz → liquide : <b>liquéfaction</b> (la buée sur la vitre).', 'Solidification, liquéfaction.', 'foggy window'],
    ['🌡️', 'Les températures', 'L’eau pure gèle à <b>0 °C</b> et bout à <b>100 °C</b>.', '0 et 100.', 'thermometer'],
  ], [
    Q('Le glaçon fond. C’est…', ['la fusion', 'la solidification', 'la vaporisation'], 'Solide → liquide.'),
    Q('La buée sur le miroir de la salle de bain, c’est…', ['une liquéfaction', 'une fusion', 'une solidification'], 'La vapeur redevient liquide.'),
    Q('L’eau bout à…', ['100 °C', '0 °C', '50 °C'], 'Au niveau de la mer.'),
    PAIR('Relie chaque changement d’état.', [['solide → liquide', 'fusion'], ['liquide → solide', 'solidification'], ['liquide → gaz', 'vaporisation']], 'Les noms des changements d’état.'),
  ]),
  LVL('⚖️', 'Masse et volume', 'Ce qui change, ce qui ne change pas', [
    ['⚖️', 'La masse se conserve', 'Quand l’eau change d’état, sa <b>masse ne change pas</b> : 100 g de glace donnent 100 g d’eau.', 'Même masse.', 'kitchen scale'],
    ['📦', 'Le volume change', 'L’eau qui gèle prend <b>plus de place</b> : une bouteille pleine au congélateur peut éclater !', 'La glace prend plus de place.', 'frozen bottle'],
    ['🧊', 'La glace flotte', 'Comme la glace prend plus de place pour la même masse, elle est plus légère que l’eau liquide : elle <b>flotte</b>.', 'Les icebergs flottent.', 'iceberg ocean'],
  ], [
    Q('200 g de glace fondent. On obtient…', ['200 g d’eau', 'moins de 200 g', 'plus de 200 g'], 'La masse se conserve.'),
    Q('Quand l’eau gèle, son volume…', ['augmente', 'diminue', 'ne change pas'], 'C’est pour ça que la bouteille peut éclater.'),
    Q('Pourquoi la glace flotte-t-elle ?', ['elle est moins dense que l’eau', 'elle est plus lourde', 'elle est vide'], 'Même masse, plus de volume.'),
    Q('Vrai ou faux : la masse change quand l’eau change d’état.', ['Faux', 'Vrai'], 'Seul le volume change.'),
  ]),
], final: [
  Q('L’eau gèle à…', ['0 °C', '100 °C', '−10 °C'], 'L’eau pure gèle à 0 °C.'),
  Q('Liquide → gaz s’appelle…', ['la vaporisation', 'la fusion', 'la liquéfaction'], 'L’eau bout, ou une flaque sèche.'),
  Q('La neige est de l’eau…', ['solide', 'liquide', 'gazeuse'], 'Des cristaux de glace.'),
  Q('500 g d’eau gèlent. La glace pèse…', ['500 g', '450 g', '550 g'], 'La masse se conserve.'),
  TRI('Faut-il chauffer ou refroidir ?', ['Chauffer', 'Refroidir'], [['fusion', 0], ['solidification', 1], ['vaporisation', 0], ['liquéfaction', 1]], 'Vers le gaz : chauffer.'),
  Q('Les nuages sont faits de…', ['gouttelettes d’eau', 'vapeur invisible', 'fumée'], 'La vapeur s’est liquéfiée en gouttelettes.'),
] },
]

// Mise au format de l'appli : identifiants stables, sous-titre qui range le cours dans sa matière
return BIBLIO_RAW.map((c) => ({
  id: 'bib-' + c.id, e: c.e, t: c.t, sub: `${c.mat} · ${c.cl}`, cl: c.cl, mat: c.mat, lib: true, ts: 2,
  levels: c.levels.map((l, li) => ({ id: 'l' + li, ...l, qs: l.qs.map((q, qi) => ({ id: `bib-${c.id}-${li}-${qi}`, ...q })) })),
  final: c.final.map((q, i) => ({ id: `bib-${c.id}-f${i}`, ...q })),
}))
})()
