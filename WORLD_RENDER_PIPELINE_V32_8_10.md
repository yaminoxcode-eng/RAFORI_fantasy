# RAFORI FANTASY V32.8.10 — Monde et pipeline de rendu

Branche de travail : `rafori-v32.8.8-base-local-online`

## 1. Secteurs et entités
- Les secteurs déjà chargés autour du joueur restent la source des bâtiments et ressources du monde.
- À chaque image rendue, le pipeline parcourt les secteurs chargés, les ordonne selon leur distance au joueur, puis regroupe les entités par type : bâtiments, montures, PNJ, animaux, ennemis, butin et effets/projections magiques.
- Chaque entrée reçoit un niveau de détail calculé à partir de sa distance.
- Le pipeline expose aussi `world.renderEntities`, `world.renderBuckets` et `world.renderStats` pour le diagnostic.

## 2. LOD des bâtiments
- À moins de 92 unités environ : façades détaillées, portes et fenêtres.
- Au-delà : deux instances simplifiées par bâtiment (volume de façade et toit), sans les détails coûteux.
- Les matrices des instances détaillées/simplifiées sont activées ou masquées lors d'un changement de niveau, sans reconstruire les bâtiments.
- Les fenêtres du modèle éloigné prennent une lueur chaude la nuit.
- Les ombres des entités dynamiques sont ajustées selon trois bandes de distance.

## 3. Jour, nuit, éclairage et eau
- Le cycle jour/nuit existant continue de piloter le ciel, le soleil, la lune et la brume.
- Les fenêtres détaillées et les fenêtres simplifiées des maisons utilisent des intensités séparées selon la nuit.
- Des rayons lumineux stylisés à faible coût sont ajoutés sur les appareils non mobiles/à mémoire suffisante ; ils sont atténués ou désactivés sur les appareils modestes.
- L'eau utilise un matériau physique avec couche claire, faible rugosité et reflets spéculaires. Il s'agit de reflets de surface et non d'une réflexion planaire complète de toute la scène.

## 4. Intérieurs téléportés
- Les maisons extérieures générées dans les secteurs restent principalement des façades avec une zone d'interaction.
- À l'entrée, le joueur est téléporté dans une pièce construite à des coordonnées dédiées, éloignées du monde extérieur.
- Une pièce est mise en cache par type (maison, armurerie, épicerie, apothicairerie, guilde, hôtel de ville, etc.).
- À la sortie, la pièce est masquée et conservée ; à la prochaine visite, elle est réutilisée au lieu de reconstruire tous ses meubles et matériaux.
- Le joueur retrouve sa position extérieure et son orientation précédentes. Le LOD du monde extérieur est suspendu pendant la visite intérieure.

## 5. Compatibilité et limites
- Le streaming de secteurs, les collisions et les systèmes de jeu existants sont conservés.
- Les arbres, rochers, herbes et fleurs continuent d'utiliser le rendu instancié des secteurs.
- Les rayons lumineux sont une approximation graphique légère, pas une simulation physique complète de diffusion volumétrique.
- Les reflets de l'eau sont des reflets spéculaires du matériau, pas une réflexion miroir de tous les objets.
- Contrôle réalisé : tous les blocs JavaScript intégrés passent le parseur JavaScript.
- Non réalisé ici : test visuel et mesure FPS dans un navigateur réel. La nouvelle scène doit encore être essayée sur PC et appareil mobile.
