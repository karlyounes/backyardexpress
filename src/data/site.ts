/**
 * ─────────────────────────────────────────────────────────────
 *  CONTENU DU SITE
 * ─────────────────────────────────────────────────────────────
 *  Toutes les informations « À définir » vivent ici.
 *  Remplacez simplement `null` par le texte voulu : le site
 *  affichera la valeur à la place de l'étiquette « À définir ».
 *
 *  Images : déposez les fichiers dans /public/images/ puis
 *  renseignez { src: "/images/mon-fichier.jpg", alt: "…" }.
 * ─────────────────────────────────────────────────────────────
 */

export type Text = string | null;
export type Image = { src: string; alt: string } | null;

export const site = {
  name: "Backyard Express",
  hook: "Jusqu’où irez-vous ?",
  tagline: "Une boucle. Un chrono qui se resserre. Et la force du collectif.",
  description:
    "Backyard Express 2027 : 14 boucles en 12 heures à Bussigny (VD), un défi d’endurance au chrono dégressif de 60 à 40 minutes organisé par des étudiant·e·s de l’EPFL.",

  /** Visuel principal de la page d'accueil (affiché en fond du bandeau). */
  heroImage: null as Image,
};

/* ── Section 03 — Informations pratiques ─────────────────────── */
export const infos = {
  lieu: "Gymnase de Bussigny, Route de Sullens 65, 1030 Bussigny (VD)" as Text,
  date: "Samedi 1er mai 2027" as Text,
  horaires:
    "De 8 h à 20 h — 14 boucles en 12 heures, avec un temps imparti qui se resserre de 60 à 40 min (60 min boucles 1–3, 55 min boucles 4–6, 50 min boucles 7–9, 45 min boucles 10–12, 40 min boucles 13–14). Format découverte (max 4 h) l’après-midi." as Text,
  distance: "6,2 km" as Text,
  conditions:
    "Ouvert aux étudiant·e·s (EPFL, UNIL et autres hautes écoles), aux sportif·ve·s et au grand public (env. 200 à 250 participant·e·s). Deux formats : défi d’endurance (12 h) et format découverte (max 4 h)." as Text,
  inscription:
    "Billetterie en ligne à venir — tarif indicatif d’env. CHF 40.– pour la course endurance (12 h) et CHF 25.– pour le format découverte. Accès gratuit au village et aux animations." as Text,
  /** Lien vers le formulaire d'inscription (bouton affiché si renseigné). */
  inscriptionUrl: null as Text,
  /** Lien vers le règlement PDF (bouton affiché si renseigné). */
  reglementUrl: null as Text,
  acces:
    "Accès recommandé en transports en commun jusqu’au Gymnase de Bussigny (Route de Sullens 65, 1030 Bussigny). Aucun parking dédié n’est prévu sur place." as Text,
};

/* ── Section 02 — La course (format Express) ─────────────────── */
export const course = {
  /** Temps imparti par boucle : il se resserre par paliers. */
  paliers: [
    { boucles: [1, 3], minutes: 60 },
    { boucles: [4, 6], minutes: 55 },
    { boucles: [7, 9], minutes: 50 },
    { boucles: [10, 12], minutes: 45 },
    { boucles: [13, 14], minutes: 40 },
  ] as { boucles: [number, number]; minutes: number }[],
  formats: [
    {
      nom: "Défi d’endurance",
      duree: "12 h",
      texte: "Le format complet : jusqu’à 14 boucles de 8 h à 20 h, avec un temps imparti qui se resserre au fil de la journée.",
    },
    {
      nom: "Format découverte",
      duree: "4 h max",
      texte: "L’après-midi, pour goûter au concept sur quelques boucles, sans viser la journée entière.",
    },
  ],
};

/* ── Section 04 — Le parcours ─────────────────────────────────── */
export const parcours = {
  ou: "Départ et camp de base au Gymnase de Bussigny (Route de Sullens 65, 1030 Bussigny), autour du parcours Vita de Bussigny (Chemin de Rente, Chemin des Esserts, Chemin des Farraz, Chemin de Grandcévaz)." as Text,
  aspect:
    "Une boucle sécurisée au cœur de la nature autour du parcours Vita de Bussigny, alternant chemins forestiers et routes communales, avec retour au Gymnase entre chaque boucle pour l’accueil, le ravitaillement et les secours." as Text,
  caracteristiques: [
    { label: "Distance par boucle", value: infos.distance },
    { label: "Dénivelé", value: "108 m D+" as Text },
    {
      label: "Terrain",
      value: "Chemins forestiers (parcours Vita) et routes communales sécurisées" as Text,
    },
    { label: "Course de nuit", value: "Non — épreuve de jour (8 h à 20 h)" as Text },
  ],
  // La carte est dessinée à partir de src/data/parcours.gpx (export Strava) :
  // pour changer le tracé, remplacez ce fichier.
};

/* ── Section 05 — Animations et village ───────────────────────── */
export const village = {
  presentation:
    "Installé au Gymnase de Bussigny autour du thème « Santé et Endurance », le village de départ est ouvert gratuitement au public, aux familles et aux accompagnateurs : ateliers et stands de santé publique, concours ludiques d’endurance (tractions, pompes, rameur), jeu de piste pédestre à travers Bussigny, buvette, foodtrucks locaux et scène musicale (DJ et concerts)." as Text,
  /** Programme : ajoutez des lignes { heure: "14 h", titre: "…", detail: "…" } */
  programme: [] as { heure: string; titre: string; detail?: string }[],
  image: null as Image,
  photos: [null, null] as Image[],
};

/* ── Section 06 — Partenaires ─────────────────────────────────── */
export const partenaires = {
  /** Partenaires confirmés : { nom: "…", logo: "/images/partenaires/x.svg", url: "https://…" } */
  existants: [] as { nom: string; logo?: string; url?: string }[],
  /** Lien vers une plaquette de partenariat (PDF), affiché si renseigné. */
  plaquetteUrl: null as Text,

  /**
   * Bandeau défilant de logos sous le visuel d'accueil.
   * ⚠ LOGOS FICTIFS pour l'instant : remplacez chaque ligne par un vrai partenaire
   * (déposez le logo dans /public/images/partenaires/, SVG ou PNG fond transparent).
   * `url` est facultatif : si renseigné, le logo devient cliquable.
   */
  bandeau: [
    { nom: "Partenaire exemple 1", logo: "/images/partenaires/exemple-1.svg" },
    { nom: "Partenaire exemple 2", logo: "/images/partenaires/exemple-2.svg" },
    { nom: "Partenaire exemple 3", logo: "/images/partenaires/exemple-3.svg" },
    { nom: "Partenaire exemple 4", logo: "/images/partenaires/exemple-4.svg" },
    { nom: "Partenaire exemple 5", logo: "/images/partenaires/exemple-5.svg" },
    { nom: "Partenaire exemple 6", logo: "/images/partenaires/exemple-6.svg" },
  ] as { nom: string; logo: string; url?: string }[],
};

/* ── Section 07 — Équipe et contacts ──────────────────────────── */
export const equipe = {
  presentation:
    "L’Association Backyard Express, association à but non lucratif basée à Lausanne, réunit 20 étudiant·e·s de l’EPFL dans le cadre du cours SHS « Gestion des organisations », organisé·e·s en 5 pôles : Event & Organisation, Sponsoring, Communication, Animation et Site web." as Text,
  responsables: [
    { nom: "Mathilde Gallego" as Text, role: "Présidente" as Text, photo: null as Image },
    { nom: "Fantin Melmoux" as Text, role: "Secrétaire" as Text, photo: null as Image },
    { nom: "Mathieu Vanoirbeek" as Text, role: "Trésorier" as Text, photo: null as Image },
  ],
};

export const contact = {
  email: "contact.backyardexpress2027@gmail.com" as Text,
  emailPartenaires: null as Text, // affiché sur la page Partenaires ; vide = même adresse que `email`
  telephone: null as Text,
  adresse: "Association Backyard Express, EPFL, 1015 Lausanne, Suisse" as Text,
};

export const reseaux: { nom: string; url: Text }[] = [
  { nom: "Instagram", url: null },
  { nom: "Facebook", url: null },
  { nom: "Strava", url: null },
];

/* ── Navigation (l'ordre définit aussi le parcours de lecture) ─── */
export const nav = [
  { href: "/la-course/", label: "La course", index: "01" },
  { href: "/infos-pratiques/", label: "Infos pratiques", index: "02" },
  { href: "/parcours/", label: "Parcours", index: "03" },
  { href: "/village/", label: "Village", index: "04" },
  { href: "/partenaires/", label: "Partenaires", index: "05" },
  { href: "/contact/", label: "Contact", index: "06" },
] as const;
