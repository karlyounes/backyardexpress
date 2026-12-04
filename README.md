# Backyard Express 2027 — Site internet

Site statique (Astro) pour la **Backyard Express 2027** : 7 pages + page 404, aucun serveur nécessaire.

---

## Informations actuelles du projet

*Synthèse issue du dossier Google Drive `BackYard` (état au 2 décembre 2026).*

### Événement & format
- **Nom** : Backyard Express 2027
- **Accroche** : « Jusqu’où irez-vous ? » — *Une boucle. Une nouvelle heure. Et la force du collectif.*
- **Date** : Samedi **1er mai 2027** (premier week-end de mai 2027 ; montage dès le 30 avril 17 h, démontage jusqu’au 2 mai 12 h)
- **Horaires** : **8 h – 20 h** (épreuve de jour, pas de course de nuit)
- **Format « Express »** : **14 boucles en 12 heures**, avec un temps imparti qui se resserre de 5 minutes à chaque palier jusqu’à la finale :
  - Boucles 1 à 3 : **60 min**
  - Boucles 4 à 6 : **55 min**
  - Boucles 7 à 9 : **50 min**
  - Boucles 10 à 12 : **45 min**
  - Boucles 13 et 14 : **40 min** *(14e boucle = finale en course, le/la premier·ère arrivé·e gagne)*
- **Deux formats proposés** :
  - **Défi d’endurance (12 h)** : env. 100 coureur·euse·s
  - **Format découverte / fun (max 4 h)** l’après-midi : env. 150 à 200 participant·e·s
- **Affluence estimée** : ~200 à 250 coureur·euse·s (jusqu’à ~1 000 personnes sur la journée avec les proches et le public ; pic attendu entre 12 h et 16 h)
- **Public visé** : étudiant·e·s de l’EPFL, de l’UNIL et des autres hautes écoles, sportif·ve·s de la région, familles et grand public

### Lieu, parcours & accès
- **Camp de base / départ** : **Gymnase de Bussigny**, Route de Sullens 65, 1030 Bussigny (VD) — accueil, ravitaillement, secours
- **Tracé** : boucle sécurisée autour du **parcours Vita de Bussigny** (*Chemin de Rente, Chemin des Esserts, Chemin des Farraz, Chemin de Grandcévaz*)
- **Distance par boucle** : **6,2 km** *(selon la présentation Bussigny la plus récente ; note : 6,7 km figurait dans le brouillon POCAMA v1 — à confirmer définitivement)*
- **Dénivelé** : **108 m D+**
- **Terrain** : chemins forestiers (parcours Vita) et routes communales sécurisées
- **Accès** : transports en commun recommandés jusqu’au Gymnase de Bussigny (aucun parking dédié prévu)

### Inscriptions & tarifs indicatifs
- **Billetterie** : en ligne (plateforme à définir)
- **Tarifs indicatifs** : env. **CHF 40.–** pour le défi endurance (12 h) et **CHF 25.–** pour le format découverte (objectif : tarif étudiant abordable)
- **Village & animations** : accès gratuit pour le public

### Animations & village
- **Thème** : **« Santé et Endurance »** (convivialité, familles, accompagnateurs)
- **Activités prévues** :
  - **Santé publique** : ateliers ouverts au public et stands de sensibilisation
  - **Concours ludiques d’endurance** : tractions, pompes, rameur + écran de diffusion des scores
  - **Jeu de piste pédestre** dans Bussigny pour découvrir le village, son histoire et ses commerces locaux
  - **Restauration** : buvette (boissons, snacks) et foodtrucks / commerçants locaux
  - **Musique** : poste DJ en continu et/ou scène musicale avec concerts en journée (artistes à définir)

### Partenaires & sponsoring
- **Formes de soutien recherchées** : financier, matériel (barrières, tables/bancs, tentes, signalisation, arches…) ou service
- **Grille de partenariat** :
  - **Partenaire principal** : CHF 3 000 (naming, exclusivité secteur, finale à son nom, stand, logos grand format, 4 dossards)
  - **Or** : CHF 1 500 (un palier à son nom, stand au village, logos sur arche/dossards/t-shirts, 2 dossards)
  - **Argent** : CHF 700 (une boucle à son nom, banderole sur le parcours, logo sur affiches, 1 dossard)
  - **Soutien** : CHF 250 (logo et lien sur le site web, mention réseaux sociaux, accès photothèque)
- **Partenaires confirmés** : aucun pour le moment *(prospection en cours)*

### Association, équipe & contacts
- **Association** : **Association Backyard Express** (association à but non lucratif au sens des art. 60 ss CC, constituée le 4 novembre 2026 à l’EPFL, siège à Lausanne, VD)
- **Cadre académique** : projet étudiant de 20 étudiant·e·s de l’EPFL dans le cadre du cours SHS *« Gestion des organisations »* (supervision : prof. Samuel Bendahan)
- **Bureau** :
  - **Présidente** : Mathilde Gallego
  - **Secrétaire** : Fantin Melmoux
  - **Trésorier** : Mathieu Vanoirbeek
- **Organisation en 5 pôles** :
  1. **Event & Organisation (5)** : Rami, Ralph, Victor, Mathieu, Félix
  2. **Sponsoring (6)** : Mathilde, Fantin, Yvan, Ian, Lara, Ghassan
  3. **Communication (3)** : Serena, Max, Ghada
  4. **Animation (4)** : Aristide, Eya, Selma, Giulia
  5. **Site web (2)** : Karl, Simon
- **Email de contact** : `contact.backyardexpress2027@gmail.com`
- **Adresse** : Association Backyard Express, EPFL, 1015 Lausanne, Suisse

### Éléments encore « À définir » sur le site
- Visuels : image principale d’accueil (`heroImage`), carte du parcours (`parcours.carte`), photos du village et portraits du bureau
- Liens externes : billetterie (`inscriptionUrl`), règlement PDF (`reglementUrl`), plaquette partenariat (`plaquetteUrl`)
- Réseaux sociaux : URLs Instagram, Facebook, Strava
- Programme horaire détaillé du village (artistes / ateliers)
- Partenaires confirmés et leurs logos (remplacer les 6 logos fictifs du bandeau d’accueil)
- Numéro de téléphone officiel (si souhaité)
- Confirmation finale de la distance par boucle (`6,2 km` vs `6,7 km`)

---

## Structure du site

| Page | URL | Contenu (doc « Contenu du Site ») |
| --- | --- | --- |
| Accueil | `/` | Section 01 + aperçus des autres pages |
| La course | `/la-course/` | Section 02 — concept et schéma |
| Infos pratiques | `/infos-pratiques/` | Section 03 |
| Parcours | `/parcours/` | Section 04 — carte et photos |
| Village | `/village/` | Section 05 |
| Partenaires | `/partenaires/` | Section 06 (renvoie vers la page Contact) |
| Contact | `/contact/` | Section 07 : coordonnées, réseaux, équipe |

## Modifier le contenu

Toutes les données du site se trouvent dans **`src/data/site.ts`**.
Remplacez `null` par le texte voulu : l’étiquette « À définir » disparaît automatiquement.

- **Images** : déposez-les dans `public/images/` puis renseignez `{ src: "/images/fichier.jpg", alt: "description" }`.
- **Partenaires** : ajoutez des entrées dans `partenaires.existants` et remplacez les logos fictifs de `partenaires.bandeau`.
- **Synchronisation depuis Google Drive** : la procédure réutilisable est documentée dans `.agents/skills/sync-drive-site/SKILL.md` (il suffit de demander *« Mets à jour le site depuis le Drive »*).

## Développement

Node.js ≥ 22.23.4 requis.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # génère le site dans dist/
npm run preview   # sert dist/ en local
npm run check     # vérifie le code (types, erreurs) sans construire le site
```

## Mise en ligne

Le dossier `dist/` est un site statique, déployable partout :

- **Netlify / Vercel / Cloudflare Pages** : commande de build `npm run build`, dossier `dist`.
- **Hébergement classique (OVH, o2switch…)** : envoyer le contenu de `dist/` par FTP.
- **GitHub Pages (sous-dossier)** : définir `base` dans `astro.config.mjs` (ex. `"/backyard"`).

Une fois le domaine connu, renseigner `site` dans `astro.config.mjs` (URL canonique et aperçus de partage).

## Sécurité

- **Content-Security-Policy** : ajoutée automatiquement à chaque page (`security.csp` dans
  `astro.config.mjs`). Seuls les fichiers du site peuvent être chargés ; aucun script ou
  service externe. Pour intégrer plus tard un service tiers (carte, vidéo…), ajouter son
  domaine dans la liste `directives`.
- **En-têtes HTTP** : `public/_headers` est appliqué tel quel par Netlify et Cloudflare Pages
  (protection contre l'affichage du site dans une iframe, etc.). Sur un autre hébergeur,
  configurer les mêmes en-têtes dans son interface.
- **Liens externes** : seules les adresses `https://` renseignées dans `site.ts` sont affichées.
