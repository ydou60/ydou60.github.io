// Izi School : bibliothèque — 3e (2e lot, objectif brevet)
BIB_RAW.push(...(({ Q, TRI, PAIR, ORD, LVL }) => [
{ id: 'participe', e: '✍️', t: 'L’accord du participe passé', mat: 'Français', cl: '3e', levels: [
  LVL('🟢', 'Avec être', 'Accord avec le sujet', [
    ['🟢', 'La règle', 'Avec <b>être</b>, le participe passé s’accorde avec le <b>sujet</b> : elles sont parti<b>es</b>.', 'Être → sujet.', 'girls leaving'],
    ['🔄', 'Au passif aussi', 'La lettre a été écrit<b>e</b> : on accorde avec « la lettre ».', 'Passif.', 'letter'],
    ['🎯', 'Trouver le sujet', 'Qui est-ce qui est parti ? Elles → féminin pluriel.', 'Qui ?', 'target'],
  ], [
    Q('Mes sœurs sont (arrivé) →', ['arrivées', 'arrivés', 'arrivé'], 'Féminin pluriel.'),
    Q('Les murs ont été (peint) →', ['peints', 'peint', 'peintes'], 'Masculin pluriel.'),
    Q('Elle est (tombé) →', ['tombée', 'tombé', 'tombés'], 'Féminin singulier.'),
    Q('Avec être, on accorde avec…', ['le sujet', 'le COD', 'rien'], 'Le sujet.'),
  ]),
  LVL('🔵', 'Avec avoir', 'Le COD placé avant', [
    ['🔵', 'Pas avec le sujet', 'Avec <b>avoir</b>, jamais d’accord avec le sujet : elles <b>ont mangé</b>.', 'Avoir ≠ sujet.', 'eating'],
    ['⬅️', 'Le COD avant', 'On accorde avec le <b>COD s’il est placé avant</b> le verbe : les pommes que j’ai mang<b>ées</b>.', 'COD avant → accord.', 'apples'],
    ['➡️', 'COD après', 'COD après : pas d’accord. J’ai mangé <b>les pommes</b>.', 'COD après → rien.', 'arrow'],
  ], [
    Q('Les fleurs que tu as (cueilli) →', ['cueillies', 'cueilli', 'cueillis'], 'COD « que » = les fleurs, avant.'),
    Q('Elles ont (chanté) →', ['chanté', 'chantées', 'chantés'], 'Pas de COD avant.'),
    Q('Cette chanson, je l’ai (écouté) →', ['écoutée', 'écouté', 'écoutés'], 'L’ = la chanson, avant.'),
    Q('J’ai (lu) ces livres →', ['lu', 'lus', 'lues'], 'COD après.'),
  ]),
  LVL('🧠', 'Les cas pièges', 'Pronominaux et autres', [
    ['🧠', 'Les verbes pronominaux', 'Elle s’est <b>lavée</b> (elle a lavé elle-même : se = COD avant). Elle s’est lavé <b>les mains</b> (COD après : pas d’accord).', 'Cherche le COD.', 'washing hands'],
    ['🔤', 'Le pronom « en »', 'Des gâteaux, j’en ai mangé : pas d’accord avec « en ».', 'En → pas d’accord.', 'cakes'],
    ['📝', 'La méthode', '1) Être ou avoir ? 2) Être → sujet. 3) Avoir → COD avant ?', 'Trois questions.', 'checklist'],
  ], [
    Q('Elles se sont (regardé) dans le miroir →', ['regardées', 'regardé', 'regardés'], 'Se = COD avant.'),
    Q('Elle s’est (coupé) le doigt →', ['coupé', 'coupée', 'coupés'], 'COD « le doigt » après.'),
    Q('Des fraises ? J’en ai (acheté) →', ['acheté', 'achetées', 'achetés'], 'Avec en : pas d’accord.'),
    ORD('Remets la méthode dans l’ordre.', ['Être ou avoir ?', 'Si être : accord avec le sujet', 'Si avoir : COD placé avant ?'], 'Trois étapes.'),
  ]),
], final: [
  Q('Les enfants sont (sorti) →', ['sortis', 'sorti', 'sorties'], 'Masculin pluriel.'),
  Q('La robe que j’ai (choisi) →', ['choisie', 'choisi', 'choisis'], 'COD avant.'),
  Q('Ils ont (fini) leurs devoirs →', ['fini', 'finis', 'finies'], 'COD après.'),
  Q('Ces photos, tu les as (vu) ? →', ['vues', 'vu', 'vus'], 'Les = photos.'),
  Q('Elles se sont (promené) →', ['promenées', 'promené', 'promenés'], 'Se = COD avant.'),
  Q('Avec avoir, le participe s’accorde avec…', ['le COD placé avant', 'le sujet', 'jamais rien'], 'COD avant.'),
] },

{ id: 'registres', e: '🎭', t: 'Les registres littéraires', mat: 'Français', cl: '3e', levels: [
  LVL('😂', 'Comique et tragique', 'Rire ou pleurer', [
    ['😂', 'Le comique', 'Il fait <b>rire</b> : exagérations, quiproquos, jeux de mots (Molière).', 'Faire rire.', 'laughing'],
    ['😢', 'Le tragique', 'Un personnage lutte contre un <b>destin</b> qui l’écrase : on ressent de la pitié et de la terreur.', 'Le destin.', 'tragedy mask'],
    ['💔', 'Le pathétique', 'Il cherche à <b>émouvoir</b>, à faire pleurer devant la souffrance.', 'Émouvoir.', 'sad'],
  ], [
    Q('Un texte qui fait rire relève du registre…', ['comique', 'tragique', 'épique'], 'Comique.'),
    Q('Un héros écrasé par le destin :', ['tragique', 'comique', 'fantastique'], 'Tragique.'),
    Q('Le pathétique cherche à…', ['émouvoir', 'faire rire', 'faire peur'], 'Émouvoir.'),
    Q('Les comédies de Molière sont plutôt…', ['comiques', 'tragiques'], 'Comiques.'),
  ]),
  LVL('⚔️', 'Épique et lyrique', 'Exploits et sentiments', [
    ['⚔️', 'L’épique', 'Il raconte des <b>exploits héroïques</b>, avec des exagérations : batailles, héros surhumains.', 'Exploits.', 'epic battle'],
    ['💗', 'Le lyrique', 'Il exprime les <b>sentiments personnels</b> (amour, tristesse, nostalgie), souvent avec « je ».', 'Sentiments.', 'heart'],
    ['🔍', 'Les indices', 'Lyrique : « je », exclamations, vocabulaire des émotions. Épique : hyperboles, combats.', 'Les indices.', 'magnifying glass'],
  ], [
    Q('Un texte qui raconte une bataille grandiose :', ['épique', 'lyrique', 'comique'], 'Épique.'),
    Q('Un poème où l’auteur exprime sa tristesse :', ['lyrique', 'épique', 'polémique'], 'Lyrique.'),
    Q('L’hyperbole (exagération) est fréquente dans le registre…', ['épique', 'didactique'], 'Épique.'),
    TRI('Épique ou lyrique ?', ['Épique', 'Lyrique'], [['un héros affronte mille ennemis', 0], ['« Mon cœur pleure en silence »', 1], ['une armée immense déferle', 0], ['« Je me souviens de ton sourire »', 1]], 'Exploits ou sentiments.'),
  ]),
  LVL('👻', 'Fantastique et polémique', 'Le doute et le combat d’idées', [
    ['👻', 'Le fantastique', 'Un événement <b>étrange</b> surgit dans le réel, et on <b>hésite</b> entre explication rationnelle et surnaturelle.', 'L’hésitation.', 'ghost'],
    ['🗯️', 'Le polémique', 'Il <b>attaque</b> une idée ou une personne avec vigueur.', 'Attaquer.', 'debate'],
    ['📚', 'Le didactique', 'Il cherche à <b>enseigner</b>, à expliquer.', 'Enseigner.', 'teacher'],
  ], [
    Q('Le fantastique repose sur…', ['l’hésitation entre réel et surnaturel', 'les exploits guerriers', 'le rire'], 'Hésitation.'),
    Q('Un pamphlet qui attaque une injustice :', ['polémique', 'lyrique', 'comique'], 'Polémique.'),
    Q('Un texte qui explique comment fonctionne un volcan :', ['didactique', 'tragique', 'épique'], 'Didactique.'),
    PAIR('Relie.', [['comique', 'faire rire'], ['lyrique', 'exprimer ses sentiments'], ['fantastique', 'faire douter']], 'Les registres.'),
  ]),
], final: [
  Q('Un texte qui fait pleurer sur la misère :', ['pathétique', 'comique'], 'Pathétique.'),
  Q('« Je » + émotions + exclamations → registre…', ['lyrique', 'épique'], 'Lyrique.'),
  Q('Les quiproquos sont typiques du…', ['comique', 'tragique'], 'Comique.'),
  Q('Une histoire où l’on se demande si le fantôme existe vraiment :', ['fantastique', 'polémique'], 'Fantastique.'),
  Q('Le registre qui raconte des exploits :', ['épique', 'didactique'], 'Épique.'),
  Q('Le registre qui attaque une idée :', ['polémique', 'lyrique'], 'Polémique.'),
] },

{ id: 'arithmetique', e: '🔢', t: 'Arithmétique : nombres premiers', mat: 'Maths', cl: '3e', levels: [
  LVL('➗', 'Diviseurs et multiples', 'Les bases', [
    ['➗', 'Diviseur', '3 est un <b>diviseur</b> de 12 car 12 = 3 × 4. 12 est un <b>multiple</b> de 3.', 'Division exacte.', 'division'],
    ['✅', 'Critères', 'Divisible par 2 : finit par 0, 2, 4, 6, 8. Par 5 : finit par 0 ou 5. Par 3 : somme des chiffres divisible par 3.', 'Les critères.', 'checklist'],
    ['9️⃣', 'Par 9 et 10', 'Par 9 : somme des chiffres divisible par 9. Par 10 : finit par 0.', '9 et 10.', 'numbers'],
  ], [
    Q('Diviseurs de 12 ?', ['1, 2, 3, 4, 6, 12', '1, 2, 12', '2, 4, 8'], 'Tous ceux qui divisent 12.'),
    Q('453 est divisible par 3 car…', ['4 + 5 + 3 = 12', 'il finit par 3', 'il est impair'], 'Somme divisible par 3.'),
    Q('Lequel est divisible par 5 ?', ['235', '232', '233'], 'Finit par 5.'),
    Q('Lequel est divisible par 9 ?', ['729', '725', '730'], '7 + 2 + 9 = 18.'),
  ]),
  LVL('💎', 'Les nombres premiers', 'Seulement 1 et lui-même', [
    ['💎', 'Définition', 'Un nombre <b>premier</b> a exactement <b>deux diviseurs</b> : 1 et lui-même. 2, 3, 5, 7, 11, 13, 17, 19…', 'Deux diviseurs.', 'diamond'],
    ['🚫', 'Pas 1', '1 n’est <b>pas</b> premier (un seul diviseur).', '1 n’est pas premier.', 'one'],
    ['2️⃣', 'Le seul pair', '2 est le seul nombre premier pair.', '2.', 'two'],
  ], [
    Q('Lequel est premier ?', ['13', '15', '21'], '13 = 1 × 13 seulement.'),
    Q('1 est-il premier ?', ['non', 'oui'], 'Un seul diviseur.'),
    Q('Le seul nombre premier pair ?', ['2', '4', '0'], '2.'),
    TRI('Premier ou pas ?', ['Premier', 'Pas premier'], [['7', 0], ['9', 1], ['17', 0], ['27', 1]], 'Deux diviseurs ?'),
  ]),
  LVL('🌳', 'Décomposer', 'En produit de facteurs premiers', [
    ['🌳', 'Décomposer', '60 = 2 × 2 × 3 × 5 = <b>2² × 3 × 5</b>. On divise par 2, 3, 5… tant qu’on peut.', 'Facteurs premiers.', 'tree'],
    ['🧩', 'Simplifier', 'Pour simplifier 60/84 : 60 = 2² × 3 × 5 et 84 = 2² × 3 × 7 → 60/84 = 5/7.', 'Fraction irréductible.', 'puzzle'],
    ['🍬', 'Partager', 'Le plus grand diviseur commun permet de faire le plus de paquets identiques.', 'Problèmes de partage.', 'candies'],
  ], [
    Q('Décompose 18.', ['2 × 3²', '2 × 9', '3 × 6'], '18 = 2 × 3 × 3.'),
    Q('Décompose 45.', ['3² × 5', '5 × 9', '3 × 15'], '45 = 3 × 3 × 5.'),
    Q('Simplifie 12/18.', ['2/3', '3/2', '6/9'], 'Divise par 6.'),
    Q('Plus grand diviseur commun de 12 et 18 ?', ['6', '3', '36'], '6.'),
  ]),
], final: [
  Q('Lequel est premier ?', ['29', '33', '39'], '29.'),
  Q('Décompose 24.', ['2³ × 3', '2 × 12', '4 × 6'], '2 × 2 × 2 × 3.'),
  Q('5 712 est divisible par 2 ?', ['oui', 'non'], 'Finit par 2.'),
  Q('Simplifie 15/25.', ['3/5', '5/3', '1/5'], 'Divise par 5.'),
  Q('Un nombre premier a … diviseurs.', ['2', '1', '3'], 'Deux.'),
  Q('Plus grand diviseur commun de 20 et 30 ?', ['10', '5', '60'], '10.'),
] },

{ id: 'trigo', e: '📐', t: 'Trigonométrie : sinus, cosinus, tangente', mat: 'Maths', cl: '3e', levels: [
  LVL('📐', 'SOH CAH TOA', 'Les trois formules', [
    ['📐', 'SOH', '<b>sin = opposé / hypoténuse</b>.', 'S-O-H.', 'right triangle'],
    ['📏', 'CAH', '<b>cos = adjacent / hypoténuse</b>.', 'C-A-H.', 'ruler'],
    ['📈', 'TOA', '<b>tan = opposé / adjacent</b>.', 'T-O-A.', 'slope'],
  ], [
    Q('sin = ?', ['opposé / hypoténuse', 'adjacent / hypoténuse', 'opposé / adjacent'], 'SOH.'),
    Q('tan = ?', ['opposé / adjacent', 'adjacent / opposé', 'hypoténuse / opposé'], 'TOA.'),
    Q('Opposé 3, hypoténuse 5 : sin = ?', ['0,6', '0,8', '1,67'], '3 ÷ 5.'),
    Q('Opposé 4, adjacent 4 : tan = ?', ['1', '0', '16'], '4 ÷ 4.'),
  ]),
  LVL('🧮', 'Calculer une longueur', 'Choisir la bonne formule', [
    ['🎯', 'Choisir', 'On regarde ce qu’on <b>connaît</b> et ce qu’on <b>cherche</b> parmi opposé, adjacent, hypoténuse.', 'Deux côtés en jeu.', 'target'],
    ['✖️', 'Exemple', 'Hyp = 10, angle 30° (sin 30° = 0,5), opposé = 10 × 0,5 = <b>5</b>.', 'Multiplier.', 'calculator'],
    ['➗', 'L’hypoténuse', 'Opposé = 6, sin = 0,5 → hyp = 6 ÷ 0,5 = <b>12</b>.', 'Diviser.', 'division'],
  ], [
    Q('Connu : adjacent. Cherché : opposé. Formule ?', ['tan', 'sin', 'cos'], 'TOA.'),
    Q('Connu : hypoténuse. Cherché : adjacent. Formule ?', ['cos', 'sin', 'tan'], 'CAH.'),
    Q('Adjacent 10, tan(angle) = 0,75. Opposé ?', ['7,5', '13,3', '0,75'], '10 × 0,75.'),
    Q('Opposé 9, sin = 0,6. Hypoténuse ?', ['15', '5,4', '9,6'], '9 ÷ 0,6.'),
  ]),
  LVL('🔍', 'Calculer un angle', 'sin⁻¹, cos⁻¹, tan⁻¹', [
    ['🔍', 'Les touches inverses', 'tan(angle) = 1 → angle = <b>tan⁻¹(1) = 45°</b>.', 'Touches inverses.', 'calculator'],
    ['⛰️', 'La pente', 'Une route qui monte de 10 m pour 100 m à l’horizontale : tan = 0,1 → angle ≈ 5,7°.', 'Pentes.', 'mountain road'],
    ['🧭', 'Mode degrés', 'Toujours vérifier le mode degrés.', 'Degrés.', 'settings'],
  ], [
    Q('sin(angle) = 0,5 → angle = ?', ['30°', '60°', '45°'], 'sin⁻¹(0,5).'),
    Q('tan(angle) = 1 → angle = ?', ['45°', '30°', '90°'], 'Opposé = adjacent.'),
    Q('Pour trouver un angle avec opposé et hypoténuse :', ['sin⁻¹', 'cos⁻¹', 'tan⁻¹'], 'SOH.'),
    PAIR('Relie.', [['opposé et hypoténuse', 'sinus'], ['adjacent et hypoténuse', 'cosinus'], ['opposé et adjacent', 'tangente']], 'SOH CAH TOA.'),
  ]),
], final: [
  Q('cos = ?', ['adjacent / hypoténuse', 'opposé / adjacent'], 'CAH.'),
  Q('Hyp 20, sin = 0,3. Opposé ?', ['6', '66,7', '0,3'], '20 × 0,3.'),
  Q('tan 45° = ?', ['1', '0', '0,5'], 'Opposé = adjacent.'),
  Q('cos(angle) = 0,5 → angle = ?', ['60°', '30°', '45°'], 'cos⁻¹.'),
  Q('La trigonométrie s’utilise dans un triangle…', ['rectangle', 'quelconque'], 'Rectangle.'),
  Q('Moyen de retenir les formules :', ['SOH CAH TOA', 'ABC', 'PEMDAS'], 'SOH CAH TOA.'),
] },

{ id: 'stats3', e: '📊', t: 'Statistiques : médiane et étendue', mat: 'Maths', cl: '3e', levels: [
  LVL('⚖️', 'La moyenne', 'Rappel', [
    ['⚖️', 'Moyenne', 'Somme des valeurs ÷ nombre de valeurs : 8, 12, 16 → 36 ÷ 3 = 12.', 'Somme ÷ effectif.', 'balance'],
    ['🔢', 'Pondérée', 'Notes 10 (coef 1) et 16 (coef 2) : (10 + 32) ÷ 3 = 14.', 'Les coefficients.', 'report card'],
    ['⚠️', 'Sensible', 'Une valeur extrême peut fortement changer la moyenne.', 'Sensible aux extrêmes.', 'warning'],
  ], [
    Q('Moyenne de 5, 10, 15 ?', ['10', '30', '15'], '30 ÷ 3.'),
    Q('Notes 12 (coef 1) et 18 (coef 2) : moyenne ?', ['16', '15', '30'], '(12 + 36) ÷ 3.'),
    Q('La moyenne est sensible…', ['aux valeurs extrêmes', 'à l’ordre des valeurs'], 'Extrêmes.'),
    Q('Moyenne de 2, 4, 6, 8 ?', ['5', '20', '4'], '20 ÷ 4.'),
  ]),
  LVL('🎯', 'La médiane', 'La valeur du milieu', [
    ['🎯', 'Définition', 'La <b>médiane</b> partage la série <b>rangée</b> en deux groupes de même effectif.', 'Le milieu.', 'target'],
    ['🔢', 'Effectif impair', '3, 5, 8, 9, 12 → médiane = <b>8</b> (la 3e valeur).', 'Celle du milieu.', 'numbers'],
    ['➗', 'Effectif pair', '2, 4, 6, 10 → médiane = (4 + 6) ÷ 2 = <b>5</b>.', 'Moyenne des deux du milieu.', 'average'],
  ], [
    Q('Médiane de 1, 3, 7, 9, 11 ?', ['7', '3', '9'], 'La 3e valeur.'),
    Q('Médiane de 2, 5, 8, 12 ?', ['6,5', '5', '8'], '(5 + 8) ÷ 2.'),
    Q('Avant de chercher la médiane, il faut…', ['ranger les valeurs', 'les additionner', 'les multiplier'], 'Ranger.'),
    Q('Médiane de 10, 4, 7 ?', ['7', '4', '10'], 'Rangé : 4, 7, 10.'),
  ]),
  LVL('📏', 'L’étendue', 'La dispersion', [
    ['📏', 'Étendue', 'Plus grande valeur − plus petite valeur : 3 à 19 → <b>16</b>.', 'Max − min.', 'ruler'],
    ['🔍', 'Interpréter', 'Une grande étendue : valeurs très dispersées.', 'Dispersion.', 'scatter'],
    ['⚖️', 'Comparer deux séries', 'Même moyenne mais étendues différentes : l’une est plus régulière.', 'Régularité.', 'comparison'],
  ], [
    Q('Étendue de 4, 9, 15, 22 ?', ['18', '26', '13'], '22 − 4.'),
    Q('Une petite étendue montre des valeurs…', ['regroupées', 'très dispersées'], 'Regroupées.'),
    Q('Série A : 10, 10, 10. Série B : 0, 10, 20. Plus régulière ?', ['A', 'B'], 'Étendue 0.'),
    TRI('Moyenne, médiane ou étendue ?', ['Moyenne', 'Médiane', 'Étendue'], [['somme ÷ effectif', 0], ['valeur du milieu', 1], ['max − min', 2]], 'Trois indicateurs.'),
  ]),
], final: [
  Q('Médiane de 6, 2, 9, 4, 7 ?', ['6', '9', '4'], 'Rangé : 2, 4, 6, 7, 9.'),
  Q('Étendue de 12, 3, 8 ?', ['9', '23', '5'], '12 − 3.'),
  Q('Moyenne de 7, 9, 11 ?', ['9', '27', '11'], '27 ÷ 3.'),
  Q('Médiane de 1, 2, 3, 4 ?', ['2,5', '2', '3'], '(2 + 3) ÷ 2.'),
  Q('La médiane est moins sensible que la moyenne…', ['aux valeurs extrêmes', 'au nombre de valeurs'], 'Extrêmes.'),
  Q('Pour comparer la régularité, on regarde…', ['l’étendue', 'le titre'], 'Étendue.'),
] },

{ id: 'guerrefroide', e: '🧱', t: 'La guerre froide', mat: 'Histoire-Géo', cl: '3e', levels: [
  LVL('🌍', 'Deux blocs', '1947-1991', [
    ['🌍', 'Deux superpuissances', 'Après 1945, les <b>États-Unis</b> (capitalisme, démocratie) et l’<b>URSS</b> (communisme) s’opposent.', 'USA / URSS.', 'world map'],
    ['❄️', 'Pourquoi « froide » ?', 'Ils ne s’affrontent jamais directement : la peur de l’<b>arme nucléaire</b> les en empêche.', 'Pas de guerre directe.', 'ice'],
    ['🤝', 'Les alliances', 'L’OTAN (Ouest) contre le pacte de Varsovie (Est).', 'Deux camps.', 'alliance'],
  ], [
    Q('La guerre froide oppose…', ['les États-Unis et l’URSS', 'la France et l’Allemagne', 'la Chine et le Japon'], 'Deux blocs.'),
    Q('Pourquoi « froide » ?', ['pas d’affrontement direct entre les deux', 'elle a eu lieu en hiver', 'en Antarctique'], 'Pas de guerre directe.'),
    Q('L’URSS défendait…', ['le communisme', 'le capitalisme'], 'Communisme.'),
    Q('L’OTAN est l’alliance…', ['de l’Ouest', 'de l’Est'], 'Ouest.'),
  ]),
  LVL('🧱', 'Berlin', 'Le symbole', [
    ['🧱', 'Le mur', 'En <b>1961</b>, un <b>mur</b> est construit à Berlin pour empêcher les habitants de l’Est de passer à l’Ouest.', '1961.', 'berlin wall'],
    ['🚀', 'Les crises', 'Crise de Cuba (1962) : le monde frôle la guerre nucléaire. Course à l’espace : premier homme sur la Lune en 1969.', 'Cuba 1962.', 'rocket'],
    ['🔨', 'La chute', 'Le mur tombe le <b>9 novembre 1989</b>.', '1989.', 'wall falling'],
  ], [
    Q('Le mur de Berlin est construit en…', ['1961', '1945', '1989'], '1961.'),
    Q('Le mur tombe en…', ['1989', '1991', '1961'], '9 novembre 1989.'),
    Q('La crise de Cuba a lieu en…', ['1962', '1989', '1945'], '1962.'),
    ORD('Remets dans l’ordre.', ['Fin de la Seconde Guerre mondiale', 'Construction du mur de Berlin', 'Crise de Cuba', 'Chute du mur'], '1945, 1961, 1962, 1989.'),
  ]),
  LVL('🏁', 'La fin', '1991', [
    ['🏁', 'La fin de l’URSS', 'En <b>1991</b>, l’URSS disparaît : la guerre froide se termine.', '1991.', 'flag'],
    ['🇩🇪', 'L’Allemagne réunifiée', 'En <b>1990</b>, l’Allemagne est réunifiée.', '1990.', 'germany'],
    ['🌐', 'Un nouveau monde', 'Les États-Unis restent la seule superpuissance pendant un temps.', 'Nouveau monde.', 'globe'],
  ], [
    Q('L’URSS disparaît en…', ['1991', '1989', '1945'], '1991.'),
    Q('L’Allemagne est réunifiée en…', ['1990', '1961', '2000'], '1990.'),
    PAIR('Relie.', [['1961', 'mur de Berlin'], ['1962', 'crise de Cuba'], ['1991', 'fin de l’URSS']], 'Les dates.'),
    Q('Après 1991, la superpuissance dominante est…', ['les États-Unis', 'l’URSS'], 'USA.'),
  ]),
], final: [
  Q('La guerre froide commence vers…', ['1947', '1914', '1991'], '1947.'),
  Q('Le mur de Berlin séparait…', ['Berlin-Est et Berlin-Ouest', 'la France et l’Allemagne'], 'Berlin.'),
  Q('La peur qui empêche la guerre directe :', ['l’arme nucléaire', 'les tempêtes'], 'Nucléaire.'),
  Q('Le premier homme sur la Lune (1969) était…', ['américain', 'soviétique'], 'Américain.'),
  Q('Le pacte de Varsovie regroupe…', ['le bloc de l’Est', 'le bloc de l’Ouest'], 'L’Est.'),
  Q('Le mur tombe le…', ['9 novembre 1989', '11 novembre 1918'], '1989.'),
] },

{ id: 'vrepublique', e: '🏛️', t: 'La Ve République', mat: 'Histoire-Géo', cl: '3e', levels: [
  LVL('📜', 'La Constitution', '1958', [
    ['📜', 'La naissance', 'La <b>Ve République</b> naît en <b>1958</b> avec une nouvelle Constitution voulue par le général <b>de Gaulle</b>.', '1958.', 'constitution'],
    ['👤', 'Le président', 'Le président est élu au <b>suffrage universel direct</b> depuis 1962, pour <b>5 ans</b> (quinquennat, depuis 2000).', 'Élu par tous.', 'president'],
    ['⚖️', 'La séparation des pouvoirs', 'Exécutif (président, gouvernement), législatif (Parlement), judiciaire (justice).', 'Trois pouvoirs.', 'scales'],
  ], [
    Q('La Ve République commence en…', ['1958', '1789', '1945'], '1958.'),
    Q('Qui voulait cette Constitution ?', ['le général de Gaulle', 'Napoléon', 'Louis XIV'], 'De Gaulle.'),
    Q('Le président est élu pour…', ['5 ans', '7 ans', '10 ans'], 'Quinquennat.'),
    PAIR('Relie le pouvoir à qui l’exerce.', [['exécutif', 'gouvernement'], ['législatif', 'Parlement'], ['judiciaire', 'juges']], 'La séparation des pouvoirs.'),
  ]),
  LVL('🗳️', 'Les élections', 'Le citoyen vote', [
    ['🗳️', 'Le suffrage universel', 'Tous les citoyens de <b>18 ans</b> et plus peuvent voter (les femmes votent depuis <b>1944</b>).', '18 ans.', 'ballot'],
    ['🏛️', 'Le Parlement', 'Assemblée nationale (députés élus) et Sénat (sénateurs) votent les lois.', 'Députés, sénateurs.', 'parliament'],
    ['📋', 'Le référendum', 'Le peuple peut être consulté directement par <b>référendum</b>.', 'Oui ou non.', 'vote'],
  ], [
    Q('Les femmes votent en France depuis…', ['1944', '1789', '1968'], '1944.'),
    Q('Les députés siègent à…', ['l’Assemblée nationale', 'le Sénat', 'l’Élysée'], 'Assemblée.'),
    Q('Un référendum, c’est…', ['une question posée directement au peuple', 'une loi du Sénat'], 'Le peuple répond.'),
    Q('Âge du droit de vote :', ['18 ans', '21 ans', '16 ans'], '18 ans.'),
  ]),
  LVL('🇫🇷', 'Les symboles et valeurs', 'La République', [
    ['🇫🇷', 'Les symboles', 'Drapeau tricolore, Marseillaise, Marianne, devise <b>Liberté, Égalité, Fraternité</b>, 14 juillet.', 'Symboles.', 'french flag'],
    ['🏛️', 'Les principes', 'La France est une République <b>indivisible, laïque, démocratique et sociale</b> (article 1).', 'Article 1.', 'constitution'],
    ['🏠', 'L’Élysée', 'Le président réside au palais de l’<b>Élysée</b>, le Premier ministre à Matignon.', 'Élysée, Matignon.', 'elysee'],
  ], [
    Q('La devise de la République ?', ['Liberté, Égalité, Fraternité', 'Travail, Famille, Patrie'], 'La devise.'),
    Q('Le président réside à…', ['l’Élysée', 'Matignon', 'Versailles'], 'L’Élysée.'),
    Q('La République est laïque, cela signifie…', ['qu’elle ne favorise aucune religion', 'qu’elle interdit les religions'], 'Neutralité.'),
    Q('Le Premier ministre réside à…', ['Matignon', 'l’Élysée'], 'Matignon.'),
  ]),
], final: [
  Q('La Constitution de la Ve République date de…', ['1958', '1946', '1905'], '1958.'),
  Q('Le président est élu par…', ['tous les citoyens', 'les députés seulement'], 'Suffrage universel direct.'),
  Q('Les lois sont votées par…', ['le Parlement', 'le président seul'], 'Le Parlement.'),
  Q('Le quinquennat dure…', ['5 ans', '7 ans'], '5 ans.'),
  Q('Les femmes votent depuis…', ['1944', '1958'], '1944.'),
  Q('L’hymne national est…', ['La Marseillaise', 'L’Internationale'], 'La Marseillaise.'),
] },

{ id: 'poidsmasse', e: '🌍', t: 'Poids, masse et gravitation', mat: 'Physique-Chimie', cl: '3e', levels: [
  LVL('⚖️', 'Masse et poids', 'Ce n’est pas pareil', [
    ['⚖️', 'La masse', 'La <b>masse</b> (en kg) est la quantité de matière. Elle ne change pas selon le lieu.', 'kg, ne change pas.', 'scale'],
    ['⬇️', 'Le poids', 'Le <b>poids</b> (en newtons, N) est la force d’attraction de la planète sur l’objet.', 'Une force, en N.', 'falling apple'],
    ['🧮', 'La formule', '<b>P = m × g</b>. Sur Terre, g ≈ <b>9,8 N/kg</b> : un objet de 10 kg pèse 98 N.', 'P = mg.', 'formula'],
  ], [
    Q('La masse se mesure en…', ['kilogrammes', 'newtons', 'mètres'], 'kg.'),
    Q('Le poids se mesure en…', ['newtons', 'kilogrammes', 'litres'], 'N.'),
    Q('Sur Terre, un objet de 5 kg pèse environ…', ['49 N', '5 N', '0,5 N'], '5 × 9,8.'),
    Q('Sur la Lune, la masse d’un astronaute…', ['ne change pas', 'diminue', 'double'], 'La masse ne change pas.'),
  ]),
  LVL('🌙', 'Sur d’autres astres', 'g change', [
    ['🌙', 'Sur la Lune', 'g Lune ≈ <b>1,6 N/kg</b> : on pèse environ 6 fois moins que sur Terre.', '6 fois moins.', 'moon astronaut'],
    ['🪐', 'Sur Jupiter', 'g Jupiter ≈ 25 N/kg : on y pèserait plus de 2 fois plus.', 'Plus lourd.', 'jupiter'],
    ['🔁', 'Même masse', 'La masse reste la même partout, seul le poids change.', 'Seul le poids change.', 'balance'],
  ], [
    Q('Un astronaute de 80 kg sur la Lune pèse environ…', ['128 N', '784 N', '80 N'], '80 × 1,6.'),
    Q('Sur la Lune, on pèse…', ['moins que sur Terre', 'plus que sur Terre'], 'g plus petit.'),
    Q('Ce qui change d’une planète à l’autre :', ['le poids', 'la masse'], 'Le poids.'),
    Q('g Terre ≈ ?', ['9,8 N/kg', '1,6 N/kg', '100 N/kg'], '9,8.'),
  ]),
  LVL('🪐', 'La gravitation', 'Les astres s’attirent', [
    ['🪐', 'L’attraction', 'Deux objets qui ont une masse s’<b>attirent</b> : c’est la <b>gravitation</b> (Newton).', 'Newton.', 'planets'],
    ['🌍', 'Les orbites', 'La gravitation retient la Lune autour de la Terre et la Terre autour du Soleil.', 'Orbites.', 'orbit'],
    ['📏', 'Distance et masse', 'Plus les masses sont grandes et proches, plus l’attraction est forte.', 'Masse et distance.', 'magnet'],
  ], [
    Q('Qui a décrit la gravitation universelle ?', ['Newton', 'Einstein seul', 'Galilée seul'], 'Newton.'),
    Q('La Lune tourne autour de la Terre grâce…', ['à la gravitation', 'au vent', 'au magnétisme'], 'Gravitation.'),
    Q('L’attraction est plus forte si les objets sont…', ['plus proches', 'plus éloignés'], 'Plus proches.'),
    TRI('Masse ou poids ?', ['Masse', 'Poids'], [['en kg', 0], ['en N', 1], ['ne change pas selon la planète', 0], ['force d’attraction', 1]], 'Deux grandeurs.'),
  ]),
], final: [
  Q('P = ?', ['m × g', 'm ÷ g', 'm + g'], 'P = mg.'),
  Q('Un sac de 2 kg sur Terre pèse environ…', ['19,6 N', '2 N', '20 kg'], '2 × 9,8.'),
  Q('On mesure un poids avec…', ['un dynamomètre', 'une règle'], 'Dynamomètre.'),
  Q('La masse d’un objet sur la Lune…', ['est la même que sur Terre', 'est nulle'], 'La même.'),
  Q('La gravitation retient…', ['les planètes autour du Soleil', 'les nuages seulement'], 'Les orbites.'),
  Q('Le poids est une…', ['force', 'quantité de matière'], 'Force.'),
] },
])(BIBH))
