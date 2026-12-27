---
name: studysen-mobile
description: >-
  Développer, corriger ou vérifier l'application mobile Studysen sur iOS et
  Android : Expo, React Native, TypeScript, navigation, composants, accessibilité,
  état, sessions, API, cache et tests. Utiliser uniquement pour des changements
  autorisés dans le dépôt mobile ; ne pas appliquer à la future API Go.
---

# Développement mobile Studysen

Livrer une expérience native fiable, cohérente, accessible et testée.
Ne pas créer une application web parallèle ni refondre les écrans hors périmètre.

## 1. Identifier le contexte réel

- Cibler `appen-isen/studysen`, dépôt mobile distinct de
  `appen-isen/vie-etu-api` (API de vie étudiante, dépôt public). Ne pas créer de composants frontend
  dans l'API ni en copier les données, sources ou contrats non publics.
- Confirmer le dépôt, la branche, l'issue et les fichiers à modifier.
- Lire `AGENTS.md`, README, CONTRIBUTING, les manifestes, le lockfile, la
  configuration Expo/EAS, le lint, les tests et les workflows.
- Examiner une fonctionnalité comparable et les primitives déjà disponibles
  avant de proposer un composant, hook, store, écran ou dépendance.
- Dans `appen-isen/studysen`, les conventions observées sont Expo, React
  Native, TypeScript strict, NativeWind, Zustand et Jest. Revérifier les
  versions et dépendances dans la branche réelle ; ne pas les mettre à jour
  pour un simple correctif.
- Reprendre le flux Git du dépôt. Dans le mobile actuel, les fonctionnalités
  ciblent la branche d'intégration `dev` et les hotfixes suivent le flux
  documenté. Ne jamais pousser directement sur une branche protégée.
- Ne pas modifier le backend, la future API Go, l'infrastructure ou les
  intégrations institutionnelles sans autorisation explicite.

## 2. UI et expérience utilisateur

- Appliquer le skill `studysen-design-system` pour tout changement visuel.
  Réutiliser les primitives `components/ui/`, les tokens de thème, le jeu
  d'icônes et les patterns réels. Vérifier les sources existantes :
  `constants/tokens.ts`, `global.css`, `providers/ThemeProvider.tsx` et
  `docs/design-system/`. Ne pas créer une deuxième source de vérité.
- Respecter les thèmes clair et sombre, les contrastes, la lisibilité,
  les zones sûres, le clavier et les tailles d'écran.
- Utiliser des composants accessibles avec nom, rôle, état et interaction
  adaptés. Prévoir textes longs, agrandissement de police et VoiceOver/TalkBack
  sur les parcours modifiés lorsque pertinent.
- Utiliser les couleurs et espacements du design system ; ne pas introduire
  de couleurs en dur ni une deuxième bibliothèque de composants pour
  contourner les primitives existantes.
- Prévoir les états : chargement, vide, réussite, erreur, permissions
  refusées et hors ligne. Ne pas afficher un succès fictif avant confirmation.
- Vérifier les interactions sur iOS et Android ; ne pas supposer qu'un
  comportement de notification, widget, clavier ou permission est identique.
- Ne pas copier un écran propriétaire externe à l'identique ; respecter
  les assets et conventions autorisés de Studysen.

## 3. Navigation, état et données

- Respecter l'organisation Expo Router lorsqu'elle est utilisée. Vérifier
  routes réelles, paramètres, navigation arrière et liens profonds.
- Distinguer état local, état partagé et données serveur. Ne créer un store,
  contexte ou abstraction réseau qu'en cas de besoin réel.
- Éviter les effets secondaires dupliqués, courses entre réponses réseau,
  closures obsolètes et mises à jour d'état après démontage.
- Propager les erreurs et gérer les requêtes annulées, la reconnexion,
  la pagination, les doublons et les retries appropriés.
- Respecter les contrats d'API ; typer les données et valider à la frontière
  les réponses pouvant être invalides. Ne jamais inventer un endpoint.
- N'utiliser le rôle affiché, l'identifiant du club ou d'autres données locales
  que pour l'UX. L'autorisation réelle appartient au serveur.
- Définir les règles de cache et de fraîcheur. Purger les données qui ne
  doivent plus être accessibles à la déconnexion ou au changement de compte.
- Ne pas mettre en file une action sensible hors ligne sans mécanisme
  d'idempotence, gestion du conflit et règle métier validée.

## 4. Sécurité et intégrations institutionnelles

- Appliquer `studysen-security` aux sessions, permissions et données privées.
- Ne pas introduire de mécanisme demandant ou stockant les identifiants
  ISEN/Microsoft. Ne pas étendre une intégration WebAurion historique sans
  autorisation ; la nouvelle API de vie étudiante reste indépendante.
- Utiliser le stockage sécurisé prévu par le dépôt pour les secrets de session.
  Ne pas les conserver dans un cache ordinaire, des logs, des liens ou fichiers
  de configuration embarqués.
- Demander les permissions natives uniquement pour la fonctionnalité qui
  les nécessite ; gérer un refus sans bloquer abusivement l'application.
- Respecter la visibilité des profils, contenus, clubs et heures. Ne jamais
  considérer un bouton masqué comme une preuve d'autorisation.
- Utiliser des fixtures synthétiques. Ne pas tester avec des comptes réels
  ni collecter des données privées dans la télémétrie ou les captures.
- Ne pas déclarer une intégration actuelle conforme à une règle institutionnelle
  sans validation explicite.

## 5. Qualité et compatibilité

- Écrire des composants, hooks, fonctions et types utiles, réellement appelés
  ou consommés. Retirer les éléments devenus obsolètes dans le périmètre.
- Ne pas ajouter de composant exporté jamais monté, route non accessible,
  store inutilisé, dépendance spéculative ou suppression de lint artificielle.
- Appliquer les conventions TypeScript strictes ; ne pas masquer une erreur
  par un cast dangereux, `any` ou une suppression globale.
- Choisir une dépendance compatible avec Expo et les plateformes visées.
  Vérifier la compatibilité Metro et synchroniser le lockfile si le manifeste
  change. Ne pas ajouter une dépendance Node incompatible React Native.
- Identifier si une dépendance native, un plugin ou une configuration change
  le runtime EAS. Appliquer `studysen-release` avant tout plan de diffusion.
- Éviter les recalculs coûteux et les listes non adaptées à de grands volumes ;
  mesurer le goulot avant de généraliser une optimisation.

## 6. Tests et exécution

Utiliser les conventions et scripts actuels. Dans le mobile observé,
`__tests__/<sujet>.test.ts(x)`, Jest, React Native Testing Library et le
sélecteur de tests CI sont les références à vérifier.

```bash
npm ci
npm run lint
npx --no-install expo customize tsconfig.json
npx --no-install tsc --noEmit
npm run test:ci
```

- Exécuter uniquement dans une copie de travail autorisée ; vérifier
  l'effet des commandes de génération et ne pas modifier inutilement
  les fichiers non concernés.
- Tester les composants par interactions et résultats visibles, pas uniquement
  par snapshots. Associer chaque comportement modifié à une assertion utile.
- Vérifier les erreurs API, état vide, réseau hors ligne, relance et session
  expirée selon le parcours. Couvrir navigation et permissions pertinentes.
- Vérifier la sélection CI et ne pas laisser une suite nouvelle non exécutée.
- Pour toute modification touchant les imports, dépendances ou bundling,
  vérifier Metro avec les exports prévus par la CI, y compris les plateformes
  nécessaires au workflow OTA. Un export web requis par la CI ne transforme
  pas le web en cible produit autorisée.
- Pour un changement natif ou spécifique à une plateforme, demander les
  vérifications sur simulateur/émulateur et appareil concerné. Rapporter les
  plateformes non testées, sans prétendre qu'un test Jest remplace un build.
- Ne déclencher ni build distant consommant un quota, ni OTA, ni publication
  sur les stores sans autorisation.

## Definition of Done

Le parcours demandé est accessible, testable, cohérent avec le design
system, compatible avec les plateformes concernées et correctement relié
à l'API. Les déclarations sont utiles ; les tests et contrôles applicables
sont exécutés. Restituer les fichiers, usages, tests, résultats, limites,
impact natif/OTA et prochaine action.