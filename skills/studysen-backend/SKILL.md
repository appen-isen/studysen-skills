---
name: studysen-backend
description: >-
  Développer et corriger la future API Go de Studysen : endpoints HTTP,
  services métier, PostgreSQL, transactions, migrations, contrats OpenAPI,
  erreurs et tests. Utiliser pour une fonctionnalité backend ou un bug Go
  et SQL portant sur Studysen ; ne pas appliquer à son dépôt mobile.
---

# Backend Studysen

Livrer du Go idiomatique, intégré, utile et testé. Préserver les règles métier,
la sécurité, les contrats et les conventions déjà approuvées.

## 1. Préparation

- Cibler le dépôt distinct `appen-isen/vie-etu-api`, pour l'API de vie
  étudiante. Vérifier la branche par défaut, le module et les conventions
  réelles. Au dernier examen, la branche par défaut était `master` et un
  `go.mod` était présent ; ne pas supposer que `main` ou `dev` existe.
  Le dépôt `appen-isen/studysen` est le client mobile iOS/Android distinct ;
  ne pas l'éditer ou y recopier des éléments internes de l'API sans autorisation.
  Le kit public `studysen-skills` ne doit contenir aucun contrat privé.
- Lire les instructions du dépôt, l'issue, les contrats, les ADR,
  `go.mod` s'il existe, les configurations CI et les packages voisins.
- Examiner une fonctionnalité comparable et ses tests. Reprendre leurs
  conventions de nommage, routage, erreurs, SQL et organisation.
- Si le dépôt n'est pas initialisé, confirmer le périmètre et les choix
  structurants via `studysen-architecture`. Ne pas inventer le framework,
  le chemin des packages, la version de Go ou des migrations.
- Utiliser `studysen-business-rules` pour les invariants concernés et
  `studysen-security` pour les permissions et données.
- Définir le contrat et les tests avant de modifier un comportement exposé.

## 2. Concevoir le parcours complet

Identifier request → authentification → autorisation → validation →
opération métier → persistance → réponse.

### Transport

- Enregistrer la route réelle et vérifier son montage avec le middleware
  adapté. Ne pas livrer de handler ni d'endpoint inaccessible.
- Valider les paramètres de chemin, query et corps. Borner la taille des
  requêtes et la pagination ; refuser les valeurs invalides.
- Distinguer identité authentifiée et données fournies par le client.
  Vérifier la permission sur l'opération et la ressource côté serveur.
- Appliquer le contrat de réponse et les conventions d'erreur existantes.
  Ne pas exposer requêtes SQL, traces internes, secrets ou données privées.
- Propager le contexte de la requête ; borner les délais nécessaires.
  Gérer les erreurs d'écriture et d'encodage selon le mécanisme existant.

### Domaine

- Centraliser les invariants : identité, clubs, adhésions, transitions,
  crédits d'heures et visibilité.
- Utiliser des types cohérents avec les concepts métier ; distinguer un
  identifiant, un statut, une durée et un instant.
- Pour les heures, représenter les durées en minutes entières, rejeter
  les valeurs invalides et conserver les ajustements traçables.
- Valider les transitions dans un point d'entrée métier. Empêcher les
  transitions interdites, obsolètes et concurrentes.
- Distinguer validation métier, refus d'accès, conflit, erreur permanente
  et erreur transitoire, en suivant les conventions existantes.
- Ne pas inventer de règle, de permission, de quota ou d'état administratif.
  Si nécessaire, isoler une hypothèse autorisée de démonstration.

### SQL et persistance

- Employer les requêtes paramétrées. Ne pas construire de SQL à partir
  d'entrées non contrôlées ; contraindre également tris et filtres dynamiques.
- Utiliser les outils retenus par le dépôt (PostgreSQL, pgx ou sqlc si validés),
  sans introduire un ORM ou un second mécanisme d'accès par défaut.
- Mettre en base les contraintes d'intégrité et d'unicité nécessaires.
  Ne pas remplacer une contrainte concurrentielle par un simple check
  d'existence avant insertion.
- Pour les écritures corrélées, utiliser une transaction explicite et vérifier
  les erreurs de chaque étape ainsi que du commit ; annuler sur échec.
- Assurer l'idempotence d'une opération sensible par un invariant persistant
  et une stratégie de gestion des conflits testée.
- Versionner les migrations, vérifier leur application sur base isolée,
  leur compatibilité et le plan de restauration. Ne jamais migrer la production
  automatiquement pendant un exercice.
- Réfléchir aux index à partir des requêtes réellement utilisées ; éviter
  l'optimisation spéculative.

## 3. Qualité Go obligatoire

- Utiliser Go idiomatique, une visibilité minimale, des noms précis, des
  types explicites, le formatage gofmt et des commentaires d'intention utiles.
- Ne déclarer une fonction, une méthode, un type, une interface, un champ,
  une variable, une route, une requête ou une dépendance que si son usage est
  réel. Prouver son intégration dans un parcours de production.
- Ne pas créer de fonction de production appelée uniquement par des tests,
  de wrapper sans valeur, de package vide, ni d'interface « pour plus tard ».
- Ne pas ignorer les erreurs, utiliser de valeur fictive pour contourner
  un échec ni créer de panic injustifié.
- Ne pas masquer les alertes par un blank identifier, un appel factice,
  une désactivation de linter ou un test vide.
- Vérifier les points d'entrée indirects et les contrats publics avant de
  supprimer du code. Garder le diff minimal et respecter le travail existant.
- Justifier et épingler chaque nouvelle dépendance. Préférer les bibliothèques
  et patterns déjà utilisés, sauf risque documenté.

## 4. Vérifications

Appliquer `studysen-testing` et les scripts du dépôt.

- Unitaire : règles, transitions, erreurs, limites et refus.
- Intégration : route enregistrée, contrat, permissions, requêtes, contraintes
  et transactions PostgreSQL lorsque concernées.
- Concurrence : double requête, retry, transitions ou approbations simultanées.
- Régression : bug reproduit par une assertion pertinente.
- Exploitation : configuration incorrecte, délai ou indisponibilité DB si
  le parcours concerné en dépend.

Lorsque le module Go est initialisé, exécuter formatage, lint configuré,
`go vet ./...`, `go build ./...` et `go test ./...`. Appliquer le race
detector et les contrôles de code inutilisé configurés, selon l'environnement.
Ne pas annoncer de résultat pour une commande non exécutée.

## Definition of Done

Le contrat est cohérent, la route est réellement utilisée, chaque déclaration
modifiée a un usage et un comportement vérifié, les invariants sont protégés,
et les tests pertinents ont réussi. Rapporter le chemin d'appel, les fichiers,
les décisions, commandes et résultats, les limites, la migration et le rollback
si concernés. Une vérification bloquante manquante maintient la tâche incomplète.