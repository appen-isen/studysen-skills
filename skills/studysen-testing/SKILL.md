---
name: studysen-testing
description: >-
  Concevoir, écrire, exécuter et évaluer les tests Studysen : régression,
  comportements métier, API, base de données, autorisations, concurrence,
  idempotence, E2E et contrôles CI. Utiliser pour une fonctionnalité, un bug,
  une validation de release ou un parcours critique ; adapter au dépôt réel.
---

# Tests et validation Studysen

Prouver les comportements observables et les invariants, pas uniquement
l'exécution de lignes. Les tests font partie du changement.

## 1. Préparer

- Lire les instructions du dépôt, l'issue, les critères d'acceptation, les
  tests existants, les contrats et la configuration CI.
- Identifier le stack et les commandes disponibles. Ne pas inventer de
  framework, de script, de syntaxe ni de configuration absent du dépôt.
- Définir les comportements modifiés, le risque de régression et les frontières
  touchées (API, persistance, permissions, autres services).
- Associer chaque comportement modifié à un test et une assertion observable.
  Ne pas créer de test artificiel pour chaque simple helper si son comportement
  est déjà exercé par un parcours pertinent.

## 2. Choisir les niveaux utiles

| Niveau | Quand l'utiliser |
| --- | --- |
| Unitaire | Règles métier, transitions, calculs, parsing, erreurs. |
| Intégration | API, SQL, contrats, sessions, contraintes, transactions. |
| E2E | Parcours critiques traversant plusieurs composants. |
| Sécurité | Authentification, droits par objet, isolation, entrées abusives. |
| Concurrence et résilience | Requêtes répétées ou simultanées, rollback, dépendances indisponibles. |

Pour chaque comportement applicable, couvrir le nominal, les limites, les
entrées invalides, les refus et les erreurs. Ajouter l'idempotence et la
concurrence lorsque des écritures ou transitions sont en jeu.

Prioriser les tests par risque métier et capacité à empêcher une régression.
Ne pas multiplier des variantes qui n'apportent pas de preuve supplémentaire.

## 3. Exercices critiques Studysen (quand concernés)

- Une personne adhère à deux clubs ; le rôle dans le club A ne donne aucun droit
  dans le club B. Tester aussi les accès directs, listes et exports.
- Une candidature dupliquée ou une transition interdite est rejetée.
- Une personne ne peut ni prévalider ni approuver ses propres heures.
- Une prévalidation ne crée aucun crédit officiel.
- Deux approbations concurrentes d'une déclaration ne créent qu'un crédit ;
  une nouvelle tentative ne crée pas de doublon.
- Une erreur de persistance annule l'opération atomique ; la somme des crédits
  et ajustements correspond au total affiché.
- Une correction après approbation reste traçable. Les refus et retours
  préservent leurs motifs. Les durées négatives ou invalides sont refusées.
- Un utilisateur non habilité ne peut publier au nom d'un club ou d'une
  promotion ; chaque publication et interaction respecte son audience.
- Les profils n'exposent ni données privées ni adhésions non autorisées.
- Seule la permission globale prévue permet d'intégrer un nouveau club ;
  elle ne donne pas implicitement de droit de validation métier.
- Le mode de démonstration ne fonctionne pas en production, y compris lorsque
  sa configuration est accidentellement demandée.
- Pour toute élection en périmètre : tester activation par campus, éligibilité,
  période de vote, unicité même en concurrence, secret du bulletin et intégrité.
  Ne pas activer un scrutin réel sans règles validées et revue dédiée.

Ne pas tester une hypothèse métier comme si elle était officielle. Marquer
les règles non validées et limiter les scénarios à la démonstration autorisée.

## 4. Écrire des tests fiables

- Pour un correctif, écrire d'abord un test capable d'échouer sur le bug.
  Vérifier ce comportement avant correction lorsque c'est réalisable.
- Suivre les conventions existantes : nommage, fixtures, mocks et organisation.
  En Go, préférer les sous-tests et tests table-driven s'ils améliorent la clarté.
- Utiliser des données fictives et un environnement isolé. Éviter les suites
  dépendantes de l'ordre ou du temps réel ; contrôler l'horloge si nécessaire.
- Vérifier les résultats, codes d'erreur, droits, effets persistés ou invariants.
  Ne pas ignorer les erreurs, désactiver un test, affaiblir une assertion
  ou écrire un test vide pour atteindre un objectif de couverture.
- Tester les contraintes SQL et les races sur une vraie base de test lorsque
  la correction dépend de PostgreSQL, des transactions ou de l'unicité.
  Un mock ne prouve pas une propriété de concurrence de la base.
- Utiliser des transactions de test, des schémas isolés ou des instances
  éphémères selon la configuration existante. Ne jamais utiliser de données
  ou identifiants de production, ni lancer une migration sur une base réelle.
- Ne pas contourner un contrôle d'authentification pour simplifier un test
  critique ; utiliser les mécanismes de test prévus et isolés.

## 5. Exécuter et diagnostiquer

Utiliser en priorité les scripts du dépôt et les versions d'outils épinglées.
Si la cible est un module Go initialisé, appliquer les contrôles équivalents
aux suivants, en fonction de la configuration :

```bash
test -z "$(gofmt -l .)"
go vet ./...
go build ./...
go test ./...
go test -race ./...
go test -coverprofile=coverage.out ./...
go tool cover -func=coverage.out
```

Si le dépôt configure Staticcheck, utiliser la version compatible et épinglée :

```bash
staticcheck ./...
staticcheck -tests=false -checks=U1000 ./...
```

Adapter les commandes au stack réel ; ne pas imposer des commandes Go au mobile.
La vérification de format ci-dessus suppose un dépôt Go sans écarts préexistants ;
ne pas reformater des fichiers hors du changement pour masquer ces écarts.
Ne pas ajouter les artefacts de couverture au commit.

Exécuter les tests d'intégration et E2E concernés selon les prérequis locaux.
Avant tout lancement réseau ou conteneur, vérifier l'environnement, la base
de test et les coûts. Ne pas désactiver un contrôle CI existant.

Si un contrôle échoue, identifier le test, le comportement attendu et observé,
la cause probable et le plus petit correctif. Relancer le test ciblé puis les
contrôles pertinents. Si une commande manque ou ne peut pas être exécutée,
indiquer précisément le blocage ; ne pas annoncer un résultat fictif.

## Definition of Done et restitution

Pour chaque comportement : test ou parcours associé, assertion, niveau,
résultat. Fournir les commandes exécutées, leur statut, les tests non exécutés
et leur raison, les risques résiduels et la couverture pertinente.

Les chemins critiques et cas de refus doivent être prouvés. Signaler les
lacunes existantes sans les masquer par des tests superficiels ; un comportement
modifié non testé ou un contrôle bloquant non exécuté maintient la tâche incomplète.
Ne jamais considérer une CI verte comme une preuve absolue de sécurité.