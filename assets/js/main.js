/* =========================================================
   App logic — i18n, theme, rendering & interactions
   ========================================================= */
(function () {
  "use strict";

  const STORAGE = { lang: "fa_lang", theme: "fa_theme" };
  const SUPPORTED = ["uz", "ru", "en"];

  /* ---------- helpers ---------- */
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const get = (obj, path) => path.split(".").reduce((o, k) => (o && o[k] != null ? o[k] : null), obj);

  /* =========================================================
     LANGUAGE
     ========================================================= */
  function detectLang() {
    const saved = localStorage.getItem(STORAGE.lang);
    if (saved && SUPPORTED.includes(saved)) return saved;
    const nav = (navigator.language || "en").slice(0, 2);
    return SUPPORTED.includes(nav) ? nav : "en";
  }

  let currentLang = detectLang();

  function applyLang(lang) {
    if (!SUPPORTED.includes(lang)) lang = "en";
    currentLang = lang;
    localStorage.setItem(STORAGE.lang, lang);
    document.documentElement.lang = lang;

    const dict = I18N[lang];

    // text nodes
    $$("[data-i18n]").forEach((el) => {
      const val = get(dict, el.getAttribute("data-i18n"));
      if (val != null) el.textContent = val;
    });

    // label in switcher
    $("#langCurrent").textContent = lang.toUpperCase();
    $$("#langMenu button").forEach((b) =>
      b.classList.toggle("active", b.dataset.lang === lang)
    );

    // dynamic sections
    renderExperience(lang);
    renderProjects(lang);
    renderSkills(lang);
    setupRoles(dict.roles);
  }

  /* =========================================================
     THEME
     ========================================================= */
  function detectTheme() {
    const saved = localStorage.getItem(STORAGE.theme);
    if (saved) return saved;
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE.theme, theme);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = theme === "light" ? "#f6f6fb" : "#0a0a12";
  }

  /* =========================================================
     RENDERERS
     ========================================================= */
  function renderExperience(lang) {
    const wrap = $("#timeline");
    if (!wrap) return;
    wrap.innerHTML = EXPERIENCE[lang]
      .map(
        (e) => `
      <div class="tl-item reveal">
        <span class="tl-dot"></span>
        <div class="tl-card">
          <div class="tl-top">
            <div>
              <span class="tl-role">${e.role}</span>
              <span class="tl-company"> · ${e.company}</span>
            </div>
            <span class="tl-period">${e.period}</span>
          </div>
          <ul class="tl-bullets">
            ${e.bullets.map((b) => `<li>${b}</li>`).join("")}
          </ul>
          <div class="tl-tags">
            ${e.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
          </div>
        </div>
      </div>`
      )
      .join("");
    observeReveals();
  }

  function renderProjects(lang) {
    const grid = $("#projectsGrid");
    if (!grid) return;
    const featuredLabel = I18N[lang].labels.featured;
    grid.innerHTML = PROJECTS[lang]
      .map(
        (p) => `
      <article class="project-card reveal">
        <div class="pc-cover ${p.cover}">
          ${p.featured ? `<span class="pc-featured">★ ${featuredLabel}</span>` : ""}
          <span class="pc-emoji">${p.emoji}</span>
        </div>
        <div class="pc-body">
          <div class="pc-meta">
            <span class="pc-link">↗ ${p.link}</span>
            <span class="pc-year">${p.year}</span>
          </div>
          <h3 class="pc-title">${p.title}</h3>
          <p class="pc-desc">${p.desc}</p>
          <div class="pc-tags">
            ${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
          </div>
        </div>
      </article>`
      )
      .join("");
    observeReveals();
  }

  function renderSkills(lang) {
    const grid = $("#skillsGrid");
    if (!grid) return;
    const titles = SKILLS.titles[lang];
    grid.innerHTML = SKILLS.groups
      .map(
        (g) => `
      <div class="skill-cat reveal">
        <div class="skill-cat-head">
          <span class="skill-cat-icon">${g.icon}</span>
          <h3>${titles[g.key]}</h3>
        </div>
        <div class="skill-chips">
          ${g.items.map((i) => `<span class="skill-chip">${i}</span>`).join("")}
        </div>
      </div>`
      )
      .join("");
    observeReveals();
  }

  /* =========================================================
     ROLE ROTATOR (typewriter)
     ========================================================= */
  let roleTimer = null;
  function setupRoles(roles) {
    const el = $("#roleRotate");
    if (!el || !roles || !roles.length) return;
    if (roleTimer) clearTimeout(roleTimer);

    let idx = 0, char = 0, deleting = false;

    function tick() {
      const word = roles[idx];
      el.textContent = word.slice(0, char);
      if (!deleting && char < word.length) {
        char++;
        roleTimer = setTimeout(tick, 75);
      } else if (!deleting && char === word.length) {
        deleting = true;
        roleTimer = setTimeout(tick, 1600);
      } else if (deleting && char > 0) {
        char--;
        roleTimer = setTimeout(tick, 40);
      } else {
        deleting = false;
        idx = (idx + 1) % roles.length;
        roleTimer = setTimeout(tick, 250);
      }
    }
    tick();
  }

  /* =========================================================
     REVEAL ON SCROLL
     ========================================================= */
  let revealObserver;
  function observeReveals() {
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("visible");
              revealObserver.unobserve(en.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
    }
    $$(".reveal:not(.visible)").forEach((el) => revealObserver.observe(el));
  }

  /* =========================================================
     STAT COUNTERS
     ========================================================= */
  function animateCounters() {
    const counters = $$(".stat-num");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const el = en.target;
          const target = +el.dataset.count;
          const suffix = el.dataset.suffix || "";
          const dur = 1400;
          const start = performance.now();
          function step(now) {
            const p = Math.min((now - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(eased * target) + suffix;
            if (p < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
          io.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((c) => io.observe(c));
  }

  /* =========================================================
     NAV / UI INTERACTIONS
     ========================================================= */
  function setupNav() {
    const navbar = $("#navbar");
    const progress = $("#scrollProgress");
    const links = $$(".nav-links a");
    const sections = links
      .map((a) => $(a.getAttribute("href")))
      .filter(Boolean);

    function onScroll() {
      const y = window.scrollY;
      navbar.classList.toggle("scrolled", y > 20);

      const h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";

      // active link
      let active = sections[0]?.id;
      sections.forEach((s) => {
        if (y >= s.offsetTop - 120) active = s.id;
      });
      links.forEach((a) =>
        a.classList.toggle("active", a.getAttribute("href") === "#" + active)
      );
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // mobile menu
    const menuToggle = $("#menuToggle");
    const navLinks = $("#navLinks");
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("mobile-open");
      menuToggle.classList.toggle("open", open);
      menuToggle.setAttribute("aria-expanded", open);
    });
    navLinks.addEventListener("click", (e) => {
      if (e.target.tagName === "A") {
        navLinks.classList.remove("mobile-open");
        menuToggle.classList.remove("open");
      }
    });
  }

  function setupLangSwitch() {
    const sw = $("#langSwitch");
    const btn = $("#langBtn");
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = sw.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
    $$("#langMenu button").forEach((b) =>
      b.addEventListener("click", () => {
        applyLang(b.dataset.lang);
        sw.classList.remove("open");
        btn.setAttribute("aria-expanded", false);
      })
    );
    document.addEventListener("click", () => sw.classList.remove("open"));
  }

  function setupTheme() {
    $("#themeToggle").addEventListener("click", () => {
      const next =
        document.documentElement.getAttribute("data-theme") === "light"
          ? "dark"
          : "light";
      applyTheme(next);
    });
  }

  function setupContactForm() {
    const form = $("#contactForm");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = encodeURIComponent($("#cf-name").value.trim());
      const email = encodeURIComponent($("#cf-email").value.trim());
      const msg = encodeURIComponent($("#cf-msg").value.trim());
      const subject = `Portfolio contact — ${decodeURIComponent(name)}`;
      const body = `${decodeURIComponent(msg)}%0D%0A%0D%0A— ${decodeURIComponent(
        name
      )} (${decodeURIComponent(email)})`;
      window.location.href = `mailto:firdavsasadov5831@gmail.com?subject=${encodeURIComponent(
        subject
      )}&body=${body}`;
    });
  }

  /* =========================================================
     INIT
     ========================================================= */
  function init() {
    applyTheme(detectTheme());
    applyLang(currentLang);
    setupNav();
    setupLangSwitch();
    setupTheme();
    setupContactForm();
    animateCounters();
    observeReveals();
    const yr = $("#year");
    if (yr) yr.textContent = new Date().getFullYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
