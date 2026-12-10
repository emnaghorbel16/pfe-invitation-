(function () {
  "use strict";

  const cfg = window.INVITATION_CONFIG || {};
  const STORAGE_KEY = "pfe_rsvp_emna_ghorbel_v1";

  /* ------------------------------------------------------------------------
     0. Chargement optionnel du fichier .env (actif via serveur HTTP local)
     ------------------------------------------------------------------------ */
  function parseDotEnv(text) {
    const env = {};
    text.split(/\r?\n/).forEach((rawLine) => {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) return;
      const eq = line.indexOf("=");
      if (eq === -1) return;
      const key = line.slice(0, eq).trim();
      let val = line.slice(eq + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      env[key] = val.replace(/\\n/g, "\n");
    });
    return env;
  }

  function applyEnvToConfig(env) {
    const has = (k) => Object.prototype.hasOwnProperty.call(env, k);
    if (has("CANDIDATE_FIRST_NAME")) cfg.candidate.firstName = env.CANDIDATE_FIRST_NAME;
    if (has("CANDIDATE_LAST_NAME")) cfg.candidate.lastName = env.CANDIDATE_LAST_NAME;
    if (has("CANDIDATE_FULL_NAME")) cfg.candidate.fullName = env.CANDIDATE_FULL_NAME;
    if (has("CANDIDATE_MONOGRAM")) cfg.candidate.monogram = env.CANDIDATE_MONOGRAM;
    if (has("OPENING_ENVELOPE_IMAGE")) cfg.images.openingEnvelope = env.OPENING_ENVELOPE_IMAGE;
    if (has("HERO_BACKGROUND_VIDEO")) cfg.images.heroBackgroundVideo = env.HERO_BACKGROUND_VIDEO;

    if (has("INVITATION_TITLE")) cfg.title = env.INVITATION_TITLE;
    if (has("INVITATION_SUBTITLE")) cfg.subtitle = env.INVITATION_SUBTITLE;
    if (has("INSTITUTION_NAME")) cfg.institution = env.INSTITUTION_NAME;
    if (has("INSTITUTION_SHORT")) cfg.institutionShort = env.INSTITUTION_SHORT;
    if (has("ACADEMIC_YEAR")) cfg.academicYear = env.ACADEMIC_YEAR;

    if (has("DEFENSE_TARGET_DATE_ISO")) cfg.defense.targetDateIso = env.DEFENSE_TARGET_DATE_ISO;
    if (has("DEFENSE_DATE_DISPLAY")) cfg.defense.dateDisplay = env.DEFENSE_DATE_DISPLAY;
    if (has("DEFENSE_TIME_DISPLAY")) cfg.defense.timeDisplay = env.DEFENSE_TIME_DISPLAY;
    if (has("RSVP_DEADLINE")) cfg.defense.rsvpDeadline = env.RSVP_DEADLINE;

    if (has("VENUE_NAME")) cfg.venue.name = env.VENUE_NAME;
    if (has("VENUE_ROOM")) cfg.venue.room = env.VENUE_ROOM;
    if (has("VENUE_ADDRESS")) cfg.venue.addressLine = env.VENUE_ADDRESS;
    if (has("VENUE_MAP_EMBED_URL")) cfg.venue.mapEmbedUrl = env.VENUE_MAP_EMBED_URL;
    if (has("VENUE_MAP_DIRECT_URL")) cfg.venue.mapDirectUrl = env.VENUE_MAP_DIRECT_URL;

    if (has("WELCOME_HEADLINE")) cfg.welcome.headline = env.WELCOME_HEADLINE;
    if (has("WELCOME_SUBHEADLINE")) cfg.welcome.subheadline = env.WELCOME_SUBHEADLINE;
    if (has("WELCOME_MESSAGE")) cfg.welcome.message = env.WELCOME_MESSAGE;

    const sched = [];
    for (let i = 1; i <= 10; i++) {
      const tk = `SCHEDULE_${i}_TIME`;
      const lk = `SCHEDULE_${i}_LABEL`;
      if (has(lk) && env[lk]) {
        sched.push({ time: env[tk] || "À confirmer", label: env[lk] });
      }
    }
    if (sched.length) cfg.schedule = sched;

    if (has("DRESS_CODE_TITLE")) cfg.notes.dressCodeTitle = env.DRESS_CODE_TITLE;
    if (has("DRESS_CODE_TEXT")) cfg.notes.dressCodeText = env.DRESS_CODE_TEXT;
    if (has("GUEST_NOTE_TITLE")) cfg.notes.guestNoteTitle = env.GUEST_NOTE_TITLE;
    if (has("GUEST_NOTE_TEXT")) cfg.notes.guestNoteText = env.GUEST_NOTE_TEXT;

    if (has("RSVP_TITLE")) cfg.rsvp.title = env.RSVP_TITLE;
    if (has("RSVP_SUBTITLE")) cfg.rsvp.subtitle = env.RSVP_SUBTITLE;
    if (has("RSVP_MODAL_TITLE")) cfg.rsvp.modalTitle = env.RSVP_MODAL_TITLE;
    if (has("RSVP_CONTACT_EMAIL")) cfg.rsvp.contactEmail = env.RSVP_CONTACT_EMAIL;

    if (has("FOOTER_CLOSING_LINE")) cfg.footer.closingLine = env.FOOTER_CLOSING_LINE;
    if (has("FOOTER_SIGNATURE")) cfg.footer.signature = env.FOOTER_SIGNATURE;

    const rootStyle = document.documentElement.style;
    if (env.COLOR_BURGUNDY) rootStyle.setProperty("--burgundy", env.COLOR_BURGUNDY);
    if (env.COLOR_DARK_BURGUNDY) rootStyle.setProperty("--dark-burgundy", env.COLOR_DARK_BURGUNDY);
    if (env.COLOR_IVORY) rootStyle.setProperty("--ivory", env.COLOR_IVORY);
    if (env.COLOR_CHAMPAGNE) rootStyle.setProperty("--champagne", env.COLOR_CHAMPAGNE);
    if (env.COLOR_GOLD) rootStyle.setProperty("--gold", env.COLOR_GOLD);
  }

  async function loadEnvOverrides() {
    if (window.location.protocol === "file:") return;
    try {
      const res = await fetch(".env", { cache: "no-store" });
      if (!res.ok) return;
      const text = await res.text();
      applyEnvToConfig(parseDotEnv(text));
    } catch {
      // Garde les valeurs par défaut de js/config.js
    }
  }

  /* ------------------------------------------------------------------------
     1. Hydratation du contenu depuis js/config.js
     ------------------------------------------------------------------------ */
  function hydrateFromConfig() {
    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el && typeof value === "string") el.textContent = value;
    };

    const openingEnvelopeImage = document.getElementById("weiImg");
    if (openingEnvelopeImage && cfg.images?.openingEnvelope) {
      openingEnvelopeImage.src = cfg.images.openingEnvelope;
    }

    const heroVideoSource = document.getElementById("heroBackgroundVideoSource");
    const heroVideo = document.getElementById("heroBackgroundVideo");
    if (heroVideoSource && cfg.images?.heroBackgroundVideo) {
      const sourceUrl = new URL(cfg.images.heroBackgroundVideo, document.baseURI).href;
      if (heroVideoSource.src !== sourceUrl) {
        heroVideoSource.src = cfg.images.heroBackgroundVideo;
        heroVideo?.load();
      }
    }

    setText("heroTitle", cfg.title || "Ma Soutenance PFE");
    setText(
      "heroInstitution",
      `${cfg.institutionShort || "ENIS • Sfax"} • ${cfg.academicYear || "2026–2027"}`
    );
    setText(
      "heroDateLine",
      [cfg.defense?.dateDisplay, cfg.defense?.timeDisplay]
        .filter(Boolean)
        .join("  •  ")
    );
    setText("heroFirstName", cfg.candidate?.firstName || "Emna");
    setText("heroLastName", cfg.candidate?.lastName || "Ghorbel");

    setText("crestBadge", `${cfg.candidate?.monogram || "EG"} • ${cfg.academicYear || "2026–2027"}`);
    setText("welcomeHeadline", cfg.welcome?.headline || "Une Étape Vers l'Avenir");
    setText("welcomeSubheadline", cfg.welcome?.subheadline || cfg.institution);
    setText("welcomeMessage", cfg.welcome?.message || "");

    // Programme dynamique
    const timelineList = document.getElementById("timelineList");
    if (timelineList && Array.isArray(cfg.schedule)) {
      timelineList.innerHTML = "";
      cfg.schedule.forEach((item, idx) => {
        const row = document.createElement("div");
        row.className = "timeline-row";

        const timeEl = document.createElement("div");
        timeEl.className = "timeline-time reveal reveal--left";
        timeEl.style.transitionDelay = `${idx * 80}ms`;
        timeEl.textContent = item.time || "À confirmer";

        const dotEl = document.createElement("div");
        dotEl.className = "timeline-dot";

        const eventEl = document.createElement("div");
        eventEl.className = "timeline-event reveal reveal--right";
        eventEl.style.transitionDelay = `${idx * 80}ms`;
        eventEl.textContent = item.label || "";

        row.appendChild(timeEl);
        row.appendChild(dotEl);
        row.appendChild(eventEl);
        timelineList.appendChild(row);
      });
    }

    // Lieu & Carte
    setText("venueName", cfg.venue?.name || cfg.institution);
    setText("venueRoom", cfg.venue?.room || "");
    setText("venueAddress", cfg.venue?.addressLine || "");

    const mapIframe = document.getElementById("venueMapIframe");
    if (mapIframe && cfg.venue?.mapEmbedUrl) {
      mapIframe.src = cfg.venue.mapEmbedUrl;
    }
    const mapDirectLink = document.getElementById("venueMapDirectLink");
    if (mapDirectLink && cfg.venue?.mapDirectUrl) {
      mapDirectLink.href = cfg.venue.mapDirectUrl;
    }

    // Tenue & Note
    setText("dressCodeTitle", cfg.notes?.dressCodeTitle || "Tenue Souhaitée");
    setText("dressCodeText", cfg.notes?.dressCodeText || "");
    setText("guestNoteTitle", cfg.notes?.guestNoteTitle || "Note aux Invités");
    setText("guestNoteText", cfg.notes?.guestNoteText || "");

    // RSVP
    setText("rsvpTitle", cfg.rsvp?.title || "Confirmez Votre Présence");
    setText("rsvpSubtitle", cfg.rsvp?.subtitle || "");
    setText("rsvpModalTitle", cfg.rsvp?.modalTitle || "Confirmer votre présence");
    const deadlineEl = document.getElementById("rsvpModalDeadline");
    if (deadlineEl) {
      const dl = cfg.defense?.rsvpDeadline;
      deadlineEl.textContent =
        dl && dl !== "À confirmer"
          ? `Merci de confirmer avant le ${dl}`
          : "Date limite de confirmation : à préciser";
    }

    // Footer
    setText("footerClosing", cfg.footer?.closingLine || "Au plaisir de vous y retrouver !");
    setText("footerSignature", cfg.footer?.signature || cfg.candidate?.fullName || "Emna Ghorbel");
    setText(
      "footerInstitution",
      `${cfg.institution || "ENIS"} • ${cfg.academicYear || "2026–2027"}`
    );
  }

  /* ------------------------------------------------------------------------
     2. Ouverture de l'enveloppe (identique à The Sacred Garden - wiem2/) + Audio
     ------------------------------------------------------------------------ */
  function initEnvelopeAndAudio() {
    const overlay = document.getElementById("weiOverlay");
    const videoWrap = document.getElementById("weiVideoWrap");
    const audio = document.getElementById("invitationAudio");
    const audioControl = document.getElementById("audioControl");
    const iconPause = document.getElementById("iconPause");
    const iconPlay = document.getElementById("iconPlay");
    const replayBtn = document.getElementById("replayEnvelopeBtn");

    let isOpened = false;
    let audioUnlocked = false;
    let timers = [];

    function clearSeqTimers() {
      timers.forEach((t) => clearTimeout(t));
      timers = [];
    }

    function syncAudioIcons() {
      if (!audio || !iconPause || !iconPlay) return;
      if (audio.paused) {
        iconPlay.style.display = "block";
        iconPause.style.display = "none";
        audioControl?.setAttribute("aria-label", "Lire la musique");
      } else {
        iconPlay.style.display = "none";
        iconPause.style.display = "block";
        audioControl?.setAttribute("aria-label", "Mettre la musique en pause");
      }
    }

    // Déblocage silencieux sur mobile (Android / Samsung Internet)
    function unlockAudio() {
      if (audioUnlocked || !audio) return;
      audioUnlocked = true;
      const p = audio.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          audio.pause();
          audio.currentTime = 0;
        }).catch(() => {});
      }
    }

    function endSequence() {
      if (!videoWrap) return;
      videoWrap.classList.remove("wei-video-in");
      videoWrap.classList.add("wei-video-out");
      document.body.classList.remove("envelope-locked");

      if (audioControl) {
        audioControl.classList.add("is-visible");
      }

      document.querySelectorAll(".hero-section .reveal").forEach((el) => {
        el.classList.add("is-visible");
      });

      timers.push(
        setTimeout(() => {
          videoWrap.classList.add("is-hidden");
          videoWrap.classList.remove("is-animating", "wei-video-out");
        }, 1400)
      );
    }

    function startOpeningSequence() {
      if (isOpened) return;
      isOpened = true;
      clearSeqTimers();

      // 1. Fondu sortant de l'enveloppe fermée (1.4s comme The Sacred Garden)
      overlay?.classList.add("is-fading");
      timers.push(
        setTimeout(() => {
          overlay?.classList.add("is-hidden");
        }, 1400)
      );

      // 2. Apparition de la séquence d'ouverture lumineuse + soulèvement du rabat
      if (videoWrap) {
        videoWrap.classList.remove("is-hidden", "wei-video-out", "is-animating");
        void videoWrap.offsetWidth;
        videoWrap.classList.add("wei-video-in", "is-animating");
      }

      // 3. Démarrage simultané de la musique
      if (audio) {
        audio.volume = 0.65;
        audio
          .play()
          .then(syncAudioIcons)
          .catch(() => syncAudioIcons());
      }

      // 4. Fondu final vers le Hero (~0.8s avant la fin de la séquence)
      timers.push(setTimeout(endSequence, 3400));
    }

    overlay?.addEventListener("touchstart", unlockAudio, { passive: true });
    overlay?.addEventListener("click", startOpeningSequence);
    overlay?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        startOpeningSequence();
      }
    });

    audioControl?.addEventListener("click", () => {
      if (!audio) return;
      if (audio.paused) {
        audio.play().then(syncAudioIcons).catch(() => {});
      } else {
        audio.pause();
        syncAudioIcons();
      }
    });

    replayBtn?.addEventListener("click", () => {
      clearSeqTimers();
      window.scrollTo({ top: 0, behavior: "smooth" });
      isOpened = false;
      overlay?.classList.remove("is-hidden", "is-fading");
      videoWrap?.classList.add("is-hidden");
      videoWrap?.classList.remove("wei-video-in", "wei-video-out", "is-animating");
      document.body.classList.add("envelope-locked");
    });
  }

  /* ------------------------------------------------------------------------
     3. Compte à rebours animé (wiem2/ candleShimmer + flip)
     ------------------------------------------------------------------------ */
  function initCountdown() {
    const elDays = document.getElementById("days");
    const elHours = document.getElementById("hours");
    const elMins = document.getElementById("minutes");
    const elSecs = document.getElementById("seconds");
    const statusEl = document.getElementById("countdownStatus");
    const container = document.getElementById("countdownContainer");

    if (!container || !elDays || !elHours || !elMins || !elSecs) return;

    const rawIso = (cfg.defense?.targetDateIso || "").trim();
    const parsedTarget = rawIso ? new Date(rawIso) : null;
    const hasValidDate =
      parsedTarget instanceof Date && !Number.isNaN(parsedTarget.getTime());

    const prev = { days: null, hours: null, minutes: null, seconds: null };
    let revealed = false;

    function flip(el, newVal) {
      if (el.textContent === newVal) return;
      el.classList.add("flip-out");
      setTimeout(() => {
        el.classList.remove("flip-out");
        el.classList.add("flip-in");
        el.textContent = newVal;
        void el.offsetHeight;
        el.classList.remove("flip-in");
      }, 480);
    }

    function revealDigits() {
      if (revealed) return;
      revealed = true;
      container.querySelectorAll(".cd-number, .cd-label, .cd-sep").forEach((el) => {
        el.classList.add("revealed");
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          revealDigits();
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(container);

    if (!hasValidDate) {
      elDays.textContent = "--";
      elHours.textContent = "--";
      elMins.textContent = "--";
      elSecs.textContent = "--";
      if (statusEl) {
        statusEl.textContent =
          "Date et heure à définir dans js/config.js dès confirmation officielle.";
      }
      return;
    }

    if (statusEl) {
      statusEl.textContent = [cfg.defense?.dateDisplay, cfg.defense?.timeDisplay]
        .filter((v) => v && v !== "Date à confirmer" && v !== "Heure à confirmer")
        .join(" • ");
    }

    function tick() {
      const dist = parsedTarget.getTime() - Date.now();
      if (dist <= 0) {
        elDays.textContent = "00";
        elHours.textContent = "00";
        elMins.textContent = "00";
        elSecs.textContent = "00";
        if (statusEl) statusEl.textContent = "Le grand jour est arrivé !";
        return;
      }
      const d = String(Math.floor(dist / 86400000)).padStart(2, "0");
      const h = String(Math.floor((dist % 86400000) / 3600000)).padStart(2, "0");
      const m = String(Math.floor((dist % 3600000) / 60000)).padStart(2, "0");
      const s = String(Math.floor((dist % 60000) / 1000)).padStart(2, "0");

      if (d !== prev.days) {
        flip(elDays, d);
        prev.days = d;
      }
      if (h !== prev.hours) {
        flip(elHours, h);
        prev.hours = h;
      }
      if (m !== prev.minutes) {
        flip(elMins, m);
        prev.minutes = m;
      }
      if (s !== prev.seconds) {
        flip(elSecs, s);
        prev.seconds = s;
      }
    }

    tick();
    setInterval(tick, 1000);
  }

  /* ------------------------------------------------------------------------
     4. Animations au défilement (IntersectionObserver)
     ------------------------------------------------------------------------ */
  function initScrollReveals() {
    const targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
    );

    targets.forEach((el) => {
      if (!el.closest(".hero-visual-frame")) {
        observer.observe(el);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Modale & Formulaire RSVP (wiem2/ rec2487446233)
     ------------------------------------------------------------------------ */
  function initRsvpModal() {
    const modal = document.getElementById("rsvpModal");
    const openBtn = document.getElementById("rsvpOpenBtn");
    const closeBtn = document.getElementById("rsvpCloseBtn");
    const form = document.getElementById("rsvpForm");
    const successBox = document.getElementById("rsvpSuccessBox");
    const successText = document.getElementById("rsvpSuccessText");
    const editAgainBtn = document.getElementById("rsvpEditAgainBtn");
    const savedBadge = document.getElementById("rsvpSavedBadge");

    const nameInput = document.getElementById("rsvpName");
    const contactInput = document.getElementById("rsvpContact");
    const guestsSelect = document.getElementById("rsvpGuests");
    const messageInput = document.getElementById("rsvpMessage");
    const nameError = document.getElementById("rsvpNameError");
    const attendError = document.getElementById("rsvpAttendError");

    function updateSavedBadge(data) {
      if (!savedBadge) return;
      if (!data) {
        savedBadge.style.display = "none";
        return;
      }
      const statusLabel =
        data.attending === "yes" ? "Présence confirmée" : "Absence signalée";
      savedBadge.textContent = `${statusLabel} (${data.name})`;
      savedBadge.style.display = "inline-block";
    }

    function loadSaved() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        return JSON.parse(raw);
      } catch {
        return null;
      }
    }

    function populateFromSaved(data) {
      if (!data || !form) return;
      if (nameInput) nameInput.value = data.name || "";
      if (contactInput) contactInput.value = data.contact || "";
      if (guestsSelect) guestsSelect.value = data.guests || "1";
      if (messageInput) messageInput.value = data.message || "";
      const radio = form.querySelector(
        `input[name="attending"][value="${data.attending}"]`
      );
      if (radio) radio.checked = true;
    }

    function openModal() {
      if (!modal) return;
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      const saved = loadSaved();
      if (saved) populateFromSaved(saved);
      setTimeout(() => nameInput?.focus(), 120);
    }

    function closeModal() {
      if (!modal) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    openBtn?.addEventListener("click", openModal);
    closeBtn?.addEventListener("click", closeModal);
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal?.classList.contains("is-open")) {
        closeModal();
      }
    });

    editAgainBtn?.addEventListener("click", () => {
      successBox?.classList.remove("is-visible");
      if (form) form.style.display = "block";
    });

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (nameError) nameError.textContent = "";
      if (attendError) attendError.textContent = "";

      const name = (nameInput?.value || "").trim();
      const attendingEl = form.querySelector('input[name="attending"]:checked');
      let valid = true;

      if (!name) {
        if (nameError) nameError.textContent = "Veuillez saisir votre nom complet.";
        valid = false;
      }
      if (!attendingEl) {
        if (attendError)
          attendError.textContent = "Veuillez indiquer votre réponse.";
        valid = false;
      }
      if (!valid) return;

      const payload = {
        name,
        contact: (contactInput?.value || "").trim(),
        attending: attendingEl.value,
        guests: guestsSelect?.value || "1",
        message: (messageInput?.value || "").trim(),
        savedAt: new Date().toISOString(),
      };

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      } catch {
        // Ignore storage errors in restricted contexts
      }

      updateSavedBadge(payload);
      form.style.display = "none";
      if (successText) {
        successText.textContent =
          payload.attending === "yes"
            ? `Merci ${payload.name} ! Votre présence (${payload.guests} personne${Number(payload.guests) > 1 ? "s" : ""}) a bien été enregistrée. Au plaisir de vous retrouver à l'ENIS.`
            : `Merci ${payload.name} d'avoir pris le temps de répondre. Nous penserons bien à vous lors de cette soutenance.`;
      }
      successBox?.classList.add("is-visible");
    });

    updateSavedBadge(loadSaved());
  }

  /* ------------------------------------------------------------------------
     Initialisation
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", async () => {
    await loadEnvOverrides();
    hydrateFromConfig();
    initEnvelopeAndAudio();
    initCountdown();
    initScrollReveals();
    initRsvpModal();
  });
})();
