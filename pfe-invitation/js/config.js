/**
 * ============================================================================
 * CONFIGURATION DE L'INVITATION DE SOUTENANCE PFE
 * ============================================================================
 * Modifiez librement les informations ci-dessous (date, heure, salle, lieu,
 * programme, etc.) sans toucher au code HTML ou CSS.
 */
window.INVITATION_CONFIG = {
  // --- Informations personnelles ---
  candidate: {
    firstName: "WIEM",
    lastName: "Hnia ",
    fullName: "WIEM HNIA",
    monogram: "WH",
  },
  images: {
    openingEnvelope: "assets/decorations/envelope-closed.png",
    heroBackgroundVideo: "assets/images/Italian_villa_terrace_202604231419 (1).MP4",
  },
  title: "Ma Soutenance PFE",
  subtitle: "Projet de Fin d'Études",
  institution: "faculté de science sfax",
  institutionShort: "FSS • Sfax",
  academicYear: "2026–2027",

  // --- Date et Heure de la soutenance (à compléter dès confirmation) ---
  // Format ISO : "YYYY-MM-DDTHH:MM:SS". La date alimente les cartes à gratter.
  // Laissez "" tant que la date n'est pas encore fixée.
  defense: {
    targetDateIso: "",
    dateDisplay: "Date à confirmer",
    timeDisplay: "Heure à confirmer",
    rsvpDeadline: "À confirmer",
  },

  // --- Lieu de la soutenance ---
  venue: {
    name: "Faculté de Science de Sfax (FSS)",
    room: "Amphithéâtre / Salle à confirmer",
    addressLine: "Campus FSS, Sfax — Tunisie",
    mapEmbedUrl:
      "https://www.google.com/maps?q=%C3%89cole+Nationale+d'Ing%C3%A9nieurs+de+Sfax+(FSS)&output=embed",
    mapDirectUrl:
      "https://www.google.com/maps/search/?api=1&query=%C3%89cole+Nationale+d'Ing%C3%A9nieurs+de+Sfax+(FSS)",
  },

  // --- Message d'accueil ---
  welcome: {
    headline: "Une Étape Vers l'Avenir",
    subheadline: "Soutenance de Projet de Fin d'Études",
    message:
      "Chers parents, chers professeurs, chers amis,\n\nAprès des années d'études, de défis et de passion à l'FSS, j'ai l'immense joie de vous convier à la soutenance de mon Projet de Fin d'Études. Votre présence et votre soutien rendront ce moment inoubliable.",
  },

  // --- Programme de la journée (modifiable facilement) ---
  schedule: [
    { time: "À confirmer", label: "Accueil des invités & du jury" },
    { time: "À confirmer", label: "Présentation du PFE" },
    { time: "À confirmer", label: "Questions & Échanges" },
    { time: "À confirmer", label: "Délibération du jury" },
    { time: "À confirmer", label: "Proclamation & Collation" },
  ],

  // --- Tenue & Note aux invités ---
  notes: {
    dressCodeTitle: "Tenue Souhaitée",
    dressCodeText:
      "Une tenue chic et élégante est la bienvenue. Des touches bordeaux, ivoire, champagne ou dorées s'accorderont harmonieusement à l'atmosphère de cette journée.",
    guestNoteTitle: "Note aux Invités",
    guestNoteText:
      "Votre présence, vos prières et vos encouragements constituent le plus précieux des soutiens pour célébrer l'aboutissement de ce parcours d'ingénieure.",
  },

  // --- Confirmation de présence (RSVP) ---
  rsvp: {
    title: "Confirmez Votre Présence",
    subtitle:
      "Afin de préparer au mieux cette belle journée, merci de bien vouloir confirmer votre présence.",
    modalTitle: "Confirmer votre présence",
    // Si vous souhaitez recevoir les réponses par email via Formspree ou mailto, renseignez l'adresse ici :
    contactEmail: "",
  },

  // --- Pied de page ---
  footer: {
    closingLine: "Au plaisir de vous y retrouver !",
    signature: "WIEM HNIA",
  },
};
