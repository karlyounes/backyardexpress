# Backyard Ultra — site internet

Site statique (Astro) : 7 pages + page 404, aucun serveur nécessaire.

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

Toutes les informations « À définir » se trouvent dans **`src/data/site.ts`**.
Remplacez `null` par le texte voulu : l'étiquette « À définir » disparaît automatiquement.

- **Images** : déposez-les dans `public/images/` puis renseignez
  `{ src: "/images/fichier.jpg", alt: "description" }` (visuel d'accueil, carte, photos, équipe).
- **Coordonnées** : renseignez `contact.email`, `contact.telephone` et `contact.adresse`
  (affichés sur la page Contact et dans le pied de page).
- **Partenaires** : ajoutez des entrées dans `partenaires.existants` (page Partenaires)
  et remplacez les logos fictifs de `partenaires.bandeau` (bandeau défilant de l'accueil).

## Développement

Node.js ≥ 22.23.4 requis.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # génère le site dans dist/
npm run preview   # sert dist/ en local
```

## Mise en ligne

Le dossier `dist/` est un site statique, déployable partout :

- **Netlify / Vercel / Cloudflare Pages** : commande de build `npm run build`, dossier `dist`.
- **Hébergement classique (OVH, o2switch…)** : envoyer le contenu de `dist/` par FTP.
- **GitHub Pages (sous-dossier)** : définir `base` dans `astro.config.mjs` (ex. `"/backyard"`).

Une fois le domaine connu, renseigner `site` dans `astro.config.mjs` (URL canonique et aperçus de partage).
