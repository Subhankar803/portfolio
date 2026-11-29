(function () {
  "use strict";

  const projectsGrid = document.getElementById("projects-grid");
  const foundationsGrid = document.getElementById("foundations-grid");
  const competencyGrid = document.getElementById("competency-grid");
  const blueprintPanel = document.getElementById("blueprint-panel");
  const blueprintTabs = document.querySelectorAll(".bp-tab");
  const altTimeline = document.getElementById("alt-timeline");
  const credentialsGrid = document.getElementById("credentials-grid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const typedRoleEl = document.getElementById("typed-role");
  const scrollProgress = document.getElementById("scroll-progress");
  const istClock = document.getElementById("ist-clock");
  const toastEl = document.getElementById("toast");

  const drawer = document.getElementById("arch-drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const drawerClose = document.getElementById("drawer-close");
  const drawerKicker = document.getElementById("drawer-kicker");
  const drawerTitle = document.getElementById("drawer-title");
  const drawerBody = document.getElementById("drawer-body");

  let activeFilter = "all";
  let lastFocusedTrigger = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getSvgIcon(name) {
    const icons = {
      server: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>',
      layout: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>',
      cpu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>',
      database: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
      activity: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
      layers: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
      sparkles: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 10.7l-6.1 1.9L12 18.5l-1.9-5.9L4 10.7l6.1-1.9L12 3z"/></svg>',
      chart: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
      analytics: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3"/></svg>',
      git: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/><line x1="6" y1="9" x2="6" y2="21"/></svg>',
      trophy: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/></svg>',
      code: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>'
    };
    return icons[name] || icons.code;
  }

  /* ------------------------------------------------------------------
     Typing Role Animation (Mirrors GitHub Profile README SVG)
  ------------------------------------------------------------------ */
  function startRoleTyping() {
    if (!typedRoleEl || !ROLE_TITLES.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      typedRoleEl.textContent = ROLE_TITLES[0];
      return;
    }

    let roleIdx = 0;
    let charIdx = ROLE_TITLES[0].length;
    let deleting = true;

    function tick() {
      const current = ROLE_TITLES[roleIdx];
      if (deleting) {
        charIdx = Math.max(0, charIdx - 1);
        typedRoleEl.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % ROLE_TITLES.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 28);
      } else {
        charIdx = Math.min(current.length, charIdx + 1);
        typedRoleEl.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(tick, 2100);
          return;
        }
        setTimeout(tick, 52);
      }
    }

    setTimeout(tick, 2200);
  }

  /* ------------------------------------------------------------------
     Scroll Progress & Active Section Nav Highlight
  ------------------------------------------------------------------ */
  function initScrollTracking() {
    const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    function onScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollProgress && docHeight > 0) {
        const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
        scrollProgress.style.width = `${pct}%`;
      }

      let currentId = "";
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 140) {
          currentId = sec.id;
        }
      }
      navLinks.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------
     IntersectionObserver: Scroll Reveals & KPI Count-Up
  ------------------------------------------------------------------ */
  function initObservers() {
    const revealEls = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("visible"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    // Also reveal any element already scrolled above or into the viewport on fast anchor jumps
    function revealVisibleOrPassed() {
      const cutoff = window.innerHeight * 0.96;
      revealEls.forEach((el) => {
        if (!el.classList.contains("visible")) {
          const rect = el.getBoundingClientRect();
          if (rect.top < cutoff) {
            el.classList.add("visible");
            revealObserver.unobserve(el);
          }
        }
      });
    }

    window.addEventListener("scroll", revealVisibleOrPassed, { passive: true });
    revealVisibleOrPassed();

    const kpiNums = document.querySelectorAll(".kpi-num[data-count]");
    const kpiObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.getAttribute("data-count"), 10);
          const suffix = el.getAttribute("data-suffix") || "";
          const duration = 950;
          const start = performance.now();

          function frame(now) {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = `${Math.round(target * eased)}${suffix}`;
            if (progress < 1) {
              requestAnimationFrame(frame);
            } else {
              el.textContent = `${target}${suffix}`;
            }
          }

          requestAnimationFrame(frame);
          kpiObserver.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );

    kpiNums.forEach((el) => kpiObserver.observe(el));
  }

  /* ------------------------------------------------------------------
     Live IST Clock & Clipboard Copy
  ------------------------------------------------------------------ */
  function updateClock() {
    if (!istClock) return;
    try {
      const fmt = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      });
      istClock.textContent = `IST ${fmt.format(new Date())}`;
    } catch {
      istClock.textContent = "Kolkata, IN";
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("visible"), 2400);
  }

  function wireCopyButtons() {
    document.querySelectorAll("[data-email]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const email = btn.getAttribute("data-email");
        try {
          await navigator.clipboard.writeText(email);
          showToast(`Copied ${email}`);
        } catch {
          showToast(`Email: ${email}`);
        }
      });
    });
  }

  /* ------------------------------------------------------------------
     Render Sections
  ------------------------------------------------------------------ */
  function renderCompetencies() {
    if (!competencyGrid) return;
    competencyGrid.innerHTML = COMPETENCIES.map(
      (c) => `
      <article class="competency-card">
        <div class="icon-medallion" aria-hidden="true">${getSvgIcon(c.icon)}</div>
        <h3>${escapeHtml(c.title)}</h3>
        <p>${escapeHtml(c.desc)}</p>
      </article>
    `
    ).join("");
  }

  function renderProjects(filter) {
    if (!projectsGrid) return;
    const list =
      filter === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => p.categories.includes(filter));

    projectsGrid.innerHTML = list
      .map((p) => {
        const badgeClass = p.statusType === "shipped" ? "badge-shipped" : "badge-progress";
        const flowHtml = p.flow
          .map((step, i) => {
            const arrow = i < p.flow.length - 1 ? '<span class="flow-arrow" aria-hidden="true">→</span>' : "";
            return `<span class="flow-step">${escapeHtml(step)}</span>${arrow}`;
          })
          .join("");

        const bulletsHtml = p.highlights
          .slice(0, 3)
          .map((item) => `<li>${escapeHtml(item)}</li>`)
          .join("");

        const tagsHtml = p.stack
          .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
          .join("");

        const repoHtml = p.repoUrl
          ? `<a href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer" class="repo-link">${escapeHtml(p.repoLabel)} ↗</a>`
          : `<span class="repo-private">${escapeHtml(p.repoLabel)}</span>`;

        return `
          <article class="project-card">
            <div class="card-meta-row">
              <span class="card-index mono">${escapeHtml(p.index)} / ${escapeHtml(p.year)}</span>
              <span class="badge ${badgeClass}">${escapeHtml(p.status)}</span>
            </div>
            <h3 class="card-title">${escapeHtml(p.title)}</h3>
            <p class="card-subtitle">${escapeHtml(p.subtitle)}</p>
            <p class="card-summary">${escapeHtml(p.summary)}</p>
            <div class="flow-strip" aria-label="Architecture data flow">${flowHtml}</div>
            <ul class="card-bullets">${bulletsHtml}</ul>
            <div class="card-tags">${tagsHtml}</div>
            <div class="card-footer">
              ${repoHtml}
              <button type="button" class="btn btn-sm btn-secondary inspect-btn" data-project-id="${escapeHtml(p.id)}">
                Inspect Architecture
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    projectsGrid.querySelectorAll(".inspect-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        lastFocusedTrigger = btn;
        openDrawer(btn.getAttribute("data-project-id"));
      });
    });
  }

  function renderFoundations() {
    if (!foundationsGrid) return;
    foundationsGrid.innerHTML = GITHUB_FOUNDATIONS.map(
      (f) => `
      <article class="foundation-card">
        <h4>${escapeHtml(f.title)}</h4>
        <div class="foundation-lang mono">${escapeHtml(f.lang)}</div>
        <p>${escapeHtml(f.desc)}</p>
        <a href="${escapeHtml(f.repoUrl)}" target="_blank" rel="noopener noreferrer" class="repo-link">
          View Repository ↗
        </a>
      </article>
    `
    ).join("");
  }

  function renderBlueprint(key) {
    if (!blueprintPanel) return;
    const bp = PIPELINE_BLUEPRINTS[key];
    if (!bp) return;

    blueprintPanel.innerHTML = `
      <div class="bp-head">
        <h3 class="bp-title">${escapeHtml(bp.title)}</h3>
        <p class="bp-summary">${escapeHtml(bp.summary)}</p>
      </div>
      <div class="bp-nodes">
        ${bp.nodes
          .map(
            (n) => `
          <div class="bp-node">
            <div class="bp-node-step">${escapeHtml(n.step)}</div>
            <div class="bp-node-module">${escapeHtml(n.module)}</div>
            <p class="bp-node-detail">${escapeHtml(n.detail)}</p>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderJourney() {
    if (!altTimeline) return;
    altTimeline.innerHTML = JOURNEY_STEPS.map(
      (item) => `
      <div class="tl-item ${item.side} reveal">
        <div class="tl-marker">${item.num}</div>
        <div class="tl-card">
          <h3>${escapeHtml(item.title)}</h3>
          <div class="tl-period">${escapeHtml(item.period)}</div>
          <p>${escapeHtml(item.desc)}</p>
        </div>
      </div>
    `
    ).join("");
  }

  function renderCredentials() {
    if (!credentialsGrid) return;
    credentialsGrid.innerHTML = CREDENTIALS.map(
      (c) => `
      <article class="cred-card">
        <div class="cred-icon" aria-hidden="true">${getSvgIcon(c.icon)}</div>
        <h4>${escapeHtml(c.title)}</h4>
        <div class="cred-issuer">${escapeHtml(c.issuer)}</div>
        <p>${escapeHtml(c.desc)}</p>
      </article>
    `
    ).join("");
  }

  /* ------------------------------------------------------------------
     Filters & Tabs
  ------------------------------------------------------------------ */
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      if (filter === activeFilter) return;
      activeFilter = filter;
      filterButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });
      renderProjects(activeFilter);
    });
  });

  blueprintTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-bp");
      blueprintTabs.forEach((t) => {
        const isSel = t === tab;
        t.classList.toggle("active", isSel);
        t.setAttribute("aria-selected", String(isSel));
      });
      renderBlueprint(key);
    });
  });

  /* ------------------------------------------------------------------
     Architecture Inspector Drawer
  ------------------------------------------------------------------ */
  function openDrawer(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project || !drawer || !drawerBackdrop) return;

    drawerKicker.textContent = `${project.index} / ${project.role.toUpperCase()}`;
    drawerTitle.textContent = project.title;

    const flowHtml = project.flow
      .map((s, idx) => {
        const arrow = idx < project.flow.length - 1 ? '<span class="flow-arrow">→</span>' : "";
        return `<span class="flow-step">${escapeHtml(s)}</span>${arrow}`;
      })
      .join("");

    const modulesHtml = project.architecture.modules
      .map(
        (m) => `
        <div class="module-row">
          <div class="module-path">${escapeHtml(m.path)}</div>
          <div class="module-desc">${escapeHtml(m.desc)}</div>
        </div>
      `
      )
      .join("");

    const repoAction = project.repoUrl
      ? `<a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Open GitHub Repository ↗</a>`
      : `<span class="repo-private mono">Repository status: ${escapeHtml(project.repoLabel)}</span>`;

    drawerBody.innerHTML = `
      <div class="drawer-section">
        <h4>Architecture Overview</h4>
        <p>${escapeHtml(project.architecture.overview)}</p>
      </div>
      <div class="drawer-section">
        <h4>Execution &amp; Data Flow</h4>
        <div class="flow-strip">${flowHtml}</div>
      </div>
      <div class="drawer-section">
        <h4>Verified Codebase Modules</h4>
        <div class="module-list">${modulesHtml}</div>
      </div>
      <div class="drawer-section">
        <h4>Storage &amp; Persistence</h4>
        <p>${escapeHtml(project.architecture.storage)}</p>
      </div>
      <div class="drawer-section">
        <h4>Key Engineering Highlights</h4>
        <ul class="card-bullets">${project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>
      </div>
      <div class="drawer-section">${repoAction}</div>
    `;

    drawerBackdrop.hidden = false;
    drawer.hidden = false;
    document.body.style.overflow = "hidden";
    drawerClose?.focus();
  }

  function closeDrawer() {
    if (!drawer || !drawerBackdrop) return;
    drawer.hidden = true;
    drawerBackdrop.hidden = true;
    document.body.style.overflow = "";
    lastFocusedTrigger?.focus();
  }

  drawerClose?.addEventListener("click", closeDrawer);
  drawerBackdrop?.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer && !drawer.hidden) {
      closeDrawer();
    }
  });

  /* ------------------------------------------------------------------
     Boot
  ------------------------------------------------------------------ */
  updateClock();
  setInterval(updateClock, 30000);
  wireCopyButtons();
  renderCompetencies();
  renderProjects(activeFilter);
  renderFoundations();
  renderBlueprint("weather");
  renderJourney();
  renderCredentials();
  initScrollTracking();
  initObservers();
  startRoleTyping();
})();
