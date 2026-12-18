/**
 * Meridian Health System — Main Application Logic
 * 1st-Semester Front-End Project (Vanilla JavaScript)
 *
 * Handles:
 * 1. Scroll progress bar, header shadow & IntersectionObserver scroll-reveal animations
 * 2. Hero stat count-up animations
 * 3. Dynamic rendering & filtering for Services, Doctors, Care Navigator, and Locations
 * 4. Multi-step Appointment Booking wizard with localStorage persistence
 * 5. Interactive Patient Portal (Vitals, Appointments, Labs, Prescriptions, Messaging)
 */

(function () {
  "use strict";

  const DATA = window.MERIDIAN_DATA;
  const STORAGE_KEY = "meridian_health_patients_v2";

  const TIME_SLOTS = [
    "9:00 AM", "9:45 AM", "10:30 AM", "11:15 AM",
    "1:30 PM", "2:15 PM", "3:30 PM", "4:15 PM"
  ];

  // ==================== 1. APPLICATION STATE & JS PATIENT STORE ====================
  let { activePatientId, patients: patientsStore } = loadAuthStore();
  DATA.patients = patientsStore;
  window.MERIDIAN_PATIENTS = patientsStore;
  let portalState = getActivePatientRecord() || cloneDefaultPortalState();

  const uiState = {
    activeView: "public",
    activePortalTab: "overview",
    doctorQuery: "",
    doctorSpecialty: "all",
    doctorAvailability: "all",
    activeSymptomId: DATA.symptoms[0].id,
    locationType: "all",
    booking: {
      step: 1,
      visitType: "In-Person Clinic",
      specialty: DATA.services[0].name,
      doctorId: DATA.doctors[0].id,
      dateLabel: "",
      timeLabel: TIME_SLOTS[2]
    }
  };

  let revealObserver = null;

  // ==================== 2. STORAGE & SAFETY HELPERS ====================
  function cloneDefaultPatients() {
    return JSON.parse(JSON.stringify(DATA.patients || []));
  }

  function cloneDefaultPortalState() {
    return JSON.parse(JSON.stringify(DATA.defaultPortalState));
  }

  function normalizeRecord(rawRecord) {
    const fallback = cloneDefaultPortalState();
    return {
      id: rawRecord?.id || `pat-${Date.now()}`,
      pin: String(rawRecord?.pin || "1234"),
      patient: {
        ...fallback.patient,
        ...(rawRecord?.patient || {})
      },
      vitals: {
        ...fallback.vitals,
        ...(rawRecord?.vitals || {})
      },
      appointments: Array.isArray(rawRecord?.appointments) ? rawRecord.appointments : [],
      labs: Array.isArray(rawRecord?.labs) ? rawRecord.labs : [],
      prescriptions: Array.isArray(rawRecord?.prescriptions) ? rawRecord.prescriptions : [],
      messages: Array.isArray(rawRecord?.messages) ? rawRecord.messages : []
    };
  }

  function loadAuthStore() {
    const defaults = cloneDefaultPatients().map(normalizeRecord);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { activePatientId: null, patients: defaults };
      const parsed = JSON.parse(raw);
      const list = Array.isArray(parsed?.patients)
        ? parsed.patients.map(normalizeRecord)
        : defaults;
      const activeId =
        parsed?.activePatientId && list.some((p) => p.id === parsed.activePatientId)
          ? parsed.activePatientId
          : null;
      return { activePatientId: activeId, patients: list };
    } catch {
      return { activePatientId: null, patients: defaults };
    }
  }

  function getActivePatientRecord() {
    if (!activePatientId) return null;
    return patientsStore.find((p) => p.id === activePatientId) || null;
  }

  function syncPortalFromActive() {
    portalState = getActivePatientRecord() || cloneDefaultPortalState();
  }

  function savePortalState() {
    DATA.patients = patientsStore;
    window.MERIDIAN_PATIENTS = patientsStore;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          activePatientId,
          patients: patientsStore
        })
      );
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // ==================== 3. DOM REFERENCES ====================
  const siteHeader = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");
  const publicView = document.getElementById("publicView");
  const portalView = document.getElementById("portalView");
  const portalToggleBtn = document.getElementById("portalToggleBtn");
  const portalApptBadge = document.getElementById("portalApptBadge");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  const servicesGrid = document.getElementById("servicesGrid");
  const doctorsGrid = document.getElementById("doctorsGrid");
  const doctorResultsMeta = document.getElementById("doctorResultsMeta");
  const doctorSearchInput = document.getElementById("doctorSearchInput");
  const specialtyFilter = document.getElementById("specialtyFilter");
  const availabilityFilter = document.getElementById("availabilityFilter");

  const symptomTabs = document.getElementById("symptomTabs");
  const symptomResult = document.getElementById("symptomResult");
  const locationsGrid = document.getElementById("locationsGrid");

  // ==================== 4. INITIALIZATION ====================
  function init() {
    setupScrollObserver();
    populateSpecialtySelects();
    renderServices();
    renderDoctors();
    renderSymptomNavigator(false);
    renderLocations();
    updateAuthUI();
    renderPortalAll();
    updatePortalBadge();
    bindEvents();
    observeReveals();
    animateStatCounters();
    updateScrollUI();
  }

  // ==================== 5. ANIMATIONS (SCROLL & COUNTERS) ====================
  function setupScrollObserver() {
    if (!("IntersectionObserver" in window)) return;

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
  }

  function observeReveals() {
    const elements = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!revealObserver) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    elements.forEach((el) => revealObserver.observe(el));
  }

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }
    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", scrollTop > 16);
    }
  }

  function animateStatCounters() {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const statEls = document.querySelectorAll("[data-count-to]");

    statEls.forEach((el) => {
      const target = Number(el.dataset.countTo);
      const decimals = Number(el.dataset.countDecimals || 0);
      const suffix = el.dataset.countSuffix || "";

      if (reducedMotion || Number.isNaN(target)) {
        el.textContent = `${target.toFixed(decimals)}${suffix}`;
        return;
      }

      const duration = 900;
      const startTime = performance.now();

      function tick(now) {
        const elapsed = Math.min(1, (now - startTime) / duration);
        // Ease-out cubic curve for smooth deceleration
        const eased = 1 - Math.pow(1 - elapsed, 3);
        const current = target * eased;
        el.textContent = `${current.toFixed(decimals)}${suffix}`;

        if (elapsed < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = `${target.toFixed(decimals)}${suffix}`;
        }
      }

      requestAnimationFrame(tick);
    });
  }

  function populateSpecialtySelects() {
    const doctorSpecialties = Array.from(new Set(DATA.doctors.map((d) => d.specialty)));

    specialtyFilter.innerHTML =
      `<option value="all">All Specialties</option>` +
      doctorSpecialties
        .map((spec) => `<option value="${escapeHtml(spec)}">${escapeHtml(spec)}</option>`)
        .join("");

    const bookingSpecSelect = document.getElementById("bookingSpecialty");
    bookingSpecSelect.innerHTML = doctorSpecialties
      .map((spec) => `<option value="${escapeHtml(spec)}">${escapeHtml(spec)}</option>`)
      .join("");

    ["patientInfoDoctor", "regDoctor"].forEach((selectId) => {
      const docSelect = document.getElementById(selectId);
      if (docSelect) {
        docSelect.innerHTML = DATA.doctors
          .map((doc) => `<option value="${escapeHtml(doc.name)}">${escapeHtml(doc.name)} (${escapeHtml(doc.specialty)})</option>`)
          .join("");
      }
    });
  }

  // ==================== 6. VIEW SWITCHING & AUTH ====================
  function updateAuthUI() {
    const activeRecord = getActivePatientRecord();
    const labelEl = document.getElementById("portalToggleLabel");
    const namePillEl = document.getElementById("headerPatientName");
    const mobilePortalBtn = document.getElementById("mobilePortalBtn");

    if (activeRecord) {
      const name = activeRecord.patient.fullName;
      if (labelEl) labelEl.textContent = "Portal:";
      if (namePillEl) {
        namePillEl.textContent = name;
        namePillEl.hidden = false;
      }
      portalApptBadge.hidden = false;
      if (mobilePortalBtn) {
        mobilePortalBtn.innerHTML = `Patient Portal (<span class="patient-inline-highlight">${escapeHtml(name)}</span>)`;
      }
    } else {
      if (labelEl) labelEl.textContent = "Patient Login";
      if (namePillEl) {
        namePillEl.textContent = "";
        namePillEl.hidden = true;
      }
      portalApptBadge.hidden = true;
      if (mobilePortalBtn) {
        mobilePortalBtn.textContent = "Patient Login";
      }
    }
  }

  function setAuthTab(tabName) {
    document.querySelectorAll("[data-auth-tab]").forEach((btn) => {
      const active = btn.dataset.authTab === tabName;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    if (loginForm) loginForm.hidden = tabName !== "signin";
    if (registerForm) registerForm.hidden = tabName !== "register";
  }

  function openLoginModal(defaultTab) {
    const loginErr = document.getElementById("loginError");
    const regErr = document.getElementById("registerError");
    if (loginErr) loginErr.hidden = true;
    if (regErr) regErr.hidden = true;
    const initialTab = defaultTab || (patientsStore.length === 0 ? "register" : "signin");
    setAuthTab(initialTab);
    openModal("loginModal");
  }

  function switchMainView(targetView, scrollTargetId) {
    if (targetView === "portal" && !getActivePatientRecord()) {
      closeMobileDrawer();
      openLoginModal();
      return;
    }

    uiState.activeView = targetView;
    const isPortal = targetView === "portal";

    publicView.hidden = isPortal;
    portalView.hidden = !isPortal;
    portalToggleBtn.classList.toggle("is-active", isPortal);
    portalToggleBtn.setAttribute("aria-pressed", String(isPortal));

    closeMobileDrawer();

    if (isPortal) {
      renderPortalAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (scrollTargetId) {
      observeReveals();
      const el = document.querySelector(scrollTargetId);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function switchPortalTab(tabKey) {
    uiState.activePortalTab = tabKey;

    document.querySelectorAll("[data-portal-tab]").forEach((btn) => {
      const active = btn.dataset.portalTab === tabKey;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const panelMap = {
      overview: "portalTabOverview",
      appointments: "portalTabAppointments",
      labs: "portalTabLabs",
      prescriptions: "portalTabPrescriptions",
      messages: "portalTabMessages"
    };

    Object.entries(panelMap).forEach(([key, panelId]) => {
      const panel = document.getElementById(panelId);
      if (panel) {
        panel.hidden = key !== tabKey;
        panel.classList.toggle("is-active", key === tabKey);
      }
    });
  }

  function closeMobileDrawer() {
    mobileDrawer.hidden = true;
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  }

  // ==================== 7. SERVICES SECTION ====================
  function renderServices() {
    servicesGrid.innerHTML = DATA.services
      .map(
        (svc, index) => `
      <article class="service-card reveal" style="--reveal-delay: ${(index % 4) * 70}ms;">
        ${
          svc.image
            ? `<div class="service-card__media">
                <img src="${escapeHtml(svc.image)}" alt="${escapeHtml(svc.name)} department" loading="lazy" />
                <div class="service-card__icon service-card__icon--overlay" aria-hidden="true">${svc.icon}</div>
              </div>`
            : `<div class="service-card__icon" aria-hidden="true">${svc.icon}</div>`
        }
        <div>
          <h3>${escapeHtml(svc.name)}</h3>
          <p>${escapeHtml(svc.shortDesc)}</p>
        </div>
        <div class="service-card__actions">
          <button type="button" class="text-link" data-service-detail="${escapeHtml(svc.id)}">
            Learn more
          </button>
          <button type="button" class="btn btn--ghost btn--sm" data-filter-specialty="${escapeHtml(svc.name)}">
            Doctors &rarr;
          </button>
        </div>
      </article>
    `
      )
      .join("");
    observeReveals();
  }

  function openServiceDetailModal(serviceId) {
    const svc = DATA.services.find((s) => s.id === serviceId);
    if (!svc) return;

    document.getElementById("detailModalTag").textContent = "Clinical Department";
    document.getElementById("detailModalTitle").textContent = svc.name;
    document.getElementById("detailModalBody").innerHTML = `
      ${svc.image ? `<img class="detail-modal-media" src="${escapeHtml(svc.image)}" alt="${escapeHtml(svc.name)} department" />` : ""}
      <p style="color: var(--text-secondary); margin-bottom: 1rem;">${escapeHtml(svc.overview)}</p>
      <div class="booking-summary-box" style="margin-bottom: 1.25rem;">
        <strong>Typical Access Wait:</strong> ${escapeHtml(svc.waitAvg)}
      </div>
      <div class="modal-footer" style="padding-top: 0.75rem;">
        <button type="button" class="btn btn--outline" data-close-modal="detailModal">Close</button>
        <button type="button" class="btn btn--primary" id="detailBookSpecialtyBtn">Book ${escapeHtml(svc.name)}</button>
      </div>
    `;

    openModal("detailModal");
    document.getElementById("detailBookSpecialtyBtn").addEventListener("click", () => {
      closeModal("detailModal");
      openBookingModal({ specialty: svc.name });
    });
  }

  // ==================== 8. DOCTORS DIRECTORY ====================
  function getFilteredDoctors() {
    const q = uiState.doctorQuery.trim().toLowerCase();

    return DATA.doctors.filter((doc) => {
      const matchesQuery =
        !q ||
        doc.name.toLowerCase().includes(q) ||
        doc.specialty.toLowerCase().includes(q) ||
        doc.title.toLowerCase().includes(q) ||
        doc.campus.toLowerCase().includes(q) ||
        doc.languages.some((l) => l.toLowerCase().includes(q));

      const matchesSpec =
        uiState.doctorSpecialty === "all" || doc.specialty === uiState.doctorSpecialty;

      const matchesAvail =
        uiState.doctorAvailability === "all" ||
        doc.availability.includes(uiState.doctorAvailability);

      return matchesQuery && matchesSpec && matchesAvail;
    });
  }

  function renderDoctors() {
    const filtered = getFilteredDoctors();
    doctorResultsMeta.textContent = `Showing ${filtered.length} of ${DATA.doctors.length} board-certified clinicians`;

    if (filtered.length === 0) {
      doctorsGrid.innerHTML = `
        <div class="empty-state">
          <h3>No matching clinicians found</h3>
          <p style="margin: 0.5rem 0 1rem;">Try clearing one of your filters or searching another specialty.</p>
          <button type="button" class="btn btn--outline" id="emptyResetBtn">Clear all filters</button>
        </div>
      `;
      document.getElementById("emptyResetBtn").addEventListener("click", resetDoctorFilters);
      return;
    }

    doctorsGrid.innerHTML = filtered
      .map(
        (doc, index) => `
      <article class="doctor-card reveal" style="--reveal-delay: ${(index % 3) * 75}ms;">
        <div class="doctor-card__head">
          ${
            doc.image
              ? `<img class="avatar avatar--img" src="${escapeHtml(doc.image)}" alt="${escapeHtml(doc.name)}" loading="lazy" />`
              : `<div class="avatar avatar--${escapeHtml(doc.accent)}" aria-hidden="true">${escapeHtml(doc.initials)}</div>`
          }
          <div>
            <h3 class="doctor-card__name">${escapeHtml(doc.name)}</h3>
            <div class="doctor-card__spec">${escapeHtml(doc.specialty)} &bull; ${escapeHtml(doc.experience)}</div>
            <div class="doctor-card__rating">&#9733; ${escapeHtml(doc.rating)} (${doc.reviews} patient reviews)</div>
          </div>
        </div>

        <div class="doctor-card__meta">
          <div><strong>Focus:</strong> ${escapeHtml(doc.title)}</div>
          <div><strong>Campus:</strong> ${escapeHtml(doc.campus)}</div>
          <div><strong>Languages:</strong> ${escapeHtml(doc.languages.join(", "))}</div>
          <div><strong>Next Opening:</strong> <span style="color: var(--teal-700); font-weight: 600;">${escapeHtml(doc.nextSlot)}</span></div>
        </div>

        <div class="doctor-card__badges">
          ${doc.availability
            .map((tag) => `<span class="badge badge--teal">${escapeHtml(tag)}</span>`)
            .join("")}
        </div>

        <div class="doctor-card__footer">
          <button type="button" class="btn btn--outline btn--sm" data-doctor-detail="${escapeHtml(doc.id)}">
            Profile
          </button>
          <button type="button" class="btn btn--primary btn--sm" style="flex: 1;" data-open-booking="${escapeHtml(doc.id)}">
            Book Visit
          </button>
        </div>
      </article>
    `
      )
      .join("");
    observeReveals();
  }

  function resetDoctorFilters() {
    uiState.doctorQuery = "";
    uiState.doctorSpecialty = "all";
    uiState.doctorAvailability = "all";
    doctorSearchInput.value = "";
    specialtyFilter.value = "all";
    availabilityFilter.value = "all";
    renderDoctors();
  }

  function openDoctorDetailModal(doctorId) {
    const doc = DATA.doctors.find((d) => d.id === doctorId);
    if (!doc) return;

    document.getElementById("detailModalTag").textContent = doc.specialty;
    document.getElementById("detailModalTitle").textContent = doc.name;
    document.getElementById("detailModalBody").innerHTML = `
      <div class="doctor-card__head" style="margin-bottom: 1rem;">
        ${
          doc.image
            ? `<img class="avatar avatar--lg avatar--img" src="${escapeHtml(doc.image)}" alt="${escapeHtml(doc.name)}" />`
            : `<div class="avatar avatar--lg avatar--${escapeHtml(doc.accent)}" aria-hidden="true">${escapeHtml(doc.initials)}</div>`
        }
        <div>
          <p style="font-weight: 600;">${escapeHtml(doc.title)}</p>
          <p style="font-size: 0.875rem; color: var(--text-muted);">${escapeHtml(doc.campus)} &bull; ${escapeHtml(doc.experience)} experience</p>
          <p style="font-size: 0.875rem; color: var(--teal-700); font-weight: 600; margin-top: 0.2rem;">Next opening: ${escapeHtml(doc.nextSlot)}</p>
        </div>
      </div>
      <p style="color: var(--text-secondary); margin-bottom: 1rem;">${escapeHtml(doc.bio)}</p>
      <p style="font-size: 0.88rem; color: var(--text-secondary);"><strong>Spoken Languages:</strong> ${escapeHtml(doc.languages.join(", "))}</p>
      <div class="modal-footer">
        <button type="button" class="btn btn--outline" data-close-modal="detailModal">Close</button>
        <button type="button" class="btn btn--primary" id="detailBookDocBtn">Schedule with ${escapeHtml(doc.name.split(",")[0])}</button>
      </div>
    `;

    openModal("detailModal");
    document.getElementById("detailBookDocBtn").addEventListener("click", () => {
      closeModal("detailModal");
      openBookingModal({ doctorId: doc.id });
    });
  }

  // ==================== 9. CARE NAVIGATOR ====================
  function renderSymptomNavigator(animateSwitch = true) {
    symptomTabs.innerHTML = DATA.symptoms
      .map(
        (sym) => `
      <button
        type="button"
        class="symptom-tab ${sym.id === uiState.activeSymptomId ? "is-active" : ""}"
        role="tab"
        aria-selected="${sym.id === uiState.activeSymptomId}"
        data-symptom-id="${escapeHtml(sym.id)}"
      >
        ${escapeHtml(sym.label)}
      </button>
    `
      )
      .join("");

    const active = DATA.symptoms.find((s) => s.id === uiState.activeSymptomId) || DATA.symptoms[0];

    if (animateSwitch) {
      symptomResult.classList.remove("is-switching");
      void symptomResult.offsetWidth; // Reflow to restart keyframe animation cleanly
      symptomResult.classList.add("is-switching");
    }

    symptomResult.innerHTML = `
      ${active.image ? `<img class="symptom-result__banner" src="${escapeHtml(active.image)}" alt="${escapeHtml(active.label)}" />` : ""}
      <div class="symptom-result__level">
        <span class="badge ${escapeHtml(active.tierBadge)}">${escapeHtml(active.tier)}</span>
        <span style="font-size: 0.82rem; font-weight: 600; color: var(--text-muted);">Est. Wait: ${escapeHtml(active.wait)}</span>
      </div>
      <h3>${escapeHtml(active.label)}</h3>
      <p>${escapeHtml(active.summary)}</p>
      <ul class="symptom-checklist">
        ${active.checklist.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ul>
      <div style="display: flex; gap: 0.65rem; flex-wrap: wrap;">
        <button type="button" class="btn btn--primary btn--sm" id="triageBookBtn">
          Book ${escapeHtml(active.recommendedSpecialty)} Visit
        </button>
        <button type="button" class="btn btn--outline btn--sm" id="triageFilterBtn">
          View ${escapeHtml(active.recommendedSpecialty)} Doctors
        </button>
      </div>
    `;

    document.getElementById("triageBookBtn").addEventListener("click", () => {
      openBookingModal({ specialty: active.recommendedSpecialty });
    });

    document.getElementById("triageFilterBtn").addEventListener("click", () => {
      applyDoctorSpecialtyJump(active.recommendedSpecialty);
    });
  }

  function applyDoctorSpecialtyJump(specialtyName) {
    const hasSpec = DATA.doctors.some((d) => d.specialty === specialtyName);
    uiState.doctorSpecialty = hasSpec ? specialtyName : "all";
    specialtyFilter.value = uiState.doctorSpecialty;

    if (!hasSpec) {
      uiState.doctorAvailability = specialtyName === "Virtual Telehealth" ? "Telehealth" : "all";
      availabilityFilter.value = uiState.doctorAvailability;
    }

    renderDoctors();
    document.getElementById("doctors").scrollIntoView({ behavior: "smooth" });
  }

  // ==================== 10. LOCATIONS ====================
  function renderLocations() {
    const filtered = DATA.locations.filter(
      (loc) => uiState.locationType === "all" || loc.type === uiState.locationType
    );

    locationsGrid.innerHTML = filtered
      .map(
        (loc, index) => `
      <article class="location-card reveal" style="--reveal-delay: ${(index % 3) * 75}ms;">
        ${
          loc.image
            ? `<div class="location-card__media">
                <img src="${escapeHtml(loc.image)}" alt="${escapeHtml(loc.name)}" loading="lazy" />
              </div>`
            : ""
        }
        <div class="location-card__top">
          <span class="badge ${escapeHtml(loc.badgeClass)}">${escapeHtml(loc.type)}</span>
          <span style="font-size: 0.8rem; font-weight: 700; color: var(--teal-700);">${escapeHtml(loc.waitTime)}</span>
        </div>
        <h3>${escapeHtml(loc.name)}</h3>
        <p>${escapeHtml(loc.address)}</p>
        <p><strong>Hours:</strong> ${escapeHtml(loc.hours)}</p>
        <div class="location-card__footer">
          <span>${escapeHtml(loc.phone)}</span>
          <button type="button" class="text-link" data-open-booking>Book Visit &rarr;</button>
        </div>
      </article>
    `
      )
      .join("");
    observeReveals();
  }

  // ==================== 11. BOOKING MODAL FLOW ====================
  function getUpcomingDays(count = 5) {
    const days = [];
    const base = new Date();
    for (let i = 0; i < count; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      const dayLabel = i === 0 ? "Today" : i === 1 ? "Tomorrow" : d.toLocaleDateString("en-IN", { weekday: "short" });
      const dateStr = d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
      const shortDate = d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
      days.push({ dayLabel, shortDate, fullDate: dateStr });
    }
    return days;
  }

  function openBookingModal(options = {}) {
    let targetDoc = options.doctorId
      ? DATA.doctors.find((d) => d.id === options.doctorId)
      : null;

    let targetSpecialty = options.specialty || (targetDoc ? targetDoc.specialty : DATA.doctors[0].specialty);
    const availableSpecs = Array.from(new Set(DATA.doctors.map((d) => d.specialty)));
    if (!availableSpecs.includes(targetSpecialty)) {
      targetSpecialty = availableSpecs[0];
    }

    if (!targetDoc) {
      targetDoc = DATA.doctors.find((d) => d.specialty === targetSpecialty) || DATA.doctors[0];
    }

    uiState.booking.step = 1;
    uiState.booking.specialty = targetSpecialty;
    uiState.booking.doctorId = targetDoc.id;

    const days = getUpcomingDays();
    uiState.booking.dateLabel = days[0].fullDate;
    uiState.booking.timeLabel = TIME_SLOTS[2];

    const activeRecord = getActivePatientRecord();
    document.getElementById("bookingSpecialty").value = targetSpecialty;
    syncBookingDoctorDropdown(targetSpecialty, targetDoc.id);
    document.getElementById("patientName").value = activeRecord ? (activeRecord.patient.fullName || "") : "";
    document.getElementById("patientPhone").value = activeRecord ? (activeRecord.patient.phone || "") : "";
    renderBookingDatesAndTimes();
    setBookingStep(1);
    openModal("bookingModal");
  }

  function syncBookingDoctorDropdown(specialty, preferredDocId) {
    const matching = DATA.doctors.filter((d) => d.specialty === specialty);
    const select = document.getElementById("bookingDoctor");

    select.innerHTML = matching
      .map((d) => `<option value="${escapeHtml(d.id)}">${escapeHtml(d.name)} (${escapeHtml(d.nextSlot)})</option>`)
      .join("");

    if (preferredDocId && matching.some((d) => d.id === preferredDocId)) {
      select.value = preferredDocId;
    } else if (matching[0]) {
      select.value = matching[0].id;
    }
    uiState.booking.doctorId = select.value;
  }

  function renderBookingDatesAndTimes() {
    const days = getUpcomingDays();
    const dateStrip = document.getElementById("bookingDateStrip");
    dateStrip.innerHTML = days
      .map(
        (d) => `
      <button
        type="button"
        class="slot-chip ${uiState.booking.dateLabel === d.fullDate ? "is-selected" : ""}"
        data-pick-date="${escapeHtml(d.fullDate)}"
      >
        ${escapeHtml(d.shortDate)}
        <span>${escapeHtml(d.dayLabel)}</span>
      </button>
    `
      )
      .join("");

    const timeGrid = document.getElementById("bookingTimeSlots");
    timeGrid.innerHTML = TIME_SLOTS.map(
      (slot) => `
      <button
        type="button"
        class="slot-chip ${uiState.booking.timeLabel === slot ? "is-selected" : ""}"
        data-pick-time="${escapeHtml(slot)}"
      >
        ${escapeHtml(slot)}
      </button>
    `
    ).join("");
  }

  function setBookingStep(stepNum) {
    uiState.booking.step = stepNum;

    document.querySelectorAll(".booking-step").forEach((panel) => {
      panel.hidden = Number(panel.dataset.step) !== stepNum;
    });

    document.querySelectorAll("[data-step-indicator]").forEach((ind) => {
      const n = Number(ind.dataset.stepIndicator);
      ind.classList.toggle("is-active", n <= stepNum);
    });

    if (stepNum === 3) {
      const doc = DATA.doctors.find((d) => d.id === uiState.booking.doctorId) || DATA.doctors[0];
      const selectedType =
        document.querySelector('input[name="visitType"]:checked')?.value || "In-Person Clinic";
      uiState.booking.visitType = selectedType;

      const campusLabel = selectedType === "Video Telehealth" ? "Meridian Virtual Care Hub" : doc.campus;

      document.getElementById("bookingSummaryBox").innerHTML = `
        <strong>Appointment Summary:</strong><br />
        ${escapeHtml(doc.name)} (${escapeHtml(doc.specialty)}) &bull; ${escapeHtml(selectedType)}<br />
        <strong>${escapeHtml(uiState.booking.dateLabel)} at ${escapeHtml(uiState.booking.timeLabel)}</strong> &bull; ${escapeHtml(campusLabel)}
      `;
    }
  }

  function normalizePhoneDigits(phoneStr) {
    const digits = String(phoneStr || "").replace(/\D/g, "");
    return digits.length > 10 ? digits.slice(-10) : digits;
  }

  function submitBooking(e) {
    e.preventDefault();
    const patientName = document.getElementById("patientName").value.trim();
    const patientPhone = document.getElementById("patientPhone").value.trim();
    const visitReason = document.getElementById("visitReason").value.trim();

    if (!patientName || !patientPhone) {
      showToast("Please enter patient name and mobile phone number.");
      return;
    }

    const doc = DATA.doctors.find((d) => d.id === uiState.booking.doctorId) || DATA.doctors[0];
    const visitType = uiState.booking.visitType;

    const newAppt = {
      id: `appt-${Date.now()}`,
      doctorId: doc.id,
      doctorName: doc.name,
      specialty: doc.specialty,
      visitType,
      campus: visitType === "Video Telehealth" ? "Meridian Virtual Care Hub" : doc.campus,
      dateLabel: uiState.booking.dateLabel,
      timeLabel: uiState.booking.timeLabel,
      patientName,
      patientPhone,
      reason: visitReason || "General clinical consultation",
      status: "Confirmed"
    };

    let targetRecord = getActivePatientRecord();
    let createdNewAccount = false;

    if (!targetRecord) {
      const phoneKey = normalizePhoneDigits(patientPhone);
      targetRecord = patientsStore.find(
        (r) =>
          (phoneKey && normalizePhoneDigits(r.patient.phone) === phoneKey) ||
          r.patient.fullName.toLowerCase() === patientName.toLowerCase()
      );
    }

    if (!targetRecord) {
      const mrn = generateMrn();
      const firstName = patientName.split(/\s+/)[0] || patientName;
      const nowTime = new Date().toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true });
      targetRecord = normalizeRecord({
        id: `pat-${Date.now()}`,
        pin: "1234",
        patient: {
          fullName: patientName,
          dob: "",
          phone: patientPhone,
          email: "",
          bloodType: "Unknown",
          mrn,
          primaryDoctor: doc.name,
          allergies: "None reported",
          emergencyContact: ""
        },
        vitals: { bp: "--", hr: "--", spo2: "--", temp: "--", updatedAt: "Not logged yet" },
        appointments: [],
        labs: [],
        prescriptions: [],
        messages: [
          {
            id: `msg-${Date.now()}`,
            sender: "care",
            author: doc.name,
            time: `Today • ${nowTime}`,
            text: `Welcome to Meridian Health, ${firstName}! Your appointment has been recorded.`
          }
        ]
      });
      patientsStore.push(targetRecord);
      createdNewAccount = true;
    }

    targetRecord.appointments.unshift(newAppt);
    if (getActivePatientRecord()?.id === targetRecord.id) {
      portalState = targetRecord;
    }

    savePortalState();
    updatePortalBadge();
    renderPortalAll();
    closeModal("bookingModal");
    document.getElementById("visitReason").value = "";

    if (createdNewAccount) {
      showToast(`Confirmed ${visitType} for ${patientName} (MRN #${targetRecord.patient.mrn}, PIN: 1234).`);
    } else {
      showToast(`Confirmed ${visitType} with ${doc.name} on ${uiState.booking.dateLabel} at ${uiState.booking.timeLabel}.`);
    }
  }

  // ==================== 12. PATIENT PORTAL RENDERING ====================
  function updatePortalBadge() {
    const activeRecord = getActivePatientRecord();
    if (!activeRecord) {
      portalApptBadge.textContent = "0";
      return;
    }
    const activeCount = activeRecord.appointments.filter((a) => a.status !== "Cancelled").length;
    portalApptBadge.textContent = String(activeCount);
  }

  function getPatientInitials(name) {
    const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "PT";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function formatDobLabel(dobStr) {
    if (!dobStr) return "Not set";
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dobStr);
    if (!match) return dobStr;
    const d = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    if (Number.isNaN(d.getTime())) return dobStr;
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  }

  function generateMrn() {
    return `MH-${Math.floor(100000 + Math.random() * 900000)}`;
  }

  function renderPortalPatient() {
    const p = portalState.patient || cloneDefaultPortalState().patient;
    const avatarEl = document.getElementById("portalPatientAvatar");
    const nameEl = document.getElementById("portalPatientName");
    const mrnEl = document.getElementById("portalPatientMrn");
    const metaEl = document.getElementById("portalPatientMeta");
    const extraMetaEl = document.getElementById("portalPatientExtraMeta");
    const careSubEl = document.getElementById("portalCareSubtitle");

    if (avatarEl) avatarEl.textContent = getPatientInitials(p.fullName);
    if (nameEl) nameEl.textContent = p.fullName;
    if (mrnEl) mrnEl.textContent = `MRN #${p.mrn}`;
    if (metaEl) {
      metaEl.textContent = `DOB: ${formatDobLabel(p.dob)} • Primary Care: ${p.primaryDoctor} • Blood Type: ${p.bloodType || "Unknown"}`;
    }
    if (extraMetaEl) {
      const extras = [];
      if (p.phone) extras.push(`Phone: ${p.phone}`);
      if (p.email) extras.push(`Email: ${p.email}`);
      if (p.allergies) extras.push(`Allergies: ${p.allergies}`);
      if (p.emergencyContact) extras.push(`Emergency: ${p.emergencyContact}`);
      extraMetaEl.textContent = extras.join(" • ");
    }
    if (careSubEl) {
      careSubEl.textContent = `Direct non-urgent communication with ${p.primaryDoctor} & Care Nursing Team`;
    }
  }

  function openPatientModal() {
    const p = portalState.patient || cloneDefaultPortalState().patient;
    document.getElementById("patientInfoName").value = p.fullName || "";
    document.getElementById("patientInfoDob").value = p.dob || "";
    document.getElementById("patientInfoPhone").value = p.phone || "";
    document.getElementById("patientInfoEmail").value = p.email || "";
    document.getElementById("patientInfoBlood").value = p.bloodType || "Unknown";

    const docSelect = document.getElementById("patientInfoDoctor");
    if (Array.from(docSelect.options).some((opt) => opt.value === p.primaryDoctor)) {
      docSelect.value = p.primaryDoctor;
    }

    document.getElementById("patientInfoMrn").value = p.mrn || "";
    document.getElementById("patientInfoAllergies").value = p.allergies || "";
    document.getElementById("patientInfoEmergency").value = p.emergencyContact || "";
    document.getElementById("patientResetRecords").checked = false;
    openModal("patientModal");
  }

  function renderPortalAll() {
    renderPortalPatient();
    renderPortalVitals();
    renderPortalAppointments();
    renderPortalLabs();
    renderPortalPrescriptions();
    renderPortalMessages();
  }

  function renderPortalVitals() {
    const v = portalState.vitals;
    const isEmpty = (val) => !val || val === "--";
    const cards = [
      { label: "Blood Pressure", value: v.bp, foot: isEmpty(v.bp) ? "Not logged yet" : "Within target range" },
      { label: "Resting Heart Rate", value: v.hr, foot: isEmpty(v.hr) ? "Not logged yet" : `Updated ${v.updatedAt}` },
      { label: "Blood Oxygen (SpO2)", value: v.spo2, foot: isEmpty(v.spo2) ? "Not logged yet" : "Normal saturation" },
      { label: "Body Temperature", value: v.temp, foot: isEmpty(v.temp) ? "Not logged yet" : "Afebrile" }
    ];

    document.getElementById("vitalsGrid").innerHTML = cards
      .map(
        (c) => `
      <div class="vital-card">
        <span class="vital-card__label">${escapeHtml(c.label)}</span>
        <strong class="vital-card__value">${escapeHtml(c.value)}</strong>
        <span class="vital-card__foot">${escapeHtml(c.foot)}</span>
      </div>
    `
      )
      .join("");
  }

  function renderPortalAppointments() {
    const active = portalState.appointments.filter((a) => a.status !== "Cancelled");
    const overviewEl = document.getElementById("portalOverviewAppts");

    if (active.length === 0) {
      overviewEl.innerHTML = `<p class="portal-meta">No upcoming appointments scheduled.</p>`;
    } else {
      overviewEl.innerHTML = active
        .slice(0, 2)
        .map(
          (a) => `
        <div class="portal-row-card" style="margin-bottom: 0.65rem;">
          <div>
            <strong>${escapeHtml(a.doctorName)}</strong>
            <div class="portal-row-card__meta">${escapeHtml(a.dateLabel)} at ${escapeHtml(a.timeLabel)} &bull; ${escapeHtml(a.visitType)}</div>
          </div>
          <span class="badge badge--teal">${escapeHtml(a.status)}</span>
        </div>
      `
        )
        .join("");
    }

    const listEl = document.getElementById("portalAppointmentsList");
    if (portalState.appointments.length === 0) {
      listEl.innerHTML = `<div class="empty-state">No appointments found. Schedule a new visit above.</div>`;
      return;
    }

    listEl.innerHTML = portalState.appointments
      .map((a) => {
        const isCancelled = a.status === "Cancelled";
        return `
        <div class="portal-row-card">
          <div>
            <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
              <strong>${escapeHtml(a.doctorName)}</strong>
              <span class="badge ${isCancelled ? "badge--rose" : "badge--teal"}">${escapeHtml(a.status)}</span>
            </div>
            <div class="portal-row-card__meta">
              ${escapeHtml(a.specialty)} &bull; ${escapeHtml(a.visitType)} &bull; ${escapeHtml(a.campus)}
            </div>
            <div class="portal-row-card__meta">
              <strong>When:</strong> ${escapeHtml(a.dateLabel)} at ${escapeHtml(a.timeLabel)} &bull; <strong>Reason:</strong> ${escapeHtml(a.reason)}${a.patientName ? ` &bull; <strong>Patient:</strong> <span class="patient-inline-highlight">${escapeHtml(a.patientName)}</span>` : ""}
            </div>
          </div>
          <div class="portal-row-card__actions">
            ${
              isCancelled
                ? ""
                : `<button type="button" class="btn btn--danger-ghost btn--sm" data-cancel-appt="${escapeHtml(a.id)}">Cancel Visit</button>`
            }
          </div>
        </div>
      `;
      })
      .join("");
  }

  function renderPortalLabs() {
    const labsList = document.getElementById("portalLabsList");
    if (portalState.labs.length === 0) {
      labsList.innerHTML = `<div class="empty-state">No laboratory reports on file for this patient yet.</div>`;
      return;
    }

    labsList.innerHTML = portalState.labs
      .map((lab) => {
        const badgeClass = lab.status === "Normal" ? "badge--teal" : "badge--amber";
        return `
        <article class="portal-card">
          <div class="portal-card__head" style="margin-bottom: 0.45rem;">
            <div>
              <h3>${escapeHtml(lab.title)}</h3>
              <p class="portal-meta">${escapeHtml(lab.date)} &bull; Ordered by ${escapeHtml(lab.orderedBy)}</p>
            </div>
            <span class="badge ${badgeClass}">${escapeHtml(lab.status)}</span>
          </div>
          <p style="font-size: 0.9rem; color: var(--text-secondary);">${escapeHtml(lab.note)}</p>
          <div class="lab-metrics-list">
            ${lab.metrics
              .map(
                (m) => `
              <div class="lab-metric-pill">
                <span style="color: var(--text-muted);">${escapeHtml(m.name)}</span>
                <strong>${escapeHtml(m.value)}</strong>
                <span style="font-size: 0.74rem; color: var(--text-muted);">Ref: ${escapeHtml(m.range)}</span>
              </div>
            `
              )
              .join("")}
          </div>
        </article>
      `;
      })
      .join("");
  }

  function renderPortalPrescriptions() {
    const rxList = document.getElementById("portalPrescriptionsList");
    if (portalState.prescriptions.length === 0) {
      rxList.innerHTML = `<div class="empty-state">No active prescriptions on file for this patient yet.</div>`;
      return;
    }

    rxList.innerHTML = portalState.prescriptions
      .map((rx) => {
        const requested = rx.status === "Refill Requested";
        return `
        <div class="portal-row-card">
          <div>
            <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
              <strong>${escapeHtml(rx.medication)}</strong>
              <span class="badge ${requested ? "badge--amber" : "badge--teal"}">${escapeHtml(rx.status)}</span>
            </div>
            <div class="portal-row-card__meta">${escapeHtml(rx.dosage)}</div>
            <div class="portal-row-card__meta">Prescribed by ${escapeHtml(rx.prescriber)} &bull; Refills remaining: ${rx.refillsLeft}</div>
          </div>
          <div class="portal-row-card__actions">
            <button
              type="button"
              class="btn btn--outline btn--sm"
              data-refill-rx="${escapeHtml(rx.id)}"
              ${requested || rx.refillsLeft <= 0 ? "disabled" : ""}
            >
              ${requested ? "Refill Sent" : "Request Refill"}
            </button>
          </div>
        </div>
      `;
      })
      .join("");
  }

  function renderPortalMessages() {
    const thread = document.getElementById("messagesThread");
    thread.innerHTML = portalState.messages
      .map(
        (m) => `
      <div class="msg-bubble msg-bubble--${m.sender === "patient" ? "patient" : "care"}">
        <div>${escapeHtml(m.text)}</div>
        <span class="msg-bubble__meta">${escapeHtml(m.author)} &bull; ${escapeHtml(m.time)}</span>
      </div>
    `
      )
      .join("");
    thread.scrollTop = thread.scrollHeight;
  }

  // ==================== 13. MODALS & TOASTS ====================
  function openModal(modalId) {
    const el = document.getElementById(modalId);
    if (!el) return;
    el.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal(modalId) {
    const el = document.getElementById(modalId);
    if (!el) return;
    el.hidden = true;
    const anyOpen = Array.from(document.querySelectorAll(".modal-backdrop")).some((m) => !m.hidden);
    if (!anyOpen) {
      document.body.style.overflow = "";
    }
  }

  function showToast(message) {
    const region = document.getElementById("toastRegion");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    region.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 4200);
  }

  // ==================== 14. EVENT BINDING ====================
  function bindEvents() {
    window.addEventListener("scroll", updateScrollUI, { passive: true });

    portalToggleBtn.addEventListener("click", () => {
      switchMainView(uiState.activeView === "portal" ? "public" : "portal");
    });

    document.getElementById("mobilePortalBtn").addEventListener("click", () => switchMainView("portal"));
    document.getElementById("footerPortalLink").addEventListener("click", () => switchMainView("portal"));
    document.getElementById("backToPublicBtn").addEventListener("click", () => switchMainView("public"));
    document.getElementById("logoutPatientBtn").addEventListener("click", () => {
      activePatientId = null;
      syncPortalFromActive();
      savePortalState();
      updateAuthUI();
      updatePortalBadge();
      switchMainView("public");
      showToast("Signed out of the Patient Portal.");
    });

    document.querySelectorAll("[data-view-target='public']").forEach((link) => {
      link.addEventListener("click", (e) => {
        const href = link.getAttribute("href");
        if (uiState.activeView !== "public") {
          e.preventDefault();
          switchMainView("public", href);
        } else {
          closeMobileDrawer();
        }
      });
    });

    mobileMenuBtn.addEventListener("click", () => {
      const nextHidden = !mobileDrawer.hidden;
      mobileDrawer.hidden = nextHidden;
      mobileMenuBtn.setAttribute("aria-expanded", String(!nextHidden));
    });

    document.getElementById("heroSearchForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const val = document.getElementById("heroSearchInput").value.trim();
      uiState.doctorQuery = val;
      doctorSearchInput.value = val;
      renderDoctors();
      document.getElementById("doctors").scrollIntoView({ behavior: "smooth" });
    });

    document.querySelectorAll("[data-quick-specialty]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyDoctorSpecialtyJump(btn.dataset.quickSpecialty);
      });
    });

    doctorSearchInput.addEventListener("input", (e) => {
      uiState.doctorQuery = e.target.value;
      renderDoctors();
    });

    specialtyFilter.addEventListener("change", (e) => {
      uiState.doctorSpecialty = e.target.value;
      renderDoctors();
    });

    availabilityFilter.addEventListener("change", (e) => {
      uiState.doctorAvailability = e.target.value;
      renderDoctors();
    });

    document.getElementById("resetFiltersBtn").addEventListener("click", resetDoctorFilters);

    document.addEventListener("click", (e) => {
      const bookingTrigger = e.target.closest("[data-open-booking]");
      if (bookingTrigger) {
        const docId = bookingTrigger.getAttribute("data-open-booking");
        openBookingModal(docId ? { doctorId: docId } : {});
        return;
      }

      const triageTrigger = e.target.closest("[data-open-triage]");
      if (triageTrigger) {
        switchMainView("public", "#care-navigator");
        return;
      }

      const svcDetailBtn = e.target.closest("[data-service-detail]");
      if (svcDetailBtn) {
        openServiceDetailModal(svcDetailBtn.dataset.serviceDetail);
        return;
      }

      const filterSpecBtn = e.target.closest("[data-filter-specialty]");
      if (filterSpecBtn) {
        applyDoctorSpecialtyJump(filterSpecBtn.dataset.filterSpecialty);
        return;
      }

      const docDetailBtn = e.target.closest("[data-doctor-detail]");
      if (docDetailBtn) {
        openDoctorDetailModal(docDetailBtn.dataset.doctorDetail);
        return;
      }

      const symTab = e.target.closest("[data-symptom-id]");
      if (symTab) {
        uiState.activeSymptomId = symTab.dataset.symptomId;
        renderSymptomNavigator(true);
        return;
      }

      const locPill = e.target.closest("[data-loc-type]");
      if (locPill) {
        uiState.locationType = locPill.dataset.locType;
        document.querySelectorAll("[data-loc-type]").forEach((p) => {
          p.classList.toggle("is-active", p === locPill);
        });
        renderLocations();
        return;
      }

      const closeBtn = e.target.closest("[data-close-modal]");
      if (closeBtn) {
        closeModal(closeBtn.dataset.closeModal);
        return;
      }

      if (e.target.classList.contains("modal-backdrop")) {
        closeModal(e.target.id);
        return;
      }

      const dateChip = e.target.closest("[data-pick-date]");
      if (dateChip) {
        uiState.booking.dateLabel = dateChip.dataset.pickDate;
        renderBookingDatesAndTimes();
        return;
      }

      const timeChip = e.target.closest("[data-pick-time]");
      if (timeChip) {
        uiState.booking.timeLabel = timeChip.dataset.pickTime;
        renderBookingDatesAndTimes();
        return;
      }

      const portalTabBtn = e.target.closest("[data-portal-tab]");
      if (portalTabBtn) {
        switchPortalTab(portalTabBtn.dataset.portalTab);
        return;
      }

      const jumpPortalBtn = e.target.closest("[data-jump-portal]");
      if (jumpPortalBtn) {
        switchPortalTab(jumpPortalBtn.dataset.jumpPortal);
        return;
      }

      const cancelApptBtn = e.target.closest("[data-cancel-appt]");
      if (cancelApptBtn) {
        const id = cancelApptBtn.dataset.cancelAppt;
        const appt = portalState.appointments.find((a) => a.id === id);
        if (appt) {
          appt.status = "Cancelled";
          savePortalState();
          updatePortalBadge();
          renderPortalAppointments();
          showToast(`Cancelled appointment with ${appt.doctorName}.`);
        }
        return;
      }

      const refillBtn = e.target.closest("[data-refill-rx]");
      if (refillBtn) {
        const id = refillBtn.dataset.refillRx;
        const rx = portalState.prescriptions.find((r) => r.id === id);
        if (rx && rx.status !== "Refill Requested") {
          rx.status = "Refill Requested";
          rx.refillsLeft = Math.max(0, rx.refillsLeft - 1);
          savePortalState();
          renderPortalPrescriptions();
          showToast(`Refill request sent to Meridian Campus Pharmacy for ${rx.medication}.`);
        }
        return;
      }

      const authTabBtn = e.target.closest("[data-auth-tab]");
      if (authTabBtn) {
        setAuthTab(authTabBtn.dataset.authTab);
      }
    });

    document.getElementById("loginForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const rawId = document.getElementById("loginIdentifier").value.trim();
      const pin = document.getElementById("loginPin").value.trim();
      const errEl = document.getElementById("loginError");

      const cleanMrn = rawId.replace(/^#/, "").toLowerCase();
      const phoneDigits = normalizePhoneDigits(rawId);

      const matched = patientsStore.find((rec) => {
        const mrnMatch = rec.patient.mrn.toLowerCase() === cleanMrn;
        const emailMatch = rec.patient.email && rec.patient.email.toLowerCase() === rawId.toLowerCase();
        const phoneMatch = phoneDigits.length >= 7 && normalizePhoneDigits(rec.patient.phone) === phoneDigits;
        return (mrnMatch || emailMatch || phoneMatch) && rec.pin === pin;
      });

      if (!matched) {
        errEl.textContent = "Invalid MRN, mobile phone, email, or PIN. Please check your credentials or sign up as a new patient.";
        errEl.hidden = false;
        return;
      }

      errEl.hidden = true;
      activePatientId = matched.id;
      syncPortalFromActive();
      savePortalState();
      updateAuthUI();
      updatePortalBadge();
      closeModal("loginModal");
      e.target.reset();
      switchMainView("portal");
      showToast(`Signed in as ${matched.patient.fullName}.`);
    });

    document.getElementById("registerForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const fullName = document.getElementById("regName").value.trim();
      const dob = document.getElementById("regDob").value;
      const phone = document.getElementById("regPhone").value.trim();
      const email = document.getElementById("regEmail").value.trim();
      const bloodType = document.getElementById("regBlood").value;
      const primaryDoctor = document.getElementById("regDoctor").value;
      const allergies = document.getElementById("regAllergies").value.trim();
      const pin = document.getElementById("regPin").value.trim();
      const errEl = document.getElementById("registerError");

      if (!fullName || !dob || !phone || pin.length < 4) {
        errEl.textContent = "Please fill in full name, DOB, mobile phone, and a PIN of at least 4 characters.";
        errEl.hidden = false;
        return;
      }

      const phoneDigits = normalizePhoneDigits(phone);
      const duplicate = patientsStore.find(
        (rec) =>
          (phoneDigits && normalizePhoneDigits(rec.patient.phone) === phoneDigits) ||
          (email && rec.patient.email && rec.patient.email.toLowerCase() === email.toLowerCase())
      );

      if (duplicate) {
        errEl.textContent = `An account with that phone or email already exists (MRN #${duplicate.patient.mrn}). Please sign in instead.`;
        errEl.hidden = false;
        return;
      }

      errEl.hidden = true;
      const mrn = generateMrn();
      const firstName = fullName.split(/\s+/)[0] || fullName;
      const nowTime = new Date().toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true });

      const newRecord = normalizeRecord({
        id: `pat-${Date.now()}`,
        pin,
        patient: {
          fullName,
          dob,
          phone,
          email,
          bloodType,
          mrn,
          primaryDoctor,
          allergies: allergies || "None reported",
          emergencyContact: ""
        },
        vitals: {
          bp: "--",
          hr: "--",
          spo2: "--",
          temp: "--",
          updatedAt: "Not logged yet"
        },
        appointments: [],
        labs: [],
        prescriptions: [],
        messages: [
          {
            id: `msg-${Date.now()}`,
            sender: "care",
            author: primaryDoctor,
            time: `Today • ${nowTime}`,
            text: `Welcome to Meridian Health, ${firstName}! Your patient account (MRN #${mrn}) is active.`
          }
        ]
      });

      patientsStore.push(newRecord);
      activePatientId = newRecord.id;
      syncPortalFromActive();
      savePortalState();
      updateAuthUI();
      updatePortalBadge();
      closeModal("loginModal");
      e.target.reset();
      switchMainView("portal");
      showToast(`Account created and signed in as ${fullName} (MRN #${mrn}).`);
    });

    document.getElementById("bookingSpecialty").addEventListener("change", (e) => {
      uiState.booking.specialty = e.target.value;
      syncBookingDoctorDropdown(e.target.value);
    });

    document.getElementById("bookingDoctor").addEventListener("change", (e) => {
      uiState.booking.doctorId = e.target.value;
    });

    document.getElementById("bookingNext1").addEventListener("click", () => setBookingStep(2));
    document.getElementById("bookingBack2").addEventListener("click", () => setBookingStep(1));
    document.getElementById("bookingNext2").addEventListener("click", () => setBookingStep(3));
    document.getElementById("bookingBack3").addEventListener("click", () => setBookingStep(2));
    document.getElementById("bookingForm").addEventListener("submit", submitBooking);

    document.getElementById("openPatientModalBtn").addEventListener("click", openPatientModal);
    document.getElementById("patientForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const fullName = document.getElementById("patientInfoName").value.trim();
      const dob = document.getElementById("patientInfoDob").value;
      const phone = document.getElementById("patientInfoPhone").value.trim();
      const email = document.getElementById("patientInfoEmail").value.trim();
      const bloodType = document.getElementById("patientInfoBlood").value;
      const primaryDoctor = document.getElementById("patientInfoDoctor").value;
      const rawMrn = document.getElementById("patientInfoMrn").value.trim();
      const allergies = document.getElementById("patientInfoAllergies").value.trim();
      const emergencyContact = document.getElementById("patientInfoEmergency").value.trim();
      const resetRecords = document.getElementById("patientResetRecords").checked;

      if (!fullName || !dob || !phone) {
        showToast("Please enter patient full name, date of birth, and phone number.");
        return;
      }

      const prevMrn = portalState.patient?.mrn;
      const nextMrn =
        resetRecords && (!rawMrn || rawMrn === prevMrn)
          ? generateMrn()
          : (rawMrn || generateMrn()).replace(/^#/, "");

      portalState.patient = {
        fullName,
        dob,
        phone,
        email,
        bloodType,
        mrn: nextMrn,
        primaryDoctor,
        allergies: allergies || "None reported",
        emergencyContact
      };

      if (resetRecords) {
        const firstName = fullName.split(/\s+/)[0] || fullName;
        const nowTime = new Date().toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true });
        portalState.vitals = {
          bp: "--",
          hr: "--",
          spo2: "--",
          temp: "--",
          updatedAt: "Not logged yet"
        };
        portalState.appointments = [];
        portalState.labs = [];
        portalState.prescriptions = [];
        portalState.messages = [
          {
            id: `msg-${Date.now()}`,
            sender: "care",
            author: primaryDoctor,
            time: `Today • ${nowTime}`,
            text: `Welcome to Meridian Health, ${firstName}! Your patient profile is set up. Message us anytime or schedule your first visit.`
          }
        ];
      }

      savePortalState();
      updateAuthUI();
      updatePortalBadge();
      renderPortalAll();
      closeModal("patientModal");
      showToast(
        resetRecords
          ? `Created fresh patient profile for ${fullName} (MRN #${nextMrn}).`
          : `Updated patient profile for ${fullName}.`
      );
    });

    document.getElementById("openVitalsModalBtn").addEventListener("click", () => openModal("vitalsModal"));
    document.getElementById("vitalsForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const bp = document.getElementById("vitalBp").value.trim();
      const hr = document.getElementById("vitalHr").value.trim();
      const spo2 = document.getElementById("vitalSpo2").value.trim();
      const temp = document.getElementById("vitalTemp").value.trim();

      portalState.vitals = {
        bp: bp.includes("mmHg") ? bp : `${bp} mmHg`,
        hr: `${hr} bpm`,
        spo2: `${spo2}%`,
        temp: `${temp} °F`,
        updatedAt: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
      };

      savePortalState();
      renderPortalVitals();
      closeModal("vitalsModal");
      e.target.reset();
      showToast("New vitals reading saved to your Patient Portal.");
    });

    document.getElementById("messageComposeForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("messageInput");
      const text = input.value.trim();
      if (!text) return;

      const patientFullName = portalState.patient?.fullName || "Patient";
      const firstName = patientFullName.split(/\s+/)[0] || patientFullName;
      const primaryDoctor = portalState.patient?.primaryDoctor || "Dr. Vikram Kapoor, MD";

      const nowTime = new Date().toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true });
      portalState.messages.push({
        id: `msg-${Date.now()}`,
        sender: "patient",
        author: patientFullName,
        time: `Today • ${nowTime}`,
        text
      });

      input.value = "";
      savePortalState();
      renderPortalMessages();
      showToast(`Message delivered to ${primaryDoctor}'s care team.`);

      setTimeout(() => {
        portalState.messages.push({
          id: `msg-${Date.now() + 1}`,
          sender: "care",
          author: "Meridian Care Nursing Team",
          time: `Today • ${nowTime}`,
          text: `Thanks for reaching out, ${firstName}. A care nurse has received your message and will respond shortly.`
        });
        savePortalState();
        renderPortalMessages();
      }, 900);
    });

    document.getElementById("newsletterForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("newsletterEmail").value.trim();
      if (!email) return;
      e.target.reset();
      showToast(`Subscribed ${email} to Meridian preventive health updates.`);
    });

    document.getElementById("resetDemoDataBtn").addEventListener("click", () => {
      patientsStore = [];
      activePatientId = null;
      syncPortalFromActive();
      savePortalState();
      updateAuthUI();
      updatePortalBadge();
      switchMainView("public");
      showToast("All saved patient records cleared.");
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop").forEach((m) => {
          if (!m.hidden) closeModal(m.id);
        });
      }
    });
  }

  init();
})();
