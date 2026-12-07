# RAFORI FANTASY — Refonte low-poly

## Direction artistique retenue
- Fantasy + nature sauvage (ambiance mixte).
- Caméra à la troisième personne.
- Monde insulaire continu, entouré d'océan.
- Architecture, végétation, reliefs et ruines stylisés low-poly.

## Prototype 0.2 — Île explorable et premier rig du héros
Ouvrir `index.html` dans un navigateur moderne avec accès Internet (Three.js est chargé depuis un CDN).

### Monde déjà présent
- Île procédurale avec relief, plages, collines et hauts sommets.
- Océan, rivière, chute d'eau, sentiers, rochers et végétation.
- Petit village, tour et ruines.
- Caméra troisième personne orientable à la souris ou au toucher.
- Commandes clavier ZQSD/WASD, course avec Maj, saut avec Espace.
- Commandes tactiles de déplacement et de saut sur petit écran.

### Personnage et animations
- Silhouette humanoïde low-poly enrichie : tête, visage, tunique, cape, ceinture, sac, bras, jambes et bottes.
- Hiérarchie d'os Three.js (bassin, tronc, tête, épaules, coudes, hanches, genoux et chevilles).
- Les pièces du corps sont rattachées aux os pour permettre leur articulation.
- Animations procédurales de marche, course et saut.
- Appuyer sur **R** pour afficher/masquer les os du personnage.
- Orientation de la caméra corrigée pour qu'elle suive le personnage depuis l'arrière.

### Limites à connaître
Ce n'est pas encore le modèle artistique final. Le squelette est une première base articulée : le corps est constitué de pièces séparées attachées aux os, et non d'un maillage humanoïde unique avec skinning et déformation de peau. Les animations restent procédurales et devront être remplacées ou affinées avec des animations de qualité. Les éléments du décor sont générés procéduralement et devront être remplacés progressivement par des assets artistiques cohérents.

### Prochaines étapes
1. Tester caméra, déplacements, saut et affichage du squelette sur PC et mobile.
2. Construire le personnage final avec maillage continu, skinning, proportions détaillées et animations fluides.
3. Ajouter des zones distinctes, des points d'intérêt, des chemins, des bâtiments et des intérieurs.
4. Optimiser le rendu (LOD, instancing, ombres et chargement par zones) avant d'agrandir le monde.
