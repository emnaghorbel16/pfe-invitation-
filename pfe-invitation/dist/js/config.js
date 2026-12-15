/**
 * ============================================================================
 * STRUCTURE DE CONFIGURATION DE L'INVITATION DE SOUTENANCE Mémoire
 * ============================================================================
 * Les valeurs de contenu proviennent du fichier .env et sont injectées au build.
 */
window.INVITATION_CONFIG = {
  candidate: {
    firstName: "",
    lastName: "",
    fullName: "",
    monogram: "",
  },
  images: {
    openingEnvelope: "",
    heroBackgroundVideo: "",
  },
  title: "",
  subtitle: "",
  institution: "",
  institutionShort: "",
  academicYear: "",
  defense: {
    targetDateIso: "",
    dateDisplay: "",
    timeDisplay: "",
    rsvpDeadline: "",
  },
  venue: {
    name: "",
    room: "",
    addressLine: "",
    mapEmbedUrl: "",
    mapDirectUrl: "",
  },
  welcome: {
    headline: "",
    subheadline: "",
    message: "",
  },
  schedule: [],
  notes: {
    dressCodeTitle: "",
    dressCodeText: "",
    guestNoteTitle: "",
    guestNoteText: "",
  },
  rsvp: {
    title: "",
    subtitle: "",
    modalTitle: "",
    contactEmail: "",
  },
  footer: {
    closingLine: "",
    signature: "",
  },
};
