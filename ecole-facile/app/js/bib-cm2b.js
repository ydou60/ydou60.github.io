// Izi School : bibliothèque — CM2 (2e lot)
BIB_RAW.push(...(({ Q, TRI, PAIR, ORD, LVL }) => [
{ id: 'cm2-imperatif', e: '📢', t: 'L’impératif', mat: 'Français', cl: 'CM2', levels: [
  LVL('📢', 'Donner un ordre', 'À quoi sert l’impératif', [
    ['📢', 'Ordres et conseils', 'L’<b>impératif</b> sert à donner un ordre, un conseil ou une consigne : « <b>Range</b> ta chambre. »', 'Ordre, conseil.', 'messy room'],
    ['👤', 'Sans sujet', 'À l’impératif, il n’y a <b>pas de sujet</b> écrit.', 'Pas de sujet.', 'speech'],
    ['3️⃣', 'Trois personnes', 'tu (range), nous (rangeons), vous (rangez).', 'Tu, nous, vous.', 'three'],
  ], [
    Q('Quelle phrase est à l’impératif ?', ['Ferme la porte.', 'Tu fermes la porte.', 'Il ferma la porte.'], 'Pas de sujet.'),
    Q('À l’impératif, il y a … personnes.', ['3', '6', '1'], 'Tu, nous, vous.'),
    Q('L’impératif sert à…', ['donner un ordre ou un conseil', 'raconter le passé', 'poser une question'], 'Ordre.'),
    Q('« Écoutez bien ! » s’adresse à…', ['vous', 'tu', 'nous'], '-ez.'),
  ]),
  LVL('✍️', 'Les terminaisons', 'Attention au tu', [
    ['✍️', 'Verbes en -er', 'Avec tu : <b>pas de s</b> ! chante, mange, range. Nous chantons, vous chantez.', 'Tu → pas de s en -er.', 'notebook'],
    ['🔵', 'Autres verbes', 'finis, finissons, finissez. prends, prenons, prenez.', 'Avec s.', 'pencil'],
    ['🍎', 'Le s qui revient', 'Devant <b>en</b> ou <b>y</b>, on remet un s : « Manges-en ! » « Vas-y ! »', 'Vas-y.', 'apple'],
  ], [
    Q('(manger) ta soupe ! →', ['Mange', 'Manges', 'Mangez'], 'Tu, verbe en -er : pas de s.'),
    Q('(finir) ton travail ! →', ['Finis', 'Finit', 'Fini'], 'Finis.'),
    Q('(aller) → « …-y ! »', ['Vas', 'Va', 'Allez'], 'S devant y.'),
    Q('(prendre), avec nous →', ['Prenons', 'Prends', 'Prenez'], 'Nous → ons.'),
  ]),
  LVL('⭐', 'Les irréguliers', 'Être, avoir, savoir', [
    ['⭐', 'Être', '<b>sois</b>, <b>soyons</b>, <b>soyez</b> : « Sois sage ! »', 'Sois.', 'well behaved kid'],
    ['🎒', 'Avoir', '<b>aie</b>, <b>ayons</b>, <b>ayez</b> : « Ayez confiance ! »', 'Aie.', 'trust'],
    ['🧠', 'Savoir et vouloir', '<b>sache</b>, sachons, sachez. <b>veuillez</b> (formule polie).', 'Sache, veuillez.', 'brain'],
  ], [
    Q('(être) sage ! (tu) →', ['Sois', 'Soit', 'Es'], 'Sois.'),
    Q('(avoir) du courage ! (vous) →', ['Ayez', 'Avez', 'Aiez'], 'Ayez.'),
    Q('« Veuillez entrer » est…', ['une formule polie', 'une insulte', 'au passé'], 'Polie.'),
    PAIR('Relie.', [['être', 'soyons'], ['avoir', 'ayons'], ['savoir', 'sachons']], 'Avec nous.'),
  ]),
], final: [
  Q('(chanter) plus fort ! (tu) →', ['Chante', 'Chantes', 'Chantez'], 'Pas de s.'),
  Q('(partir) vite ! (nous) →', ['Partons', 'Partez', 'Pars'], 'Nous.'),
  Q('(être) prudents ! (vous) →', ['Soyez', 'Êtes', 'Soyiez'], 'Soyez.'),
  Q('L’impératif n’a pas de…', ['sujet écrit', 'verbe', 'point'], 'Pas de sujet.'),
  Q('(faire) attention ! (tu) →', ['Fais', 'Fait', 'Faites'], 'Fais.'),
  Q('(penser) à ton sac ! (tu) →', ['Pense', 'Penses', 'Pensez'], 'Pas de s.'),
] },

{ id: 'cm2-mots', e: '🧱', t: 'Préfixes, suffixes et radical', mat: 'Français', cl: 'CM2', levels: [
  LVL('🌳', 'Le radical', 'Le cœur du mot', [
    ['🌳', 'Le radical', 'Le <b>radical</b> est la partie commune aux mots d’une même famille : <b>terr</b>e, <b>terr</b>ain, <b>terr</b>asse.', 'La racine.', 'tree roots'],
    ['👨‍👩‍👧', 'La famille', 'Les mots d’une famille partagent le même radical et un sens proche.', 'Même famille.', 'family'],
    ['🔍', 'Pour l’orthographe', 'lait → <b>lait</b>ier : le t muet s’entend dans le cousin.', 'Le cousin aide.', 'milk'],
  ], [
    Q('Le radical de « chanteur, chanson, chanter » ?', ['chant', 'eur', 'son'], 'Chant.'),
    Q('Quel mot est de la famille de « dent » ?', ['dentiste', 'dentelle', 'danse'], 'Même sens.'),
    Q('Grâce à « laitier », « lait » finit par…', ['t', 'd', 's'], 'On entend le t.'),
    Q('Grâce à « bavarder », « bavard » finit par…', ['d', 't', 's'], 'On entend le d.'),
  ]),
  LVL('⬅️', 'Les préfixes', 'Avant le radical', [
    ['⬅️', 'Le préfixe', 'Il se place <b>avant</b> : <b>re</b>faire, <b>dé</b>coller, <b>in</b>connu, <b>pré</b>voir.', 'Avant.', 'arrow left'],
    ['🔁', 're- = de nouveau', 'relire = lire de nouveau.', 'Re = encore.', 'repeat'],
    ['🚫', 'in-, im-, dé- = contraire', 'possible → <b>im</b>possible, faire → <b>dé</b>faire.', 'Le contraire.', 'opposite'],
  ], [
    Q('« Refaire » veut dire…', ['faire de nouveau', 'ne pas faire', 'faire avant'], 'Re.'),
    Q('Le contraire de « lisible » avec un préfixe ?', ['illisible', 'inlisible', 'délisible'], 'Il- devant l.'),
    Q('Dans « prévoir », le préfixe est…', ['pré', 'voir', 'oir'], 'Avant.'),
    Q('Le contraire de « monter » avec dé- ?', ['démonter', 'remonter', 'immonter'], 'Dé-.'),
  ]),
  LVL('➡️', 'Les suffixes', 'Après le radical', [
    ['➡️', 'Le suffixe', 'Il se place <b>après</b> : jardin<b>ier</b>, gentil<b>lesse</b>, lent<b>ement</b>.', 'Après.', 'arrow right'],
    ['👷', 'Les métiers', '-ier, -eur, -iste : boulang<b>er</b>, chant<b>eur</b>, dent<b>iste</b>.', 'Les métiers.', 'baker'],
    ['🐢', '-ment', 'Il fabrique des adverbes : doux → douce<b>ment</b>.', 'Adverbes.', 'tortoise'],
  ], [
    Q('Dans « fleuriste », le suffixe est…', ['iste', 'fleur', 'flo'], 'Iste.'),
    Q('Celui qui fait du pain s’appelle…', ['le boulanger', 'le panier', 'le pâtissier'], 'Boulanger.'),
    Q('Adverbe de « rapide » ?', ['rapidement', 'rapidité', 'rapidesse'], '-ment.'),
    TRI('Préfixe ou suffixe ?', ['Préfixe', 'Suffixe'], [['re-', 0], ['-eur', 1], ['dé-', 0], ['-ment', 1]], 'Avant / après.'),
  ]),
], final: [
  Q('Dans « incroyable », le préfixe est…', ['in', 'able', 'croy'], 'In.'),
  Q('Le radical de « grandir, grandeur, agrandir » ?', ['grand', 'ir', 'eur'], 'Grand.'),
  Q('« Relire » veut dire…', ['lire de nouveau', 'ne pas lire'], 'Re.'),
  Q('Le contraire de « patient » ?', ['impatient', 'inpatient', 'dépatient'], 'Im- devant p.'),
  Q('Celui qui joue du piano ?', ['pianiste', 'pianeur', 'pianier'], '-iste.'),
  Q('Dans « lentement », le suffixe est…', ['ment', 'lent', 'le'], '-ment.'),
] },

{ id: 'cm2-proportion', e: '⚖️', t: 'La proportionnalité', mat: 'Maths', cl: 'CM2', levels: [
  LVL('🍎', 'Reconnaître', 'Double → double', [
    ['🍎', 'L’idée', 'Si 1 kg de pommes coûte 3 €, 2 kg coûtent 6 €, 3 kg coûtent 9 €. Quand l’un double, l’autre double.', 'Ça avance ensemble.', 'apples'],
    ['✖️', 'Le même nombre', 'On passe de la quantité au prix en multipliant toujours par <b>3</b>.', 'Toujours × le même.', 'multiply'],
    ['🚫', 'Pas toujours', 'L’âge et la taille ne sont pas proportionnels.', 'Attention.', 'height'],
  ], [
    Q('1 cahier = 2 €. 5 cahiers = ?', ['10 €', '7 €', '12 €'], '5 × 2.'),
    Q('3 stylos = 6 €. 1 stylo = ?', ['2 €', '3 €', '18 €'], '6 ÷ 3.'),
    TRI('Proportionnel ou pas ?', ['Oui', 'Non'], [['nombre de baguettes et prix', 0], ['âge et taille', 1], ['litres d’essence et prix', 0], ['âge et poids', 1]], 'Ça suit ?'),
    Q('Tableau : 2 → 8, 5 → ?', ['20', '11', '15'], '× 4.'),
  ]),
  LVL('🛠️', 'Calculer', 'Passer par 1, additionner', [
    ['1️⃣', 'Passer par l’unité', '4 croissants = 6 €. 1 croissant = 1,50 €. 7 croissants = 10,50 €.', 'Passer par 1.', 'croissants'],
    ['➕', 'Additionner', '2 kg = 5 € et 3 kg = 7,50 € → 5 kg = 12,50 €.', '2 + 3 = 5.', 'scale'],
    ['🍰', 'Recettes', 'Recette pour 4 → pour 6 : on prend une fois et demie chaque quantité.', '× 1,5.', 'cake'],
  ], [
    Q('Recette pour 4 : 200 g de farine. Pour 8 ?', ['400 g', '208 g', '800 g'], '× 2.'),
    Q('6 œufs pour 3 personnes. Pour 1 personne ?', ['2 œufs', '3 œufs', '18 œufs'], '6 ÷ 3.'),
    Q('5 kg = 10 €. 3 kg = ?', ['6 €', '8 €', '15 €'], '1 kg = 2 €.'),
    Q('Une voiture fait 80 km en 1 h. En 3 h ?', ['240 km', '83 km', '160 km'], '80 × 3.'),
  ]),
  LVL('💯', 'Les pourcentages', 'Sur 100', [
    ['💯', '% = sur 100', '25 % = 25 sur 100 = un quart. 50 % = la moitié. 10 % = un dixième.', 'Sur 100.', 'percentage'],
    ['🏷️', 'Les soldes', '−20 % sur 50 € : 20 % de 50 = 10 €, nouveau prix 40 €.', 'Calculer la réduction.', 'sale tag'],
    ['📐', 'Les échelles', 'Sur un plan à l’échelle 1/100, 1 cm représente 100 cm = 1 m.', 'L’échelle.', 'blueprint'],
  ], [
    Q('50 % de 80 ?', ['40', '50', '30'], 'La moitié.'),
    Q('10 % de 90 ?', ['9', '10', '81'], '90 ÷ 10.'),
    Q('Un jouet à 30 €, −10 %. Nouveau prix ?', ['27 €', '20 €', '3 €'], '30 − 3.'),
    Q('Échelle 1/100 : 3 cm sur le plan = ?', ['3 m', '30 cm', '300 m'], '300 cm.'),
  ]),
], final: [
  Q('2 kg de pommes = 4 €. 6 kg = ?', ['12 €', '8 €', '10 €'], '× 3.'),
  Q('25 % de 40 ?', ['10', '25', '15'], 'Un quart.'),
  Q('8 bonbons = 2 €. 1 bonbon = ?', ['0,25 €', '4 €', '0,50 €'], '2 ÷ 8.'),
  Q('L’âge et la taille sont proportionnels ?', ['non', 'oui'], 'Non.'),
  Q('Recette pour 2 : 150 g de sucre. Pour 6 ?', ['450 g', '300 g', '156 g'], '× 3.'),
  Q('Un pull à 40 €, −50 %. Nouveau prix ?', ['20 €', '35 €', '90 €'], 'La moitié.'),
] },

{ id: 'cm2-fractdeci', e: '🔟', t: 'Fractions décimales et nombres décimaux', mat: 'Maths', cl: 'CM2', levels: [
  LVL('🔟', 'Fractions décimales', 'Sur 10, 100, 1 000', [
    ['🔟', 'Le dénominateur', 'Une <b>fraction décimale</b> a 10, 100 ou 1 000 en bas : 3/10, 45/100, 7/1 000.', '10, 100, 1 000.', 'ten'],
    ['🔁', 'Vers la virgule', '3/10 = <b>0,3</b> ; 45/100 = <b>0,45</b> ; 7/1 000 = <b>0,007</b>.', 'Autant de chiffres que de zéros.', 'comma'],
    ['🧩', 'Décomposer', '2,75 = 2 + 7/10 + 5/100.', 'Unités + dixièmes + centièmes.', 'puzzle'],
  ], [
    Q('7/10 = ?', ['0,7', '7,10', '0,07'], '1 zéro → 1 chiffre.'),
    Q('23/100 = ?', ['0,23', '2,3', '0,023'], '2 zéros → 2 chiffres.'),
    Q('0,5 = ?', ['5/10', '5/100', '1/5'], 'Cinq dixièmes.'),
    Q('4/1 000 = ?', ['0,004', '0,04', '0,4'], '3 chiffres après la virgule.'),
  ]),
  LVL('📏', 'Sur une droite', 'Placer et encadrer', [
    ['📏', 'Graduer', 'Entre 0 et 1, on coupe en 10 : 0,1 ; 0,2 ; … ; 0,9.', 'Dixièmes.', 'ruler'],
    ['🎯', 'Encadrer', '3,47 est entre <b>3,4 et 3,5</b> (au dixième près).', 'Encadrer.', 'target'],
    ['🔄', 'Arrondir', '3,47 arrondi au dixième = <b>3,5</b> (car 7 ≥ 5).', 'Arrondir.', 'round'],
  ], [
    Q('5,63 est entre…', ['5,6 et 5,7', '5 et 5,5', '6 et 7'], 'Au dixième.'),
    Q('Arrondi à l’unité de 8,6 ?', ['9', '8', '8,5'], '6 ≥ 5.'),
    Q('Arrondi au dixième de 2,14 ?', ['2,1', '2,2', '2'], '4 < 5.'),
    ORD('Range du plus petit au plus grand.', ['0,09', '0,1', '0,19', '0,9'], 'Rang par rang.'),
  ]),
  LVL('✖️', 'Multiplier et diviser par 10, 100', 'La virgule se déplace', [
    ['➡️', '× 10, × 100', 'La virgule se décale vers la <b>droite</b> : 3,25 × 10 = 32,5 ; × 100 = 325.', 'Le nombre grandit.', 'arrow right'],
    ['⬅️', '÷ 10, ÷ 100', 'La virgule se décale vers la <b>gauche</b> : 45 ÷ 10 = 4,5 ; ÷ 100 = 0,45.', 'Le nombre rapetisse.', 'arrow left'],
    ['💶', 'Dans la vie', '1,50 € × 10 = 15 €.', 'Les prix.', 'euro'],
  ], [
    Q('2,7 × 10 = ?', ['27', '0,27', '270'], 'Un rang.'),
    Q('56 ÷ 100 = ?', ['0,56', '5,6', '5 600'], 'Deux rangs à gauche.'),
    Q('0,08 × 100 = ?', ['8', '0,8', '80'], 'Deux rangs.'),
    Q('1,2 ÷ 10 = ?', ['0,12', '12', '0,012'], 'Un rang à gauche.'),
  ]),
], final: [
  Q('9/100 = ?', ['0,09', '0,9', '9,100'], 'Deux chiffres.'),
  Q('4,8 arrondi à l’unité ?', ['5', '4', '4,5'], '8 ≥ 5.'),
  Q('3,6 × 100 = ?', ['360', '36', '0,036'], 'Deux rangs.'),
  Q('Le plus grand ?', ['0,7', '0,65', '0,069'], '0,70.'),
  Q('Combien de dixièmes dans 1 unité ?', ['10', '100', '1'], '10.'),
  Q('250 ÷ 10 = ?', ['25', '2 500', '2,5'], 'Un rang à gauche.'),
] },

{ id: 'cm2-graphiques', e: '📊', t: 'Lire des tableaux et des graphiques', mat: 'Maths', cl: 'CM2', levels: [
  LVL('📋', 'Le tableau', 'Lignes et colonnes', [
    ['📋', 'Lire un tableau', 'On croise une <b>ligne</b> et une <b>colonne</b> pour trouver une information.', 'Croiser.', 'table chart'],
    ['🔤', 'Les titres', 'On lit toujours d’abord le titre et les intitulés des lignes et des colonnes.', 'Lire les titres.', 'headers'],
    ['🧮', 'Les totaux', 'On peut additionner une ligne ou une colonne pour avoir un total.', 'Total.', 'calculator'],
  ], [
    Q('Pour lire une case, on croise…', ['une ligne et une colonne', 'deux lignes', 'deux titres'], 'Croiser.'),
    Q('Que faut-il lire en premier ?', ['le titre', 'le dernier nombre', 'rien'], 'Le titre.'),
    Q('Classe : 12 filles, 14 garçons. Total ?', ['26', '2', '24'], '12 + 14.'),
    Q('Un tableau permet de…', ['ranger des informations', 'dessiner', 'calculer une aire'], 'Ranger.'),
  ]),
  LVL('📊', 'Le diagramme en barres', 'Comparer', [
    ['📊', 'Les barres', 'Plus la barre est <b>haute</b>, plus la valeur est <b>grande</b>.', 'Haut = grand.', 'bar chart'],
    ['📏', 'Les axes', 'On lit la valeur sur l’axe vertical, gradué régulièrement.', 'L’axe gradué.', 'axis'],
    ['⚖️', 'Comparer', 'On voit d’un coup d’œil qui a le plus ou le moins.', 'D’un coup d’œil.', 'comparison'],
  ], [
    Q('Dans un diagramme en barres, la plus haute barre montre…', ['la plus grande valeur', 'la plus petite valeur'], 'Haut = grand.'),
    Q('Sport préféré : foot 9, danse 6, judo 4. Le moins choisi ?', ['le judo', 'le foot', 'la danse'], '4.'),
    Q('Même sondage : combien d’élèves en tout ?', ['19', '9', '15'], '9 + 6 + 4.'),
    Q('Même sondage : combien de plus pour le foot que pour la danse ?', ['3', '15', '6'], '9 − 6.'),
  ]),
  LVL('📈', 'Le graphique en courbe', 'Une évolution', [
    ['📈', 'Une évolution', 'La <b>courbe</b> montre comment une valeur change dans le temps : la température jour après jour.', 'Dans le temps.', 'line chart'],
    ['↗️', 'Monter, descendre', 'Quand la courbe monte, la valeur augmente ; quand elle descend, elle diminue.', 'Monte / descend.', 'arrows'],
    ['🌡️', 'Exemple', 'Température : 8 °C lundi, 12 °C mardi, 10 °C mercredi : ça monte puis ça baisse.', 'Lire point par point.', 'thermometer'],
  ], [
    Q('Une courbe qui monte montre que la valeur…', ['augmente', 'diminue', 'ne change pas'], 'Augmente.'),
    Q('Une courbe sert surtout à montrer…', ['une évolution dans le temps', 'une recette'], 'Évolution.'),
    Q('8 °C puis 12 °C : la température a…', ['augmenté de 4 °C', 'baissé de 4 °C', 'doublé'], '12 − 8.'),
    TRI('Quel graphique ?', ['Barres', 'Courbe'], [['comparer des sports préférés', 0], ['suivre la température d’une semaine', 1], ['comparer des notes d’élèves', 0], ['suivre la taille d’une plante chaque jour', 1]], 'Comparer ou évolution.'),
  ]),
], final: [
  Q('La plus haute barre représente…', ['la plus grande valeur', 'la plus petite'], 'Grande.'),
  Q('Pour suivre une évolution, on utilise…', ['une courbe', 'un dessin libre'], 'Courbe.'),
  Q('Votes : 5, 8, 7. Total ?', ['20', '15', '13'], '5 + 8 + 7.'),
  Q('Avant de lire un graphique, on lit…', ['le titre et les axes', 'rien'], 'Titre.'),
  Q('Une courbe qui descend montre que la valeur…', ['diminue', 'augmente'], 'Diminue.'),
  Q('Dans un tableau, une information se trouve…', ['au croisement d’une ligne et d’une colonne', 'en dehors'], 'Croisement.'),
] },

{ id: 'cm2-industrie', e: '🏭', t: 'L’âge industriel', mat: 'Histoire-Géo', cl: 'CM2', levels: [
  LVL('🚂', 'Les machines', 'La révolution industrielle', [
    ['🚂', 'La machine à vapeur', 'Au <b>XIXe siècle</b>, la <b>machine à vapeur</b> fait tourner les usines et avancer les trains.', 'La vapeur.', 'steam train'],
    ['⛏️', 'Le charbon', 'Pour la vapeur, il faut du <b>charbon</b>, extrait par les mineurs dans des mines.', 'Le charbon.', 'coal mine'],
    ['🏭', 'Les usines', 'On fabrique plus, plus vite, dans des <b>usines</b>.', 'Usines.', 'factory'],
  ], [
    Q('Au XIXe siècle, les trains roulent grâce…', ['à la vapeur', 'à l’électricité seulement', 'au vent'], 'La vapeur.'),
    Q('La machine à vapeur utilise surtout…', ['du charbon', 'du pétrole', 'du soleil'], 'Le charbon.'),
    Q('Le XIXe siècle, ce sont les années…', ['1800 à 1899', '1900 à 1999', '1700 à 1799'], '1800.'),
    Q('Les mineurs travaillaient…', ['dans les mines', 'dans les champs', 'dans les bureaux'], 'Mines.'),
  ]),
  LVL('👷', 'La vie des ouvriers', 'Un travail difficile', [
    ['👷', 'Les ouvriers', 'Beaucoup de paysans partent en ville pour devenir <b>ouvriers</b> : c’est l’<b>exode rural</b>.', 'Campagne → ville.', 'factory workers'],
    ['⏰', 'Des journées longues', 'Les journées durent souvent <b>12 heures</b> ou plus, même pour des enfants.', 'Très longues.', 'old clock'],
    ['📜', 'Des lois', 'Peu à peu, des lois limitent le travail des enfants et rendent l’école obligatoire (<b>Jules Ferry, 1882</b>).', 'École obligatoire.', 'old school'],
  ], [
    Q('L’exode rural, c’est…', ['partir de la campagne vers la ville', 'partir en vacances', 'aller à la mer'], 'Campagne → ville.'),
    Q('L’école devient obligatoire grâce à…', ['Jules Ferry', 'Napoléon', 'Louis XIV'], 'Jules Ferry.'),
    Q('En 1882, l’école devient…', ['gratuite et obligatoire', 'payante', 'interdite'], 'Lois Ferry.'),
    Q('Au XIXe siècle, les journées de travail étaient…', ['très longues', 'très courtes'], 'Longues.'),
  ]),
  LVL('💡', 'Les inventions', 'Un monde qui change', [
    ['💡', 'L’électricité', 'À la fin du XIXe siècle : l’<b>ampoule électrique</b> (Edison), le téléphone.', 'Lumière électrique.', 'light bulb'],
    ['🚗', 'L’automobile', 'Les premières voitures apparaissent vers 1890.', 'Voiture.', 'vintage car'],
    ['🎬', 'Le cinéma', 'Les frères <b>Lumière</b> inventent le cinéma en <b>1895</b>.', 'Cinéma 1895.', 'old cinema'],
  ], [
    Q('Qui a inventé le cinéma ?', ['les frères Lumière', 'Edison seul', 'Jules Ferry'], 'Lumière.'),
    Q('Le cinéma est inventé en…', ['1895', '1789', '1969'], '1895.'),
    PAIR('Relie.', [['machine à vapeur', 'trains'], ['frères Lumière', 'cinéma'], ['Jules Ferry', 'école obligatoire']], 'Les grandes nouveautés.'),
    ORD('Remets dans l’ordre.', ['machine à vapeur répandue', 'école obligatoire (1882)', 'cinéma (1895)'], 'Le XIXe siècle.'),
  ]),
], final: [
  Q('La révolution industrielle a lieu surtout au…', ['XIXe siècle', 'Moyen Âge', 'XXIe siècle'], '1800.'),
  Q('L’énergie principale des usines au XIXe ?', ['le charbon', 'le soleil', 'le nucléaire'], 'Charbon.'),
  Q('Jules Ferry est célèbre pour…', ['l’école obligatoire', 'le cinéma', 'la vapeur'], 'École.'),
  Q('Les ouvriers travaillaient dans…', ['les usines', 'les châteaux'], 'Usines.'),
  Q('Les premières voitures datent d’environ…', ['1890', '1700', '1990'], '1890.'),
  Q('L’exode rural vide…', ['les campagnes', 'les villes'], 'Les campagnes.'),
] },

{ id: 'cm2-europe', e: '🇪🇺', t: 'La France et l’Europe', mat: 'Histoire-Géo', cl: 'CM2', levels: [
  LVL('🇪🇺', 'L’Union européenne', 'Des pays unis', [
    ['🇪🇺', 'Une union', 'L’<b>Union européenne</b> (UE) réunit <b>27 pays</b> qui coopèrent : commerce, lois communes, paix.', '27 pays.', 'eu flag'],
    ['⭐', 'Le drapeau', 'Le drapeau européen : <b>12 étoiles</b> jaunes en cercle sur fond bleu.', '12 étoiles.', 'european flag'],
    ['🕊️', 'La paix', 'Elle est née après la Seconde Guerre mondiale pour <b>garder la paix</b> en Europe.', 'La paix.', 'dove'],
  ], [
    Q('Combien de pays dans l’Union européenne ?', ['27', '12', '50'], '27.'),
    Q('Combien d’étoiles sur le drapeau européen ?', ['12', '27', '50'], '12.'),
    Q('L’UE est née pour…', ['garder la paix', 'faire la guerre'], 'La paix.'),
    Q('La France fait partie de l’UE ?', ['oui', 'non'], 'Oui, depuis le début.'),
  ]),
  LVL('💶', 'Vivre en Europe', 'L’euro et la libre circulation', [
    ['💶', 'L’euro', 'Beaucoup de pays de l’UE utilisent la même monnaie : l’<b>euro</b> (depuis 2002 en pièces et billets).', 'L’euro.', 'euro coins'],
    ['🛂', 'Voyager', 'On peut voyager, étudier et travailler dans les autres pays de l’UE.', 'Circuler.', 'travel'],
    ['🎓', 'Erasmus', 'Le programme <b>Erasmus</b> permet aux étudiants d’étudier dans un autre pays européen.', 'Étudier ailleurs.', 'students'],
  ], [
    Q('La monnaie commune de nombreux pays de l’UE ?', ['l’euro', 'le dollar', 'le franc'], 'L’euro.'),
    Q('Les pièces et billets en euros circulent depuis…', ['2002', '1945', '1789'], '2002.'),
    Q('Erasmus permet…', ['d’étudier dans un autre pays', 'de voter', 'de construire des routes'], 'Étudier.'),
    Q('Les Européens peuvent…', ['voyager et travailler dans l’UE', 'jamais quitter leur pays'], 'Circuler.'),
  ]),
  LVL('🗺️', 'Les voisins', 'Autour de la France', [
    ['🗺️', 'Les pays voisins', 'La France touche la Belgique, le Luxembourg, l’Allemagne, la Suisse, l’Italie, Monaco, l’Espagne et Andorre.', '8 voisins.', 'europe map'],
    ['🏛️', 'Les capitales', 'Allemagne → Berlin, Espagne → Madrid, Italie → Rome, Belgique → Bruxelles.', 'Les capitales.', 'capitals'],
    ['🏢', 'Les institutions', 'Le Parlement européen siège notamment à <b>Strasbourg</b>, en France.', 'Strasbourg.', 'european parliament'],
  ], [
    Q('Capitale de l’Espagne ?', ['Madrid', 'Barcelone', 'Rome'], 'Madrid.'),
    Q('Capitale de l’Allemagne ?', ['Berlin', 'Munich', 'Vienne'], 'Berlin.'),
    PAIR('Relie le pays à sa capitale.', [['Italie', 'Rome'], ['Belgique', 'Bruxelles'], ['Portugal', 'Lisbonne']], 'Les capitales.'),
    Q('Le Parlement européen siège à…', ['Strasbourg', 'Marseille', 'Londres'], 'Strasbourg.'),
  ]),
], final: [
  Q('Le drapeau européen est…', ['bleu avec 12 étoiles', 'rouge avec 27 étoiles'], '12 étoiles.'),
  Q('L’UE compte…', ['27 pays', '12 pays'], '27.'),
  Q('Capitale de l’Italie ?', ['Rome', 'Milan', 'Venise'], 'Rome.'),
  Q('L’euro est…', ['une monnaie', 'un pays', 'une langue'], 'Monnaie.'),
  Q('Un pays voisin de la France ?', ['l’Espagne', 'le Japon', 'le Brésil'], 'L’Espagne.'),
  Q('L’Union européenne a été créée pour…', ['la paix et la coopération', 'la conquête'], 'La paix.'),
] },

{ id: 'cm2-muscles', e: '💪', t: 'Os, muscles et mouvements', mat: 'SVT', cl: 'CM2', levels: [
  LVL('🦴', 'Le squelette', 'La charpente du corps', [
    ['🦴', 'Plus de 200 os', 'Le squelette d’un adulte compte environ <b>206 os</b>. Il soutient le corps et protège les organes.', '206 os.', 'skeleton'],
    ['🧠', 'Protéger', 'Le <b>crâne</b> protège le cerveau, les <b>côtes</b> protègent le cœur et les poumons.', 'Protection.', 'skull'],
    ['📏', 'Le plus long', 'Le plus long os est le <b>fémur</b>, dans la cuisse.', 'Fémur.', 'leg'],
  ], [
    Q('Combien d’os environ chez l’adulte ?', ['206', '50', '1 000'], '206.'),
    Q('Le crâne protège…', ['le cerveau', 'l’estomac', 'les pieds'], 'Le cerveau.'),
    Q('Le plus long os est…', ['le fémur', 'le crâne', 'l’orteil'], 'Le fémur.'),
    Q('Les côtes protègent…', ['le cœur et les poumons', 'les yeux', 'les mains'], 'Le thorax.'),
  ]),
  LVL('💪', 'Les muscles', 'Ils tirent', [
    ['💪', 'Se contracter', 'Un <b>muscle</b> se <b>contracte</b> (devient plus court et plus gros) pour tirer sur un os.', 'Il tire.', 'biceps'],
    ['🔗', 'Les tendons', 'Les muscles sont attachés aux os par des <b>tendons</b>.', 'Tendons.', 'tendon'],
    ['🔄', 'Par deux', 'Pour plier le bras, le <b>biceps</b> se contracte ; pour le tendre, c’est le <b>triceps</b>.', 'Ils travaillent en équipe.', 'arm'],
  ], [
    Q('Un muscle qui se contracte…', ['raccourcit', 's’allonge', 'disparaît'], 'Il raccourcit.'),
    Q('Les muscles sont reliés aux os par…', ['les tendons', 'les cheveux', 'les veines'], 'Tendons.'),
    Q('Pour plier le bras, quel muscle se contracte ?', ['le biceps', 'le triceps', 'le mollet'], 'Biceps.'),
    Q('Un muscle peut…', ['tirer', 'pousser'], 'Il tire seulement.'),
  ]),
  LVL('🦵', 'Les articulations', 'Bouger', [
    ['🦵', 'Les articulations', 'Là où deux os se rejoignent : genou, coude, épaule, poignet, cheville.', 'Ça plie.', 'knee'],
    ['🏃', 'Le mouvement', 'Muscle qui se contracte + os + articulation = <b>mouvement</b>.', 'Les trois ensemble.', 'running'],
    ['🩹', 'Prendre soin', 'S’échauffer avant le sport, bien manger (calcium), dormir : os et muscles en forme.', 'Échauffement.', 'warm up'],
  ], [
    Q('Le coude est…', ['une articulation', 'un muscle', 'un organe'], 'Articulation.'),
    Q('Avant le sport, il faut…', ['s’échauffer', 'manger des bonbons', 'dormir'], 'S’échauffer.'),
    Q('Le calcium est bon pour…', ['les os', 'les cheveux', 'les ongles uniquement'], 'Les os.'),
    PAIR('Relie.', [['fémur', 'os'], ['biceps', 'muscle'], ['genou', 'articulation']], 'Le corps.'),
  ]),
], final: [
  Q('Le squelette sert à…', ['soutenir et protéger le corps', 'digérer'], 'Soutenir.'),
  Q('Le triceps permet de…', ['tendre le bras', 'plier le bras'], 'Tendre.'),
  Q('Un muscle qui se contracte devient…', ['plus court', 'plus long'], 'Plus court.'),
  Q('La cheville est…', ['une articulation', 'un os long'], 'Articulation.'),
  Q('Les tendons relient…', ['muscles et os', 'cœur et poumons'], 'Muscles et os.'),
  Q('Pour des os solides, on a besoin de…', ['calcium', 'sucre'], 'Calcium.'),
] },

{ id: 'cm2-food', e: '🛒', t: 'Food and shopping (anglais)', mat: 'Anglais', cl: 'CM2', levels: [
  LVL('🍎', 'Food', 'La nourriture', [
    ['🍎', 'Les fruits', '<b>apple</b> pomme, <b>banana</b> banane, <b>orange</b>, <b>strawberry</b> fraise.', 'Fruits.', 'fruits'],
    ['🥖', 'Le repas', '<b>bread</b> pain, <b>cheese</b> fromage, <b>chicken</b> poulet, <b>fish</b> poisson, <b>rice</b> riz.', 'Bread, cheese.', 'meal'],
    ['🥤', 'Les boissons', '<b>water</b> eau, <b>milk</b> lait, <b>juice</b> jus.', 'Drinks.', 'drinks'],
  ], [
    Q('« Bread » = ?', ['pain', 'beurre', 'fromage'], 'Bread.'),
    Q('Comment dit-on « fraise » ?', ['strawberry', 'raspberry', 'cherry'], 'Strawberry.'),
    PAIR('Relie.', [['cheese', 'fromage'], ['chicken', 'poulet'], ['milk', 'lait']], 'Food.'),
    Q('« Water » = ?', ['eau', 'vin', 'jus'], 'Water.'),
  ]),
  LVL('❤️', 'Likes and dislikes', 'J’aime, je n’aime pas', [
    ['❤️', 'J’aime', 'I <b>like</b> pizza. I <b>love</b> chocolate (j’adore).', 'Like / love.', 'pizza'],
    ['😖', 'Je n’aime pas', 'I <b>don’t like</b> broccoli. I <b>hate</b> onions (je déteste).', 'Don’t like / hate.', 'broccoli'],
    ['❓', 'Demander', '<b>Do you like</b> pasta? — Yes, I do. / No, I don’t.', 'Do you like…?', 'pasta'],
  ], [
    Q('« I love chocolate » = ?', ['j’adore le chocolat', 'je déteste le chocolat', 'j’ai du chocolat'], 'Love.'),
    Q('« I hate onions » = ?', ['je déteste les oignons', 'j’aime les oignons'], 'Hate.'),
    Q('« Do you like fish? » — « No, I … »', ['don’t', 'do', 'am'], 'Réponse courte.'),
    TRI('Positif ou négatif ?', ['J’aime', 'Je n’aime pas'], [['I like', 0], ['I don’t like', 1], ['I love', 0], ['I hate', 1]], 'Like / hate.'),
  ]),
  LVL('🛒', 'At the shop', 'Faire les courses', [
    ['🛒', 'Demander', '<b>Can I have</b> two apples, please?', 'Can I have…?', 'grocery shop'],
    ['💷', 'Le prix', '<b>How much is it?</b> — It’s two pounds. (Combien ça coûte ?)', 'How much?', 'price tag'],
    ['🙏', 'Poli', 'Please (s’il vous plaît), thank you (merci), here you are (voilà).', 'Please, thank you.', 'polite'],
  ], [
    Q('« How much is it? » = ?', ['Combien ça coûte ?', 'Quelle heure est-il ?', 'Où est-ce ?'], 'How much.'),
    Q('Pour demander poliment :', ['Can I have an orange, please?', 'Give orange!', 'Orange now!'], 'Can I have… please.'),
    Q('« Here you are » = ?', ['voilà', 'au revoir', 'pardon'], 'Here you are.'),
    Q('« Please » = ?', ['s’il vous plaît', 'merci', 'bonjour'], 'Please.'),
  ]),
], final: [
  Q('« Rice » = ?', ['riz', 'raisin', 'radis'], 'Rice.'),
  Q('« Juice » = ?', ['jus', 'jupe', 'jeu'], 'Juice.'),
  Q('« I don’t like carrots » = ?', ['je n’aime pas les carottes', 'j’aime les carottes'], 'Don’t like.'),
  Q('« Can I have some bread, please? » : on demande…', ['du pain', 'de l’eau', 'du fromage'], 'Bread.'),
  Q('« Banana » = ?', ['banane', 'bonbon', 'ballon'], 'Banana.'),
  Q('« How much is it? » demande…', ['le prix', 'l’heure', 'la météo'], 'Le prix.'),
] },
])(BIBH))
