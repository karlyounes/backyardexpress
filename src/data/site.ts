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
  name: "Backyard Ultra",
  hook: "Jusqu’où irez-vous ?",
  tagline: "Une boucle. Une nouvelle heure. Et la force du collectif.",
  description:
    "Backyard Ultra : une boucle identique, un nouveau départ à intervalles réguliers, un défi d’endurance qui se poursuit jusqu’au dernier participant.",

  /** Visuel principal de la page d'accueil (affiché en fond du bandeau). */
  heroImage: null as Image,
};

/* ── Section 03 — Informations pratiques ─────────────────────── */
export const infos = {
  lieu: null as Text, // ex. "Parc des Sports, 12 rue …, 00000 Ville"
  date: null as Text, // ex. "Samedi 12 septembre 2027"
  horaires: null as Text, // ex. "Premier départ à 9 h, un départ toutes les heures"
  distance: null as Text, // ex. "6,706 km"
  conditions: null as Text,
  inscription: null as Text,
  /** Lien vers le formulaire d'inscription (bouton affiché si renseigné). */
  inscriptionUrl: null as Text,
  /** Lien vers le règlement PDF (bouton affiché si renseigné). */
  reglementUrl: null as Text,
  acces: null as Text,
};

/* ── Section 04 — Le parcours ─────────────────────────────────── */
export const parcours = {
  ou: null as Text,
  aspect: null as Text,
  caracteristiques: [
    { label: "Distance par boucle", value: infos.distance },
    { label: "Dénivelé", value: null as Text },
    { label: "Terrain", value: null as Text },
    { label: "Course de nuit", value: null as Text },
  ],
  carte: null as Image,
};

/* ── Section 05 — Animations et village ───────────────────────── */
export const village = {
  presentation: null as Text,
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
  presentation: null as Text,
  responsables: [
    { nom: null as Text, role: null as Text, photo: null as Image },
    { nom: null as Text, role: null as Text, photo: null as Image },
    { nom: null as Text, role: null as Text, photo: null as Image },
  ],
};

export const contact = {
  email: null as Text, // ex. "contact@backyard-ultra.fr"
  emailPartenaires: null as Text, // affiché sur la page Partenaires ; vide = même adresse que `email`
  telephone: null as Text,
  adresse: null as Text,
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
