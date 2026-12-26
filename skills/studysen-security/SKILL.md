---
name: studysen-security
description: >-
  Sécuriser Studysen par conception et en revue : authentification, autorisation
  par ressource, isolation interclubs et intercampus, données personnelles,
  secrets, audit, dépendances, abus et élections. Utiliser pour toute évolution
  touchant une frontière de confiance, un rôle, une session ou un flux sensible.
  Limiter les vérifications à des environnements autorisés et isolés.
---

# Sécurité Studysen

Appliquer la défense en profondeur, le moindre privilège et le refus par défaut.
Ne pas prétendre qu'un framework, un chiffrement ou une CI verte garantit
à lui seul la sécurité.

## 1. Identifier les risques

- Lire `AGENTS.md`, les règles métier, les contrats, les ADR, les mécanismes
  d'authentification existants et l'analyse des menaces.
- Identifier acteurs, données, opérations sensibles, points d'entrée,
  frontières de confiance et propriétaires des données.
- Distinguer données publiques autorisées, données métier restreintes,
  données personnelles et secrets. Documenter finalité et visibilité.
- Pour un changement sensible, produire une analyse des menaces minimale :
  actif, menace, scénario d'abus, impact, mesure et test d'acceptation.
  Prioriser les risques concrets plutôt qu'une checklist générique.
- Vérifier les décisions institutionnelles ; ne pas considérer une
  autorisation technique comme un accord de la DSI.
- Tester uniquement dans un environnement autorisé avec données fictives.
  Ne pas sonder de services réels, contourner de comptes ni collecter
  d'informations d'étudiants pour des tests.

## 2. Identité et sessions

- Garder l'authentification indépendante de WebAurion ; ne jamais demander,
  transmettre, collecter, stocker ni journaliser d'identifiants institutionnels
  ISEN/Microsoft via Studysen.
- Une authentification déléguée OIDC Authorization Code avec PKCE n'est
  envisageable qu'avec un fournisseur et une autorisation institutionnelle
  confirmés. Ne pas inventer un fournisseur, une configuration ou un accord.
- Utiliser les mécanismes de session retenus et vérifier identité,
  expiration, révocation, rotation et la protection des comptes privilégiés.
- Ne jamais stocker de jetons, secrets ou données d'authentification dans
  des logs, URLs ou artefacts publics. Utiliser le stockage approprié au client.
- Si le contexte utilise des cookies web, vérifier Secure, HttpOnly,
  SameSite et les mesures CSRF adaptées. Ne pas imposer cette stratégie
  au client mobile si elle n'est pas pertinente.
- Isoler strictement le mode démonstration. Interdire son activation en
  production, y compris par erreur de configuration. Ne laisser aucun
  compte privilégié par défaut permanent.

## 3. Autorisation : contrôles bloquants

Évaluer chaque action avec l'identité authentifiée, la ressource effectivement
chargée, sa relation au club ou campus, la permission et l'état métier.

- Ne jamais faire confiance à un rôle, un campus, un identifiant ou une
  propriété fournis par le client pour accorder un accès.
- Vérifier l'autorisation sur chaque lecture, écriture, liste, export,
  fichier, commentaire, média et changement d'état, y compris les liens directs.
- Ne pas déduire les droits dans un club à partir des droits dans un autre.
- Respecter les rôles métier et la gouvernance validée. Le rôle d'administrateur
  global APPEN n'accorde pas les droits de validation des heures ni l'accès
  au lien entre un bulletin secret et son électeur.
- Limiter les délégations au périmètre explicite, les rendre révocables et
  auditer leur utilisation. Exiger une gestion traçable des changements de rôle.
- Refuser l'auto-validation des heures, même pour un compte privilégié.
- Vérifier les permissions de l'auteur ET l'audience d'une publication.
  Contrôler aussi les résultats de listes, jointures, exports et recherches.
- Prévoir les effets d'une révocation ou d'un départ de club sur les permissions,
  y compris des permissions conservées en cache ou des sessions actives.

## 4. Données et protections techniques

- Collecter uniquement les données nécessaires. Respecter les règles de
  visibilité, rétention et suppression validées. Signaler les décisions
  restant soumises aux responsables compétents.
- Exclure notes académiques, absences, données médicales, cookies WebAurion et
  données étudiantes réelles du MVP. Ne pas exposer candidatures privées,
  heures individuelles, motifs de refus ou coordonnées privées.
- Valider les entrées, borner pagination, requêtes et fichiers. Pour les médias,
  contrôler type, taille et accès au téléchargement selon l'environnement.
- Protéger les opérations sensibles contre les abus (limitation de débit
  proportionnée, contrôle de taille, validation). Ne pas inventer de seuil.
- Utiliser des requêtes SQL paramétrées. Restreindre les origines CORS lorsque
  le contexte le nécessite ; chiffrer les échanges réseau.
- Consigner les actions sensibles avec acteur, action, ressource, date et
  résultat ; limiter l'accès à l'audit et exclure les données sensibles
  inutiles. Ne pas rendre les informations d'audit visibles à tous.
- Isoler secrets, données et configurations par environnement. Utiliser des
  fichiers d'exemple sans secret. Ne jamais ajouter de secret réel au dépôt.
- Réutiliser les contrôles de dépendances, de vulnérabilités et de secrets
  configurés dans le dépôt. Épingler les versions et vérifier les alertes
  avec une source fiable ; ne pas annoncer de CVE non confirmée.
- Appliquer les permissions minimales aussi aux workflows CI et identités
  de déploiement. Ne pas donner de secret à un job exécutant du code non fiable.

## 5. Élections et opérations sensibles

- Le module d'élection officiel est facultatif, activé par campus après
  autorisation. Ne pas déployer un scrutin réel sans règles validées et revue.
- Vérifier l'éligibilité, les fenêtres de vote, l'unicité transactionnelle,
  le secret et l'intégrité des résultats.
- Ne permettre à aucun rôle, même global, de relier un bulletin secret
  à son électeur. Éviter cette liaison dans les journaux, exports et backups.
- Ne pas prétendre qu'une implémentation est un système électoral homologué.
  Décrire les exigences qui ne peuvent pas encore être vérifiées.
- Pour les heures, protéger transitions, idempotence, concurrence, traçabilité
  et conservation de l'historique.

## 6. Test et restitution

Utiliser `studysen-testing` pour vérifier au minimum les scénarios d'abus
pertinents :

- Non authentifié, identité expirée ou révocation.
- Objet d'un autre club ou campus, accès direct, liste ou export.
- Tentative d'élévation de privilège, délégation expirée ou rôle modifié.
- Auto-validation, double approbation concurrente et transition interdite.
- Filtrage d'audience insuffisant, données privées ou jetons dans les logs.
- Activation accidentelle du mode démo en production.

Fournir pour chaque risque : preuve ou hypothèse, impact, mesure,
test exécuté ou à exécuter, résultat et risque résiduel. Distinguer défaut
confirmé et point non vérifié. Escalader au mainteneur les décisions ou risques
bloquants ; ne jamais présenter une analyse partielle comme une certification.
Pour une vulnérabilité réelle, privilégier la divulgation privée au mainteneur.