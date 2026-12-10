/**
 * ============================================================================
 * CONFIGURATION DE L'INVITATION DE SOUTENANCE PFE
 * ============================================================================
 * Les valeurs publiques de .env sont injectées ici par "npm run build".
 * Modifiez les valeurs ci-dessous pour définir les valeurs par défaut.
 */
/* PUBLIC_ENV_START */
window.INVITATION_ENV = {
  "CANDIDATE_FIRST_NAME": "wiem",
  "CANDIDATE_LAST_NAME": "hnia",
  "CANDIDATE_FULL_NAME": "wiem hnia",
  "CANDIDATE_MONOGRAM": "WH",
  "HERO_BACKGROUND_VIDEO": "assets/images/Italian_villa_terrace_202604231419 (1).MP4",
  "INVITATION_TITLE": "Ma Soutenance PFE",
  "INVITATION_SUBTITLE": "Projet de Fin d'Études",
  "INSTITUTION_NAME": "faculté de science sfax",
  "INSTITUTION_SHORT": "FSS• Sfax",
  "ACADEMIC_YEAR": "2026–2027",
  "DEFENSE_TARGET_DATE_ISO": "",
  "DEFENSE_DATE_DISPLAY": "Date à confirmer",
  "DEFENSE_TIME_DISPLAY": "Heure à confirmer",
  "RSVP_DEADLINE": "À confirmer",
  "VENUE_NAME": "faculté de science sfax",
  "VENUE_ROOM": "Amphithéâtre",
  "VENUE_ADDRESS": "Campus fss, Sfax — Tunisie",
  "VENUE_MAP_EMBED_URL": "https://www.google.com/maps?q=Facult%C3%A9+des+Sciences+de+Sfax&output=embed",
  "VENUE_MAP_DIRECT_URL": "https://www.google.com/maps?q=Facult%C3%A9+des+Sciences+de+Sfax&output=embed",
  "WELCOME_HEADLINE": "Une Étape Vers l'Avenir",
  "WELCOME_SUBHEADLINE": "Soutenance de Projet de Fin d'Études",
  "WELCOME_MESSAGE": "Chers parents, chers professeurs, chers amis,\n\nAprès des années d'études, de défis et de passion à l'FSS, j'ai l'immense joie de vous convier à la soutenance de mon Projet de Fin d'Études. Votre présence et votre soutien rendront ce moment inoubliable.",
  "SCHEDULE_1_TIME": "À confirmer",
  "SCHEDULE_1_LABEL": "Accueil des invités & du jury",
  "SCHEDULE_2_TIME": "À confirmer",
  "SCHEDULE_2_LABEL": "Présentation du PFE",
  "SCHEDULE_3_TIME": "À confirmer",
  "SCHEDULE_3_LABEL": "Questions & Échanges",
  "SCHEDULE_4_TIME": "À confirmer",
  "SCHEDULE_4_LABEL": "Délibération du jury",
  "SCHEDULE_5_TIME": "À confirmer",
  "SCHEDULE_5_LABEL": "Proclamation & Collation",
  "DRESS_CODE_TITLE": "Tenue Souhaitée",
  "DRESS_CODE_TEXT": "Une tenue chic et élégante est la bienvenue. Des touches bordeaux, ivoire, champagne ou dorées s'accorderont harmonieusement à l'atmosphère de cette journée.",
  "GUEST_NOTE_TITLE": "Note aux Invités",
  "GUEST_NOTE_TEXT": "Votre présence, vos prières et vos encouragements constituent le plus précieux des soutiens pour célébrer l'aboutissement de ce parcours d'ingénieure.",
  "RSVP_TITLE": "Confirmez Votre Présence",
  "RSVP_SUBTITLE": "Afin de préparer au mieux cette belle journée, merci de bien vouloir confirmer votre présence.",
  "RSVP_MODAL_TITLE": "Confirmer votre présence",
  "RSVP_CONTACT_EMAIL": "",
  "FOOTER_CLOSING_LINE": "Au plaisir de vous y retrouver !",
  "FOOTER_SIGNATURE": "wiem hnia",
  "COLOR_BURGUNDY": "#690D24",
  "COLOR_DARK_BURGUNDY": "#450817",
  "COLOR_IVORY": "#FAF7F0",
  "COLOR_CHAMPAGNE": "#F3E4CC",
  "COLOR_GOLD": "#D4AF37"
};
/* PUBLIC_ENV_END */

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
