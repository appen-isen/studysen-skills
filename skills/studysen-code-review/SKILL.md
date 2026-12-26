---
name: studysen-code-review
description: >-
  Effectuer une revue indépendante du code Studysen avant fusion : diff Git,
  pull request, qualité, sécurité, règles métier, usages effectifs des
  déclarations, tests et régressions. Utiliser pour relire un changement
  existant ; ne pas modifier le code, approuver ou fusionner sans demande.
---

# Revue de code Studysen

Chercher les défauts concrets, leur impact et les preuves manquantes.
Ne pas confondre style personnel et défaut. Ne pas approuver son propre code.

## 1. Établir le périmètre et les preuves

- Lire les instructions du dépôt (`AGENTS.md`, `CONTRIBUTING.md`, README,
  CODEOWNERS), l'issue, les critères d'acceptation et les contrats concernés.
- Identifier la base de comparaison et examiner le diff complet, y compris les
  tests, migrations, configurations, dépendances et fichiers supprimés.
- Comparer avec les implémentations voisines. Traiter les conventions documentées
  et le code existant comme des références, sauf défaut avéré.
- Suivre les appels et les parcours touchés au-delà des lignes modifiées.
- Ne pas inventer de ligne, d'outil, de règle métier ou de résultat de test.
  Si le contexte ou la base de comparaison manque, expliciter la limite.

## 2. Examiner les risques avant les préférences

### Correction fonctionnelle

- Vérifier les critères d'acceptation, les invariants et les états autorisés.
- Vérifier les erreurs aux frontières, valeurs limites, données absentes,
  délais, annulation et libération des ressources.
- Repérer les régressions de contrat, compatibilité, migrations et concurrence.

### Usage réel et maintenabilité (bloquant)

- Pour chaque déclaration ajoutée ou modifiée, identifier son usage de production
  légitime : appel direct, route enregistrée, interface, traitement planifié,
  génération, callback ou contrat public documenté et testé.
- Ne pas accepter une fonction de production appelée uniquement par ses tests,
  une route non montée, une option de configuration sans effet, une dépendance
  inutilisée, une interface spéculative ou un wrapper sans valeur.
- Vérifier les références indirectes avant de conclure au code mort ; tenir
  compte des build tags, du code généré et des consommateurs externes.
- Refuser appels factices, blank identifiers artificiels, lint désactivé,
  assertions affaiblies ou tests vides ajoutés pour faire passer les contrôles.
- Vérifier la cohérence du nommage, des conventions, des types et des erreurs.
  Préférer une solution simple ; ne pas imposer un refactoring hors périmètre.

### Sécurité et données

- Vérifier l'authentification et l'autorisation côté serveur sur chaque action,
  ressource, liste, export et changement d'état, y compris entre clubs et campus.
- Distinguer rôle global et rôles métier ; appliquer refus par défaut et
  délégations explicites. Ne pas assimiler administrateur global à un valideur.
- Rechercher injection, fuite de données, journalisation de secrets, accès
  indirect, validation d'entrées insuffisante et privilèges excessifs.
- Vérifier que les modifications n'introduisent pas d'identifiants institutionnels,
  de données étudiantes réelles ni de contournement de connexion de production.
- Si une frontière de confiance change, exiger une mise à jour de l'analyse
  des menaces et les tests d'abus correspondants.

### Invariants Studysen à vérifier lorsque concernés

- Les droits d'une même personne sont indépendants entre clubs.
- Les profils, publications, commentaires et médias respectent leur audience.
  Vérifier séparément l'auteur, son habilitation et la visibilité.
- Une demande d'adhésion n'est pas une adhésion acceptée ; une intégration de
  club nécessite la permission prévue par la gouvernance validée.
- Une prévalidation d'heures ne crédite pas d'heures officielles ; personne ne
  valide ses propres heures ; une approbation ne crée qu'un crédit.
- Les durées sont des minutes entières ; les ajustements et refus restent tracés.
- Ne pas supposer de règles électorales institutionnelles. Un scrutin réel
  nécessite une validation dédiée ; aucun rôle ne doit pouvoir relier un bulletin secret à son électeur.

Pour les règles proposées mais non confirmées, consulter le cadrage et le
mainteneur. Ne pas présenter une hypothèse comme une règle institutionnelle.

## 3. Vérifier les tests et la CI

- Vérifier que chaque comportement modifié est exercé directement ou
  indirectement par des assertions pertinentes et que chaque bug corrigé
  possède un test de régression.
- Exiger les cas de refus, limites, erreurs, idempotence et concurrence lorsque
  le risque le justifie. Pour les contraintes SQL et transactions, demander
  une intégration avec une base isolée lorsque des mocks ne prouvent pas la règle.
- Utiliser les commandes existantes dans le dépôt. Dans un module Go, vérifier
  formatage, vet, compilation, tests et analyse statique ; tester la concurrence
  avec le détecteur de races lorsque disponible. Si Staticcheck est configuré,
  contrôler aussi le code de production inutilisé (U1000 sans tests).
- Ne pas exécuter de test destructif ni accéder à une infrastructure réelle.
- Noter les commandes réellement exécutées et leurs résultats. Ne jamais
  inventer une CI verte ni déduire qu'une couverture élevée prouve la correction.

## 4. Rendre un verdict exploitable

Classer les constats selon leur impact :

| Niveau | Critère |
| --- | --- |
| P0 — critique | Contournement de sécurité, fuite de données, perte/corruption critique ou défaillance grave. |
| P1 — bloquant | Régression, invariant métier violé, code mort ajouté, contrôle obligatoire manquant ou comportement critique non testé. |
| P2 — amélioration | Maintenabilité ou risque limité, correction non bloquante motivée. |

Pour chaque constat : sévérité, fichier et lignes réels, comportement observé,
preuve ou scénario reproductible, impact et correction minimale proposée.
Distinguer preuve, inférence et point non vérifiable.

Restituer en premier les constats classés, puis les vérifications, limites et
verdict : corrections requises, revue incomplète ou aucun blocage identifié.
Un résultat sans blocage n'est pas une autorisation de fusion. Signaler les
préférences de style séparément ; ne pas inventer de constats pour remplir
le rapport. Ne pas modifier le diff ni publier de commentaire de PR sans demande.