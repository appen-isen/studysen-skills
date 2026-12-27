---
name: studysen-release
description: >-
  Préparer et vérifier les releases Studysen : GitHub Releases, tags SemVer,
  CI, changelog, distribution des Agent Skills, API, EAS Build et EAS Update,
  App Store et Google Play. Utiliser avant une publication ou pour analyser
  une release bloquée ; ne jamais publier ni déclencher de build payant
  ou production sans autorisation applicable.
---

# Release Studysen

Publier une version reproductible, identifiée et validée sans confondre
artefact construit, release GitHub, soumission store et disponibilité réelle.

## 1. Identifier le produit et le workflow

- Identifier le dépôt exact : mobile `appen-isen/studysen`, kit
  `appen-isen/studysen-skills`, API de vie étudiante `appen-isen/vie-etu-api`
  ou composant autorisé. Respecter les versions, workflows et permissions
  propres à chaque dépôt. Le dépôt API est public ; ne jamais publier
  de secret, de donnée personnelle ni de contrat non destiné au public.
- Lire README, CONTRIBUTING, documentation des releases, manifestes,
  changelog, tags, configurations CI et workflows de publication existants.
- Vérifier les versions réellement publiées, la branche cible, le commit,
  les checks requis et les autorisations. Ne pas inventer le prochain numéro,
  forcer un tag ni réécrire une release existante.
- Distinguer préversion et release stable ; appliquer SemVer aux versions
  compatibles/incompatibles selon la politique du dépôt.
- Préparer la liste des changements et vérifier les tests concernant le
  commit qui sera distribué. Les déclarations de réussite doivent être
  étayées par des logs/états réellement observés.
- Ne pas ajouter d'automatisation redondante à côté du mécanisme existant.

## 2. Publication des Agent Skills

Pour `appen-isen/studysen-skills`, privilégier le standard Agent Skills et
le CLI `skills`; une publication npm n'est pas nécessaire pour installer
depuis un dépôt GitHub public.

- Vérifier les fichiers `skills/<nom>/SKILL.md`, métadonnées YAML,
  nom unique, références valides et scripts utiles/testés.
- Vérifier découverte, installation isolée et sélection d'un skill. Exécuter
  les évaluations comportementales bloquantes, tracer les résultats.
- Vérifier la compatibilité du README avec le CLI réellement utilisé ;
  distinguer chemin d'installation projet et global, agent ciblé et versions.
- Si le dépôt adopte les tags `vX.Y.Z`, respecter ce format. La convention
  du mobile ne s'applique pas au dépôt des skills.
- Si un workflow de release existe, vérifier les gates sur le commit tagué,
  validité du tag, appartenance à la branche autorisée, permissions de
  publication minimales et comportement idempotent.
- Préparer les notes de version et la preuve de découverte depuis le tag.
  Ne publier le tag ou la release qu'avec autorisation.

Commandes de vérification à adapter à la version épinglée du CLI :

```bash
npx skills add . --list
npx skills add appen-isen/studysen-skills --list
```

Pour une version réellement publiée, tester son tag avec le format
`appen-isen/studysen-skills@<tag>` supporté par le CLI. Ne pas annoncer
une release si le tag n'existe pas. Tester dans un répertoire temporaire,
jamais en écrasant les skills de travail d'un contributeur.

## 3. Release de l'API

- Identifier stratégie de version du contrat et compatibilité des clients.
  Signaler les changements incompatibles avant publication ; préparer
  migration ou fenêtre de compatibilité.
- Vérifier compilation, tests unitaires, intégration PostgreSQL, concurrence,
  sécurité, analyse statique et artefacts du commit à distribuer.
- Vérifier les migrations et la restauration avec `studysen-database` ;
  distinguer retour applicatif et restauration de données.
- Préparer image immuable, health checks, vérifications après déploiement,
  métriques, seuils confirmés et plan de rollback.
- Ne pas déployer sur infrastructure réelle ou exposer publiquement le
  MVP de démonstration sans autorisation et validation requises.

## 4. Release mobile Studysen

Le dépôt mobile observé utilise Release Please et EAS.
Revérifier `docs/RELEASES.md`, `app.json`, `eas.json`, les workflows
`.github/workflows/` et `.eas/workflows/` avant toute opération.

### Versions et branches

- Respecter le flux documenté : `dev` pour l'intégration, `main` pour
  la production ; les hotfixes suivent le flux dédié. Ne jamais pousser
  directement sur les branches protégées.
- Utiliser les Conventional Commits documentés. Ne pas modifier à la main
  les fichiers de version gérés par Release Please, ni créer de tag mobile
  si la publication automatique doit le faire.
- Le mobile observé utilise des tags natifs sans préfixe `v` (`X.Y.Z`)
  et des tags OTA distincts. Vérifier que cette convention est toujours
  valide. Ne pas copier le format du dépôt des skills.
- Préserver la cohérence entre changelog, version visible, lockfile et
  configuration Expo. EAS gère les numéros de build quand configuré en
  source distante avec auto-incrément ; ne pas les écraser manuellement.
- Vérifier les nouveautés in-app si le mécanisme de release notes existe.

### OTA ou build natif

- Examiner le runtime effectif et l'empreinte native selon la politique
  `runtimeVersion` du dépôt ; vérifier séparément iOS et Android.
- Une mise à jour JavaScript ne signifie pas automatiquement OTA compatible :
  comparer les empreintes des builds ciblés et les canaux/configurations.
- Si l'empreinte native change (SDK, module natif, plugin ou config native),
  préparer un build natif compatible et la soumission prévue.
- Ne pas se fonder uniquement sur le type `feat:` ou `fix:` pour décider
  de la méthode de distribution.
- Ne pas déclencher une OTA pour tester un changement natif ; ne pas imposer
  un build distant inutile lorsque le workflow sait déjà réutiliser un build.

### Validation et soumission

- Exécuter lint, TypeScript, tests Jest, vérifications Metro/export et
  autres contrôles applicables sur le commit de release.
- Vérifier les parcours critiques sur les plateformes concernées :
  lancement, session, navigation, réseau, permissions et fonctionnalités
  modifiées. Documenter les appareils/OS/non-tests.
- Vérifier les identifiants d'application, signatures, profils EAS,
  environnements et canaux à partir des configs ; ne jamais consulter
  ni exposer une clé réelle inutilement.
- Vérifier la préparation des métadonnées, captures, notes, déclarations
  de données et exigences des stores selon leurs règles en vigueur.
  Ne pas inventer une validation Apple/Google.
- Distinguer build réussi, soumis, TestFlight, brouillon Google Play,
  revue acceptée et version réellement disponible. Un brouillon n'est
  pas une publication publique.
- Ne pas lancer EAS Build, EAS Update, soumission aux stores ni publication
  réelle sans autorisation applicable ; indiquer quota/coût potentiel.

## 5. Rollback et exploitation

- Définir la version précédente connue stable et les artefacts correspondants.
- Pour les skills : conserver les tags historiques ; permettre de réinstaller
  une version connue. Corriger via un nouveau tag plutôt que déplacer le tag.
- Pour l'API : vérifier compatibilité des migrations avec le retour de code ;
  tester la procédure de restauration si nécessaire.
- Pour le mobile : vérifier la compatibilité runtime/canal et le mécanisme
  OTA autorisé. Une app native déjà installée ne peut pas être remplacée
  instantanément par simple rollback Git ; préparer une version corrective
  si nécessaire.
- Décrire les indicateurs post-release, seuils validés et procédure de
  pause/mitigation. Ne pas inventer de statut observé.

## Definition of Done

Produire le rapport de préparation : produit, version, commit/tag, changements,
checks réellement exécutés et résultats, artefacts, état distinct de chaque
plateforme, risques, plan de rollback et action humaine requise.
Une release incomplète ou une preuve manquante reste bloquée.