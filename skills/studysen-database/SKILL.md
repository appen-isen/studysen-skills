---
name: studysen-database
description: >-
  Concevoir et modifier la persistance Studysen : PostgreSQL, schéma,
  contraintes, index, migrations, requêtes paramétrées, transactions,
  concurrence, conservation, sauvegarde et restauration. Utiliser lorsqu'un
  changement touche la donnée persistée ou un invariant transactionnel.
  Ne jamais exécuter sur une base réelle sans autorisation.
---

# Base de données Studysen

Garantir l'intégrité, la confidentialité et la capacité de restaurer les
données. La base complète les règles métier ; elle ne remplace pas
l'autorisation côté application.

## 1. Comprendre les données et les frontières

- Lire `AGENTS.md`, les règles métier, les ADR, les migrations existantes,
  le schéma, les requêtes et la configuration du dépôt.
- Identifier type de donnée, propriétaire, relations, visibilité, rétention,
  volume et parcours réellement concernés. Marquer les hypothèses.
- La future API prévoit PostgreSQL et éventuellement pgx/sqlc si validés.
  Vérifier le moteur, les versions et l'outillage réellement retenus ;
  ne pas forcer une réécriture du stockage historique.
- Utiliser des données fictives en développement et en test. Ne pas
  matérialiser un dump contenant des données étudiantes réelles.
- Ne jamais créer, modifier, migrer ni supprimer une base réelle ou
  changer ses droits sans autorisation explicite et plan de retour.

## 2. Schéma et intégrité

- Définir clés primaires, clés étrangères, nullabilité, contraintes
  d'unicité et domaines de valeurs à partir des règles approuvées.
- Distinguer identité, adhésion, candidature, staff, mission, déclaration,
  décision, crédit et ajustement. Ne pas fusionner des états métier différents.
- Modéliser l'appartenance multiclub et les rôles propres à chaque relation.
  Ne pas déduire le périmètre d'accès à partir d'un rôle global.
- Empêcher les doublons de candidatures actives et les crédits multiples
  selon les états et clés métier validés. Choisir la contrainte adaptée
  au cycle de vie, pas une unicité absolue qui empêcherait un parcours légitime.
- Représenter les durées en minutes entières avec limites validées.
  Ne pas inventer de quota ou de règle d'arrondi ; refuser les valeurs invalides.
- Conserver les instants en UTC et traiter les échéances locales explicitement
  avec le fuseau du campus dans le domaine.
- Justifier tout choix de suppression en cascade ou archivage. Ne jamais
  effacer en cascade un registre d'heures ou d'audit sans règle de conservation.
- Pour une donnée dérivée, définir la donnée de référence et prouver que le
  résultat est réconciliable. Éviter les copies incohérentes en plusieurs tables.

## 3. Requêtes et isolation

- Paramétrer les requêtes. Autoriser les noms de colonnes/filtres et tris
  dynamiques via une liste explicite ; ne pas concaténer une entrée libre.
- Charger uniquement les colonnes utiles. Appliquer le périmètre et les
  règles de visibilité aux objets, listes, recherches et exports.
- Vérifier chaque relation entre étudiant, club, campus et ressource ;
  une clé étrangère n'est pas une preuve d'autorisation.
- Appliquer des comptes DB à privilèges minimaux. Distinguer au besoin le
  rôle de migration du rôle applicatif ; ne pas utiliser superuser par facilité.
- Définir pagination stable et bornée. Éviter les scans répétés et les requêtes
  N+1 sur un parcours mesuré.
- Justifier les index par les filtres, jointures, tris ou contraintes utilisés.
  Examiner les plans en environnement de test représentatif avant d'ajouter
  des index spéculatifs.

## 4. Écritures atomiques et concurrence

- Identifier les écritures qui doivent réussir ou échouer ensemble.
  Encapsuler le changement d'état et le crédit ou ajustement associé dans
  la même transaction lorsque leur cohérence l'exige.
- Garantir l'idempotence avec une identité d'opération ou une clé métier
  et une contrainte persistante ; ne pas utiliser un simple check puis insert.
- Choisir stratégie de verrouillage, mise à jour conditionnelle ou niveau
  d'isolation selon l'invariant. Documenter les conflits observés plutôt
  que verrouiller toutes les tables.
- Gérer les erreurs DB, violations d'unicité, délais et conflits ;
  borner les retries aux erreurs transitoires appropriées.
- Ne jamais ignorer une erreur de commit. Ne pas réessayer automatiquement
  une opération à résultat inconnu sans mécanisme de réconciliation/idempotence.
- Tester explicitement avec des connexions concurrentes et vérifications
  persistées dans PostgreSQL isolé. Un mock ne prouve pas l'atomicité.
- Pour une approbation concurrente, vérifier une seule création de crédit,
  un état final cohérent, un total réconciliable et des erreurs métier définies.
- Les corrections d'heures approuvées doivent être des ajustements tracés,
  jamais des suppressions silencieuses.

## 5. Migrations

- Réutiliser le migrateur et la convention de nommage du dépôt. Ne pas
  modifier rétroactivement une migration déjà publiée.
- Évaluer impact, verrous, durée, taille de données et compatibilité entre
  versions de l'API. Pour un changement risqué, séparer expansion, backfill
  vérifié, adoption du nouveau contrat puis suppression autorisée.
- Définir les préconditions, validations avant/après, sauvegarde nécessaire,
  plan de rollback ou restauration et limites.
- Pour un backfill, prévoir une exécution reproductible, bornée et un moyen
  de reprendre sans double écriture ; tester les données anciennes.
- Exécuter les migrations sur base de test : création à neuf et upgrade
  depuis un schéma précédent représentatif. Vérifier les contraintes et
  données, pas seulement le code de sortie.
- Ne pas présenter une migration destructive comme réversible sans
  restauration testée. Ne jamais relâcher une contrainte pour masquer un bug.

## 6. Confidentialité et exploitation

- Restreindre données, logs, exports et sauvegardes. Éviter les secrets,
  données personnelles inutiles et identifiants institutionnels.
- Pour les élections, interdire les relations, données d'audit ou exports
  permettant de relier un bulletin secret à son électeur. Ne pas annoncer
  de garantie électorale sans conception et validation dédiées.
- Utiliser des secrets d'environnement, suffisamment restreints ; ne pas
  insérer de mot de passe réel dans SQL ou dans la configuration publique.
- Prévoir sauvegardes, chiffrement et rétention selon les décisions approuvées.
  Tester une restauration sur environnement isolé et mesurer son résultat.
  Ne pas inventer de RPO/RTO : les faire confirmer puis vérifier.
- Identifier les signaux utiles : connexions, latence, conflits, erreurs
  transactionnelles et échecs de migration, sans exposer de données privées.

## Definition of Done

Fournir le changement de schéma/contrat, les invariants et contraintes,
les requêtes réellement utilisées, le plan de migration et de restauration,
les tests PostgreSQL réalisés et leurs résultats. Signaler les contrôles
non exécutés, les risques résiduels et tout besoin de validation.