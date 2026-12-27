---
name: studysen-devops
description: >-
  Préparer et maintenir l'environnement et l'intégration continue Studysen :
  Podman/Compose, images OCI, GitHub Actions, configurations, qualité,
  sécurité de la chaîne logicielle, secrets, observabilité et exploitation.
  Utiliser pour un changement d'infrastructure locale, CI/CD ou incident
  d'environnement ; ne pas provisionner ni déployer sans autorisation.
---

# DevOps et DevSecOps Studysen

Rendre le projet reproductible, testable et exploitable avec une infrastructure
minimaliste, ouverte et proportionnée au risque et aux moyens du club.

## 1. Diagnostiquer et cadrer

- Identifier le dépôt, l'environnement, le runtime, les versions, les fichiers
  de configuration, les workflows et la commande qui échoue.
- Lire `AGENTS.md`, README, CONTRIBUTING, manifestes, scripts CI et docs.
  Reproduire le problème avec une commande non destructive si possible.
- Distinguer développement, démonstration, test, preview et production :
  données, configuration, réseau, droits, secrets et coûts.
- Utiliser les outils retenus par le dépôt. Podman/Compose sont préférés
  pour la future API si validés ; ne pas imposer Kubernetes, un cloud ou
  un deuxième outil de conteneurisation sans besoin avéré.
- Ne pas modifier les configurations globales d'une machine, accéder à un
  cluster ou toucher à une infrastructure réelle sans autorisation.
- Ne pas introduire de service payant, déploiement public ou activité consommant
  un quota de build sans accord.

## 2. Environnements reproductibles

- Épingler les versions des outils et des dépendances ; utiliser les lockfiles
  existants. Éviter une installation globale implicite.
- Documenter les commandes réellement nécessaires, préconditions, ports,
  dépendances et méthodes d'arrêt et de nettoyage.
- Séparer la configuration non secrète des secrets injectés au runtime.
  Fournir des exemples sûrs sans mot de passe réel ni identifiant de production.
- Valider les variables au démarrage ; détecter les incohérences, en
  particulier les paramètres de démonstration en production.
- Pour Compose, limiter l'exposition des services. Favoriser le réseau
  interne et les volumes explicites ; ne pas publier PostgreSQL sur Internet.
- Prévoir readiness/health checks cohérents avec l'application. Distinguer
  process vivant, dépendance disponible et capacité à servir les requêtes.
- Protéger les volumes persistants : ne jamais proposer un nettoyage
  destructif par défaut. Expliquer effets et obtenir accord avant suppression.

Pour un projet Podman local, commencer par des commandes d'inspection
appropriées, si disponibles :

```bash
podman info
podman compose config
podman compose ps
```

Vérifier quel fournisseur Compose et quel socket sont utilisés avant de
modifier un service systemd. En rootless, distinguer la portée utilisateur
de root ; ne pas mélanger `systemctl --user` et `sudo systemctl`.
Ne pas modifier permissions ou sockets pour contourner une erreur sans
diagnostic et validation.

## 3. Images et chaîne logicielle

- Utiliser un Containerfile/Dockerfile minimal conforme à OCI.
  Séparer la compilation de l'image d'exécution lorsque pertinent.
- Choisir des images de base maintenues et épinglées ; justifier les mises à
  jour. Ne pas inventer de versions ou digests.
- Exécuter en utilisateur non-root si compatible ; limiter privilèges,
  capacités, surface réseau et écritures inutiles.
- Ne jamais placer un secret dans une couche, un argument de build, un cache
  partagé ou un artefact. Réduire le contexte avec les exclusions adaptées.
- Vérifier les dépendances, images et artefacts avec les outils de sécurité
  configurés. Confirmer les vulnérabilités avant de les annoncer.
- Construire depuis une source contrôlée ; conserver la provenance/empreinte
  si le workflow l'exige. Ne pas réécrire un artefact déjà publié.

## 4. GitHub Actions et CI/CD

- Examiner les workflows et protections existants avant d'ajouter des jobs.
  Réutiliser les commandes locales comme source de vérité.
- Prévoir validation PR : formatage, lint, compilation, tests et contrôles
  de sécurité/qualité adaptés au stack. Pour Go, vérifier aussi les contrôles
  de code inutilisé et vulnérabilités retenus ; pour mobile, préserver
  TypeScript, Jest et vérifications de bundle configurées.
- Épingler les actions tierces à des versions immuables vérifiées ; gérer
  les mises à jour dans des PR relues.
- Définir permissions au minimum par workflow et job ; séparer le job de
  validation en lecture du job de publication autorisé.
- Ne pas fournir de secret ou jeton privilégié à un workflow exécutant
  du code non fiable issu d'un fork. Éviter les interpolations de données
  non fiables dans du shell ; passer les valeurs via variables contrôlées
  et valider/quotter les entrées.
- Ne pas contourner les protections de branches, ignorer des erreurs
  obligatoires ou masquer un contrôle échoué par `continue-on-error`.
- Éviter les jobs redondants et caches non fiables. Valider que les filtres
  de chemins ne sautent pas de tests nécessaires.
- Pour une release, valider le commit exact destiné à la publication.
  Appliquer `studysen-release` ; ne pas dupliquer une automatisation
  de version existante sans justification.
- Ne pas modifier permissions du dépôt, secrets ou rulesets sans autorisation.

## 5. Exploitation et incidents

- Prévoir logs structurés, identifiant de corrélation, statut de démarrage,
  métriques utiles et alertes proportionnées ; ne pas journaliser de secrets
  ni de données personnelles inutiles.
- Documenter les erreurs connues, préconditions, commandes d'observation,
  actions de mitigation et personnes autorisées à intervenir.
- Tester les pannes de dépendance, redémarrage, configuration invalide
  et disponibilité des volumes en environnement isolé.
- Prévoir sauvegardes vérifiées et restauration testée avec
  `studysen-database` ; séparer rollback applicatif et migration de données.
- Ne pas pousser d'image publique, publier de release ni déployer sans
  autorisation. Préparer un runbook et un plan de retour arrière.

## Definition of Done

L'environnement est reproductible, les configurations et scripts ont un usage
réel, chaque contrôle bloquant est exécuté et les secrets sont isolés.
Fournir commandes, résultats, fichiers, limites, coût éventuel, signaux
de surveillance et procédure de rollback. Ne pas annoncer de CI verte
ou de déploiement accompli sans preuve.