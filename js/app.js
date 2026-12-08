/**
 * SchemeSathi - Main Application Controller
 * Manages state, localStorage persistence, 7-step wizard, results, checklists,
 * voice integration, chat drawer, theme & language toggles, and accessibility.
 */
(function () {
  const STORAGE_KEY = "schemesathi_state_v1";

  const INDIAN_STATES = [
    "All India", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jammu & Kashmir", "Jharkhand",
    "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
    "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
    "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"
  ];

  const WIZARD_STEPS = [
    { id: "age", titleKey: "q1Title", hintKey: "q1Hint", type: "age" },
    { id: "state", titleKey: "q2Title", hintKey: "q2Hint", type: "select", options: INDIAN_STATES },
    {
      id: "income",
      titleKey: "q3Title",
      hintKey: "q3Hint",
      type: "single",
      options: [
        { value: "lt1", labelKey: "income_lt1" },
        { value: "1_25", labelKey: "income_1_25" },
        { value: "25_5", labelKey: "income_25_5" },
        { value: "5_8", labelKey: "income_5_8" },
        { value: "gt8", labelKey: "income_gt8" }
      ]
    },
    {
      id: "occupation",
      titleKey: "q4Title",
      hintKey: "q4Hint",
      type: "single",
      options: [
        { value: "farmer", labelKey: "occ_farmer" },
        { value: "student", labelKey: "occ_student" },
        { value: "self_employed", labelKey: "occ_self_employed" },
        { value: "salaried", labelKey: "occ_salaried" },
        { value: "unemployed", labelKey: "occ_unemployed" },
        { value: "homemaker", labelKey: "occ_homemaker" }
      ]
    },
    {
      id: "category",
      titleKey: "q5Title",
      hintKey: "q5Hint",
      type: "single",
      options: [
        { value: "general", labelKey: "cat_general" },
        { value: "obc", labelKey: "cat_obc" },
        { value: "sc", labelKey: "cat_sc" },
        { value: "st", labelKey: "cat_st" },
        { value: "ews", labelKey: "cat_ews" },
        { value: "minority", labelKey: "cat_minority" }
      ]
    },
    {
      id: "gender",
      titleKey: "q6Title",
      hintKey: "q6Hint",
      type: "single",
      options: [
        { value: "female", labelKey: "gen_female" },
        { value: "male", labelKey: "gen_male" },
        { value: "other", labelKey: "gen_other" }
      ]
    },
    {
      id: "special",
      titleKey: "q7Title",
      hintKey: "q7Hint",
      type: "multi",
      options: [
        { value: "bpl", labelKey: "spec_bpl" },
        { value: "rural", labelKey: "spec_rural" },
        { value: "pregnant", labelKey: "spec_pregnant" },
        { value: "girl_child", labelKey: "spec_girl_child" },
        { value: "homebuyer", labelKey: "spec_homebuyer" },
        { value: "business", labelKey: "spec_business" },
        { value: "senior", labelKey: "spec_senior" }
      ]
    }
  ];

  const DEMO_PROFILES = {
    farmer: {
      age: 42, state: "Uttar Pradesh", income: "1_25", occupation: "farmer",
      category: "obc", gender: "male", special: ["bpl", "rural"]
    },
    student: {
      age: 19, state: "Maharashtra", income: "1_25", occupation: "student",
      category: "sc", gender: "female", special: ["girl_child"]
    },
    woman: {
      age: 29, state: "Rajasthan", income: "25_5", occupation: "self_employed",
      category: "general", gender: "female", special: ["rural", "business"]
    }
  };

  let schemes = [];
  let state = loadState();
  let currentStep = 0;
  let activeCategoryFilter = "all";
  let matchedSchemes = [];

  function defaultProfile() {
    return {
      age: 28,
      state: "All India",
      income: "1_25",
      occupation: "farmer",
      category: "general",
      gender: "male",
      special: []
    };
  }

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (saved && saved.profile) return saved;
    } catch (_) {}
    return {
      lang: "en",
      theme: "light",
      hasCompleted: false,
      profile: defaultProfile(),
      checkedDocs: {} // { [schemeId]: [docId, ...] }
    };
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* ------------------ Data Loading ------------------ */
  async function loadSchemes() {
    try {
      const res = await fetch("data/schemes.json");
      if (res.ok) {
        schemes = await res.json();
        return;
      }
    } catch (_) {
      // Expected when opened directly via file://; use bundled fallback
    }
    schemes = Array.isArray(window.SCHEMES_DATA) ? window.SCHEMES_DATA : [];
  }

  /* ------------------ Theme & Language ------------------ */
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const icon = document.getElementById("themeIcon");
    const label = document.getElementById("themeLabel");
    if (icon) icon.textContent = state.theme === "dark" ? "☀️" : "🌙";
    if (label) {
      label.setAttribute("data-i18n", state.theme === "dark" ? "themeLight" : "themeDark");
      label.textContent = window.t(state.theme === "dark" ? "themeLight" : "themeDark", state.lang);
    }
  }

  function applyTranslations() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = window.t(key, state.lang);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", window.t(key, state.lang));
    });
    applyTheme();
    renderWizardStep();
    if (state.hasCompleted) {
      runMatchingAndRender(false);
    } else {
      renderEmptyResults();
      updateDashboard([]);
    }
  }

  /* ------------------ Wizard Rendering ------------------ */
  function renderWizardStep() {
    const step = WIZARD_STEPS[currentStep];
    const container = document.getElementById("wizardStepContainer");
    const badge = document.getElementById("wizardStepBadge");
    const fill = document.getElementById("wizardProgressFill");
    const bar = document.getElementById("wizardProgressBar");
    const backBtn = document.getElementById("wizardBackBtn");
    const nextBtn = document.getElementById("wizardNextBtn");

    if (!container || !step) return;

    badge.textContent = window.t("stepOf", state.lang, {
      current: currentStep + 1,
      total: WIZARD_STEPS.length
    });
    const pct = Math.round(((currentStep + 1) / WIZARD_STEPS.length) * 100);
    fill.style.width = `${pct}%`;
    bar.setAttribute("aria-valuenow", currentStep + 1);

    backBtn.style.visibility = currentStep === 0 ? "hidden" : "visible";
    nextBtn.textContent =
      currentStep === WIZARD_STEPS.length - 1
        ? window.t("btnSeeResults", state.lang)
        : window.t("btnNext", state.lang);

    let html = `
      <h3 class="question-title">${window.t(step.titleKey, state.lang)}</h3>
      <p class="question-hint">${window.t(step.hintKey, state.lang)}</p>
    `;

    if (step.type === "age") {
      html += `
        <div class="age-slider-wrap">
          <div class="age-display" id="ageDisplay">${state.profile.age} ${state.lang === "hi" ? "वर्ष" : "years"}</div>
          <input type="range" id="ageSlider" class="age-slider" min="0" max="100" value="${state.profile.age}" aria-label="Age" />
        </div>
      `;
    } else if (step.type === "select") {
      html += `<select id="stateSelect" class="input-control" aria-label="State">`;
      for (const st of step.options) {
        const selected = state.profile.state === st ? "selected" : "";
        html += `<option value="${st}" ${selected}>${st}</option>`;
      }
      html += `</select>`;
    } else if (step.type === "single" || step.type === "multi") {
      const isMulti = step.type === "multi";
      html += `<div class="options-grid">`;
      for (const opt of step.options) {
        const active = isMulti
          ? state.profile.special.includes(opt.value)
          : state.profile[step.id] === opt.value;
        html += `
          <button type="button" class="option-card ${active ? "selected" : ""}" data-value="${opt.value}" aria-pressed="${active}">
            <span class="option-check" aria-hidden="true">${active ? "✓" : ""}</span>
            <span>${window.t(opt.labelKey, state.lang)}</span>
          </button>
        `;
      }
      html += `</div>`;
    }

    container.innerHTML = html;

    // Bind interactive controls
    if (step.type === "age") {
      const slider = document.getElementById("ageSlider");
      const disp = document.getElementById("ageDisplay");
      slider.addEventListener("input", (e) => {
        state.profile.age = Number(e.target.value);
        disp.textContent = `${state.profile.age} ${state.lang === "hi" ? "वर्ष" : "years"}`;
        saveState();
      });
    } else if (step.type === "select") {
      document.getElementById("stateSelect").addEventListener("change", (e) => {
        state.profile.state = e.target.value;
        saveState();
      });
    } else {
      container.querySelectorAll(".option-card").forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.getAttribute("data-value");
          if (step.type === "multi") {
            const idx = state.profile.special.indexOf(val);
            if (idx >= 0) state.profile.special.splice(idx, 1);
            else state.profile.special.push(val);
          } else {
            state.profile[step.id] = val;
          }
          saveState();
          renderWizardStep();
        });
      });
    }
  }

  /* ------------------ Matching & Results ------------------ */
  function renderEmptyResults() {
    const toolbar = document.getElementById("resultsToolbar");
    const container = document.getElementById("resultsContainer");
    if (toolbar) toolbar.style.display = "none";
    if (!container) return;
    container.innerHTML = `
      <div class="glass-card state-box">
        <div class="state-emoji" aria-hidden="true">🧭</div>
        <h3>${window.t("resultsEmptyTitle", state.lang)}</h3>
        <p>${window.t("resultsEmptyDesc", state.lang)}</p>
      </div>
    `;
  }

  function runMatchingAndRender(showSpinner = true) {
    const container = document.getElementById("resultsContainer");
    const toolbar = document.getElementById("resultsToolbar");
    state.hasCompleted = true;
    saveState();

    const execute = () => {
      matchedSchemes = window.SchemeEngine.matchSchemes(state.profile, schemes);
      renderFilterPills();
      renderSchemeCards();
      updateDashboard(matchedSchemes);
      if (toolbar) toolbar.style.display = matchedSchemes.length ? "flex" : "none";
    };

    if (showSpinner && container) {
      container.innerHTML = `
        <div class="glass-card state-box">
          <div class="spinner" aria-hidden="true"></div>
          <p>${window.t("resultsLoading", state.lang)}</p>
        </div>
      `;
      setTimeout(execute, 320);
    } else {
      execute();
    }
  }

  function renderFilterPills() {
    const wrap = document.getElementById("categoryFilters");
    if (!wrap) return;
    const cats = ["all", ...new Set(matchedSchemes.map((s) => s.category))];
    wrap.innerHTML = cats
      .map((cat) => {
        const label = cat === "all" ? window.t("filterAll", state.lang) : window.t(`cat_${cat}`, state.lang);
        const active = activeCategoryFilter === cat ? "active" : "";
        return `<button type="button" class="filter-pill ${active}" data-cat="${cat}">${label}</button>`;
      })
      .join("");

    wrap.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        activeCategoryFilter = pill.getAttribute("data-cat");
        renderFilterPills();
        renderSchemeCards();
      });
    });
  }

  function getDocProgress(scheme) {
    const checked = state.checkedDocs[scheme.id] || [];
    const total = scheme.documents.length;
    const ready = checked.filter((id) => scheme.documents.some((d) => d.id === id)).length;
    return { ready, total, pct: total ? Math.round((ready / total) * 100) : 0 };
  }

  function renderSchemeCards() {
    const container = document.getElementById("resultsContainer");
    if (!container) return;

    const list =
      activeCategoryFilter === "all"
        ? matchedSchemes
        : matchedSchemes.filter((s) => s.category === activeCategoryFilter);

    if (!list.length) {
      container.innerHTML = `
        <div class="glass-card state-box">
          <div class="state-emoji" aria-hidden="true">🔍</div>
          <h3>No schemes found for this filter</h3>
        </div>
      `;
      return;
    }

    container.innerHTML = `<div class="schemes-grid">${list
      .map((s) => {
        const prog = getDocProgress(s);
        return `
          <article class="glass-card scheme-card">
            <div>
              <div class="scheme-card-top">
                <span class="scheme-cat-badge">${window.t("cat_" + s.category, state.lang)}</span>
                <span class="scheme-match-badge">${window.t("matchScore", state.lang, { score: s.matchScore })}</span>
              </div>
              <h3 class="scheme-title">${s.name[state.lang]}</h3>
              <div class="scheme-ministry">${s.ministry[state.lang]}</div>
            </div>

            <div class="scheme-benefit">✨ ${s.benefitLabel[state.lang]}</div>
            <p class="scheme-summary">${s.summary[state.lang]}</p>

            <div>
              <div class="scheme-doc-progress">
                ${window.t("docsReady", state.lang, { ready: prog.ready, total: prog.total })} (${prog.pct}%)
              </div>
              <div class="mini-progress"><div style="width:${prog.pct}%"></div></div>
            </div>

            <div class="scheme-actions">
              <button type="button" class="btn btn-outline btn-sm open-checklist-btn" data-id="${s.id}">
                📋 ${window.t("btnChecklist", state.lang)}
              </button>
              <button type="button" class="btn btn-ghost btn-sm explain-scheme-btn" data-id="${s.id}">
                💬 ${window.t("btnExplain", state.lang)}
              </button>
              <a href="${s.applyUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                ↗ ${window.t("btnApply", state.lang)}
              </a>
            </div>
          </article>
        `;
      })
      .join("")}</div>`;

    container.querySelectorAll(".open-checklist-btn").forEach((btn) => {
      btn.addEventListener("click", () => openChecklistModal(btn.getAttribute("data-id")));
    });
    container.querySelectorAll(".explain-scheme-btn").forEach((btn) => {
      btn.addEventListener("click", () => explainSchemeInChat(btn.getAttribute("data-id")));
    });
  }

  /* ------------------ Checklist Modal ------------------ */
  function openChecklistModal(schemeId) {
    const scheme = schemes.find((s) => s.id === schemeId);
    if (!scheme) return;
    const modal = document.getElementById("checklistModal");
    const body = document.getElementById("checklistBody");
    const title = document.getElementById("checklistModalTitle");

    title.textContent = `${window.t("modalChecklistTitle", state.lang)} — ${scheme.name[state.lang]}`;
    const checked = state.checkedDocs[scheme.id] || [];

    body.innerHTML = scheme.documents
      .map((doc) => {
        const isChecked = checked.includes(doc.id);
        return `
          <label class="checklist-item ${isChecked ? "checked" : ""}">
            <input type="checkbox" data-doc="${doc.id}" ${isChecked ? "checked" : ""} />
            <span>${doc[state.lang]}</span>
          </label>
        `;
      })
      .join("");

    body.querySelectorAll("input[type='checkbox']").forEach((cb) => {
      cb.addEventListener("change", () => {
        const docId = cb.getAttribute("data-doc");
        const arr = state.checkedDocs[scheme.id] || [];
        if (cb.checked && !arr.includes(docId)) arr.push(docId);
        if (!cb.checked) {
          const i = arr.indexOf(docId);
          if (i >= 0) arr.splice(i, 1);
        }
        state.checkedDocs[scheme.id] = arr;
        saveState();
        cb.closest(".checklist-item").classList.toggle("checked", cb.checked);
        renderSchemeCards();
        updateDashboard(matchedSchemes);
      });
    });

    modal.classList.add("open");
  }

  /* ------------------ Impact Dashboard ------------------ */
  function updateDashboard(list) {
    const impact = window.SchemeEngine.computeImpact(list);
    document.getElementById("kpiAnnualValue").textContent = window.SchemeEngine.formatINR(impact.annualOrCover);
    document.getElementById("kpiSchemesCount").textContent = String(list.length);
    document.getElementById("kpiFiveYearValue").textContent = window.SchemeEngine.formatINR(impact.fiveYear);

    let totalDocs = 0;
    let readyDocs = 0;
    for (const s of list) {
      const prog = getDocProgress(s);
      totalDocs += prog.total;
      readyDocs += prog.ready;
    }
    const readiness = totalDocs ? Math.round((readyDocs / totalDocs) * 100) : 0;
    document.getElementById("kpiDocsReadiness").textContent = `${readiness}%`;

    window.DashboardModule.renderCharts(list, impact, state.lang);
  }

  /* ------------------ Chat Integration ------------------ */
  function appendChatMsg(text, sender = "bot") {
    const box = document.getElementById("chatMessages");
    if (!box) return;
    const div = document.createElement("div");
    div.className = `chat-msg ${sender}`;
    div.innerHTML = text.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>");
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  async function explainSchemeInChat(schemeId) {
    const scheme = schemes.find((s) => s.id === schemeId);
    if (!scheme) return;
    document.getElementById("chatDrawer").classList.add("open");
    const q =
      state.lang === "hi"
        ? `${scheme.name.hi} को सरल भाषा में समझाएं`
        : `Explain ${scheme.name.en} in simple language`;
    appendChatMsg(q, "user");
    const reply = await window.ChatModule.getReply(q, state.lang, schemes, scheme);
    appendChatMsg(reply, "bot");
  }

  /* ------------------ Voice Handlers ------------------ */
  function bindVoiceControls() {
    const micBtn = document.getElementById("wizardMicBtn");
    const statusText = document.getElementById("voiceStatusText");
    const speakBtn = document.getElementById("wizardSpeakBtn");
    const heroVoiceBtn = document.getElementById("heroVoiceStartBtn");

    const triggerVoice = () => {
      if (!window.VoiceModule.isSupported()) {
        statusText.textContent = window.t("voiceUnsupported", state.lang);
        showToast(window.t("voiceUnsupported", state.lang));
        return;
      }
      const step = WIZARD_STEPS[currentStep];
      window.VoiceModule.startListening(state.lang, {
        onStart: () => {
          micBtn.classList.add("listening");
          statusText.textContent = window.t("voiceListening", state.lang);
        },
        onResult: (transcript) => {
          statusText.innerHTML = `<strong>"${transcript}"</strong>`;
          const updates = window.VoiceModule.parseVoiceAnswer(transcript, step.id);
          if (Object.keys(updates).length) {
            Object.assign(state.profile, updates);
            saveState();
            renderWizardStep();
            showToast("✓ " + transcript);
          }
        },
        onError: () => {
          micBtn.classList.remove("listening");
          statusText.textContent = window.t("voicePromptHint", state.lang);
        },
        onEnd: () => {
          micBtn.classList.remove("listening");
        }
      });
    };

    micBtn.addEventListener("click", triggerVoice);
    heroVoiceBtn.addEventListener("click", () => {
      document.getElementById("wizard-section").scrollIntoView({ behavior: "smooth" });
      setTimeout(triggerVoice, 450);
    });
    speakBtn.addEventListener("click", () => {
      const step = WIZARD_STEPS[currentStep];
      const text = `${window.t(step.titleKey, state.lang)}. ${window.t(step.hintKey, state.lang)}`;
      window.VoiceModule.speak(text, state.lang);
    });
  }

  /* ------------------ Initialization ------------------ */
  async function init() {
    await loadSchemes();
    applyTranslations();
    bindVoiceControls();

    // Language & Theme Toggles
    document.getElementById("langToggleBtn").addEventListener("click", () => {
      state.lang = state.lang === "en" ? "hi" : "en";
      saveState();
      applyTranslations();
    });

    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      state.theme = state.theme === "light" ? "dark" : "light";
      saveState();
      applyTheme();
      if (state.hasCompleted) updateDashboard(matchedSchemes);
    });

    // Demo Profiles
    document.querySelectorAll(".demo-profile-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-demo");
        state.profile = { ...DEMO_PROFILES[key], special: [...DEMO_PROFILES[key].special] };
        currentStep = WIZARD_STEPS.length - 1;
        renderWizardStep();
        runMatchingAndRender(true);
        document.getElementById("results-section").scrollIntoView({ behavior: "smooth" });
      });
    });

    // Wizard Navigation
    document.getElementById("wizardBackBtn").addEventListener("click", () => {
      if (currentStep > 0) {
        currentStep--;
        renderWizardStep();
      }
    });

    document.getElementById("wizardNextBtn").addEventListener("click", () => {
      if (currentStep < WIZARD_STEPS.length - 1) {
        currentStep++;
        renderWizardStep();
      } else {
        runMatchingAndRender(true);
        document.getElementById("results-section").scrollIntoView({ behavior: "smooth" });
      }
    });

    document.getElementById("wizardResetBtn").addEventListener("click", () => {
      state.profile = defaultProfile();
      state.hasCompleted = false;
      currentStep = 0;
      matchedSchemes = [];
      saveState();
      renderWizardStep();
      renderEmptyResults();
      updateDashboard([]);
    });

    // Modals
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.getElementById(btn.getAttribute("data-close-modal")).classList.remove("open");
      });
    });

    document.getElementById("openExportBtn").addEventListener("click", () => {
      const impact = window.SchemeEngine.computeImpact(matchedSchemes);
      window.ExportModule.renderCardPreview(state.profile, matchedSchemes, impact, state.lang);
      document.getElementById("exportModal").classList.add("open");
    });

    document.getElementById("downloadPngBtn").addEventListener("click", () => window.ExportModule.downloadPng());
    document.getElementById("printPdfBtn").addEventListener("click", () => window.print());
    document.getElementById("copySummaryBtn").addEventListener("click", () => {
      const impact = window.SchemeEngine.computeImpact(matchedSchemes);
      window.ExportModule.copySummary(matchedSchemes, impact, state.lang);
      showToast(window.t("copiedToast", state.lang));
    });

    // Chat Drawer
    const chatDrawer = document.getElementById("chatDrawer");
    const apiInput = document.getElementById("chatApiKeyInput");
    apiInput.value = window.ChatModule.getSavedApiKey();
    apiInput.addEventListener("change", (e) => window.ChatModule.saveApiKey(e.target.value));

    document.getElementById("chatFabBtn").addEventListener("click", () => {
      chatDrawer.classList.toggle("open");
      if (chatDrawer.classList.contains("open") && !document.getElementById("chatMessages").children.length) {
        appendChatMsg(
          state.lang === "hi"
            ? "नमस्ते! मैं स्कीमसाथी AI सहायक हूँ। किसी भी सरकारी योजना के बारे में पूछें।"
            : "Namaste! I am SchemeSathi AI Sahayak. Ask me about any government scheme!",
          "bot"
        );
      }
    });
    document.getElementById("closeChatBtn").addEventListener("click", () => chatDrawer.classList.remove("open"));

    document.getElementById("chatForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const input = document.getElementById("chatInput");
      const text = input.value.trim();
      if (!text) return;
      input.value = "";
      appendChatMsg(text, "user");
      const reply = await window.ChatModule.getReply(text, state.lang, schemes);
      appendChatMsg(reply, "bot");
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
