// Izi School : bibliothèque — CP et CE1 (phrases courtes, à écouter avec le bouton Écouter)
BIB_RAW.push(...(({ Q, TRI, PAIR, ORD, LVL }) => [
// ═════════════ CP ═════════════
{ id: 'cp-voyelles', e: '🔤', t: 'Les lettres et les sons', mat: 'Français', cl: 'CP', levels: [
  LVL('🅰️', 'Les voyelles', 'a, e, i, o, u, y', [
    ['🅰️', 'Les 6 voyelles', 'Il y a <b>6 voyelles</b> : <b>a, e, i, o, u, y</b>. Les autres lettres sont des <b>consonnes</b>.', 'a e i o u y', 'alphabet blocks'],
    ['🐝', 'Le son des voyelles', '<b>a</b> comme <b>a</b>beille, <b>i</b> comme <b>î</b>le, <b>o</b> comme <b>o</b>range, <b>u</b> comme <b>u</b>sine.', 'Écoute le premier son du mot.', 'bee flower'],
    ['🔠', 'Majuscule et minuscule', 'Chaque lettre a deux formes : <b>A</b> et <b>a</b>, <b>B</b> et <b>b</b>. La majuscule est la grande lettre.', 'Grande lettre = majuscule.', 'letter blocks'],
  ], [
    Q('Laquelle est une voyelle ?', ['o', 'b', 'm'], 'a, e, i, o, u, y sont les voyelles.'),
    Q('Par quel son commence « ananas » ?', ['a', 'o', 'i'], 'A-nanas.'),
    TRI('Voyelle ou consonne ?', ['Voyelle', 'Consonne'], [['a', 0], ['t', 1], ['i', 0], ['r', 1]], 'a, e, i, o, u, y.'),
    PAIR('Relie la majuscule à sa minuscule.', [['A', 'a'], ['B', 'b'], ['D', 'd']], 'Grande lettre et petite lettre.'),
  ]),
  LVL('🔗', 'Lire des syllabes', 'Consonne + voyelle', [
    ['🔗', 'Assembler', 'On colle une consonne et une voyelle : <b>m</b> + <b>a</b> = <b>ma</b>. <b>p</b> + <b>a</b> = <b>pa</b>.', 'm + a = ma', 'puzzle kids'],
    ['👨', 'Former des mots', '<b>pa</b> + <b>pa</b> = <b>papa</b>. <b>ma</b> + <b>man</b> = <b>maman</b>.', 'Les syllabes font des mots.', 'family hug'],
    ['👏', 'Taper les syllabes', 'On tape dans les mains à chaque syllabe : <b>la-pin</b> (2), <b>é-lé-phant</b> (3).', 'Un clap = une syllabe.', 'kids clapping'],
  ], [
    Q('l + a = ?', ['la', 'al', 'lo'], 'On lit dans l’ordre : l puis a.'),
    Q('r + i = ?', ['ri', 'ir', 'ra'], 'r puis i.'),
    Q('Combien de syllabes dans « chocolat » ?', ['3', '2', '4'], 'cho-co-lat.'),
    Q('Quel mot fait « pa » + « pi » + « llon » ?', ['papillon', 'papa', 'pilon'], 'Pa-pi-llon.'),
  ]),
  LVL('📖', 'Lire des petits mots', 'Les premiers mots', [
    ['📖', 'Des mots simples', '<b>le</b> chat, <b>la</b> lune, <b>un</b> vélo, <b>une</b> moto.', 'Petits mots outils : le, la, un, une.', 'cat moon'],
    ['🎯', 'Les sons « ou » et « on »', '<b>o</b> + <b>u</b> = <b>ou</b> (loup). <b>o</b> + <b>n</b> = <b>on</b> (bonbon).', 'ou comme loup, on comme bonbon.', 'wolf cartoon'],
    ['✨', 'Le son « an »', '<b>a</b> + <b>n</b> = <b>an</b> (maman). <b>e</b> + <b>n</b> = <b>en</b> (dent) : même son !', 'an et en se disent pareil.', 'tooth smile'],
  ], [
    Q('Quel mot contient le son « ou » ?', ['loup', 'lune', 'lit'], 'L-ou-p.'),
    Q('Quel mot contient le son « on » ?', ['ballon', 'balle', 'bébé'], 'Ball-on.'),
    TRI('J’entends « ou » ou « on » ?', ['ou', 'on'], [['poule', 0], ['mouton', 1], ['roue', 0], ['pont', 1]], 'Écoute bien chaque mot.'),
    Q('« an » et « en » se prononcent…', ['pareil', 'différemment'], 'Maman, dent : même son.'),
  ]),
], final: [
  Q('Combien y a-t-il de voyelles ?', ['6', '5', '26'], 'a, e, i, o, u, y.'),
  Q('m + o = ?', ['mo', 'om', 'ma'], 'm puis o.'),
  Q('Combien de syllabes dans « tomate » ?', ['3', '2', '1'], 'to-ma-te.'),
  Q('Quel mot contient le son « an » ?', ['éléphant', 'école', 'image'], 'élé-phant.'),
  Q('Laquelle est une consonne ?', ['s', 'u', 'e'], 's est une consonne.'),
  PAIR('Relie le son au mot.', [['ou', 'chou'], ['on', 'ballon'], ['an', 'maman']], 'Écoute le son.'),
] },

{ id: 'cp-nombres', e: '🔢', t: 'Les nombres jusqu’à 100', mat: 'Maths', cl: 'CP', levels: [
  LVL('🖐️', 'Compter jusqu’à 20', 'Les premiers nombres', [
    ['🖐️', 'Compter sur ses doigts', 'Une main = <b>5</b> doigts. Deux mains = <b>10</b> doigts.', '5 + 5 = 10.', 'child hands counting'],
    ['🔟', 'Après 10', '11 onze, 12 douze, 13 treize, 14 quatorze, 15 quinze, 16 seize, puis dix-sept, dix-huit, dix-neuf, vingt.', 'Après 16 : dix-sept.', 'number blocks'],
    ['➡️', 'Avant, après', 'Le nombre qui vient <b>après</b> 7, c’est 8. Celui qui vient <b>avant</b> 7, c’est 6.', 'Après = +1, avant = −1.', 'stairs'],
  ], [
    Q('Combien de doigts as-tu sur deux mains ?', ['10', '5', '20'], '5 + 5.'),
    Q('Quel nombre vient après 12 ?', ['13', '11', '21'], '12 puis 13.'),
    Q('Quel nombre vient avant 9 ?', ['8', '10', '7'], '8 puis 9.'),
    ORD('Range du plus petit au plus grand.', ['3', '7', '11', '15'], 'On compte : 3, 7, 11, 15.'),
  ]),
  LVL('📦', 'Dizaines et unités', 'Les paquets de 10', [
    ['📦', 'Un paquet de 10', '10 unités font <b>1 dizaine</b>. On peut faire des paquets de 10 crayons.', '10 = 1 dizaine.', 'pencils bundle'],
    ['🔢', 'Lire 34', 'Dans <b>34</b> : <b>3</b> dizaines et <b>4</b> unités. 3 paquets de 10 et 4 tout seuls.', 'Dizaines à gauche, unités à droite.', 'counting sticks'],
    ['💯', 'Jusqu’à 100', 'Après 99, il y a <b>100</b> : dix dizaines.', '100 = 10 dizaines.', 'hundred chart'],
  ], [
    Q('Dans 52, combien de dizaines ?', ['5', '2', '52'], 'Le chiffre de gauche.'),
    Q('4 dizaines et 7 unités, c’est…', ['47', '74', '11'], '4 dizaines = 40, + 7.'),
    Q('10 dizaines, c’est…', ['100', '10', '1 000'], '10 × 10.'),
    Q('Dans 68, le chiffre des unités est…', ['8', '6', '14'], 'Le chiffre de droite.'),
  ]),
  LVL('⚖️', 'Comparer', 'Plus grand, plus petit', [
    ['⚖️', 'Les signes', '<b>&lt;</b> veut dire « plus petit que », <b>&gt;</b> veut dire « plus grand que ». 3 &lt; 8.', 'La bouche du crocodile mange le plus grand.', 'crocodile cartoon'],
    ['🔍', 'Regarder les dizaines', 'Pour comparer 42 et 38 : on regarde d’abord les dizaines. 4 &gt; 3, donc 42 &gt; 38.', 'D’abord les dizaines.', 'magnifying glass'],
    ['🟰', 'Égal', 'Si c’est pareil, on écrit <b>=</b> : 5 = 5.', '= veut dire pareil.', 'balance scale'],
  ], [
    Q('Quel est le plus grand ?', ['61', '16', '56'], '6 dizaines, c’est le plus.'),
    Q('Quel signe mettre : 9 … 4 ?', ['>', '<', '='], '9 est plus grand.'),
    Q('Quel est le plus petit ?', ['29', '32', '40'], '2 dizaines seulement.'),
    ORD('Range du plus petit au plus grand.', ['18', '27', '35', '53'], 'Regarde les dizaines.'),
  ]),
], final: [
  Q('Quel nombre vient après 19 ?', ['20', '18', '10'], 'Dix-neuf puis vingt.'),
  Q('Dans 85, combien d’unités ?', ['5', '8', '13'], 'Le chiffre de droite.'),
  Q('3 dizaines, c’est…', ['30', '3', '300'], '3 paquets de 10.'),
  Q('Quel signe : 47 … 74 ?', ['<', '>', '='], '4 dizaines < 7 dizaines.'),
  Q('Combien font 10 + 10 ?', ['20', '11', '100'], 'Deux dizaines.'),
  ORD('Range du plus petit au plus grand.', ['9', '19', '90', '99'], 'Compte bien.'),
] },

{ id: 'cp-additions', e: '➕', t: 'Additions et soustractions', mat: 'Maths', cl: 'CP', levels: [
  LVL('➕', 'Ajouter', 'Le signe +', [
    ['🍎', 'Ajouter', 'J’ai <b>3</b> pommes, on m’en donne <b>2</b>. J’en ai <b>5</b>. On écrit <b>3 + 2 = 5</b>.', '+ veut dire ajouter.', 'apples basket'],
    ['🔟', 'Les amis de 10', '1 + 9, 2 + 8, 3 + 7, 4 + 6, 5 + 5 : ça fait toujours <b>10</b>.', 'Les amis de 10.', 'ten frame'],
    ['🔁', 'Dans l’ordre qu’on veut', '2 + 6 = 6 + 2 = 8. Commence par le plus grand, c’est plus facile !', 'Commence par le grand.', 'blocks'],
  ], [
    Q('4 + 3 = ?', ['7', '6', '1'], 'On ajoute 3 à 4.'),
    Q('Quel est l’ami de 7 pour faire 10 ?', ['3', '7', '4'], '7 + 3 = 10.'),
    Q('5 + 5 = ?', ['10', '55', '0'], 'Deux mains.'),
    PAIR('Relie pour faire 10.', [['6', '4'], ['8', '2'], ['1', '9']], 'Les amis de 10.'),
  ]),
  LVL('➖', 'Enlever', 'Le signe −', [
    ['🎈', 'Enlever', 'J’ai <b>6</b> ballons, <b>2</b> s’envolent. Il m’en reste <b>4</b>. On écrit <b>6 − 2 = 4</b>.', '− veut dire enlever.', 'balloons'],
    ['⬅️', 'Reculer', 'Sur la bande des nombres, enlever, c’est <b>reculer</b> : 9 − 3, je recule de 3 → 6.', 'On recule.', 'number line kids'],
    ['0️⃣', 'Tout enlever', 'Si j’enlève tout, il reste 0 : 5 − 5 = 0.', 'Il ne reste rien.', 'empty box'],
  ], [
    Q('8 − 3 = ?', ['5', '11', '4'], 'J’enlève 3.'),
    Q('10 − 4 = ?', ['6', '14', '5'], 'Les amis de 10 aident : 4 + 6 = 10.'),
    Q('7 − 7 = ?', ['0', '7', '14'], 'On enlève tout.'),
    Q('J’ai 9 bonbons, j’en mange 2. Il en reste…', ['7', '11', '6'], '9 − 2.'),
  ]),
  LVL('🧩', 'Les problèmes', 'Ajouter ou enlever ?', [
    ['🧩', 'Bien lire', '« On m’en donne », « en plus » → j’<b>ajoute</b>. « Je perds », « il en reste » → j’<b>enlève</b>.', 'Les mots indices.', 'reading kid'],
    ['✏️', 'Dessiner', 'On peut dessiner des ronds pour compter et vérifier.', 'Un dessin aide.', 'drawing circles'],
    ['💯', 'Les dizaines', '20 + 30 = 50 : 2 dizaines + 3 dizaines = 5 dizaines.', 'Comme les unités, avec des dizaines.', 'coins'],
  ], [
    Q('Léo a 5 billes. Il en gagne 4. Combien en a-t-il ?', ['9', '1', '8'], 'Gagner = ajouter.'),
    Q('Il y a 12 oiseaux. 5 s’envolent. Combien en reste-t-il ?', ['7', '17', '6'], 'S’envoler = enlever.'),
    Q('20 + 40 = ?', ['60', '24', '64'], '2 dizaines + 4 dizaines.'),
    TRI('Ajouter ou enlever ?', ['Ajouter', 'Enlever'], [['on m’en donne', 0], ['j’en perds', 1], ['en plus', 0], ['il en reste', 1]], 'Les mots indices.'),
  ]),
], final: [
  Q('6 + 3 = ?', ['9', '3', '8'], '6 puis 3 de plus.'),
  Q('10 − 7 = ?', ['3', '17', '4'], '7 + 3 = 10.'),
  Q('2 + 8 = ?', ['10', '6', '28'], 'Amis de 10.'),
  Q('J’ai 15 images, j’en donne 5. Il m’en reste…', ['10', '20', '5'], '15 − 5.'),
  Q('30 + 30 = ?', ['60', '33', '90'], '3 dizaines + 3 dizaines.'),
  Q('9 + 0 = ?', ['9', '0', '90'], 'Ajouter 0 ne change rien.'),
] },

{ id: 'cp-formes', e: '🔷', t: 'Les formes', mat: 'Maths', cl: 'CP', levels: [
  LVL('🔷', 'Reconnaître les formes', 'Carré, rectangle, triangle, rond', [
    ['🟥', 'Le carré', 'Le <b>carré</b> a <b>4 côtés</b> tous de la même longueur.', '4 côtés pareils.', 'square shape'],
    ['▬', 'Le rectangle', 'Le <b>rectangle</b> a 4 côtés : 2 longs et 2 courts. Comme une porte.', '2 longs, 2 courts.', 'door'],
    ['🔺', 'Triangle et rond', 'Le <b>triangle</b> a <b>3 côtés</b>. Le <b>rond</b> (cercle) n’a pas de côté droit.', 'Tri = 3.', 'triangle sign'],
  ], [
    Q('Combien de côtés a un triangle ?', ['3', '4', '0'], 'Tri = 3.'),
    Q('Une forme à 4 côtés tous égaux s’appelle…', ['un carré', 'un rectangle', 'un rond'], 'Le carré.'),
    PAIR('Relie l’objet à sa forme.', [['une roue', 'rond'], ['une porte', 'rectangle'], ['une part de pizza', 'triangle']], 'Regarde autour de toi.'),
    Q('Le rond a…', ['aucun côté droit', '3 côtés', '4 côtés'], 'Il est tout arrondi.'),
  ]),
  LVL('📍', 'Se repérer', 'Gauche, droite, dessus, dessous', [
    ['✋', 'Gauche et droite', 'Ma main <b>droite</b> est souvent celle avec laquelle j’écris. L’autre est la <b>gauche</b>.', 'Droite et gauche.', 'kid raising hand'],
    ['⬆️', 'Dessus, dessous', 'Le chat est <b>sur</b> la table. Le chien est <b>sous</b> la table.', 'Sur = en haut, sous = en bas.', 'cat on table'],
    ['↔️', 'Devant, derrière', 'Le ballon est <b>devant</b> la maison. L’arbre est <b>derrière</b>.', 'Devant, derrière.', 'house tree'],
  ], [
    Q('Le chat est en haut de la table. Il est…', ['sur la table', 'sous la table', 'derrière la table'], 'Sur = au-dessus.'),
    Q('Le contraire de « dessous » est…', ['dessus', 'devant', 'gauche'], 'Dessus / dessous.'),
    Q('Le contraire de « gauche » est…', ['droite', 'derrière', 'dessous'], 'Gauche / droite.'),
    TRI('Range chaque mot.', ['Haut / bas', 'Côtés'], [['sur', 0], ['gauche', 1], ['sous', 0], ['droite', 1]], 'Haut-bas ou côtés.'),
  ]),
  LVL('📏', 'Mesurer', 'Long, court, la règle', [
    ['📏', 'La règle', 'On mesure avec une <b>règle</b>. On commence toujours au <b>0</b>.', 'On part du 0.', 'school ruler'],
    ['📐', 'Plus long, plus court', 'Un crayon de 15 cm est plus <b>long</b> qu’une gomme de 4 cm.', 'Comparer les longueurs.', 'pencil eraser'],
    ['🧍', 'Le centimètre', 'On mesure les petits objets en <b>centimètres</b> (cm).', 'cm = centimètre.', 'measuring tape'],
  ], [
    Q('Pour mesurer, on commence à…', ['0', '1', '10'], 'Toujours au 0.'),
    Q('Lequel est le plus long ?', ['un crayon de 15 cm', 'une gomme de 4 cm', 'un trombone de 3 cm'], '15 est le plus grand.'),
    Q('Avec quoi mesure-t-on une ligne ?', ['une règle', 'une gomme', 'une colle'], 'La règle.'),
    Q('« cm » veut dire…', ['centimètre', 'cinq mètres', 'calcul'], 'Centimètre.'),
  ]),
], final: [
  Q('Combien de côtés a un carré ?', ['4', '3', '5'], 'Quatre côtés pareils.'),
  Q('Une assiette a la forme d’un…', ['rond', 'carré', 'triangle'], 'Elle est ronde.'),
  Q('Le contraire de « devant » ?', ['derrière', 'dessus', 'droite'], 'Devant / derrière.'),
  Q('On mesure une feuille avec…', ['une règle', 'une balance', 'une horloge'], 'La règle.'),
  Q('Un rectangle a…', ['2 côtés longs et 2 courts', '3 côtés', 'aucun côté'], 'Comme une porte.'),
  PAIR('Relie la forme au nombre de côtés.', [['triangle', '3'], ['carré', '4'], ['rond', '0']], 'Compte les côtés.'),
] },

{ id: 'cp-corps', e: '🧍', t: 'Mon corps et mes sens', mat: 'SVT', cl: 'CP', levels: [
  LVL('🧍', 'Les parties du corps', 'De la tête aux pieds', [
    ['🧍', 'Le corps', 'Mon corps a une <b>tête</b>, un <b>tronc</b>, deux <b>bras</b> et deux <b>jambes</b>.', 'Tête, tronc, bras, jambes.', 'child standing'],
    ['✋', 'Les articulations', 'Je peux plier le <b>coude</b>, le <b>genou</b>, le <b>poignet</b> : ce sont des articulations.', 'Ça se plie.', 'kid stretching'],
    ['🦴', 'Le squelette', 'Sous ma peau, il y a des <b>os</b> : ils forment le <b>squelette</b>.', 'Les os me tiennent debout.', 'skeleton model'],
  ], [
    Q('Combien ai-je de jambes ?', ['2', '4', '1'], 'Deux jambes.'),
    Q('Le coude se trouve sur…', ['le bras', 'la jambe', 'la tête'], 'Au milieu du bras.'),
    Q('Le genou se trouve sur…', ['la jambe', 'le bras', 'le dos'], 'Au milieu de la jambe.'),
    Q('Les os forment…', ['le squelette', 'les cheveux', 'la peau'], 'Le squelette.'),
  ]),
  LVL('👀', 'Les 5 sens', 'Voir, entendre, sentir, goûter, toucher', [
    ['👀', 'Voir et entendre', 'Je <b>vois</b> avec mes <b>yeux</b>. J’<b>entends</b> avec mes <b>oreilles</b>.', 'Yeux, oreilles.', 'eyes ears'],
    ['👃', 'Sentir et goûter', 'Je <b>sens</b> les odeurs avec mon <b>nez</b>. Je <b>goûte</b> avec ma <b>langue</b>.', 'Nez, langue.', 'smelling flower'],
    ['✋', 'Toucher', 'Je <b>touche</b> avec ma <b>peau</b>, surtout avec les doigts : doux, piquant, chaud, froid.', 'La peau.', 'touching fur'],
  ], [
    Q('Avec quoi entend-on ?', ['les oreilles', 'les yeux', 'le nez'], 'Les oreilles.'),
    Q('Avec quoi sent-on une fleur ?', ['le nez', 'la langue', 'les mains'], 'Le nez.'),
    PAIR('Relie le sens à l’organe.', [['voir', 'yeux'], ['goûter', 'langue'], ['toucher', 'peau']], 'Les 5 sens.'),
    Q('Combien avons-nous de sens ?', ['5', '3', '10'], 'Voir, entendre, sentir, goûter, toucher.'),
  ]),
  LVL('🍎', 'Prendre soin de soi', 'Hygiène et santé', [
    ['🪥', 'Les dents', 'Je me brosse les dents <b>matin et soir</b>, pendant 2 minutes.', 'Matin et soir.', 'tooth brushing'],
    ['🧼', 'Les mains', 'Je me lave les mains <b>avant de manger</b> et après les toilettes.', 'Savon + eau.', 'washing hands'],
    ['😴', 'Le sommeil', 'Un enfant a besoin de beaucoup dormir : environ <b>10 heures</b> par nuit.', 'Dormir pour grandir.', 'sleeping child'],
  ], [
    Q('Quand se lave-t-on les mains ?', ['avant de manger', 'jamais', 'une fois par semaine'], 'Avant de manger.'),
    Q('Combien de fois se brosse-t-on les dents ?', ['matin et soir', 'une fois par mois', 'jamais'], 'Matin et soir.'),
    Q('Un enfant dort environ…', ['10 heures', '2 heures', '20 heures'], 'Le sommeil fait grandir.'),
    TRI('Bon ou mauvais pour la santé ?', ['Bon', 'Mauvais'], [['manger des fruits', 0], ['se coucher très tard', 1], ['bouger', 0], ['ne jamais se laver', 1]], 'Prendre soin de soi.'),
  ]),
], final: [
  Q('Avec quoi voit-on ?', ['les yeux', 'les oreilles', 'les pieds'], 'Les yeux.'),
  Q('La langue sert à…', ['goûter', 'voir', 'entendre'], 'Goûter.'),
  Q('Le poignet relie…', ['la main au bras', 'le pied à la jambe', 'la tête au cou'], 'Main et bras.'),
  Q('On se lave les mains avec…', ['de l’eau et du savon', 'du sable', 'du jus'], 'Eau et savon.'),
  Q('Le squelette est fait de…', ['os', 'cheveux', 'dents seulement'], 'Les os.'),
  PAIR('Relie l’action à l’organe.', [['sentir', 'nez'], ['entendre', 'oreilles'], ['voir', 'yeux']], 'Les sens.'),
] },

{ id: 'cp-temps', e: '📅', t: 'Les jours, les mois, les saisons', mat: 'Histoire-Géo', cl: 'CP', levels: [
  LVL('📅', 'Les jours', 'La semaine', [
    ['📅', '7 jours', 'Une semaine a <b>7 jours</b> : lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche.', '7 jours.', 'calendar week'],
    ['⏪', 'Hier, aujourd’hui, demain', 'Si aujourd’hui c’est <b>mardi</b>, hier c’était <b>lundi</b> et demain ce sera <b>mercredi</b>.', 'Hier, aujourd’hui, demain.', 'clock'],
    ['🏖️', 'Le week-end', 'Samedi et dimanche, c’est le <b>week-end</b>.', 'Samedi + dimanche.', 'family park'],
  ], [
    Q('Combien de jours dans une semaine ?', ['7', '5', '10'], 'Sept jours.'),
    Q('Quel jour vient après jeudi ?', ['vendredi', 'mercredi', 'samedi'], 'Jeudi, vendredi.'),
    Q('Si aujourd’hui c’est lundi, demain ce sera…', ['mardi', 'dimanche', 'jeudi'], 'Lundi, mardi.'),
    ORD('Remets dans l’ordre.', ['lundi', 'mardi', 'mercredi', 'jeudi'], 'Le début de la semaine.'),
  ]),
  LVL('🗓️', 'Les mois', 'L’année', [
    ['🗓️', '12 mois', 'Une année a <b>12 mois</b> : janvier, février, mars, avril, mai, juin, juillet, août, septembre, octobre, novembre, décembre.', '12 mois.', 'wall calendar'],
    ['🎂', 'Mon anniversaire', 'Chaque année, mon anniversaire revient le même jour du même mois.', 'Une fois par an.', 'birthday cake'],
    ['🎄', 'Les fêtes', 'Noël est en <b>décembre</b>. Le premier jour de l’année est le 1er <b>janvier</b>.', 'Décembre, janvier.', 'christmas tree'],
  ], [
    Q('Combien de mois dans une année ?', ['12', '7', '10'], 'Douze mois.'),
    Q('Quel est le premier mois de l’année ?', ['janvier', 'décembre', 'septembre'], 'Janvier.'),
    Q('Quel mois vient après mars ?', ['avril', 'février', 'mai'], 'Mars, avril.'),
    Q('Noël est en…', ['décembre', 'juillet', 'mars'], 'Le 25 décembre.'),
  ]),
  LVL('🍂', 'Les saisons', 'Printemps, été, automne, hiver', [
    ['🌸', 'Printemps et été', 'Au <b>printemps</b>, les fleurs poussent. En <b>été</b>, il fait chaud : ce sont les grandes vacances.', 'Fleurs, soleil.', 'spring flowers'],
    ['🍂', 'Automne', 'En <b>automne</b>, les feuilles des arbres tombent. C’est la rentrée des classes.', 'Les feuilles tombent.', 'autumn leaves'],
    ['❄️', 'Hiver', 'En <b>hiver</b>, il fait froid. Parfois il neige.', 'Froid et neige.', 'snowman'],
  ], [
    Q('Combien y a-t-il de saisons ?', ['4', '2', '12'], 'Printemps, été, automne, hiver.'),
    Q('En quelle saison les feuilles tombent-elles ?', ['l’automne', 'l’été', 'le printemps'], 'L’automne.'),
    Q('En quelle saison fait-il le plus chaud ?', ['l’été', 'l’hiver', 'l’automne'], 'L’été.'),
    ORD('Remets les saisons dans l’ordre.', ['printemps', 'été', 'automne', 'hiver'], 'Le tour de l’année.'),
  ]),
], final: [
  Q('Quel jour vient avant samedi ?', ['vendredi', 'dimanche', 'jeudi'], 'Vendredi, samedi.'),
  Q('Les grandes vacances sont en…', ['été', 'hiver', 'automne'], 'L’été.'),
  Q('Le dernier mois de l’année est…', ['décembre', 'janvier', 'novembre'], 'Décembre.'),
  Q('La neige tombe surtout en…', ['hiver', 'été', 'printemps'], 'L’hiver.'),
  Q('Le week-end, c’est…', ['samedi et dimanche', 'lundi et mardi', 'mercredi'], 'Samedi et dimanche.'),
  Q('Hier était dimanche. Aujourd’hui c’est…', ['lundi', 'samedi', 'mardi'], 'Dimanche, lundi.'),
] },

// ═════════════ CE1 ═════════════
{ id: 'ce1-nom-verbe', e: '🏷️', t: 'Le nom, le verbe, l’adjectif', mat: 'Français', cl: 'CE1', levels: [
  LVL('📦', 'Le nom', 'Les choses et les personnes', [
    ['📦', 'C’est quoi un nom ?', 'Un <b>nom</b>, c’est le mot qui désigne une personne, un animal ou une chose : <b>maman</b>, <b>chien</b>, <b>table</b>.', 'On peut mettre « un » ou « le » devant.', 'dog table'],
    ['👑', 'Nom propre', 'Le prénom <b>Léa</b> ou la ville <b>Paris</b> sont des noms propres : ils ont une <b>majuscule</b>.', 'Majuscule = nom propre.', 'paris city'],
    ['👥', 'Singulier et pluriel', '<b>un</b> chat (1) → <b>des</b> chat<b>s</b> (plusieurs). Au pluriel, on ajoute souvent un <b>s</b>.', 'Plusieurs → s.', 'many cats'],
  ], [
    Q('Lequel est un nom ?', ['ballon', 'courir', 'joli'], 'Un ballon.'),
    Q('Lequel est un nom propre ?', ['Marie', 'fille', 'école'], 'Il a une majuscule.'),
    Q('Le pluriel de « un livre » est…', ['des livres', 'des livre', 'un livres'], 'On ajoute un s.'),
    TRI('Une seule chose ou plusieurs ?', ['Singulier', 'Pluriel'], [['un vélo', 0], ['des vélos', 1], ['la fleur', 0], ['les fleurs', 1]], 'Le petit mot devant aide.'),
  ]),
  LVL('⚡', 'Le verbe', 'L’action', [
    ['⚡', 'C’est quoi un verbe ?', 'Le <b>verbe</b> dit ce qu’on <b>fait</b> : courir, manger, chanter, dormir.', 'Le verbe = l’action.', 'kid running'],
    ['⏰', 'Il change avec le temps', 'Aujourd’hui je <b>mange</b>, hier j’<b>ai mangé</b>, demain je <b>mangerai</b>.', 'Il change selon le moment.', 'clock'],
    ['🔍', 'Le trouver', 'Dans « Le chat dort », qu’est-ce qu’il fait ? Il <b>dort</b> : c’est le verbe.', 'Qu’est-ce qu’il fait ?', 'sleeping cat'],
  ], [
    Q('Lequel est un verbe ?', ['sauter', 'saut', 'sauteur'], 'Sauter, c’est une action.'),
    Q('Dans « Tom lit un livre », le verbe est…', ['lit', 'Tom', 'livre'], 'Qu’est-ce qu’il fait ? Il lit.'),
    Q('Dans « Les oiseaux chantent », le verbe est…', ['chantent', 'oiseaux', 'les'], 'Ils chantent.'),
    TRI('Nom ou verbe ?', ['Nom', 'Verbe'], [['jouer', 1], ['jouet', 0], ['dormir', 1], ['lit', 0]], 'Action ou chose ?'),
  ]),
  LVL('🎨', 'L’adjectif', 'Comment c’est ?', [
    ['🎨', 'Décrire', 'L’<b>adjectif</b> dit <b>comment</b> est le nom : un chat <b>noir</b>, une <b>grande</b> maison.', 'Comment est-il ?', 'black cat'],
    ['👧', 'Au féminin', 'Un garçon <b>content</b>, une fille <b>contente</b> : on ajoute souvent un <b>e</b>.', 'Fille → e.', 'happy girl'],
    ['👥', 'Au pluriel', 'Des ballons <b>rouges</b> : l’adjectif prend un <b>s</b> comme le nom.', 'Pluriel → s.', 'red balloons'],
  ], [
    Q('Dans « une robe bleue », l’adjectif est…', ['bleue', 'robe', 'une'], 'Bleue dit comment est la robe.'),
    Q('Lequel est un adjectif ?', ['gentil', 'courir', 'école'], 'Gentil décrit.'),
    Q('Une fille (petit) → ', ['petite', 'petit', 'petits'], 'Au féminin : e.'),
    TRI('Nom, verbe ou adjectif ?', ['Nom', 'Verbe', 'Adjectif'], [['pomme', 0], ['manger', 1], ['rouge', 2], ['jardin', 0]], 'Chose, action, description.'),
  ]),
], final: [
  Q('Lequel est un verbe ?', ['nager', 'piscine', 'mouillé'], 'Nager est une action.'),
  Q('Lequel est un adjectif ?', ['chaud', 'soleil', 'briller'], 'Chaud décrit.'),
  Q('Le pluriel de « un oiseau » est…', ['des oiseaux', 'des oiseaus', 'des oiseau'], '-eau → -eaux.'),
  Q('Lequel est un nom propre ?', ['Lyon', 'ville', 'grande'], 'Majuscule.'),
  Q('Dans « Papa cuisine », le verbe est…', ['cuisine', 'Papa', 'aucun'], 'Qu’est-ce qu’il fait ?'),
  Q('Un chien (gros) → des chiens…', ['gros', 'grosses', 'grose'], 'Gros finit déjà par s.'),
] },

{ id: 'ce1-ponctuation', e: '❗', t: 'La phrase et la ponctuation', mat: 'Français', cl: 'CE1', levels: [
  LVL('✍️', 'Qu’est-ce qu’une phrase ?', 'Majuscule et point', [
    ['✍️', 'Une phrase a du sens', 'Une <b>phrase</b> est une suite de mots qui veut dire quelque chose : « Le chien court dans le jardin. »', 'Elle a du sens.', 'dog garden'],
    ['🔠', 'Majuscule au début', 'Une phrase commence toujours par une <b>majuscule</b>.', 'Grande lettre au début.', 'capital letter'],
    ['⏺️', 'Point à la fin', 'Elle se termine par un <b>point</b> : . ou ? ou !', 'Un point à la fin.', 'full stop'],
  ], [
    Q('Une phrase commence par…', ['une majuscule', 'un point', 'un chiffre'], 'Une majuscule.'),
    Q('Laquelle est une phrase ?', ['Le chat boit du lait.', 'chat lait le boit', 'Le chat du'], 'Elle a du sens et un point.'),
    Q('Une phrase se termine par…', ['un point', 'une virgule', 'une majuscule'], 'Un point.'),
    Q('Combien de phrases : « Il pleut. Je prends mon parapluie. »', ['2', '1', '3'], 'Deux points, deux phrases.'),
  ]),
  LVL('❓', 'Les points', '. ? !', [
    ['⏺️', 'Le point', 'Le <b>point</b> . termine une phrase qui raconte : « Il fait beau. »', 'Je raconte.', 'sunny sky'],
    ['❓', 'Le point d’interrogation', 'Le <b>?</b> termine une question : « Tu viens jouer ? »', 'Je demande.', 'question kid'],
    ['❗', 'Le point d’exclamation', 'Le <b>!</b> montre une émotion : « Bravo ! », « Attention ! »', 'Je crie, je m’étonne.', 'surprised kid'],
  ], [
    Q('« Quel âge as-tu » — quel point mettre ?', ['?', '.', '!'], 'C’est une question.'),
    Q('« Quelle belle surprise » — quel point mettre ?', ['!', '?', ','], 'Une émotion.'),
    TRI('Quel point ?', ['.', '?', '!'], [['Je mange une pomme', 0], ['Où est mon sac', 1], ['Super', 2], ['Il fait nuit', 0]], 'Raconter, demander, s’exclamer.'),
    Q('Le point d’interrogation sert à…', ['poser une question', 'raconter', 'faire une liste'], 'Une question.'),
  ]),
  LVL('🗣️', 'La virgule et le dialogue', 'Respirer et faire parler', [
    ['🌬️', 'La virgule', 'La <b>virgule</b> , fait une petite pause. Elle sépare aussi les mots d’une liste : « des pommes, des poires et des bananes ».', 'Une petite pause.', 'fruit basket'],
    ['🗣️', 'Les guillemets', 'Les <b>guillemets</b> « » encadrent ce que dit quelqu’un : Léa dit : « Bonjour ! »', '« » = quelqu’un parle.', 'two kids talking'],
    ['➖', 'Le tiret', 'Dans un dialogue, un <b>tiret</b> montre qu’une autre personne parle.', 'Nouveau personnage = tiret.', 'comic dialogue'],
  ], [
    Q('Que montrent les guillemets « » ?', ['que quelqu’un parle', 'une question', 'la fin du livre'], 'Les paroles.'),
    Q('Dans une liste, on sépare les mots par…', ['des virgules', 'des points d’interrogation', 'des majuscules'], 'Des virgules.'),
    Q('La virgule sert à faire…', ['une petite pause', 'une question', 'une majuscule'], 'Une pause.'),
    PAIR('Relie le signe à son rôle.', [['?', 'poser une question'], ['« »', 'faire parler'], [',', 'faire une pause']], 'La ponctuation.'),
  ]),
], final: [
  Q('Une phrase commence par…', ['une majuscule', 'une virgule', 'un point'], 'Majuscule.'),
  Q('« Où vas-tu » — il manque…', ['?', '!', ','], 'Une question.'),
  Q('« Oh, un arc-en-ciel » — il manque…', ['!', '?', ','], 'De la surprise.'),
  Q('Les guillemets encadrent…', ['les paroles', 'les nombres', 'les titres'], 'Ce que dit quelqu’un.'),
  Q('Combien de phrases : « J’ai faim. Je mange. Je suis content. »', ['3', '1', '2'], 'Trois points.'),
  Q('La virgule sépare…', ['les mots d’une liste', 'les livres', 'les pages'], 'Une liste.'),
] },

{ id: 'ce1-tables', e: '✖️', t: 'Les tables de multiplication (2, 3, 4, 5)', mat: 'Maths', cl: 'CE1', levels: [
  LVL('✖️', 'Comprendre ×', 'Des groupes pareils', [
    ['✖️', 'Des groupes', '<b>3 × 2</b>, c’est 3 groupes de 2 : 2 + 2 + 2 = <b>6</b>.', '× = des groupes pareils.', 'eggs carton'],
    ['🔁', 'Dans les deux sens', '3 × 2 = 2 × 3 = 6. L’ordre ne change rien.', 'On peut tourner.', 'blocks grid'],
    ['0️⃣', '× 1 et × 0', 'Un nombre × 1 ne change pas : 7 × 1 = 7. Un nombre × 0 donne 0.', '× 1 = pareil, × 0 = 0.', 'zero'],
  ], [
    Q('4 groupes de 2 bonbons, ça fait…', ['8', '6', '42'], '2 + 2 + 2 + 2.'),
    Q('5 × 1 = ?', ['5', '1', '6'], '× 1 ne change rien.'),
    Q('9 × 0 = ?', ['0', '9', '90'], '× 0 donne 0.'),
    Q('3 × 2 est égal à…', ['2 × 3', '3 + 2', '32'], 'L’ordre ne change rien.'),
  ]),
  LVL('🔢', 'Tables de 2 et de 5', 'Les plus faciles', [
    ['2️⃣', 'Table de 2', '2, 4, 6, 8, 10, 12, 14, 16, 18, 20 : on ajoute 2 à chaque fois. C’est le double !', '× 2 = le double.', 'pairs socks'],
    ['5️⃣', 'Table de 5', '5, 10, 15, 20, 25, 30, 35, 40, 45, 50 : ça finit toujours par <b>0 ou 5</b>.', 'Finit par 0 ou 5.', 'clock face'],
    ['🖐️', 'Avec les mains', '4 × 5 : 4 mains, 5 doigts chacune → 20.', 'Compte les mains.', 'hands up'],
  ], [
    Q('2 × 7 = ?', ['14', '9', '27'], 'Le double de 7.'),
    Q('5 × 6 = ?', ['30', '11', '35'], '5, 10, 15, 20, 25, 30.'),
    Q('2 × 9 = ?', ['18', '11', '19'], 'Le double de 9.'),
    Q('5 × 8 = ?', ['40', '13', '45'], '8 mains de 5 doigts.'),
  ]),
  LVL('🧠', 'Tables de 3 et de 4', 'Un peu plus dur', [
    ['3️⃣', 'Table de 3', '3, 6, 9, 12, 15, 18, 21, 24, 27, 30.', 'On ajoute 3.', 'tricycle'],
    ['4️⃣', 'Table de 4', '4, 8, 12, 16, 20, 24, 28, 32, 36, 40. C’est le double du double !', '× 4 = double du double.', 'four leaf clover'],
    ['🎵', 'Réciter', 'Récite une table en chantant, chaque jour : ton cerveau la retient.', 'Un peu chaque jour.', 'kid singing'],
  ], [
    Q('3 × 4 = ?', ['12', '7', '34'], '3, 6, 9, 12.'),
    Q('4 × 6 = ?', ['24', '10', '22'], 'Double de 6 = 12, double de 12 = 24.'),
    Q('3 × 7 = ?', ['21', '10', '24'], '3, 6, 9, 12, 15, 18, 21.'),
    PAIR('Relie chaque calcul à son résultat.', [['4 × 3', '12'], ['3 × 5', '15'], ['4 × 5', '20']], 'Les tables.'),
  ]),
], final: [
  Q('2 × 6 = ?', ['12', '8', '26'], 'Le double de 6.'),
  Q('5 × 5 = ?', ['25', '10', '55'], 'Table de 5.'),
  Q('3 × 3 = ?', ['9', '6', '33'], '3, 6, 9.'),
  Q('4 × 4 = ?', ['16', '8', '44'], 'Double du double.'),
  Q('Une voiture a 4 roues. 3 voitures ont…', ['12 roues', '7 roues', '9 roues'], '3 × 4.'),
  Q('5 × 10 = ?', ['50', '15', '510'], 'Table de 5.'),
] },

{ id: 'ce1-monnaie', e: '💶', t: 'La monnaie et l’heure', mat: 'Maths', cl: 'CE1', levels: [
  LVL('💶', 'Les euros', 'Pièces et billets', [
    ['💶', 'Pièces et billets', 'En France, on paie en <b>euros</b> (€). Il y a des pièces (1 €, 2 €) et des billets (5 €, 10 €, 20 €, 50 €).', 'Pièces et billets.', 'euro coins'],
    ['🪙', 'Les centimes', '1 € = <b>100 centimes</b>. Les petites pièces sont en centimes.', '100 c = 1 €.', 'cent coins'],
    ['🛒', 'Payer', 'Pour payer 7 €, je peux donner un billet de 5 € et une pièce de 2 €.', '5 + 2 = 7.', 'shopping kid'],
  ], [
    Q('1 euro = ? centimes', ['100', '10', '1 000'], '100 centimes.'),
    Q('Un billet de 10 € + un billet de 5 € = ?', ['15 €', '105 €', '5 €'], '10 + 5.'),
    Q('Pour payer 4 €, avec des pièces de 2 €, il en faut…', ['2', '4', '1'], '2 + 2.'),
    Q('Lequel est un billet ?', ['20 €', '1 €', '50 centimes'], 'À partir de 5 €, ce sont des billets.'),
  ]),
  LVL('🕐', 'Lire l’heure', 'Grande et petite aiguille', [
    ['🕐', 'Les aiguilles', 'La <b>petite aiguille</b> montre les <b>heures</b>. La <b>grande aiguille</b> montre les <b>minutes</b>.', 'Petite = heures.', 'wall clock'],
    ['🕒', 'Heure pile', 'Quand la grande aiguille est sur le <b>12</b>, c’est une heure pile : 3 h.', 'Grande sur 12 = pile.', 'clock three'],
    ['🕧', 'Et demie', 'Quand la grande aiguille est sur le <b>6</b>, c’est la demie : 3 h 30.', 'Grande sur 6 = et demie.', 'clock half past'],
  ], [
    Q('La petite aiguille montre…', ['les heures', 'les minutes', 'les jours'], 'Les heures.'),
    Q('Grande aiguille sur 12, petite sur 8. Il est…', ['8 h', '12 h', '8 h 30'], 'Heure pile.'),
    Q('Grande aiguille sur 6, petite entre 2 et 3. Il est…', ['2 h 30', '6 h', '3 h 30'], 'Et demie.'),
    Q('Une heure dure…', ['60 minutes', '100 minutes', '30 minutes'], '60 minutes.'),
  ]),
  LVL('⏳', 'Les durées', 'Combien de temps ?', [
    ['⏳', 'Calculer une durée', 'Le film commence à 2 h et finit à 4 h : il dure <b>2 heures</b>.', 'Fin − début.', 'cinema popcorn'],
    ['🕐', 'Une demi-heure', 'Une demi-heure = <b>30 minutes</b>. Un quart d’heure = <b>15 minutes</b>.', 'Demi = 30, quart = 15.', 'timer'],
    ['📆', 'Le jour', 'Une journée entière dure <b>24 heures</b>.', '24 h.', 'day night'],
  ], [
    Q('L’école commence à 9 h et la récré est à 10 h. Combien de temps ?', ['1 heure', '19 heures', '10 minutes'], '10 − 9.'),
    Q('Une demi-heure = ?', ['30 minutes', '50 minutes', '15 minutes'], 'La moitié de 60.'),
    Q('Un quart d’heure = ?', ['15 minutes', '25 minutes', '4 minutes'], 'Un quart de 60.'),
    Q('Une journée dure…', ['24 heures', '12 heures', '60 heures'], 'Jour et nuit.'),
  ]),
], final: [
  Q('Un billet de 20 € et un de 10 €, c’est…', ['30 €', '2 010 €', '10 €'], '20 + 10.'),
  Q('100 centimes = ?', ['1 €', '10 €', '100 €'], '1 euro.'),
  Q('Grande aiguille sur 12, petite sur 5. Il est…', ['5 h', '12 h 5', '5 h 30'], 'Pile.'),
  Q('Il est 7 h 30. C’est…', ['sept heures et demie', 'sept heures pile', 'sept heures et quart'], '30 = demie.'),
  Q('Une heure = ? minutes', ['60', '100', '24'], '60.'),
  Q('Le match commence à 3 h et finit à 5 h. Il dure…', ['2 heures', '8 heures', '3 heures'], '5 − 3.'),
] },

{ id: 'ce1-animaux', e: '🐣', t: 'Les animaux : naître, grandir, se nourrir', mat: 'SVT', cl: 'CE1', levels: [
  LVL('🐣', 'Naître', 'Œuf ou ventre de la maman', [
    ['🐣', 'Dans un œuf', 'Certains animaux naissent d’un <b>œuf</b> : les oiseaux, les poissons, les tortues, les insectes.', 'Ovipare = œuf.', 'chick hatching'],
    ['🐄', 'Dans le ventre', 'D’autres grandissent dans le <b>ventre</b> de leur maman : le chien, la vache, l’humain.', 'Vivipare = ventre.', 'cow and calf'],
    ['🍼', 'Le lait', 'Les petits des mammifères boivent le <b>lait</b> de leur mère.', 'Les mammifères allaitent.', 'puppies'],
  ], [
    Q('La poule naît…', ['d’un œuf', 'dans le ventre', 'dans une fleur'], 'Les oiseaux pondent des œufs.'),
    Q('Le chat naît…', ['dans le ventre de sa mère', 'd’un œuf', 'dans l’eau'], 'C’est un mammifère.'),
    TRI('Œuf ou ventre ?', ['Œuf', 'Ventre'], [['tortue', 0], ['cheval', 1], ['poisson', 0], ['lapin', 1]], 'Ovipare ou vivipare.'),
    Q('Les petits des mammifères boivent…', ['du lait', 'du jus', 'de la sève'], 'Le lait de leur mère.'),
  ]),
  LVL('🐛', 'Grandir', 'Certains changent beaucoup', [
    ['🐛', 'La métamorphose', 'La chenille devient un <b>papillon</b> : elle change complètement de forme. C’est une <b>métamorphose</b>.', 'Chenille → papillon.', 'butterfly caterpillar'],
    ['🐸', 'La grenouille', 'L’œuf devient <b>têtard</b>, qui perd sa queue et devient <b>grenouille</b>.', 'Têtard → grenouille.', 'tadpole frog'],
    ['🐶', 'Sans changer de forme', 'Le chiot ressemble déjà à un chien : il grandit simplement.', 'Il grandit juste.', 'puppy dog'],
  ], [
    Q('La chenille devient…', ['un papillon', 'une abeille', 'un ver de terre'], 'La métamorphose.'),
    Q('Le bébé de la grenouille s’appelle…', ['le têtard', 'le poussin', 'le chiot'], 'Le têtard.'),
    ORD('Remets dans l’ordre.', ['œuf', 'têtard', 'grenouille'], 'La vie de la grenouille.'),
    PAIR('Relie l’animal à son petit.', [['chien', 'chiot'], ['poule', 'poussin'], ['vache', 'veau']], 'Les petits.'),
  ]),
  LVL('🥕', 'Se nourrir', 'Qui mange quoi ?', [
    ['🥕', 'Les herbivores', 'Les <b>herbivores</b> mangent des plantes : le lapin, la vache, la girafe.', 'Herbe = herbivore.', 'rabbit carrot'],
    ['🥩', 'Les carnivores', 'Les <b>carnivores</b> mangent d’autres animaux : le lion, le loup, le requin.', 'Chair = carnivore.', 'lion'],
    ['🍽️', 'Les omnivores', 'Les <b>omnivores</b> mangent de tout : l’ours, le cochon, l’humain.', 'Omni = tout.', 'bear fishing'],
  ], [
    Q('Le lapin est…', ['herbivore', 'carnivore'], 'Il mange des plantes.'),
    Q('Le loup est…', ['carnivore', 'herbivore'], 'Il mange de la viande.'),
    TRI('Que mange-t-il ?', ['Herbivore', 'Carnivore', 'Omnivore'], [['vache', 0], ['tigre', 1], ['ours', 2], ['girafe', 0]], 'Plantes, viande, ou tout.'),
    Q('Un omnivore mange…', ['de tout', 'seulement de l’herbe', 'seulement de la viande'], 'Omni = tout.'),
  ]),
], final: [
  Q('Le canard naît…', ['d’un œuf', 'dans le ventre'], 'C’est un oiseau.'),
  Q('Le petit du cheval s’appelle…', ['le poulain', 'le veau', 'l’agneau'], 'Le poulain.'),
  Q('Le mouton mange…', ['de l’herbe', 'de la viande', 'des poissons'], 'Herbivore.'),
  Q('La métamorphose, c’est quand l’animal…', ['change de forme', 'dort', 'mange'], 'Chenille → papillon.'),
  Q('L’humain est…', ['omnivore', 'herbivore', 'carnivore'], 'Il mange de tout.'),
  Q('Le requin est…', ['carnivore', 'herbivore'], 'Il chasse.'),
] },

{ id: 'ce1-anglais', e: '👋', t: 'Hello ! Les premiers mots d’anglais', mat: 'Anglais', cl: 'CE1', levels: [
  LVL('👋', 'Se saluer', 'Hello, goodbye', [
    ['👋', 'Bonjour, au revoir', '<b>Hello</b> = bonjour. <b>Goodbye</b> (ou bye) = au revoir.', 'Hello, goodbye.', 'kids waving'],
    ['🙋', 'Mon nom', 'What’s your name? = Comment t’appelles-tu ? Réponse : <b>My name is</b> Léa.', 'My name is…', 'name tag'],
    ['😊', 'Comment ça va ?', 'How are you? — I’m <b>fine</b>, thank you! (Je vais bien, merci !)', 'I’m fine.', 'smiling kid'],
  ], [
    Q('« Hello » veut dire…', ['bonjour', 'au revoir', 'merci'], 'Hello = bonjour.'),
    Q('Comment dire « Je m’appelle Tom » ?', ['My name is Tom.', 'Hello Tom.', 'I’m fine Tom.'], 'My name is…'),
    Q('« Goodbye » veut dire…', ['au revoir', 'bonjour', 's’il te plaît'], 'Goodbye = au revoir.'),
    Q('« Thank you » veut dire…', ['merci', 'pardon', 'oui'], 'Thank you = merci.'),
  ]),
  LVL('🎨', 'Les couleurs', 'Red, blue, green…', [
    ['🔴', 'Les couleurs', '<b>red</b> = rouge, <b>blue</b> = bleu, <b>green</b> = vert, <b>yellow</b> = jaune.', 'Red, blue, green, yellow.', 'colored pencils'],
    ['⚫', 'Encore des couleurs', '<b>black</b> = noir, <b>white</b> = blanc, <b>pink</b> = rose, <b>orange</b> = orange.', 'Black, white, pink.', 'paint palette'],
    ['🌈', 'L’arc-en-ciel', 'Rainbow = arc-en-ciel !', 'Rainbow.', 'rainbow'],
  ], [
    Q('« Red » veut dire…', ['rouge', 'vert', 'bleu'], 'Red = rouge.'),
    Q('Comment dit-on « jaune » ?', ['yellow', 'green', 'white'], 'Yellow.'),
    PAIR('Relie la couleur.', [['blue', 'bleu'], ['green', 'vert'], ['black', 'noir']], 'Les couleurs.'),
    Q('« Pink » veut dire…', ['rose', 'violet', 'gris'], 'Pink = rose.'),
  ]),
  LVL('🔢', 'Les nombres', 'One, two, three…', [
    ['1️⃣', 'De 1 à 5', 'one (1), two (2), three (3), four (4), five (5).', 'One, two, three.', 'counting fingers'],
    ['🔟', 'De 6 à 10', 'six (6), seven (7), eight (8), nine (9), ten (10).', 'Six, seven, eight.', 'number cards'],
    ['🎂', 'Mon âge', 'How old are you? — I’m <b>seven</b>. (J’ai 7 ans.)', 'I’m + âge.', 'birthday candles'],
  ], [
    Q('« Three » veut dire…', ['3', '2', '8'], 'Three = trois.'),
    Q('Comment dit-on 10 ?', ['ten', 'two', 'one'], 'Ten.'),
    PAIR('Relie le nombre.', [['one', '1'], ['five', '5'], ['eight', '8']], 'Les nombres.'),
    Q('« I’m eight » veut dire…', ['j’ai 8 ans', 'je suis en retard', 'j’ai faim'], 'L’âge.'),
  ]),
], final: [
  Q('« Bonjour » en anglais ?', ['Hello', 'Goodbye', 'Yes'], 'Hello.'),
  Q('« Green » veut dire…', ['vert', 'gris', 'jaune'], 'Green.'),
  Q('« Seven » = ?', ['7', '6', '11'], 'Seven = sept.'),
  Q('« How are you? » veut dire…', ['comment vas-tu ?', 'quel âge as-tu ?', 'où es-tu ?'], 'Comment vas-tu.'),
  Q('« White » veut dire…', ['blanc', 'noir', 'rouge'], 'White.'),
  Q('Comment dit-on « au revoir » ?', ['Goodbye', 'Hello', 'Thank you'], 'Goodbye.'),
] },
])(BIBH))
