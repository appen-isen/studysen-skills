---
name: studysen-design-system
description: >-
  Concevoir, implémenter et vérifier le design system mobile Studysen :
  design tokens, thèmes clair/sombre et accentuation, typographie, composants
  React Native, NativeWind, accessibilité et cohérence visuelle iOS/Android.
  Utiliser pour un écran, une primitive UI, une refonte ciblée, une revue
  visuelle ou une modification de thème dans le dépôt mobile, pas dans l'API.
---

# Design system Studysen

Construire une interface mobile originale, cohérente, minimaliste, accessible
et maintenable. Réutiliser les composants et la charte du projet plutôt que
créer un deuxième design system ou recopier une interface propriétaire.

## 1. Périmètre des dépôts

- Le produit mobile iOS/Android est développé dans le dépôt
  `appen-isen/studysen` (Expo, React Native, TypeScript).
- L'API de vie étudiante est un dépôt public distinct nommé
  `appen-isen/vie-etu-api`. Ce skill ne doit pas y créer de composants UI, de thème,
  de tokens ni de dépendance frontend.
- Le dépôt de distribution des skills est `appen-isen/studysen-skills`.
  Ne jamais y copier du code, des secrets, des schémas internes, des contrats
  non publics ou d'autres informations confidentielles de l'API.
- Vérifier le dépôt courant, sa branche, les instructions et le périmètre
  autorisé. Si seul le dépôt backend est accessible, produire une spécification
  ou demander l'accès mobile approprié ; ne pas créer un frontend improvisé.
- Ne pas modifier le contrat API, les permissions ou les règles métier pour
  faciliter une maquette. Utiliser uniquement des fixtures synthétiques et
  un contrat autorisé pour les travaux UI.

## 2. Source de vérité et audit préalable

Lire les instructions locales, le README, CONTRIBUTING, l'issue et les
éléments réellement présents dans le dépôt mobile. Les chemins ci-dessous
sont observés dans la branche principale, à vérifier sur la branche de travail :

| Élément | Responsabilité |
| --- | --- |
| `constants/tokens.ts` | Source typée unique : couleurs, accents, échelles et contraintes. |
| `global.css` | Miroir CSS pour NativeWind ; maintenir la parité avec les tokens. |
| `tailwind.config.js` | Exposition des tokens, classes sémantiques et typographie. |
| `providers/ThemeProvider.tsx` | Thème résolu, choix utilisateur, accent, synchronisation des consommateurs. |
| `lib/theme.ts` | Thèmes de la navigation et des primitives React Native Reusables. |
| `constants/Colors.ts`, `hooks/useColors.ts` | Compatibilité des anciens consommateurs ; ne pas propager les aliases. |
| `components/ui/` | Primitives UI réutilisables : Button, Text, Input, Badge, etc. |
| `docs/design-system/` | Documentation et décisions de design. |
| `__tests__/tokens.test.ts`, `__tests__/themeConsumers.test.ts` | Contrastes, échelles, parité, consommateurs et compatibilité. |

- Inspecter des écrans et composants similaires avant d'écrire. Vérifier
  l'API réelle, les variantes, les styles, les tests et les consommateurs.
- Préférer les tokens, tests et code actuels à un exemple obsolète du README.
  Signaler les contradictions sans changer la charte visuelle arbitrairement.
- Ne pas ajouter de bibliothèque de composants ou d'icônes si celle retenue
  couvre le besoin. Réutiliser le jeu d'icônes existant.
- Le design system est déjà présent : le faire évoluer progressivement,
  sans réinitialiser l'ensemble ni créer une nouvelle source de vérité.

## 3. Fondations visuelles

### Couleurs et thèmes

- Séparer couleurs primitives (valeurs brutes) et rôles sémantiques.
  Utiliser `background`, `foreground`, `surface`, `card`, `primary`,
  `primaryForeground`, `mutedForeground`, `border`, `input`, `ring`,
  `destructive`, `error`, `success`, `warning` et autres rôles existants.
- Ne pas introduire de valeur hex/RGB littérale dans un écran ou une primitive.
  Une couleur sémantique exprime son usage, et non son apparence.
- Respecter les palettes claire et sombre et la préférence système.
  Dans le dépôt observé, les couleurs de fond de référence sont définies
  dans les tokens, et non un choix figé dans chaque écran.
- Préserver les paires fond/premier plan, notamment `primaryForeground`
  sur `primary` et `destructiveForeground` sur `destructive`.
  Ne pas supposer que le texte blanc convient dans tous les thèmes.
- Respecter l'accentuation dynamique du produit : `primary`,
  `primaryForeground` et `ring` sont adaptés par la palette active.
  Ne pas remplacer un rôle sémantique par `brand` ; la couleur de marque
  est réservée aux usages graphiques autorisés, notamment le logo.
- Pour le nouveau code en styles natifs, préférer `useTheme()` du
  fournisseur unique lorsqu'il est disponible ; pour NativeWind, utiliser
  les classes sémantiques. Conserver les anciens consommateurs compatibles.
- Une modification de palette implique de vérifier `global.css`,
  Tailwind, navigation, widgets et consommateurs réels, ainsi que les tests
  de parité. Ne pas modifier seule une valeur CSS.

### Typographie et échelles

- Réutiliser `typography.variants` et le composant `Text`. Le projet
  observé utilise Mona Sans avec une échelle partagée et des variantes
  sémantiques (caption, body, label, title, heading, etc.).
- Composer une hiérarchie lisible avec peu de niveaux typographiques ;
  utiliser graisse, ton et espacement pour les distinctions secondaires.
- Respecter les licences des polices et assets. Ne pas modifier un fichier
  de police ni introduire un autre système de fontes sans raison approuvée.
- Utiliser les échelles `spacing`, `radius`, `dimensions`, `elevation`,
  `duration` et `zIndex`. Préférer une séparation par bordure fine et
  espacements plutôt que des ombres décoratives systématiques.
- Préserver une cohérence de boutons, avatars, cartes, lignes et modales
  avec les composants existants. Ne pas fixer des hauteurs qui coupent
  le texte lors du changement de taille système.

## 4. Concevoir les composants et écrans

1. Identifier le parcours, la tâche utilisateur, la hiérarchie d'information
   et les contraintes mobiles. Définir les non-objectifs.
2. Inventorier les composants réutilisables. Composer l'écran avec eux
   avant d'en créer de nouveaux : Button, Text, Avatar, Input, Separator,
   Tabs, Dialog, Skeleton et autres primitives effectivement disponibles.
3. Définir variantes, tailles et états d'interaction uniquement quand ils
   répondent à un usage réel. Utiliser les patterns du dépôt (NativeWind,
   `cva`, `cn`, types de props et contexte de texte) si applicables.
4. Si un composant manque, vérifier qu'un ajout partagé est nécessaire.
   Commencer par une API minimale, typer les props, documenter son usage
   et le monter dans un écran autorisé.
5. Pour chaque changement partagé, identifier les écrans consommateurs,
   la compatibilité des props, les thèmes et l'impact sur la navigation
   ou les widgets. Modifier uniquement le périmètre justifié.
6. Prévoir chargement, vide, réussite, erreur, refus de permission,
   hors ligne, actions indisponibles, erreur de validation et réessai.
   Ne pas maquiller un échec en réussite ou simuler une action indisponible.
7. Si une maquette Figma ou un asset officiel est fourni, l'interpréter
   selon les tokens et composants ; signaler les écarts et demander
   validation avant de modifier la direction artistique.

## 5. Accessibilité et cohérence native

- Utiliser les seuils déjà définis dans `accessibility` et `dimensions`,
  notamment contraste texte courant 4,5:1, texte large et éléments
  interactifs 3:1 lorsque applicable, et cibles tactiles 44 pt iOS/48 dp
  Android selon les tokens du projet.
- Vérifier le contraste des paires effectivement rendues, dans les deux
  thèmes et avec l'accentuation. Les tests de tokens seuls ne couvrent pas
  les overrides, états actifs, désactivés et variantes de composants.
- Donner aux interactions un rôle, un libellé et un état accessibles ;
  associer les erreurs aux champs et prévoir focus, navigation clavier ou
  lecteur d'écran lorsque pertinent. Ne pas utiliser uniquement la couleur
  pour indiquer une réussite, un refus ou une erreur.
- Respecter Dynamic Type, font scaling, textes longs, langues pertinentes,
  safe areas, orientation autorisée et clavier. Prévoir le défilement sans
  bloquer les actions principales.
- Respecter les gestes, comportements natifs, réduction de mouvement et
  conventions iOS/Android ; gérer les différences de platform sans
  dupliquer le design system.
- Utiliser les thèmes système des widgets natifs lorsqu'ils sont prévus
  et conserver la cohérence des widgets qui consomment les tokens.
- Ne pas considérer une capture visuelle ou un test Jest comme une
  certification d'accessibilité.

## 6. Qualité, documentation et tests

- Toute déclaration de composant, variante, style, token ou type ajoutée
  doit avoir un usage réel et être vérifiée. Ne pas conserver une nouvelle
  variante simplement parce qu'elle pourrait être utile plus tard.
- Ne pas dupliquer une primitive existante, exporter un composant jamais
  monté ni contourner les règles de lint. Vérifier les usages indirects
  avant de retirer une ancienne API.
- En cas de migration de style, modifier les écrans ciblés et les tests,
  sans reformater ou redessiner toute l'application.
- Documenter les nouveaux tokens et variantes dans les docs de design
  pertinentes, avec exemple d'usage et non-usages.
- Pour un token modifié, tester la parité CSS/TypeScript, l'exposition Tailwind,
  les deux thèmes, accents et consommateurs.
- Pour un composant, tester les interactions et états visibles, les props
  et variantes modifiées, les refus et les comportements accessibles.
- Pour un écran, comparer à la spécification sur iOS et Android, thème
  clair/sombre, accents, tailles d'écran, texte agrandi et états asynchrones.
  Si l'environnement le permet, enregistrer des captures synthétiques avant
  et après, les comparer à taille réelle et corriger les défauts.
- Exécuter les scripts actuels : tests ciblés des tokens et consommateurs,
  lint, TypeScript et suite Jest pertinente. Utiliser la sélection CI et
  le bundle Metro lorsque les changements de styles ou dépendances l'exigent.
- Documenter les tests non réalisés, notamment appareils natifs indisponibles.
  Ne pas inventer de résultat visuel ni déclencher de build distant sans accord.

## Definition of Done

Le changement existe sur un parcours mobile réel, utilise les tokens et
primitives cohérents, préserve les consommateurs, satisfait les états et
contraintes d'accessibilité, et reste testable. Restituer les changements,
tokens/composants utilisés, décisions visuelles, tests et preuves réellement
obtenues, limites et prochaine action. Aucun changement dans le dépôt API
ou l'infrastructure ne doit être effectué pour ce seul travail.