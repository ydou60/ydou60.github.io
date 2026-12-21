// Izi School : bibliothèque — CM1 (2e lot)
BIB_RAW.push(...(({ Q, TRI, PAIR, ORD, LVL }) => [
{ id: 'cm1-homophones', e: '🎧', t: 'on/ont, ces/ses, ou/où', mat: 'Français', cl: 'CM1', levels: [
  LVL('👥', 'on ou ont', 'Le pronom ou le verbe', [
    ['👥', '« on » pronom', '<b>on</b> est un pronom sujet : on peut le remplacer par <b>il</b>. « <b>On</b> joue » → « il joue ».', 'on = il.', 'kids playing'],
    ['🎒', '« ont » verbe avoir', '<b>ont</b> est le verbe avoir : on peut le remplacer par <b>avaient</b>. « Ils <b>ont</b> faim » → « ils avaient faim ».', 'ont = avaient.', 'hungry kids'],
    ['🧪', 'Le test', 'Essaie « il » puis « avaient ».', 'Deux tests.', 'test tube'],
  ], [
    Q('Mes amis … un chien.', ['ont', 'on'], 'Ils avaient un chien.'),
    Q('… part en vacances demain.', ['On', 'Ont'], 'Il part.'),
    Q('Les enfants … gagné.', ['ont', 'on'], 'Avaient gagné.'),
    TRI('on ou ont ?', ['on', 'ont'], [['… chante', 0], ['ils … froid', 1], ['… dirait', 0], ['elles … fini', 1]], 'Il ou avaient ?'),
  ]),
  LVL('👀', 'ces ou ses', 'Montrer ou posséder', [
    ['👉', '« ces » pour montrer', '<b>ces</b> montre : on peut dire « <b>ces … -là</b> ». « <b>Ces</b> fleurs sont belles. »', 'ces = ces…-là.', 'pointing flowers'],
    ['🎁', '« ses » à lui/elle', '<b>ses</b> veut dire « les siens » : « Léa range <b>ses</b> jouets » (les jouets de Léa).', 'ses = les siens.', 'toys'],
    ['🧪', 'Le test', 'Mets au singulier : ses jouets → <b>son</b> jouet ; ces jouets → <b>ce</b> jouet.', 'son ou ce ?', 'test'],
  ], [
    Q('Tom a oublié … lunettes.', ['ses', 'ces'], 'Les siennes.'),
    Q('Regarde … nuages là-bas !', ['ces', 'ses'], 'Ces nuages-là.'),
    Q('Au singulier, « ses livres » devient…', ['son livre', 'ce livre'], 'Ses → son.'),
    Q('… chaussures sont à toi ? (celles-là)', ['Ces', 'Ses'], 'On montre.'),
  ]),
  LVL('📍', 'ou ou où', 'Choix ou lieu', [
    ['🔀', '« ou » = ou bien', '<b>ou</b> sans accent veut dire « ou bien » : « Tu veux du jus <b>ou</b> de l’eau ? »', 'ou = ou bien.', 'juice water'],
    ['📍', '« où » = lieu', '<b>où</b> avec accent parle d’un <b>lieu</b> : « <b>Où</b> vas-tu ? »', 'où = endroit.', 'map pin'],
    ['🧪', 'Le test', 'Remplace par « ou bien » : si ça marche, pas d’accent.', 'Ou bien ?', 'test'],
  ], [
    Q('… est mon sac ?', ['Où', 'Ou'], 'Un lieu.'),
    Q('Tu préfères le chat … le chien ?', ['ou', 'où'], 'Ou bien.'),
    Q('La ville … je suis né.', ['où', 'ou'], 'Un lieu.'),
    TRI('ou ou où ?', ['ou', 'où'], [['pile … face', 0], ['… habites-tu ?', 1], ['rouge … bleu', 0], ['d’… viens-tu ?', 1]], 'Ou bien / lieu.'),
  ]),
], final: [
  Q('Elles … de la chance.', ['ont', 'on'], 'Avaient.'),
  Q('Le chat lèche … pattes.', ['ses', 'ces'], 'Les siennes.'),
  Q('… se retrouve à midi ?', ['On', 'Ont'], 'Il.'),
  Q('Je ne sais pas … j’ai mis mes clés.', ['où', 'ou'], 'Lieu.'),
  Q('… montagnes sont hautes ! (celles-là)', ['Ces', 'Ses'], 'On montre.'),
  Q('Du sucre … du sel ?', ['ou', 'où'], 'Ou bien.'),
] },

{ id: 'cm1-passesimple', e: '📜', t: 'Le passé simple (il, ils)', mat: 'Français', cl: 'CM1', levels: [
  LVL('📖', 'Le temps des contes', 'Raconter au passé', [
    ['📖', 'Dans les livres', 'Le <b>passé simple</b> raconte les actions d’une histoire passée : « Le prince <b>arriva</b> et <b>frappa</b> à la porte. »', 'Le temps des récits.', 'fairy tale book'],
    ['⚡', 'Actions courtes', 'Il sert pour les actions qui se suivent vite : il <b>entra</b>, <b>regarda</b>, <b>sortit</b>.', 'Une action, puis une autre.', 'door'],
    ['🎯', 'Surtout il et ils', 'Au CM1, on apprend surtout la 3e personne : <b>il / elle</b> et <b>ils / elles</b>.', 'Il et ils.', 'target'],
  ], [
    Q('Le passé simple sert surtout…', ['dans les histoires écrites', 'dans les SMS', 'pour le futur'], 'Les récits.'),
    Q('« Le loup souffla. » Le verbe est au…', ['passé simple', 'présent', 'futur'], 'Souffla.'),
    Q('Le passé simple raconte…', ['des actions passées', 'des projets'], 'Passé.'),
    Q('Quelle phrase ressemble à un conte ?', ['La princesse ouvrit la porte.', 'La princesse ouvre la porte.', 'La princesse ouvrira la porte.'], 'Ouvrit.'),
  ]),
  LVL('🟢', 'Verbes en -er', 'il -a, ils -èrent', [
    ['🟢', 'Avec il', 'il chant<b>a</b>, elle dans<b>a</b>, il arriv<b>a</b>.', 'il → -a.', 'singing'],
    ['👥', 'Avec ils', 'ils chant<b>èrent</b>, elles dans<b>èrent</b>.', 'ils → -èrent.', 'dancing'],
    ['🚫', 'Pas de t', '« il chanta » : jamais de t ni de s à la fin.', 'Juste -a.', 'cross'],
  ], [
    Q('Il (marcher) →', ['marcha', 'marchat', 'marchait'], 'Il → a.'),
    Q('Ils (jouer) →', ['jouèrent', 'jouaient', 'jouarent'], 'Ils → èrent.'),
    Q('Elle (crier) →', ['cria', 'criait', 'crièrent'], 'Elle → a.'),
    PAIR('Relie le sujet au verbe.', [['il', 'parla'], ['ils', 'parlèrent'], ['elles', 'chantèrent']], 'Il → -a, ils → -èrent.'),
  ]),
  LVL('⭐', 'Les autres verbes', 'il -it, il -ut', [
    ['🔵', 'En -it', 'finir → il <b>finit</b>, ils <b>finirent</b>. prendre → il <b>prit</b>. faire → il <b>fit</b>. dire → il <b>dit</b>.', 'Il -it, ils -irent.', 'finish flag'],
    ['🟣', 'En -ut', 'être → il <b>fut</b>, ils <b>furent</b>. avoir → il <b>eut</b>, ils <b>eurent</b>.', 'Fut, eut.', 'knight'],
    ['🌟', 'Venir', 'venir → il <b>vint</b>, ils <b>vinrent</b>.', 'Vint.', 'horse rider'],
  ], [
    Q('Il (être) →', ['fut', 'était', 'eut'], 'Être → fut.'),
    Q('Elle (prendre) →', ['prit', 'prenda', 'prenait'], 'Prit.'),
    Q('Ils (avoir) →', ['eurent', 'avaient', 'avèrent'], 'Eurent.'),
    Q('Il (faire) →', ['fit', 'faisa', 'faisait'], 'Fit.'),
  ]),
], final: [
  Q('Il (regarder) →', ['regarda', 'regardait', 'regardat'], '-a.'),
  Q('Elles (arriver) →', ['arrivèrent', 'arrivaient', 'arrivarent'], '-èrent.'),
  Q('Il (venir) →', ['vint', 'venit', 'venait'], 'Vint.'),
  Q('Ils (finir) →', ['finirent', 'finèrent', 'finissaient'], '-irent.'),
  Q('Il (dire) →', ['dit', 'disa', 'disait'], 'Dit.'),
  Q('Le passé simple se trouve surtout…', ['dans les livres', 'dans les conversations'], 'À l’écrit.'),
] },

{ id: 'cm1-complements', e: '📍', t: 'Les compléments : où, quand, comment', mat: 'Français', cl: 'CM1', levels: [
  LVL('📍', 'Où ?', 'Le complément de lieu', [
    ['📍', 'Le lieu', 'Il répond à la question <b>où ?</b> : « Le chat dort <b>sur le canapé</b>. »', 'Où ?', 'cat sofa'],
    ['✂️', 'On peut l’enlever', 'Sans lui, la phrase a encore du sens : « Le chat dort. »', 'Supprimable.', 'scissors'],
    ['↔️', 'On peut le déplacer', '« <b>Sur le canapé</b>, le chat dort. »', 'Déplaçable.', 'arrows'],
  ], [
    Q('« Les enfants jouent dans la cour. » Où ?', ['dans la cour', 'les enfants', 'jouent'], 'Le lieu.'),
    Q('Le complément de lieu répond à…', ['où ?', 'quand ?', 'qui ?'], 'Où.'),
    Q('Dans « À Paris, il pleut », le lieu est…', ['à Paris', 'il pleut'], 'Où.'),
    Q('Peut-on enlever un complément de lieu ?', ['oui', 'non'], 'Supprimable.'),
  ]),
  LVL('⏰', 'Quand ?', 'Le complément de temps', [
    ['⏰', 'Le temps', 'Il répond à <b>quand ?</b> : « <b>Ce matin</b>, j’ai couru. »', 'Quand ?', 'morning'],
    ['📅', 'Des exemples', 'hier, à midi, pendant les vacances, le lundi, en 2020.', 'Les moments.', 'calendar'],
    ['✂️', 'Supprimable', 'Comme le lieu, on peut l’enlever ou le déplacer.', 'Il bouge.', 'scissors'],
  ], [
    Q('« Le samedi, je vais à la piscine. » Quand ?', ['le samedi', 'à la piscine', 'je vais'], 'Le moment.'),
    Q('Lequel est un complément de temps ?', ['pendant la nuit', 'dans le jardin', 'avec soin'], 'Quand.'),
    TRI('Lieu ou temps ?', ['Lieu', 'Temps'], [['sous la table', 0], ['à huit heures', 1], ['au marché', 0], ['en hiver', 1]], 'Où ou quand.'),
    Q('Le complément de temps répond à…', ['quand ?', 'où ?'], 'Quand.'),
  ]),
  LVL('🎨', 'Comment ?', 'Le complément de manière', [
    ['🎨', 'La manière', 'Il répond à <b>comment ?</b> : « Il écrit <b>avec soin</b>. » « Elle court <b>vite</b>. »', 'Comment ?', 'writing carefully'],
    ['🔤', 'Souvent en -ment', 'doucement, rapidement, calmement.', '-ment.', 'tortoise'],
    ['🧩', 'Tous ensemble', '« <b>Hier</b>, <b>au stade</b>, Léo a couru <b>très vite</b>. » : temps, lieu, manière.', 'Trois compléments.', 'stadium'],
  ], [
    Q('« Le bébé dort paisiblement. » Comment ?', ['paisiblement', 'le bébé', 'dort'], 'La manière.'),
    Q('Lequel est un complément de manière ?', ['avec attention', 'ce soir', 'dans la classe'], 'Comment.'),
    TRI('Lieu, temps ou manière ?', ['Lieu', 'Temps', 'Manière'], [['au parc', 0], ['le matin', 1], ['en silence', 2], ['doucement', 2]], 'Où, quand, comment.'),
    Q('« Rapidement » répond à…', ['comment ?', 'où ?', 'quand ?'], 'Manière.'),
  ]),
], final: [
  Q('« Dans la forêt, un hibou chante. » Le lieu ?', ['dans la forêt', 'un hibou'], 'Où.'),
  Q('« En été, il fait chaud. » Le temps ?', ['en été', 'il fait chaud'], 'Quand.'),
  Q('« Elle parle à voix basse. » Comment ?', ['à voix basse', 'elle', 'parle'], 'Manière.'),
  Q('Les compléments de lieu, temps, manière sont souvent…', ['supprimables', 'obligatoires'], 'On peut les enlever.'),
  Q('Lequel répond à « quand ? »', ['demain matin', 'sur la table', 'joyeusement'], 'Temps.'),
  Q('Lequel répond à « où ? »', ['à la plage', 'hier', 'calmement'], 'Lieu.'),
] },

{ id: 'cm1-grandsnombres', e: '🔢', t: 'Les grands nombres', mat: 'Maths', cl: 'CM1', levels: [
  LVL('🔢', 'Les classes', 'Unités, milliers, millions', [
    ['🔢', 'Par 3', 'On groupe les chiffres par 3 : <b>2 450 318</b> = 2 millions, 450 mille, 318.', 'Classes de 3 chiffres.', 'big numbers'],
    ['🏷️', 'Les noms', 'classe des <b>unités</b>, classe des <b>mille</b>, classe des <b>millions</b>.', 'Unités, mille, millions.', 'labels'],
    ['🗣️', 'Lire', '2 450 318 : « deux millions quatre cent cinquante mille trois cent dix-huit ».', 'Classe par classe.', 'reading'],
  ], [
    Q('Dans 3 507 200, combien de millions ?', ['3', '507', '200'], 'La classe des millions.'),
    Q('« Cinq cent mille » = ?', ['500 000', '5 000', '50 000'], '500 mille.'),
    Q('« Deux millions » = ?', ['2 000 000', '200 000', '2 000'], '6 zéros.'),
    Q('Dans 48 125, le chiffre des milliers ?', ['8', '4', '1'], '48 mille : 8 milliers.'),
  ]),
  LVL('⚖️', 'Comparer et ranger', 'Le plus de chiffres', [
    ['📏', 'Compter les chiffres', '1 000 000 > 999 999 : plus de chiffres = plus grand.', 'Plus long = plus grand.', 'comparison'],
    ['🔍', 'Même longueur', 'On compare de gauche à droite : 45 320 > 45 230.', 'Gauche → droite.', 'magnifying glass'],
    ['🎯', 'Arrondir', '47 800 ≈ <b>48 000</b> (au millier près).', 'Arrondir.', 'target'],
  ], [
    Q('Le plus grand ?', ['120 500', '102 500', '125 000'], '125 000.'),
    ORD('Range du plus petit au plus grand.', ['9 999', '10 001', '100 100', '1 000 000'], 'Compte les chiffres.'),
    Q('Arrondi au millier de 6 720 ?', ['7 000', '6 000', '6 700'], '720 > 500.'),
    Q('Quel signe : 305 000 … 350 000 ?', ['<', '>', '='], '0 < 5.'),
  ]),
  LVL('🌍', 'Dans la vie', 'Des nombres géants', [
    ['🇫🇷', 'La France', 'La France compte environ <b>68 millions</b> d’habitants.', '68 000 000.', 'france crowd'],
    ['🌍', 'La Terre', 'La Terre compte plus de <b>8 milliards</b> d’humains. 1 milliard = 1 000 millions.', 'Milliard.', 'earth'],
    ['☀️', 'Le Soleil', 'Le Soleil est à environ <b>150 millions</b> de km de la Terre.', '150 000 000 km.', 'sun'],
  ], [
    Q('1 milliard = ?', ['1 000 millions', '100 millions', '10 millions'], '1 000 millions.'),
    Q('68 millions s’écrit…', ['68 000 000', '68 000', '680 000'], '6 zéros.'),
    Q('Combien de zéros dans un million ?', ['6', '3', '9'], '1 000 000.'),
    Q('Le plus grand :', ['1 milliard', '999 millions', '100 millions'], 'Milliard.'),
  ]),
], final: [
  Q('Dans 7 254 000, le chiffre des millions ?', ['7', '2', '4'], 'Millions.'),
  Q('« Trois cent mille » = ?', ['300 000', '3 000', '30 000'], '300 mille.'),
  Q('Arrondi au millier de 12 480 ?', ['12 000', '13 000', '12 500'], '480 < 500.'),
  Q('Le plus petit ?', ['98 765', '100 000', '123 456'], '5 chiffres.'),
  Q('1 million = ? milliers', ['1 000', '100', '10'], '1 000 × 1 000.'),
  Q('« Quatre millions deux cent mille » = ?', ['4 200 000', '4 000 200', '420 000'], '4 millions + 200 mille.'),
] },

{ id: 'cm1-divisionposee', e: '➗', t: 'La division posée', mat: 'Maths', cl: 'CM1', levels: [
  LVL('🍬', 'Le sens', 'Partager ou grouper', [
    ['🍬', 'Partager', '48 bonbons pour 4 enfants : 48 ÷ 4 = <b>12</b>.', 'Parts égales.', 'candies'],
    ['📦', 'Grouper', '48 œufs en boîtes de 6 : 48 ÷ 6 = <b>8</b> boîtes.', 'Combien de groupes.', 'egg cartons'],
    ['🔤', 'Les mots', 'dividende ÷ diviseur = <b>quotient</b>, et parfois un <b>reste</b>.', 'Quotient, reste.', 'words'],
  ], [
    Q('36 ÷ 4 = ?', ['9', '8', '32'], '4 × 9.'),
    Q('Dans 35 ÷ 5 = 7, le quotient est…', ['7', '5', '35'], 'Le résultat.'),
    Q('60 billes en sacs de 10 : combien de sacs ?', ['6', '50', '10'], '60 ÷ 10.'),
    Q('Le reste est toujours…', ['plus petit que le diviseur', 'plus grand'], 'Plus petit.'),
  ]),
  LVL('✍️', 'Poser', 'La potence', [
    ['✍️', 'Étape 1', '96 ÷ 4 : en 9, combien de fois 4 ? <b>2</b> fois (8), reste 1.', 'Le premier chiffre.', 'notebook'],
    ['⬇️', 'Étape 2', 'On abaisse 6 → 16. En 16, combien de fois 4 ? <b>4</b> fois. Reste 0.', 'Abaisser.', 'arrow down'],
    ['✅', 'Résultat', '96 ÷ 4 = <b>24</b>. Vérification : 4 × 24 = 96 ✔️.', 'Vérifier.', 'check'],
  ], [
    Q('84 ÷ 4 = ?', ['21', '20', '24'], '8 ÷ 4 = 2, 4 ÷ 4 = 1.'),
    Q('75 ÷ 5 = ?', ['15', '14', '16'], '5 × 15.'),
    Q('63 ÷ 3 = ?', ['21', '20', '23'], '3 × 21.'),
    ORD('Remets les étapes dans l’ordre.', ['diviser', 'multiplier', 'soustraire', 'abaisser'], 'La potence.'),
  ]),
  LVL('🚌', 'Problèmes', 'Le reste compte', [
    ['🚌', 'Arrondir au-dessus', '50 enfants, minibus de 8 places : 50 = 8 × 6 + 2 → il faut <b>7</b> minibus.', 'Personne ne reste à pied.', 'minibus'],
    ['📦', 'Garder le quotient', '50 crayons en boîtes de 8 : 6 boîtes pleines (il en reste 2).', 'Boîtes pleines.', 'pencil box'],
    ['🧠', 'Réfléchir', 'Toujours se demander : que faire du reste ?', 'Le bon sens.', 'thinking'],
  ], [
    Q('30 élèves, tables de 4 : combien de tables pour tous ?', ['8', '7', '7,5'], '30 = 4 × 7 + 2.'),
    Q('25 € pour des livres à 6 € : combien de livres ?', ['4', '5', '19'], '6 × 4 = 24.'),
    Q('100 ÷ 8 = ?', ['12 reste 4', '13 reste 0', '12 reste 8'], '8 × 12 = 96.'),
    Q('Pour vérifier 58 ÷ 7 = 8 reste 2 :', ['7 × 8 + 2 = 58', '7 + 8 + 2', '58 − 7'], 'D = d × q + r.'),
  ]),
], final: [
  Q('72 ÷ 6 = ?', ['12', '11', '13'], '6 × 12.'),
  Q('45 ÷ 4 = ?', ['11 reste 1', '10 reste 5', '11 reste 0'], '4 × 11 = 44.'),
  Q('128 ÷ 4 = ?', ['32', '31', '42'], '4 × 32.'),
  Q('Le résultat d’une division s’appelle…', ['le quotient', 'la somme', 'le produit'], 'Quotient.'),
  Q('19 joueurs, équipes de 5 : combien d’équipes complètes ?', ['3', '4', '5'], '5 × 3 = 15.'),
  Q('90 ÷ 9 = ?', ['10', '9', '81'], '9 × 10.'),
] },

{ id: 'cm1-polygones', e: '🔷', t: 'Polygones et quadrilatères', mat: 'Maths', cl: 'CM1', levels: [
  LVL('🔷', 'Les polygones', 'Des côtés droits', [
    ['🔷', 'Un polygone', 'Un <b>polygone</b> est une figure fermée avec des <b>côtés droits</b>. Le cercle n’en est pas un.', 'Fermé + côtés droits.', 'shapes'],
    ['🔢', 'Les noms', '3 côtés : <b>triangle</b>. 4 : <b>quadrilatère</b>. 5 : <b>pentagone</b>. 6 : <b>hexagone</b>.', 'Tri, quadri, penta, hexa.', 'hexagon'],
    ['📍', 'Sommets', 'Un polygone a autant de <b>sommets</b> que de côtés.', 'Sommets = côtés.', 'points'],
  ], [
    Q('Un hexagone a … côtés.', ['6', '5', '8'], 'Hexa = 6.'),
    Q('Le cercle est-il un polygone ?', ['non', 'oui'], 'Pas de côtés droits.'),
    Q('Un pentagone a … sommets.', ['5', '4', '6'], 'Penta = 5.'),
    PAIR('Relie.', [['triangle', '3 côtés'], ['quadrilatère', '4 côtés'], ['hexagone', '6 côtés']], 'Les polygones.'),
  ]),
  LVL('⬜', 'Les quadrilatères', 'Carré, rectangle, losange', [
    ['⬜', 'Le carré', '4 côtés égaux et 4 angles droits.', 'Égaux + droits.', 'square'],
    ['▭', 'Le rectangle', 'Côtés opposés égaux et <b>4 angles droits</b>.', '4 angles droits.', 'rectangle'],
    ['🔶', 'Le losange', '<b>4 côtés égaux</b>, mais pas forcément d’angle droit.', '4 côtés égaux.', 'diamond shape'],
  ], [
    Q('4 côtés égaux et 4 angles droits :', ['carré', 'losange', 'rectangle'], 'Carré.'),
    Q('Un losange a…', ['4 côtés égaux', '4 angles droits obligatoires', '3 côtés'], '4 côtés égaux.'),
    Q('Un rectangle a … angles droits.', ['4', '2', '0'], '4.'),
    Q('Un carré est aussi…', ['un rectangle et un losange', 'un triangle', 'un cercle'], 'Les deux !'),
  ]),
  LVL('📐', 'Tracer', 'Règle, équerre, compas', [
    ['📏', 'La règle', 'Pour tracer des côtés droits et mesurer.', 'Droit et mesure.', 'ruler'],
    ['📐', 'L’équerre', 'Pour les angles droits du carré et du rectangle.', 'Angle droit.', 'set square'],
    ['🧭', 'Le compas', 'Pour reporter une même longueur (losange) ou tracer un cercle.', 'Reporter.', 'compass'],
  ], [
    Q('Pour tracer un angle droit, on utilise…', ['l’équerre', 'le compas', 'la gomme'], 'Équerre.'),
    Q('Pour reporter une longueur, on peut utiliser…', ['le compas', 'le crayon de couleur'], 'Compas.'),
    TRI('Polygone ou pas ?', ['Polygone', 'Pas polygone'], [['triangle', 0], ['cercle', 1], ['rectangle', 0], ['ovale', 1]], 'Côtés droits.'),
    Q('Un quadrilatère a…', ['4 côtés', '3 côtés', '5 côtés'], 'Quadri = 4.'),
  ]),
], final: [
  Q('Un triangle a … côtés.', ['3', '4', '6'], '3.'),
  Q('Un octogone (panneau stop) a … côtés.', ['8', '6', '10'], 'Octo = 8.'),
  Q('Un rectangle a des côtés opposés…', ['égaux', 'tous différents'], 'Égaux.'),
  Q('Le losange a toujours…', ['4 côtés égaux', '4 angles droits'], '4 côtés égaux.'),
  Q('Un polygone a des côtés…', ['droits', 'courbes'], 'Droits.'),
  Q('Un carré a … axes de symétrie.', ['4', '2', '1'], '4.'),
] },

{ id: 'cm1-gaulois', e: '🛡️', t: 'Des Gaulois à Charlemagne', mat: 'Histoire-Géo', cl: 'CM1', levels: [
  LVL('🛡️', 'Les Gaulois', 'Avant les Romains', [
    ['🛡️', 'La Gaule', 'Avant -52, la France actuelle s’appelle la <b>Gaule</b>. Les Gaulois sont des peuples celtes : agriculteurs, artisans du fer, guerriers.', 'La Gaule.', 'celtic village'],
    ['🌿', 'Les druides', 'Les <b>druides</b> sont des savants et des prêtres respectés.', 'Druides.', 'oak tree'],
    ['⚔️', 'Vercingétorix', 'En <b>-52</b>, le chef gaulois <b>Vercingétorix</b> est battu par Jules César à <b>Alésia</b>.', 'Alésia, -52.', 'roman battle'],
  ], [
    Q('Comment s’appelait la France avant les Romains ?', ['la Gaule', 'la Germanie', 'l’Italie'], 'La Gaule.'),
    Q('Qui a battu Vercingétorix ?', ['Jules César', 'Charlemagne', 'Clovis'], 'César.'),
    Q('La bataille d’Alésia a lieu en…', ['-52', '800', '1789'], '-52.'),
    Q('Les druides étaient…', ['des savants et des prêtres', 'des soldats romains', 'des rois'], 'Savants.'),
  ]),
  LVL('🏛️', 'La Gaule romaine', 'Routes, villes, latin', [
    ['🏛️', 'Les Romains', 'Après -52, la Gaule devient <b>romaine</b> : routes, villes, aqueducs (pont du Gard), arènes (Nîmes).', 'Gallo-romains.', 'pont du gard'],
    ['🗣️', 'Le latin', 'On parle <b>latin</b> : le français vient en grande partie du latin.', 'Latin → français.', 'latin text'],
    ['🛁', 'La vie', 'Thermes, théâtres, forum : la vie à la romaine.', 'Comme à Rome.', 'roman baths'],
  ], [
    Q('Le pont du Gard est…', ['un aqueduc romain', 'un château fort', 'une pyramide'], 'Il portait l’eau.'),
    Q('Le français vient surtout…', ['du latin', 'de l’anglais', 'du chinois'], 'Le latin.'),
    Q('Les arènes de Nîmes servaient aux…', ['spectacles', 'prières', 'récoltes'], 'Spectacles.'),
    Q('Après la conquête, on parle de Gaule…', ['romaine', 'grecque', 'anglaise'], 'Romaine.'),
  ]),
  LVL('👑', 'Clovis et Charlemagne', 'Les premiers rois', [
    ['👑', 'Clovis', 'Vers <b>496</b>, <b>Clovis</b>, roi des Francs, se fait baptiser. Le nom « France » vient des <b>Francs</b>.', 'Les Francs → France.', 'medieval king'],
    ['🏰', 'Charlemagne', 'En <b>800</b>, <b>Charlemagne</b> est couronné <b>empereur</b> à Rome. Il agrandit son empire.', '800.', 'crown'],
    ['📚', 'Les écoles', 'Charlemagne encourage les écoles et la copie de livres dans les monastères.', 'Il aime l’instruction.', 'old books'],
  ], [
    Q('Le nom « France » vient…', ['des Francs', 'des Romains', 'des Grecs'], 'Les Francs.'),
    Q('Charlemagne est couronné empereur en…', ['800', '52', '1515'], '800.'),
    ORD('Remets dans l’ordre.', ['Alésia', 'Gaule romaine', 'Baptême de Clovis', 'Charlemagne empereur'], '-52, puis 496, puis 800.'),
    PAIR('Relie.', [['Vercingétorix', 'chef gaulois'], ['Clovis', 'roi des Francs'], ['Charlemagne', 'empereur en 800']], 'Les personnages.'),
  ]),
], final: [
  Q('Vercingétorix était…', ['un chef gaulois', 'un empereur romain', 'un roi franc'], 'Gaulois.'),
  Q('Charlemagne a encouragé…', ['les écoles', 'les jeux vidéo', 'les voitures'], 'Écoles.'),
  Q('La conquête de la Gaule date de…', ['-52', '800', '1492'], '-52.'),
  Q('Clovis était roi des…', ['Francs', 'Romains', 'Grecs'], 'Francs.'),
  Q('Les Romains ont construit…', ['des routes et des aqueducs', 'des gratte-ciels', 'des fusées'], 'Routes.'),
  Q('Charlemagne est couronné à…', ['Rome', 'Paris', 'Londres'], 'Rome.'),
] },

{ id: 'cm1-louis14', e: '☀️', t: 'Louis XIV, le Roi-Soleil', mat: 'Histoire-Géo', cl: 'CM1', levels: [
  LVL('👑', 'Un roi tout-puissant', 'La monarchie absolue', [
    ['👑', 'Louis XIV', '<b>Louis XIV</b> règne de <b>1643 à 1715</b> : 72 ans ! C’est le plus long règne de l’histoire de France.', '72 ans.', 'louis xiv portrait'],
    ['☀️', 'Le Roi-Soleil', 'Il choisit le <b>soleil</b> comme symbole : tout tourne autour de lui.', 'Le symbole.', 'sun gold'],
    ['⚖️', 'Monarchie absolue', 'Il a <b>tous les pouvoirs</b> : faire les lois, rendre la justice, déclarer la guerre.', 'Tous les pouvoirs.', 'scale'],
  ], [
    Q('On surnomme Louis XIV…', ['le Roi-Soleil', 'le Roi-Lune', 'le Lion'], 'Roi-Soleil.'),
    Q('Louis XIV règne environ…', ['72 ans', '7 ans', '20 ans'], '1643-1715.'),
    Q('Dans une monarchie absolue, le roi…', ['a tous les pouvoirs', 'est élu', 'n’a aucun pouvoir'], 'Tous.'),
    Q('Louis XIV meurt en…', ['1715', '1789', '1643'], '1715.'),
  ]),
  LVL('🏰', 'Versailles', 'Un palais immense', [
    ['🏰', 'Le château', 'Louis XIV fait construire le château de <b>Versailles</b>, avec la célèbre <b>galerie des Glaces</b>.', 'Galerie des Glaces.', 'versailles'],
    ['🌳', 'Les jardins', 'D’immenses jardins à la française, avec fontaines et bassins, dessinés par Le Nôtre.', 'Jardins à la française.', 'versailles gardens'],
    ['👗', 'La cour', 'Les nobles vivent à Versailles, près du roi : c’est la <b>cour</b>. Ils suivent des règles strictes (l’étiquette).', 'La cour.', 'royal court'],
  ], [
    Q('Le célèbre château de Louis XIV est…', ['Versailles', 'Chambord', 'la Tour Eiffel'], 'Versailles.'),
    Q('La galerie des Glaces est à…', ['Versailles', 'Rome', 'Londres'], 'Versailles.'),
    Q('La cour, c’est…', ['les nobles qui vivent près du roi', 'la cour de récréation', 'un tribunal'], 'Les nobles.'),
    Q('Les jardins de Versailles sont…', ['à la française', 'sauvages', 'inexistants'], 'À la française.'),
  ]),
  LVL('🎭', 'Les arts', 'Un siècle brillant', [
    ['🎭', 'Molière', '<b>Molière</b> écrit des comédies jouées devant le roi (« Le Bourgeois gentilhomme »).', 'Le théâtre.', 'theater masks'],
    ['🦊', 'La Fontaine', '<b>Jean de La Fontaine</b> écrit des <b>fables</b> (« Le Corbeau et le Renard »).', 'Les fables.', 'fox crow'],
    ['🎶', 'La musique', 'Le musicien Lully compose pour les fêtes du roi.', 'Fêtes et ballets.', 'baroque music'],
  ], [
    Q('Qui a écrit « Le Corbeau et le Renard » ?', ['La Fontaine', 'Molière', 'Louis XIV'], 'Les fables.'),
    Q('Molière écrivait surtout…', ['des comédies', 'des lois', 'des cartes'], 'Théâtre.'),
    PAIR('Relie.', [['Molière', 'théâtre'], ['La Fontaine', 'fables'], ['Le Nôtre', 'jardins']], 'Les artistes.'),
    Q('Louis XIV aimait…', ['les arts et les fêtes', 'vivre caché', 'les jeux vidéo'], 'Les arts.'),
  ]),
], final: [
  Q('Le symbole de Louis XIV est…', ['le soleil', 'la lune', 'un lion'], 'Le soleil.'),
  Q('Versailles se trouve…', ['près de Paris', 'à Marseille', 'en Italie'], 'Près de Paris.'),
  Q('La monarchie absolue, c’est…', ['un roi avec tous les pouvoirs', 'une république', 'un vote'], 'Tous les pouvoirs.'),
  Q('« Le Bourgeois gentilhomme » est de…', ['Molière', 'La Fontaine'], 'Molière.'),
  Q('Louis XIV règne au…', ['XVIIe siècle', 'XXe siècle', 'Moyen Âge'], '1643-1715.'),
  Q('Les fables mettent souvent en scène…', ['des animaux', 'des voitures', 'des robots'], 'Des animaux.'),
] },

{ id: 'cm1-electricite', e: '💡', t: 'L’électricité : allumer une lampe', mat: 'Physique-Chimie', cl: 'CM1', levels: [
  LVL('🔋', 'Le circuit', 'Pile, fils, lampe', [
    ['🔋', 'Les éléments', 'Pour allumer une lampe : une <b>pile</b>, une <b>lampe</b> et des <b>fils</b>.', 'Pile + fils + lampe.', 'battery bulb'],
    ['🔁', 'Une boucle', 'Le courant circule dans une <b>boucle fermée</b> : de la pile à la lampe et retour.', 'Boucle fermée.', 'loop'],
    ['➕', 'Les deux bornes', 'Chaque fil doit toucher une <b>borne</b> différente de la pile (+ et −).', '+ et −.', 'battery terminals'],
  ], [
    Q('Pour allumer une lampe, il faut…', ['une boucle fermée', 'un seul fil', 'pas de pile'], 'Boucle.'),
    Q('Une pile a … bornes.', ['2', '1', '3'], '+ et −.'),
    Q('Si on coupe un fil, la lampe…', ['s’éteint', 'brille plus', 'explose'], 'Boucle ouverte.'),
    Q('Le courant circule…', ['dans une boucle fermée', 'dans l’air'], 'Boucle.'),
  ]),
  LVL('🔘', 'L’interrupteur', 'Ouvrir, fermer', [
    ['🔘', 'Le rôle', 'L’<b>interrupteur</b> ouvre ou ferme la boucle : il allume ou éteint.', 'On/off.', 'switch'],
    ['🔓', 'Ouvert', 'Interrupteur <b>ouvert</b> = boucle coupée = lampe <b>éteinte</b>.', 'Ouvert = éteint.', 'off'],
    ['🔒', 'Fermé', 'Interrupteur <b>fermé</b> = boucle complète = lampe <b>allumée</b>.', 'Fermé = allumé.', 'on'],
  ], [
    Q('Interrupteur fermé → la lampe est…', ['allumée', 'éteinte'], 'Boucle complète.'),
    Q('Interrupteur ouvert → la lampe est…', ['éteinte', 'allumée'], 'Boucle coupée.'),
    Q('L’interrupteur sert à…', ['allumer et éteindre', 'charger la pile', 'changer la couleur'], 'On/off.'),
    Q('Dans une maison, on allume la lumière avec…', ['un interrupteur', 'une pile'], 'L’interrupteur.'),
  ]),
  LVL('⚠️', 'Conducteurs et danger', 'Être prudent', [
    ['🔩', 'Conducteurs', 'Les <b>métaux</b> laissent passer le courant : ce sont des <b>conducteurs</b>.', 'Métal.', 'copper wire'],
    ['🧤', 'Isolants', 'Plastique, bois, verre, caoutchouc ne le laissent pas passer : ce sont des <b>isolants</b>.', 'Plastique.', 'rubber'],
    ['⚠️', 'Danger', 'Le courant des prises (230 V) est <b>très dangereux</b>. Ne jamais toucher une prise ou un fil abîmé, surtout avec les mains mouillées.', 'Prises = danger.', 'warning outlet'],
  ], [
    TRI('Conducteur ou isolant ?', ['Conducteur', 'Isolant'], [['trombone en fer', 0], ['gomme', 1], ['pièce de monnaie', 0], ['règle en plastique', 1]], 'Métal ou pas.'),
    Q('On peut jouer avec une prise électrique ?', ['non, jamais', 'oui'], 'Danger.'),
    Q('L’eau et l’électricité…', ['sont dangereuses ensemble', 'ne posent aucun problème'], 'Danger.'),
    Q('Le plastique autour des fils sert à…', ['nous protéger', 'faire joli'], 'Isolant.'),
  ]),
], final: [
  Q('Le circuit doit être…', ['fermé', 'ouvert'], 'Fermé.'),
  Q('Lequel est conducteur ?', ['le cuivre', 'le bois', 'le verre'], 'Métal.'),
  Q('Interrupteur ouvert →', ['lampe éteinte', 'lampe allumée'], 'Coupé.'),
  Q('Une pile de lampe de poche est…', ['sans danger', 'aussi dangereuse qu’une prise'], 'Faible tension.'),
  Q('Lequel est isolant ?', ['le caoutchouc', 'le fer', 'l’aluminium'], 'Caoutchouc.'),
  Q('Il ne faut jamais…', ['toucher une prise avec les mains mouillées', 'éteindre la lumière'], 'Danger.'),
] },

{ id: 'cm1-harcelement', e: '🛡️', t: 'Dire non au harcèlement', mat: 'EMC', cl: 'CM1', levels: [
  LVL('🛡️', 'C’est quoi ?', 'Reconnaître le harcèlement', [
    ['🛡️', 'La définition', 'Le <b>harcèlement</b>, c’est quand un élève subit des moqueries, insultes, coups ou mises à l’écart <b>souvent</b>, de la part d’un ou plusieurs autres.', 'Répété = harcèlement.', 'sad child'],
    ['📱', 'Sur les écrans', 'Il peut aussi se passer sur les téléphones et les réseaux : c’est le <b>cyberharcèlement</b>.', 'En ligne aussi.', 'phone'],
    ['🚫', 'Interdit', 'Le harcèlement est <b>interdit par la loi</b>. Personne ne mérite d’être harcelé.', 'Jamais normal.', 'stop sign'],
  ], [
    Q('Le harcèlement, c’est quand les méchancetés sont…', ['répétées', 'une seule fois par erreur'], 'Répétées.'),
    Q('Le cyberharcèlement se passe…', ['sur internet et les téléphones', 'seulement dans la cour'], 'En ligne.'),
    Q('Le harcèlement est…', ['interdit par la loi', 'autorisé', 'un jeu'], 'Interdit.'),
    TRI('Harcèlement ou pas ?', ['Harcèlement', 'Pas du harcèlement'], [['se moquer de quelqu’un tous les jours', 0], ['une dispute réglée le jour même', 1], ['exclure toujours le même élève', 0], ['un désaccord poli', 1]], 'Répété et blessant.'),
  ]),
  LVL('🗣️', 'Que faire ?', 'Parler, toujours', [
    ['🗣️', 'En parler', 'Si on est victime, on <b>en parle</b> à un adulte de confiance : parents, maîtresse, directeur.', 'Parler, ce n’est pas rapporter.', 'child talking adult'],
    ['☎️', 'Le numéro', 'Le <b>3018</b> est un numéro gratuit pour le harcèlement et le cyberharcèlement.', '3018.', 'phone call'],
    ['🙅', 'Ne pas rester seul', 'On ne garde pas le secret. Demander de l’aide, c’est courageux.', 'Courageux.', 'brave kid'],
  ], [
    Q('Si on est harcelé, on…', ['en parle à un adulte', 'garde le secret', 'se tait toujours'], 'Parler.'),
    Q('Le numéro contre le harcèlement est…', ['3018', '18', '15'], '3018.'),
    Q('En parler, c’est…', ['courageux', 'rapporter', 'interdit'], 'Courageux.'),
    Q('À qui peut-on parler à l’école ?', ['la maîtresse ou le directeur', 'personne'], 'Un adulte.'),
  ]),
  LVL('🤝', 'Les témoins', 'Ne pas laisser faire', [
    ['👀', 'Le témoin', 'Celui qui <b>voit</b> du harcèlement peut aider : ne pas rire, soutenir la victime, prévenir un adulte.', 'Ne pas rire.', 'friends support'],
    ['🤝', 'Soutenir', 'Aller vers l’élève mis à l’écart, l’inviter à jouer.', 'Inclure.', 'kids playing together'],
    ['💛', 'Le respect', 'Chacun est différent : c’est une richesse.', 'Respecter les différences.', 'diverse kids'],
  ], [
    Q('Si je vois quelqu’un harcelé, je…', ['préviens un adulte', 'ris avec les autres', 'filme pour rigoler'], 'Prévenir.'),
    Q('Rire des moqueries…', ['encourage le harcèlement', 'aide la victime'], 'Ça encourage.'),
    Q('Un élève est toujours seul. Je peux…', ['l’inviter à jouer', 'l’ignorer'], 'Inclure.'),
    Q('Les différences entre les élèves sont…', ['une richesse', 'un défaut'], 'Une richesse.'),
  ]),
], final: [
  Q('Le harcèlement est…', ['répété et blessant', 'un jeu drôle'], 'Répété.'),
  Q('Le 3018 est…', ['gratuit', 'payant'], 'Gratuit.'),
  Q('Partager une photo pour se moquer, c’est…', ['du cyberharcèlement', 'une blague sans gravité'], 'Cyber.'),
  Q('Une victime doit…', ['en parler à un adulte', 'tout garder pour elle'], 'Parler.'),
  Q('Un témoin peut…', ['aider la victime', 'ne rien pouvoir faire'], 'Aider.'),
  Q('Le harcèlement est puni par…', ['la loi', 'personne'], 'La loi.'),
] },
])(BIBH))
