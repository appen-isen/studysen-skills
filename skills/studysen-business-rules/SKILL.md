---
name: studysen-business-rules
description: >-
  Traduire les règles métier Studysen en contrats, états, permissions et
  critères d'acceptation : clubs, adhésions, profils, missions, validation
  des heures, publications intercampus et élections du BDE. Utiliser avant
  de concevoir, implémenter ou modifier une logique métier ; identifier
  les règles non confirmées sans inventer de décision institutionnelle.
---

# Règles métier Studysen

Les règles ci-dessous synthétisent le cadrage Studysen et AGENTS.md.
Les décisions ultérieures validées par le mainteneur priment. Ne pas
transformer une proposition de démonstration en règle officielle.

## 1. Délimiter le parcours

- Lire l'issue, `AGENTS.md`, le cadrage validé, les contrats et les tests.
- Identifier acteurs, ressource, périmètre (club, campus, promotion),
  état initial, événement, décision et résultat attendu.
- Classer chaque règle : validée, hypothèse de démonstration ou inconnue.
  En cas de conflit, demander clarification ou isoler la partie incertaine.
- Pour le MVP, privilégier le parcours associatif de bout en bout
  avant les fonctionnalités sociales et les élections. Utiliser exclusivement
  des données fictives, sans dépendance d'identité institutionnelle réelle.
- Décrire la règle sous forme d'invariant ou de critères Given/When/Then ;
  joindre les cas nominaux, limites, refus et concurrence pertinents.

## 2. Identité, gouvernance et permissions

- Une personne a une identité Studysen unique. Elle peut être membre de
  plusieurs clubs indépendamment.
- Distinguer étudiant, adhérent, responsable, vice-président, président,
  agent administratif habilité, et administrateur global APPEN.
- Le président APPEN est le seul administrateur global nominatif ; prévoir
  un transfert sécurisé et audité à son successeur. Ne pas utiliser de
  compte partagé pour administrer la plateforme.
- L'administrateur global décide de l'intégration officielle d'un nouveau
  club après vérification de sa demande. Tracer acceptation, refus et
  désactivation.
- Le président d'un club gère sa fiche, son équipe et ses adhérents dans
  son périmètre ; il n'est pas administrateur global.
- Les responsables et les délégations n'ont que les droits explicitement
  accordés, limités au périmètre et révocables.
- Le rôle global APPEN, le BDE et les rôles associatifs ne confèrent pas
  implicitement de droit d'approbation administrative ou électorale.
- Formaliser les permissions à partir des règles validées. Vérifier
  identité, opération, objet, périmètre et état côté serveur.

## 3. Adhésion et profils

- Distinguer candidature et adhésion. Une candidature porte sur un étudiant
  et un club déterminés ; empêcher les candidatures actives en double.
- Le club peut accepter, refuser ou demander des précisions ; l'étudiant
  peut retirer sa candidature en attente.
- Les états de la candidature sont distincts des états de l'adhésion
  (intégration, active, en pause ou terminée). Ne pas inventer une transition
  ou une règle de cumul non validée.
- Ne pas exclure automatiquement une personne uniquement en raison de
  son inactivité : prendre en compte alternance et examens.
- Le profil étudiant affiche pseudonyme unique, campus, promotion et clubs
  dont la visibilité est autorisée. Ne pas exposer candidatures en attente,
  heures individuelles, motifs de refus ou coordonnées privées.
- Le profil club affiche nom, logo, description, campus, activité,
  publications et équipe officielle selon les autorisations. Distinguer
  staff et adhérents ; répercuter les changements de rôle et les départs.

## 4. Missions, déclarations, validations et crédits

Parcours de démonstration de référence :

1. Attribuer une mission à un étudiant et à un club avec durée de référence.
2. L'étudiant réalise la mission et soumet sa déclaration d'heures.
3. Le président ou valideur délégué habilité prévalide.
4. L'administration habilitée approuve ou retourne la demande.
5. Le tableau de bord présente acquis, en attente et historique.

Invariants non négociables :

| Invariant | Conséquence |
| --- | --- |
| Une déclaration est liée à une mission, un étudiant et un club. | Pas de déclaration sans contexte métier vérifiable. |
| Une personne ne prévalide ni n'approuve ses propres heures. | Refus même pour un rôle privilégié. |
| Prévalidation != crédit officiel. | Le total acquis ne change pas. |
| Une approbation administrative crédite exactement une fois le volume approuvé. | Contrainte d'unicité et traitement transactionnel. |
| Les durées sont des entiers en minutes. | Refuser les volumes négatifs ou invalides. |
| Un refus ou retour a un motif. | Conserver le motif et l'historique. |
| Une correction d'heures approuvées est un ajustement traçable. | Pas de suppression silencieuse de crédit. |
| Le total est réconciliable avec le registre. | Prouver l'intégrité malgré les retries, échecs et accès simultanés. |

Exemple de cycle proposé : brouillon → soumise → prévalidée → approuvée,
avec états retournée, refusée et annulée. Les transitions exactes doivent
être confirmées ; ne pas créer de droits implicites ni autoriser toute
transition entre deux états connus.

Les quotas par promotion, plafonds, règles de cumul et d'arrondi,
transmission par lot, seuil et circuit de remplacement des valideurs sont
à confirmer. Ne pas hardcoder ces paramètres sur la base de suppositions.

## 5. Réseau social étudiant

Distinguer l'auteur effectif, l'identité affichée et l'audience :

| Publication | Autorisation attendue |
| --- | --- |
| Individuelle | L'étudiant publie en son nom. |
| Club | Responsable habilité du club ; auteur interne traçable. |
| Promotion | Étudiant dans sa promotion ; annonces officielles réservées aux habilités. |
| Intercampus | Audience explicite et vérifiée des campus concernés. |

- Les lectures, commentaires, réactions, modifications, suppressions,
  signalements, médias et liens directs suivent les règles de visibilité
  et d'autorisation validées.
- Un fil ne contient que les publications accessibles au lecteur.
- Ne pas confondre audience et identité de publication.
- Ne pas ouvrir les contenus sur Internet dans le MVP. Les règles précises
  de modération et de visibilité intercampus sont à confirmer.

## 6. Élections BDE

- Module optionnel par campus, activé par l'administrateur APPEN après
  demande et accord des interlocuteurs compétents.
- La gestion du scrutin revient aux organisateurs habilités, sans accès
  global implicite.
- Prévoir listes ou candidatures, programme, campagne, ouverture et fermeture
  du vote, éligibilité par campus et résultats selon les règles approuvées.
- Distinguer sondage ordinaire et élection officielle. Assurer vote unique
  même en concurrence, secret du bulletin, période et périmètre corrects,
  intégrité du résultat et impossibilité de modification arbitraire.
- Aucun rôle ne doit relier le bulletin secret à son électeur.
- Le scrutin, le quorum, les recours, l'autorité électorale et les contrôles
  indépendants restent à valider avant tout vote réel. Une démonstration
  fictive demande son propre périmètre validé.

## 7. Transformer en spécification testable

Pour un changement, produire :

- Une matrice acteur / action / ressource / condition / résultat.
- Les transitions autorisées et refusées, avec les acteurs concernés.
- Les contraintes de données, l'idempotence et l'audit requis.
- Des critères Given/When/Then sur les résultats observables, incluant
  permissions négatives, erreurs et conflits de concurrence.
- Les inconnues, hypothèses de démonstration, non-objectifs et décisions
  réservées au mainteneur.

Utiliser `studysen-security`, `studysen-architecture` et
`studysen-testing` pour les dimensions techniques correspondantes.
Ne pas inventer un contrat existant, une décision administrative, une
permission ou une preuve de test. Une règle incertaine est à clarifier
ou à isoler avant son implémentation ; elle n'est pas « Done ».