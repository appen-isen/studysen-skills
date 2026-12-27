---
name: studysen-contribution
description: >-
  Préparer et réaliser une contribution Studysen : analyse d'issue, cadrage,
  implémentation d'une fonctionnalité ou d'un correctif, documentation, commits
  et préparation de pull request. Utiliser avant toute modification du projet.
  Pour une revue de diff seule, utiliser studysen-code-review ; pour concevoir ou
  exécuter des tests, utiliser studysen-testing.
---

# Contribuer à Studysen

Livrer le plus petit incrément utile, testable et relisible. Ne pas confondre
une proposition de changement avec l'autorisation de publier.

## 1. Déterminer le contexte

- Identifier le dépôt courant, sa branche, son état Git et la cible du changement.
- Lire `AGENTS.md`, `README.md`, `CONTRIBUTING.md`, `CODEOWNERS`, la licence,
  l'issue de référence et les instructions plus locales applicables, si présents.
- Examiner les manifestes, configurations de qualité, workflows CI, tests et
  implémentations similaires déjà présentes. Lire les contrats et ADR concernés.
- Séparer explicitement les dépôts : `appen-isen/studysen` pour le mobile
  iOS/Android, `appen-isen/vie-etu-api` pour l'API de vie étudiante (dépôt public),
  `appen-isen/studysen-skills` pour le kit de skills.
- Ne pas recopier le contenu privé, les secrets ou les contrats non publics
  de l'API dans le dépôt mobile ou le kit public. Consulter uniquement les
  contrats autorisés et coordonner les changements inter-dépôts après accord.
- Distinguer aussi les services historiques et l'infrastructure. Ne pas
  modifier un autre dépôt ou composant sans autorisation.
- Ne pas considérer les choix proposés dans les documents de cadrage comme
  des choix déjà validés. Si une convention existe, l'appliquer ; si elle est
  absente ou contradictoire, signaler le point et proposer une décision minimale.
- Si le dépôt ou l'issue ne sont pas accessibles, ne pas inventer leur contenu.

## 2. Cadrer avant de coder

- Décrire le problème, la valeur attendue, les fichiers ou modules concernés,
  les non-objectifs, les dépendances et les risques.
- Définir les critères d'acceptation observables, idéalement sous la forme
  Given/When/Then. Prévoir les tests correspondant aux règles modifiées.
- Identifier les règles métier non confirmées. Ne pas inventer de quotas,
  de rôles, de permissions, de workflow scolaire ou de règle électorale.
- Demander la validation du mainteneur avant toute décision structurante,
  changement incompatible de contrat, migration irréversible ou intégration
  institutionnelle. Si le besoin peut être démontré sans cette décision,
  isoler l'hypothèse et utiliser des données fictives.
- Ne pas lancer un chantier d'architecture complet pour un changement local.

## 3. Implémenter

- Travailler sur une branche dédiée si le workflow du dépôt le prévoit.
  Vérifier la branche cible et préserver les modifications existantes.
- Reprendre les noms, structures, signatures, erreurs, types et patterns de
  tests des modules voisins. Ne pas introduire un deuxième style.
- Privilégier les composants existants et le code idiomatique. Justifier
  chaque dépendance, abstraction ou interface nouvelle.
- Relier chaque déclaration de production (fonction, type, route, requête,
  champ, configuration, etc.) à un usage réel. Ne pas ajouter de code spéculatif,
  de fonction appelée uniquement par des tests ou de contournement du linter.
- Ajouter ou modifier les tests dans le même changement. Pour un bug, reproduire
  d'abord le comportement fautif lorsque c'est possible.
- Appliquer le moindre privilège : vérifier identité, autorisation sur la
  ressource et audience côté serveur. Ne pas se fier aux rôles transmis par
  le client. Ne pas exposer de secrets ni utiliser de données étudiantes réelles.
- Respecter les contrats d'API et les migrations versionnées. Pour les règles
  sensibles, conserver l'intégrité, l'idempotence et la traçabilité.
- Ne jamais collecter d'identifiants institutionnels. Ne pas contourner les
  exigences d'authentification ou activer un mécanisme de démonstration en production.

## 4. Vérifier et relire le changement

- Examiner `git diff` et, si pertinent, `git diff --cached`. Écarter les
  changements hors sujet et les artefacts temporaires sans supprimer le travail
  d'autrui.
- Exécuter les commandes de formatage, lint, compilation, analyse statique et
  tests réellement définies dans le dépôt. Appliquer studysen-testing pour
  les cas nominaux, limites, refus, erreurs, concurrence et intégration pertinents.
- Vérifier les usages des déclarations ajoutées ou modifiées, les sorties des
  outils et le respect des critères d'acceptation.
- Documenter les contrats, décisions, modes de panne et procédures de rollback
  affectés. Rapporter les tests impossibles à exécuter et leurs conséquences.
- Demander une revue indépendante avant la fusion ; ne pas auto-approuver.

## 5. Préparer la contribution

- Respecter les protections de branches et CODEOWNERS. Préparer des commits
  cohérents selon la convention du dépôt (Conventional Commits si retenue).
- Préparer une seule PR par objectif, avec :
  - contexte, problème et solution ;
  - fichiers et contrats modifiés ;
  - preuves d'usage et tests (commande, résultat, limites) ;
  - risques, compatibilité, migration et rollback, si applicables ;
  - critères d'acceptation et demandes de revue.
- Ne pas pousser, créer de PR, fusionner, déployer ou modifier des règles
  GitHub sans autorisation applicable. Ne pas forcer de push, réécrire
  l'historique partagé, effacer du travail existant ou contourner la CI.

## Definition of Done

Le changement demandé fonctionne, est relié à un usage réel, respecte les
conventions, satisfait ses tests pertinents, préserve les droits et les données,
et son diff est relisible. Les contrôles applicables sont réellement exécutés.
Une revue indépendante et la validation humaine restent requises avant fusion.
Si un contrôle bloquant manque, annoncer le changement comme incomplet.

Restituer : objectif, changements, fichiers, usages vérifiés, commandes et
résultats, risques et limites, puis une prochaine action.