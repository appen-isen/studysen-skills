---
name: studysen-architecture
description: >-
  Concevoir et faire évoluer l'architecture Studysen : découpage modulaire,
  frontières de domaines, contrats API, persistance, ADR, intégration et
  exploitabilité. Utiliser avant une initialisation, une décision structurante,
  une migration ou une refonte transverse ; ne pas imposer de refactoring
  architectural pour un correctif local.
---

# Architecture Studysen

Concevoir le plus petit système qui satisfait les invariants et les contraintes.
Distinguer ce qui est validé, proposé, à confirmer et hors périmètre.

## 1. Comprendre la cible

- Identifier le dépôt courant, les composants réellement présents, les
  versions, les instructions locales, les ADR et les contrats validés.
- Séparer explicitement les dépôts : `appen-isen/studysen` pour le mobile
  iOS/Android, `appen-isen/vie-etu-api` pour l'API de vie étudiante (dépôt public),
  `appen-isen/studysen-skills` pour le kit de skills.
- Ne pas recopier le contenu privé, les secrets ou les contrats non publics
  de l'API dans le dépôt mobile ou le kit public. Consulter uniquement les
  contrats autorisés et coordonner les changements inter-dépôts après accord.
- Lire `AGENTS.md`, README, les manifestes, migrations et conventions.
  Si l'API Go n'existe pas encore, traiter les chemins et la stack proposés
  dans le cadrage comme indicatifs, non comme une implémentation existante.
- Identifier besoin, acteurs, volumes et charge attendus, données, limites
  de coût, dépendances, disponibilité et contraintes institutionnelles.
  Marquer toute hypothèse non vérifiée ; ne pas inventer de SLA ou de volume.
- Distinguer MVP de démonstration et production. Ne pas modifier le mobile,
  le backend historique, WebAurion ou une infrastructure sans autorisation.
- Délimiter les non-objectifs avec le mainteneur. Utiliser
  `studysen-business-rules` pour les invariants métier et
  `studysen-security` pour les frontières de confiance.

## 2. Décomposer par besoin, pas par technologie

Adopter, pour la future API Go, un monolithe modulaire tant que le besoin
de séparation physique n'est pas démontré. Garder les modules cohérents :

| Domaine indicatif | Responsabilité |
| --- | --- |
| Identity | Identités, sessions et contrôle d'identité. |
| Clubs | Annuaire, gouvernance, demandes d'intégration et staff. |
| Memberships | Candidatures et adhésions multiples. |
| Profiles | Données visibles et paramètres de visibilité. |
| Missions | Missions attribuées et suivi de leur réalisation. |
| Hours | Déclarations, décisions, crédits et ajustements. |
| Social | Publications, audiences, interactions et modération. |
| Elections | Module facultatif, isolé par campus et soumis à validation. |
| Audit | Traçabilité des actions sensibles, sans contenu secret. |

- Séparer transport HTTP, règles métier et persistance, sans imposer une
  couche pour chaque type de fichier ni une interface pour chaque fonction.
- Identifier un propriétaire pour chaque invariant et opération d'écriture.
  Éviter la duplication des règles d'autorisation et des transitions.
- Garder les dépendances entre modules explicites ; ne pas créer de cycle.
  Exposer des opérations métier cohérentes plutôt que des détails SQL.
- Utiliser des contraintes et des transactions de base pour les invariants
  qui doivent rester vrais malgré des appels simultanés.
- N'introduire ni microservices, ni broker, ni cache distribué, ni Kubernetes
  pour un simple CRUD ou une capacité future hypothétique.

## 3. Formaliser les contrats

- Identifier consommateurs, points d'entrée et dépendances avant de changer.
- Décrire les contrats HTTP : identité, permissions par ressource, entrées,
  sorties, erreurs, pagination et idempotence si nécessaire.
- Maintenir OpenAPI si le dépôt l'utilise ; vérifier l'alignement entre
  contrat, implémentation et tests de contrat.
- Pour chaque modification de donnée, définir contraintes, relation au
  domaine, état initial, migration et compatibilité avec les versions.
- Pour une opération transactionnelle, préciser ce qui doit réussir ou
  échouer ensemble. Expliquer comment éviter les écritures concurrentes
  incohérentes et reconstruire un total depuis les données de référence.
- Distinguer les instants UTC des échéances locales de campus ; ne pas
  disperser la logique temporelle dans plusieurs modules.

## 4. Prendre une décision d'architecture

Comparer deux ou trois options réalistes lorsque plusieurs sont pertinentes.
Évaluer bénéfice, correction, sécurité, coût, effort, maintenabilité,
réversibilité et impact sur les terminaux clients.

Rédiger un ADR court pour une décision structurante :

1. Contexte, problème et contraintes.
2. Options et compromis.
3. Décision proposée ou validée, avec justification.
4. Conséquences, risques et conditions de réévaluation.
5. Contrats, migration, tests, observabilité et retour arrière.
6. Statut et validation du mainteneur lorsqu'elle est nécessaire.

Ne pas prétendre avoir obtenu une validation humaine. Ne pas implémenter
une décision structurante non autorisée ; proposer un prototype isolé
avec données fictives si cette démarche est permise.

## 5. Vérifier l'exploitabilité

- Identifier frontières de confiance, données sensibles et secrets requis.
- Prévoir configuration validée au démarrage, délais bornés, erreurs
  exploitées, logs structurés sans PII inutile et indicateurs utiles.
- Définir les pannes attendues : base indisponible, dépendance lente,
  échec de migration, redémarrage pendant une opération.
- Établir la stratégie de restauration et de compatibilité des migrations.
  Ne pas annoncer un rollback sûr sans preuve de restauration.
- Prévoir des tests d'intégration sur données fictives, tests de contrats,
  d'isolation, de concurrence et de panne pour les frontières modifiées.
- Ne pas provisionner de service payant ou de déploiement public sans
  autorisation.

## Sortie attendue

Fournir le problème, les hypothèses, un schéma de composants ou de flux si
utile, la décision et ses compromis, les contrats et invariants, le premier
incrément reviewable, les tests, les critères d'acceptation et les conditions
de rollback. Signaler les décisions soumises au mainteneur.

Un design n'est pas une preuve d'implémentation ni de sécurité. Identifier
les vérifications réellement exécutées et les inconnues restantes.