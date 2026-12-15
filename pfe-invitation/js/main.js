(function () {
  "use strict";

  const cfg = window.INVITATION_CONFIG || {};
  const copy = window.INVITATION_ENV || {};
  const STORAGE_KEY = "pfe_rsvp_wiem_hnia_v1";

  function getCopy(key) {
    return typeof copy[key] === "string" ? copy[key] : "";
  }

  function formatCopy(key, values) {
    return getCopy(key).replace(/\{(\w+)\}/g, (_match, name) =>
      String(values[name] ?? "")
    );
  }

  function hydrateEnvMarkup() {
    document.querySelectorAll("[data-env-text]").forEach((el) => {
      el.textContent = getCopy(el.dataset.envText);
    });

    const attributeBindings = [
      ["data-env-aria-label", "aria-label"],
      ["data-env-title", "title"],
      ["data-env-alt", "alt"],
      ["data-env-placeholder", "placeholder"],
      ["data-env-content", "content"],
    ];
    attributeBindings.forEach(([dataAttribute, attribute]) => {
      document.querySelectorAll(`[${dataAttribute}]`).forEach((el) => {
        el.setAttribute(attribute, getCopy(el.getAttribute(dataAttribute)));
      });
    });
  }

  function escapeSvgText(value) {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&apos;",
    };
    return value.replace(/[&<>"']/g, (character) => entities[character]);
  }

  function colorValue(key, fallback) {
    const value = getCopy(key);
    return /^#[\da-f]{6}$/i.test(value) ? value : fallback;
  }

  function hydratePageMetadata() {
    document.title = formatCopy("TEXT_PAGE_TITLE_TEMPLATE", {
      title: cfg.title || "",
      candidate: cfg.candidate?.fullName || "",
      institutionShort: cfg.institutionShort || "",
      year: cfg.academicYear || "",
    });

    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.content = formatCopy("TEXT_PAGE_DESCRIPTION_TEMPLATE", {
        subtitle: cfg.subtitle || "",
        candidate: cfg.candidate?.fullName || "",
        institution: cfg.institution || "",
        year: cfg.academicYear || "",
      });
    }

    const favicon = document.getElementById("siteFavicon");
    const monogram = cfg.candidate?.monogram || "";
    if (favicon && monogram) {
      const svg = [
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">',
        `<circle cx="32" cy="32" r="30" fill="${colorValue("COLOR_BURGUNDY", "#690D24")}" stroke="${colorValue("COLOR_GOLD", "#D4AF37")}" stroke-width="3"/>`,
        `<text x="32" y="40" text-anchor="middle" font-family="Georgia,serif" font-size="24" fill="${colorValue("COLOR_IVORY", "#FAF7F0")}">${escapeSvgText(monogram)}</text>`,
        "</svg>",
      ].join("");
      favicon.href = `data:image/svg+xml,${encodeURIComponent(svg)}`;
    }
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
        sched.push({ time: env[tk] || getCopy("TEXT_SCHEDULE_TIME_FALLBACK"), label: env[lk] });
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
    // NOUVEAU : numéro WhatsApp qui reçoit les réponses (indicatif pays, sans + ni espaces)
    if (has("RSVP_WHATSAPP_NUMBER")) cfg.rsvp.whatsappNumber = env.RSVP_WHATSAPP_NUMBER;

    if (has("FOOTER_CLOSING_LINE")) cfg.footer.closingLine = env.FOOTER_CLOSING_LINE;
    if (has("FOOTER_SIGNATURE")) cfg.footer.signature = env.FOOTER_SIGNATURE;

    const rootStyle = document.documentElement.style;
    if (env.COLOR_BURGUNDY) rootStyle.setProperty("--burgundy", env.COLOR_BURGUNDY);
    if (env.COLOR_DARK_BURGUNDY) rootStyle.setProperty("--dark-burgundy", env.COLOR_DARK_BURGUNDY);
    if (env.COLOR_IVORY) rootStyle.setProperty("--ivory", env.COLOR_IVORY);
    if (env.COLOR_CHAMPAGNE) rootStyle.setProperty("--champagne", env.COLOR_CHAMPAGNE);
    if (env.COLOR_GOLD) rootStyle.setProperty("--gold", env.COLOR_GOLD);
  }

  function loadEnvOverrides() {
    applyEnvToConfig(window.INVITATION_ENV || {});
  }

  /* ------------------------------------------------------------------------
     1. Hydratation du contenu depuis js/config.js
     ------------------------------------------------------------------------ */
  function hydrateFromConfig() {
    hydrateEnvMarkup();
    hydratePageMetadata();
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

    setText("heroTitle", cfg.title || "");
    setText(
      "heroInstitution",
      formatCopy("TEXT_HERO_INSTITUTION_TEMPLATE", {
        institution: cfg.institutionShort || "",
        year: cfg.academicYear || "",
      })
    );
    setText(
      "heroDateLine",
      formatCopy("TEXT_HERO_DATE_LINE_TEMPLATE", {
        date: cfg.defense?.dateDisplay || "",
        time: cfg.defense?.timeDisplay || "",
      })
    );
    setText("heroFirstName", cfg.candidate?.firstName || "");
    setText("heroLastName", cfg.candidate?.lastName || "");

    setText(
      "crestBadge",
      formatCopy("TEXT_CREST_BADGE_TEMPLATE", {
        monogram: cfg.candidate?.monogram || "",
        year: cfg.academicYear || "",
      })
    );
    setText("welcomeHeadline", cfg.welcome?.headline || "");
    setText("welcomeSubheadline", cfg.welcome?.subheadline || "");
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
        timeEl.textContent = item.time || getCopy("TEXT_SCHEDULE_TIME_FALLBACK");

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
    setText("venueName", cfg.venue?.name || cfg.institution || "");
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
    setText("dressCodeTitle", cfg.notes?.dressCodeTitle || "");
    setText("dressCodeText", cfg.notes?.dressCodeText || "");
    setText("guestNoteTitle", cfg.notes?.guestNoteTitle || "");
    setText("guestNoteText", cfg.notes?.guestNoteText || "");

    // RSVP
    setText("rsvpTitle", cfg.rsvp?.title || "");
    setText("rsvpSubtitle", cfg.rsvp?.subtitle || "");
    setText("rsvpModalTitle", cfg.rsvp?.modalTitle || "");
    const deadlineEl = document.getElementById("rsvpModalDeadline");
    if (deadlineEl) {
      const dl = (cfg.defense?.rsvpDeadline || "").trim();
      deadlineEl.textContent =
        dl && dl !== getCopy("TEXT_SCHEDULE_TIME_FALLBACK")
          ? formatCopy("TEXT_RSVP_DEADLINE_TEMPLATE", { deadline: dl })
          : getCopy("TEXT_RSVP_DEADLINE_UNSET");
    }

    // Footer
    setText("footerClosing", cfg.footer?.closingLine || "");
    setText("footerSignature", cfg.footer?.signature || cfg.candidate?.fullName || "");
    setText(
      "footerInstitution",
      formatCopy("TEXT_FOOTER_INSTITUTION_TEMPLATE", {
        institution: cfg.institution || "",
        year: cfg.academicYear || "",
      })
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
        audioControl?.setAttribute("aria-label", getCopy("TEXT_AUDIO_PLAY_LABEL"));
      } else {
        iconPlay.style.display = "none";
        iconPause.style.display = "block";
        audioControl?.setAttribute("aria-label", getCopy("TEXT_AUDIO_PAUSE_LABEL"));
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
        }).catch(() => { });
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
        audio.play().then(syncAudioIcons).catch(() => { });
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
     3. Date révélée en grattant les cartes
     ------------------------------------------------------------------------ */
  function initDateReveal() {
    const grid = document.getElementById("dateScratchGrid");
    const instruction = document.querySelector(".date-reveal-instruction");
    const status = document.getElementById("dateRevealStatus");
    if (!grid || !instruction || !status) return;

    const rawIso = (cfg.defense?.targetDateIso || "").trim();
    const match = rawIso.match(/^(\d{4})-(\d{2})-(\d{2})(?:T.*)?$/);
    let dateParts = null;

    if (match) {
      const year = Number(match[1]);
      const month = Number(match[2]);
      const day = Number(match[3]);
      const date = new Date(Date.UTC(year, month - 1, day));
      if (
        date.getUTCFullYear() === year &&
        date.getUTCMonth() === month - 1 &&
        date.getUTCDate() === day
      ) {
        dateParts = {
          day: String(day).padStart(2, "0"),
          month: new Intl.DateTimeFormat("fr-FR", {
            month: "long",
            timeZone: "UTC",
          }).format(date).toLocaleUpperCase("fr-FR"),
          year: String(year),
        };
      }
    }

    const items = Array.from(grid.querySelectorAll(".date-scratch-item"));
    instruction.textContent = dateParts
      ? getCopy("TEXT_DATE_SCRATCH_INSTRUCTION")
      : getCopy("TEXT_DATE_PENDING_INSTRUCTION");

    let revealedCount = 0;
    const timeDisplay = (cfg.defense?.timeDisplay || "").trim();
    const hasTime = timeDisplay && timeDisplay !== getCopy("TEXT_UNCONFIRMED_TIME");
    status.textContent = hasTime
      ? formatCopy("TEXT_DATE_TIME_STATUS_TEMPLATE", { time: timeDisplay })
      : "";

    function paintCover(ctx, width, height) {
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, "rgba(110, 17, 42, 0.8)");
      gradient.addColorStop(0.48, "rgba(139, 34, 61, 0.76)");
      gradient.addColorStop(1, "rgba(92, 12, 33, 0.82)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      ctx.strokeStyle = "rgba(255, 240, 233, 0.24)";
      ctx.lineWidth = 2;
      for (let x = -height; x < width + height; x += 18) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + height * 0.7, height);
        ctx.stroke();
      }

      ctx.strokeStyle = "rgba(255, 240, 233, 0.65)";
      ctx.lineWidth = 1;
      ctx.strokeRect(1, 1, width - 2, height - 2);
    }

    items.forEach((item) => {
      const value = item.querySelector(".date-scratch-value");
      const canvas = item.querySelector(".date-scratch-cover");
      const part = canvas?.dataset.datePart;
      const dateValue = dateParts?.[part] || getCopy("TEXT_DATE_UNSET_VALUE");
      if (!value || !canvas) return;

      value.textContent = dateValue;
      value.setAttribute("aria-hidden", "true");
      const label = item.querySelector(".date-scratch-label")?.textContent || part;
      canvas.setAttribute(
        "aria-label",
        formatCopy("TEXT_DATE_CARD_ARIA_LABEL_TEMPLATE", {
          part: label.toLocaleLowerCase("fr-FR"),
        })
      );

      const bounds = canvas.getBoundingClientRect();
      const pixelRatio = window.devicePixelRatio || 1;
      canvas.width = Math.round(bounds.width * pixelRatio);
      canvas.height = Math.round(bounds.height * pixelRatio);
      const context = canvas.getContext("2d");
      context.scale(pixelRatio, pixelRatio);
      paintCover(context, bounds.width, bounds.height);

      let isDrawing = false;
      let activePointerId = null;
      let lastPoint = null;
      let progressChecks = 0;
      let isRevealed = false;

      function getPoint(event) {
        const rect = canvas.getBoundingClientRect();
        return { x: event.clientX - rect.left, y: event.clientY - rect.top };
      }

      function scratchAt(point) {
        context.globalCompositeOperation = "destination-out";
        context.lineCap = "round";
        context.lineJoin = "round";
        context.lineWidth = 48;
        if (lastPoint) {
          context.beginPath();
          context.moveTo(lastPoint.x, lastPoint.y);
          context.lineTo(point.x, point.y);
          context.stroke();
        }
        context.beginPath();
        context.arc(point.x, point.y, 24, 0, Math.PI * 2);
        context.fill();
        context.globalCompositeOperation = "source-over";
        lastPoint = point;

        progressChecks += 1;
        if (progressChecks % 8 !== 0) return;
        const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
        let transparent = 0;
        let sampled = 0;
        for (let i = 3; i < pixels.length; i += 4 * 12) {
          sampled += 1;
          if (pixels[i] < 32) transparent += 1;
        }
        if (sampled && transparent / sampled >= 0.4) revealCard();
      }

      function revealCard() {
        if (isRevealed) return;
        isRevealed = true;
        value.classList.add("is-revealed");
        const moveFocus = document.activeElement === canvas;
        canvas.classList.add("is-cleared");
        setTimeout(() => {
          canvas.hidden = true;
          value.removeAttribute("aria-hidden");
          if (moveFocus) {
            value.tabIndex = -1;
            value.focus({ preventScroll: true });
          }
        }, 560);

        revealedCount += 1;
        if (revealedCount === items.length) {
          instruction.textContent = dateParts
            ? getCopy("TEXT_DATE_REVEALED_MESSAGE")
            : getCopy("TEXT_DATE_STILL_PENDING_MESSAGE");
          status.textContent = hasTime
            ? formatCopy("TEXT_DATE_TIME_STATUS_TEMPLATE", { time: timeDisplay })
            : dateParts
              ? getCopy("TEXT_DATE_REVEALED_STATUS")
              : "";
        }
      }

      canvas.addEventListener("pointerdown", (event) => {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        event.preventDefault();
        isDrawing = true;
        activePointerId = event.pointerId;
        canvas.setPointerCapture(event.pointerId);
        scratchAt(getPoint(event));
      });
      canvas.addEventListener("pointermove", (event) => {
        if (!isDrawing || event.pointerId !== activePointerId) return;
        scratchAt(getPoint(event));
      });
      const stopDrawing = (event) => {
        if (event.pointerId !== activePointerId) return;
        isDrawing = false;
        activePointerId = null;
        lastPoint = null;
      };
      canvas.addEventListener("pointerup", stopDrawing);
      canvas.addEventListener("pointercancel", stopDrawing);
      canvas.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        revealCard();
      });
    });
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
     5. Modale & Formulaire RSVP + envoi par WhatsApp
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

    /* ---- WhatsApp ---- */

    // Construit le lien wa.me avec le message pré-rempli
    function buildWhatsAppUrl(payload) {
      const number = String(cfg.rsvp?.whatsappNumber || "").replace(/\D/g, "");
      if (!number) return "";

      const lines = [
        `*Réponse RSVP – ${cfg.title || "Invitation"}*`,
        "",
        `👤 Nom : ${payload.name}`,
        `✅ Présence : ${payload.attending === "yes" ? "Je serai présent(e)" : "Je ne pourrai pas venir"
        }`,
      ];
      if (payload.attending === "yes") {
        lines.push(`👥 Nombre de personnes : ${payload.guests}`);
      }
      if (payload.contact) lines.push(`📞 Contact : ${payload.contact}`);
      if (payload.message) lines.push(`💬 Message : ${payload.message}`);

      return `https://wa.me/${number}?text=${encodeURIComponent(lines.join("\n"))}`;
    }

    // Récupère (ou crée automatiquement) le bouton de secours dans la boîte de succès
    function ensureWhatsAppLink() {
      let link = document.getElementById("rsvpWhatsappLink");
      if (!link && successBox) {
        link = document.createElement("a");
        link.id = "rsvpWhatsappLink";
        link.className = "btn";
        link.target = "_blank";
        link.rel = "noopener";
        link.style.cssText =
          "display:none;margin-top:14px;text-align:center;text-decoration:none;";
        link.textContent =
          getCopy("TEXT_RSVP_WHATSAPP_BUTTON") || "Envoyer ma réponse sur WhatsApp";
        successBox.appendChild(link);
      }
      return link;
    }

    function sendToWhatsApp(payload) {
      const waUrl = buildWhatsAppUrl(payload);
      const waLink = ensureWhatsAppLink();

      if (waLink) {
        if (waUrl) {
          waLink.href = waUrl;
          waLink.style.display = "inline-block";
        } else {
          waLink.style.display = "none";
        }
      }
      // Ouverture automatique (le bouton sert de secours si le navigateur la bloque)
      if (waUrl) window.open(waUrl, "_blank", "noopener");
    }

    /* ---- Fin WhatsApp ---- */

    function updateSavedBadge(data) {
      if (!savedBadge) return;
      if (!data) {
        savedBadge.style.display = "none";
        return;
      }
      const statusTemplate =
        data.attending === "yes"
          ? "TEXT_RSVP_SAVED_CONFIRMED_TEMPLATE"
          : "TEXT_RSVP_SAVED_DECLINED_TEMPLATE";
      savedBadge.textContent = formatCopy(statusTemplate, { name: data.name || "" });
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
        if (nameError) {
          nameError.textContent = getCopy("TEXT_RSVP_NAME_REQUIRED_ERROR");
        }
        valid = false;
      }
      if (!attendingEl) {
        if (attendError)
          attendError.textContent = getCopy("TEXT_RSVP_ATTENDING_REQUIRED_ERROR");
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
        const guestCount = Number(payload.guests);
        successText.textContent =
          payload.attending === "yes"
            ? formatCopy(
              guestCount > 1
                ? "TEXT_RSVP_SUCCESS_ATTENDING_PLURAL_TEMPLATE"
                : "TEXT_RSVP_SUCCESS_ATTENDING_SINGLE_TEMPLATE",
              { name: payload.name, guestCount: String(guestCount) }
            )
            : formatCopy("TEXT_RSVP_SUCCESS_DECLINED_TEMPLATE", {
              name: payload.name,
            });
      }
      successBox?.classList.add("is-visible");

      // Envoi de la réponse par WhatsApp
      sendToWhatsApp(payload);
    });

    updateSavedBadge(loadSaved());
  }

  /* ------------------------------------------------------------------------
     Initialisation
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    loadEnvOverrides();
    hydrateFromConfig();
    initEnvelopeAndAudio();
    initDateReveal();
    initScrollReveals();
    initRsvpModal();
  });
})();