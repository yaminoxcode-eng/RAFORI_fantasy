# RAFORI FANTASY — Refonte low-poly

## Direction artistique
- Fantasy médiévale magique, entre nature sauvage et civilisation.
- Caméra à la troisième personne.
- Grande île continue avec trois régions lisibles à distance.

## Prototype 0.3 — Les Trois Terres
Le fichier `index.html` s’ouvre dans un navigateur moderne. Three.js est chargé depuis un CDN : une connexion Internet est nécessaire.

### Les trois régions
1. **Forêt dense — Les Bois Anciens :** grands feuillus, conifères, bouleaux, fougères, buissons, fleurs, arbres géants et sanctuaire ancien.
2. **Montagne volcanique — Le Cratère des Anciens :** grand cône volcanique, cratère, lac de lave lumineux, fumée, roches basaltiques et coulées rocheuses.
3. **Prairie royale — La Cité du Château :** prairies fleuries, chemins, maisons à colombages, portes et fenêtres détaillées, place de marché, fontaine, ponts, remparts, tours, porte fortifiée et donjon magique.

### Personnage et commandes
- Héros réduit à une échelle proche d’un humain par rapport aux portes et bâtiments.
- Proportions retravaillées : tête moins volumineuse, torse plus naturel, épaules, bras, mains, jambes, genoux et bottes.
- Squelette articulé conservé ; touche **R** pour afficher ses os.
- Déplacements avec accélération et ralentissement, virages progressifs, marche, course et saut.
- Clavier : ZQSD/WASD, Maj pour courir, Espace pour sauter.
- Souris ou glissement pour orienter la caméra.
- Sur mobile : joystick et bouton de saut.

### Optimisation et limites
- La végétation répétitive utilise des instances Three.js afin de limiter le nombre d’appels de rendu.
- Le décor reste un prototype procédural low-poly. Les bâtiments, arbres et héros doivent encore recevoir des modèles artistiques plus poussés, des textures cohérentes, des collisions, des intérieurs et des animations de qualité.
- Le squelette organise les articulations, mais le corps est encore composé de pièces attachées aux os ; il ne s’agit pas encore d’un maillage humanoïde continu avec skinning.

### Étapes suivantes
1. Tester l’échelle, les trois régions et les déplacements sur PC et téléphone.
2. Affiner les formes, textures, collisions et transitions du héros.
3. Ajouter des PNJ, animaux, créatures, intérieurs, quêtes et effets magiques.
4. Optimiser les zones lointaines et le chargement progressif pour les machines modestes.
