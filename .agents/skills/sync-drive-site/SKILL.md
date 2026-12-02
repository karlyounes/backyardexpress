---
name: sync-drive-site
description: >-
  Synchronise les informations du site Backyard Express (`src/data/site.ts`) à
  partir du dossier Google Drive du projet (`BackYard`). À utiliser chaque fois
  que l'utilisateur demande de mettre à jour, synchroniser ou rafraîchir le
  contenu du site depuis le Drive.
---

# Synchronisation Google Drive → Site Backyard Express

Cette procédure permet de mettre à jour [src/data/site.ts](../../src/data/site.ts)
en extrayant uniquement les informations confirmées et publiques du dossier
Google Drive **BackYard**.

## 1. Dossiers et fichiers sources sur Google Drive

Dossier racine : **BackYard** (`1QGS8GyS58zoD6mewzCo_hAIW0y1iisPQ`)

| Pôle / Dossier | Folder ID | Fichiers clés à consulter |
| --- | --- | --- |
| **Pôles / Site web** | `1YHa15XFyYiygUfFOp6gmNVMl9uYIMZKy` | `Contenu Site Backyard` (`1xAt16-UDBDyXlcNUSzpCuQdoKA0RD_jPPxLBPtTmHY4`) |
| **Pôles / Event/Orga** | `1kFWbGpNqn2Yq-Io4cF0CMyO91n1Da4Uf` | `Reunion_Bussigny_Backyard_Express_2027_.pptx` (`1HJoBPQww8GnJbXaOh3_c9kUZf4iGkZeS`), `Pocama Backyard Express Version 1.pdf` (`18ZDR1mQaWt6Xk4KabsovcEnHKN1o5a8L`), `Statuts et procès-verbal...` (`1F4a5b7J_LHOKgXcJXvIuaZ6fYuugwbG_9-0AfjyoBpw`) |
| **Pôles / Animation** | `1l2iES6y2ABCdtrYIKJqY0WOdGW2_Cfle` | `ANIMATION SUM-UP` (`1QGzrXDOxQzi3IMTJC9JnRdQ86GlPRWt5Nw4xNxUDMA8`) |
| **Pôles / Sponsoring** | `1_dJLwbytc1ThE4drqxh5QyFcD3yzbvek` | `Liste sponsors` (`1VhCsNomMmL-vwkV3kemTTBH-keafvJH_Pa8rzhTN_oU`), `Info Sponsoring` (`14gl8srFfCXTsyq8tUTHlk38Yk5_OxUsZU3fScIRcw3U`) |
| **Pôles / Communication** | `1zhlm7rqCQS53lWH3aOgCaL5Hc2NjynBT` | Dossier `Instagram` (`1yjC5Xoid9gOqajw1TbYrVpfoY2amjVVi`), `Charte_Graphique` (`1C4f8B4sJCNXAGjzj7NbgaPSXG656avRJ`) |
| **Général** | `10pjM3iL9MBrk6CrGKq5v2Di54W3I-8al` | `PV_reunions_mercredi.docx` (`1Q1IB59zYFQfHK58JNodXkLaQdabOYYSz`), `Comite_Backyard_2027.pptx` (`1J5b8Wsc8Kf1upFT4Hhjy9lpiwuH-N8X8`) |

## 2. Règles importantes

- **Confidentialité** : Ne JAMAIS lire le document `Mots de passes`, et ne JAMAIS publier sur le site d'adresses personnelles, numéros de téléphone personnels ou dates de naissance issus des documents administratifs (ex. POCAMA).
- **Quotas Drive** : Exécuter les commandes `gdrive readonly` séquentiellement (éviter de lancer plusieurs appels Drive en parallèle) et réessayer si une erreur 403 `RATE_LIMIT_EXCEEDED` survient.
- **Vérifier les nouveaux fichiers** : Avant d'exporter, lister brièvement `Site web`, `Event/Orga`, `Animation`, `Sponsoring` et `Communication` pour repérer d'éventuels nouveaux documents plus récents (par ex. nouveau POCAMA, nouvelle présentation, programme définitif, règlement PDF, logos de sponsors confirmés).
- **Conserver `null` pour ce qui n'est pas encore confirmé** : Les champs laissés à `null` affichent automatiquement « À définir » sur le site.

## 3. Correspondance vers `src/data/site.ts`

- `infos` (`lieu`, `date`, `horaires`, `distance`, `conditions`, `inscription`, `inscriptionUrl`, `reglementUrl`, `acces`) ← `Event/Orga` (présentations récentes, POCAMA) + `Site web` + `PV_reunions_mercredi.docx`
- `parcours` (`ou`, `aspect`, `caracteristiques`, `carte`) ← `Event/Orga` (présentations, POCAMA)
- `village` (`presentation`, `programme`, `image`, `photos`) ← `Animation` (`ANIMATION SUM-UP`, présentations) + `Event/Orga`
- `partenaires` (`existants`, `plaquetteUrl`, `bandeau`) ← `Sponsoring` (`Liste sponsors` — uniquement les sponsors confirmés)
- `equipe` (`presentation`, `responsables`) ← `Event/Orga` (`Statuts`, présentations) + `Général` (`Comite_Backyard_2027.pptx`)
- `contact` & `reseaux` (`email`, `emailPartenaires`, `telephone`, `adresse`, `Instagram`, `Facebook`, `Strava`) ← `PV_reunions_mercredi.docx`, `Statuts`, `Communication`

## 4. Vérification

Après mise à jour de `src/data/site.ts` :
1. Lancer `npm run build` pour vérifier qu'il n'y a aucune erreur TypeScript ou Astro.
2. Présenter à l'utilisateur un résumé clair :
   - champs mis à jour (avec la source Drive),
   - éventuelles incohérences repérées entre documents (ex. deux distances différentes),
   - champs encore à `null` (« À définir »).
