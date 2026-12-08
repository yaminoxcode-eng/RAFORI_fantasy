# RAFORI FANTASY V32.8.11 — Monde médiéval vivant

Branche : `rafori-v32.8.8-base-local-online`

## Architecture et villes
- Les maisons de capitale ont maintenant des soubassements, des façades en torchis, des colombages, des renforts diagonaux, un toit pentu, des volets, des jardinières, une cheminée détaillée, des marches et une lanterne.
- Les éléments statiques de chaque maison sont fusionnés par matériau avant que le groupe soit positionné dans le monde. Cela réduit le nombre d'objets de rendu séparés.
- Les échoppes disposent d'auvents rayés, d'enseignes, de fruits, de caisses, de tonneaux et de sacs.
- Les rues des capitales utilisent des dalles instanciées ; un chemin de sortie et une voie pavée périphérique complètent la place.
- Les places reçoivent des lampadaires, bannières, bancs, tonneaux et caisses. Les bannières bougent légèrement au vent et les lanternes changent d'intensité le soir.

## Forêts et nature
- La génération de chunks varie les arbres : chênes, pins et bouleaux.
- Les chunks situés en forêt reçoivent une densité de végétation supérieure, des fougères, des troncs tombés et quelques souches.
- Les entrées de maisons de village reçoivent une petite marche en pierre instanciée.
- Les arbres, feuilles, herbes, fleurs et nouveaux détails utilisent les groupes de secteurs existants et des instances partagées.

## Camps et vie
- Deux campements d'ambiance sont placés à proximité de territoires habitables : tente, feu, cercle de pierres, bûches, trépied, marmite, couchage, caisse, fumée et lumière.
- Les personnages humanoïdes exposent leur rig articulé au contrôleur de vie.
- Les PNJ qui se déplacent utilisent une animation de marche ; les PNJ au repos reçoivent de légers mouvements de respiration et de tête.
- Les capes des PNJ sont conservées après l'animation.
- Les animaux et systèmes de vie existants restent actifs.

## Performance et compatibilité
- Les routes, façades statiques, décor de place et maisons de capitale sont fusionnés ou instanciés autant que possible.
- Les nouvelles lumières sont limitées aux deux campements et les lampadaires utilisent principalement des matériaux émissifs.
- La diversité de forêt dépend du biome du chunk ; elle reste soumise au profil de densité déjà appliqué par le jeu sur les appareils modestes.
- Les systèmes existants de secteurs, LOD de bâtiments, cycle jour/nuit, intérieurs téléportés, création du personnage, classes, quêtes, combats et sauvegardes ne sont pas remplacés.

## Contrôles effectués
- 50 blocs JavaScript intégrés analysés sans erreur de syntaxe.
- Les versions de `index.html`, `version.json` et du cache du service worker sont alignées sur V32.8.11.
- Un test visuel réel et des mesures FPS sur PC et téléphone restent à réaliser ; la syntaxe seule ne valide pas les collisions, l'éclairage, le rendu ou les performances.
