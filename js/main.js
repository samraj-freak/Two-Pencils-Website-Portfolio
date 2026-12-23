/**
 * Two Pencils Design Studio — 3D Interactive Website Portfolio
 * Includes:
 *  - Real-time projected 3D Hero Canvas (double-pencil monoliths + depth particles)
 *  - Mouse-reactive 3D Hero Card Stack
 *  - Interactive 3D Cylindrical Selected Works Carousel (drag, swipe, arrows, auto-orbit)
 *  - Cursor-tracked 3D Tilt & Specular Glare Cards
 *  - Filterable Bento Grid + Archive List + Case-Study Modal (Desktop / Mobile toggle)
 */
(function () {
  'use strict';

  const projects = window.TP_PROJECTS || [];
  const filters = window.TP_FILTERS || [];
  const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const state = {
    filter: 'all',
    search: '',
    view: 'grid',
    activeModalIndex: -1,
    orbitIndex: 0,
    autoOrbit: !RM
  };

  /* ------------------------------------------------------------
     1. Fast Pencil Preloader
  ------------------------------------------------------------ */
  const preloader = document.getElementById('preloader');
  const preloaderCount = document.getElementById('preloaderCount');
  if (preloader) {
    if (RM) {
      preloader.classList.add('done');
    } else {
      let n = 0;
      const tick = setInterval(() => {
        n = Math.min(100, n + 16);
        if (preloaderCount) preloaderCount.textContent = String(n).padStart(2, '0');
        if (n >= 100) {
          clearInterval(tick);
          setTimeout(() => preloader.classList.add('done'), 60);
        }
      }, 24);
      setTimeout(() => preloader.classList.add('done'), 420);
    }
  }

  /* ------------------------------------------------------------
     2. Live Coimbatore IST Studio Clock
  ------------------------------------------------------------ */
  const clockEl = document.getElementById('studioClock');
  function updateClock() {
    if (!clockEl) return;
    try {
      clockEl.textContent = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }).format(new Date());
    } catch {
      clockEl.textContent = 'IST';
    }
  }
  updateClock();
  setInterval(updateClock, 30000);

  /* ------------------------------------------------------------
     3. Floating Nav & Mobile Drawer
  ------------------------------------------------------------ */
  const nav = document.getElementById('nav');
  const menuBtn = document.getElementById('menuBtn');
  const menuOverlay = document.getElementById('menuOverlay');

  const onScroll = () => nav && nav.classList.toggle('scrolled', window.scrollY > 36);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    if (!menuBtn || !menuOverlay) return;
    menuBtn.classList.toggle('active', open);
    menuOverlay.classList.toggle('active', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuOverlay.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('menu-open', open);
  }
  if (menuBtn) menuBtn.addEventListener('click', () => setMenu(!menuOverlay.classList.contains('active')));
  document.querySelectorAll('.menu-link').forEach((l) => l.addEventListener('click', () => setMenu(false)));

  /* ------------------------------------------------------------
     4. Real-Time Projected 3D Hero Canvas (Particles + Wireframe Cubes)
  ------------------------------------------------------------ */
  const canvas = document.getElementById('hero3dCanvas');
  if (canvas && !RM) {
    const ctx = canvas.getContext('2d');
    let W = 0, H = 0, mx = 0, my = 0, tx = 0, ty = 0;

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const pts = Array.from({ length: 64 }, () => ({
      x: (Math.random() - 0.5) * 1400,
      y: (Math.random() - 0.5) * 760,
      z: Math.random() * 700 + 180,
      r: Math.random() * 2 + 0.8,
      coral: Math.random() > 0.45
    }));

    // 3D Floating Wireframe Monolith Bars (echoing Two Pencils' // mark)
    function makeBar(cx, cy, cz, w, h, d) {
      const hw = w / 2, hh = h / 2, hd = d / 2;
      return {
        cx, cy, cz,
        verts: [
          [-hw, -hh, -hd], [hw, -hh, -hd], [hw, hh, -hd], [-hw, hh, -hd],
          [-hw, -hh, hd], [hw, -hh, hd], [hw, hh, hd], [-hw, hh, hd]
        ],
        edges: [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]]
      };
    }

    const shapes = [
      makeBar(420, -140, 380, 26, 220, 26),
      makeBar(476, -110, 410, 26, 220, 26),
      makeBar(-480, 120, 520, 110, 110, 110)
    ];

    window.addEventListener('pointermove', (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    function project(x, y, z) {
      const fov = 620;
      const s = fov / (fov + z);
      return { x: W * 0.52 + x * s, y: H * 0.48 + y * s, s };
    }

    function rot3(v, ax, ay) {
      let [x, y, z] = v;
      // Y rotation
      const cy = Math.cos(ay), sy = Math.sin(ay);
      const x1 = x * cy - z * sy;
      const z1 = x * sy + z * cy;
      // X rotation
      const cx = Math.cos(ax), sx = Math.sin(ax);
      const y2 = y * cx - z1 * sx;
      const z2 = y * sx + z1 * cx;
      return [x1, y2, z2];
    }

    let t = 0;
    function frame() {
      t += 0.008;
      mx += (tx - mx) * 0.05;
      my += (ty - my) * 0.05;

      ctx.clearRect(0, 0, W, H);

      // Ambient depth dust
      for (const p of pts) {
        const px = p.x + mx * 45 * (500 / p.z);
        const py = p.y + Math.sin(t + p.x * 0.01) * 14 + my * 30;
        const pr = project(px, py, p.z);
        if (pr.x < -20 || pr.x > W + 20 || pr.y < -20 || pr.y > H + 20) continue;
        ctx.fillStyle = p.coral
          ? `rgba(224,122,95,${Math.min(0.65, pr.s * 0.72)})`
          : `rgba(245,240,235,${Math.min(0.32, pr.s * 0.36)})`;
        ctx.beginPath();
        ctx.arc(pr.x, pr.y, p.r * pr.s * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Wireframe 3D Twin Bars & Cube
      shapes.forEach((sh, idx) => {
        const ax = Math.sin(t * 0.7 + idx) * 0.25 + my * 0.28;
        const ay = t * (idx === 2 ? 0.55 : 0.4) + mx * 0.42;
        const tiltZ = idx < 2 ? -0.34 : 0;
        const projVerts = sh.verts.map((v) => {
          // Z slant for the twin Two Pencils bars
          const vx = v[0] * Math.cos(tiltZ) - v[1] * Math.sin(tiltZ);
          const vy = v[0] * Math.sin(tiltZ) + v[1] * Math.cos(tiltZ);
          const r = rot3([vx, vy, v[2]], ax, ay);
          return project(r[0] + sh.cx - mx * 30, r[1] + sh.cy - my * 20, r[2] + sh.cz);
        });

        ctx.strokeStyle = idx < 2 ? 'rgba(224,122,95,0.28)' : 'rgba(168,213,186,0.16)';
        ctx.lineWidth = idx < 2 ? 1.4 : 1;
        ctx.beginPath();
        for (const [a, b] of sh.edges) {
          ctx.moveTo(projVerts[a].x, projVerts[a].y);
          ctx.lineTo(projVerts[b].x, projVerts[b].y);
        }
        ctx.stroke();
      });

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------
     5. Mouse-Reactive 3D Hero Card Stack
  ------------------------------------------------------------ */
  const heroSection = document.getElementById('hero');
  const heroDeck = document.getElementById('heroDeck');
  if (heroSection && heroDeck && !RM) {
    heroSection.addEventListener('pointermove', (e) => {
      if (window.innerWidth < 900) return;
      const r = heroSection.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      heroDeck.style.transform = `rotateY(${nx * 14}deg) rotateX(${-ny * 10}deg)`;
    }, { passive: true });
    heroSection.addEventListener('pointerleave', () => {
      heroDeck.style.transform = '';
    });
  }

  /* ------------------------------------------------------------
     6. Faithful UI Mockups (StreakBot, VaultCore, Online Voting)
  ------------------------------------------------------------ */
  function buildMockupHTML(type) {
    if (type === 'streakbot') {
      return `
        <div class="ui-mockup mockup-streakbot" aria-label="StreakBot AI interface preview">
          <div class="sb-top">
            <div class="sb-brand"><span class="sb-logo">S</span><span>StreakBot AI Strategy</span></div>
            <div class="sb-ticker"><span>NIFTY <b>24,570</b> <em class="dn">-0.21%</em></span><span class="up">Bullish</span></div>
          </div>
          <div class="sb-chat">
            <div class="sb-msg">Hi there! I'm <strong>StreakBot</strong> — your friendly AI options guide for Nifty, Bank Nifty &amp; Sensex.</div>
            <div class="sb-msg sb-msg--accent">Market mood: <strong>Going UP Happily</strong>. Want a defined-risk spread explained simply?</div>
            <div class="sb-pills"><span>₹10,000</span><span>₹50,000</span><span>₹1,50,000</span><span>₹5,00,000</span></div>
          </div>
          <div class="sb-input"><span>Ask in simple words… e.g. "I have 50k"</span><span class="sb-send">→</span></div>
        </div>`;
    }
    if (type === 'vaultcore') {
      return `
        <div class="ui-mockup mockup-vaultcore" aria-label="VaultCore Financial preview">
          <div class="vc-card">
            <div class="vc-icon">V</div><strong>VaultCore</strong>
            <span class="vc-sub">Secure Digital Banking &amp; Trading</span>
            <div class="vc-field">Enter your username</div>
            <div class="vc-field">••••••••••</div>
            <div class="vc-btn">Sign In</div>
            <span class="vc-sub" style="margin-top:4px;opacity:.65;">Double-entry ledger &bull; PDF statements</span>
          </div>
        </div>`;
    }
    return `
      <div class="ui-mockup mockup-voting" aria-label="Online Voting System preview">
        <div class="vt-head"><span>Online Voting System</span><span class="vt-badge">● Ballot Active</span></div>
        <div class="vt-body">
          <div class="vt-ballot">
            <div class="vt-row selected"><span>Candidate A &bull; Panel 1</span><span class="vt-radio"></span></div>
            <div class="vt-row"><span>Candidate B &bull; Panel 2</span><span class="vt-radio"></span></div>
            <div class="vt-row"><span>Candidate C &bull; Panel 3</span><span class="vt-radio"></span></div>
          </div>
          <div class="vt-stats">
            <div class="vt-bar-wrap"><span>Voter Turnout &bull; 78%</span><div class="vt-bar vt-bar--mint"><i style="width:78%"></i></div></div>
            <div class="vt-bar-wrap"><span>Verified Ballots</span><div class="vt-bar"><i style="width:94%"></i></div></div>
          </div>
        </div>
        <div class="vt-foot"><span>Encrypted ballot workflow</span><span>Election App</span></div>
      </div>`;
  }

  function renderPreviewMedia(project) {
    if (project.previewImage) {
      return `<img src="${project.previewImage}" alt="${project.title} preview" loading="lazy" width="1440" height="900">`;
    }
    return buildMockupHTML(project.mockupType);
  }

  function statusClass(status) {
    if (status === 'live') return 'status-pill--live';
    if (status === 'concept') return 'status-pill--concept';
    return 'status-pill--preview';
  }

  /* ------------------------------------------------------------
     7. INTERACTIVE 3D CYLINDRICAL CAROUSEL STAGE
  ------------------------------------------------------------ */
  const carouselViewport = document.getElementById('carouselViewport');
  const carouselRing = document.getElementById('carouselRing');
  const orbitDots = document.getElementById('orbitDots');
  const stageSpotlight = document.getElementById('stageSpotlight');
  const autoOrbitBtn = document.getElementById('autoOrbitBtn');
  const autoOrbitLabel = document.getElementById('autoOrbitLabel');

  const count = projects.length;
  const stepAngle = 360 / count;
  let currentAngle = 0;
  let orbitTimer = null;

  function getOrbitRadius() {
    if (window.innerWidth < 600) return 380;
    if (window.innerWidth < 960) return 560;
    return 820;
  }

  function buildCarousel() {
    if (!carouselRing || !count) return;
    carouselRing.innerHTML = projects
      .map((p, i) => `
        <div class="orbit-slide" data-index="${i}" role="button" tabindex="0" aria-label="Focus ${p.title}">
          <div class="browser-bar">
            <div class="browser-dots"><i></i><i></i><i></i></div>
            <span class="browser-url">${p.displayUrl}</span>
            ${p.liveUrl ? '<span class="browser-live-pill">LIVE</span>' : ''}
          </div>
          <div class="orbit-slide-stage">
            ${renderPreviewMedia(p)}
            <span class="orbit-slide-num">${p.num}</span>
          </div>
        </div>
      `)
      .join('');

    if (orbitDots) {
      orbitDots.innerHTML = projects
        .map((p, i) => `<button type="button" class="orbit-pip" data-index="${i}" aria-label="Go to ${p.title}"></button>`)
        .join('');
      orbitDots.querySelectorAll('.orbit-pip').forEach((pip) => {
        pip.addEventListener('click', () => goToOrbit(Number(pip.dataset.index)));
      });
    }

    carouselRing.querySelectorAll('.orbit-slide').forEach((slide) => {
      slide.addEventListener('click', () => {
        const idx = Number(slide.dataset.index);
        if (idx === state.orbitIndex) {
          openModalById(projects[idx].id);
        } else {
          goToOrbit(idx);
        }
      });
    });

    layoutCarouselSlides();
    syncOrbitUI();
  }

  function layoutCarouselSlides() {
    if (!carouselRing) return;
    const radius = getOrbitRadius();
    carouselRing.querySelectorAll('.orbit-slide').forEach((slide, i) => {
      slide.style.transform = `rotateY(${i * stepAngle}deg) translateZ(${radius}px)`;
    });
    carouselRing.style.transform = `translateZ(-${radius}px) rotateY(${currentAngle}deg)`;
  }

  function normalizeIdx(i) {
    return ((i % count) + count) % count;
  }

  function goToOrbit(targetIndex) {
    const cur = state.orbitIndex;
    let diff = normalizeIdx(targetIndex) - cur;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    currentAngle -= diff * stepAngle;
    state.orbitIndex = normalizeIdx(targetIndex);
    layoutCarouselSlides();
    syncOrbitUI();
  }

  function syncOrbitUI() {
    const p = projects[state.orbitIndex];
    if (!p) return;

    carouselRing.querySelectorAll('.orbit-slide').forEach((s, i) => {
      s.classList.toggle('is-active', i === state.orbitIndex);
    });
    if (orbitDots) {
      orbitDots.querySelectorAll('.orbit-pip').forEach((d, i) => {
        d.classList.toggle('active', i === state.orbitIndex);
      });
    }

    if (stageSpotlight) {
      stageSpotlight.style.setProperty('--stage-accent', hexToRgba(p.accent || '#e07a5f', 0.34));
    }

    document.getElementById('orbitNum').textContent = p.num;
    document.getElementById('orbitCat').textContent = p.category;
    document.getElementById('orbitStatus').textContent = p.statusLabel;
    document.getElementById('orbitTitle').textContent = p.title;
    document.getElementById('orbitDesc').textContent = p.subtitle;

    const actionsEl = document.getElementById('orbitActions');
    if (actionsEl) {
      const liveBtn = p.liveUrl
        ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary">Visit Live Site ↗</a>`
        : `<button type="button" class="btn-primary" id="orbitInspectBtn">Inspect Preview →</button>`;
      actionsEl.innerHTML = `${liveBtn}<button type="button" class="btn-ghost" id="orbitCaseBtn">Read Case Study</button>`;
      const caseBtn = document.getElementById('orbitCaseBtn');
      const inspectBtn = document.getElementById('orbitInspectBtn');
      if (caseBtn) caseBtn.addEventListener('click', () => openModalById(p.id));
      if (inspectBtn) inspectBtn.addEventListener('click', () => openModalById(p.id));
    }
  }

  function hexToRgba(hex, a) {
    const h = hex.replace('#', '');
    if (h.length !== 6) return `rgba(224,122,95,${a})`;
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    return `rgba(${r},${g},${b},${a})`;
  }

  document.getElementById('orbitPrev')?.addEventListener('click', () => goToOrbit(state.orbitIndex - 1));
  document.getElementById('orbitNext')?.addEventListener('click', () => goToOrbit(state.orbitIndex + 1));

  // Auto-Orbit control
  function startOrbitTimer() {
    stopOrbitTimer();
    if (state.autoOrbit && !RM) {
      orbitTimer = setInterval(() => goToOrbit(state.orbitIndex + 1), 4200);
    }
  }
  function stopOrbitTimer() {
    if (orbitTimer) { clearInterval(orbitTimer); orbitTimer = null; }
  }
  if (autoOrbitBtn) {
    autoOrbitBtn.setAttribute('aria-pressed', String(state.autoOrbit));
    autoOrbitLabel.textContent = `Auto-Orbit: ${state.autoOrbit ? 'On' : 'Off'}`;
    autoOrbitBtn.addEventListener('click', () => {
      state.autoOrbit = !state.autoOrbit;
      autoOrbitBtn.setAttribute('aria-pressed', String(state.autoOrbit));
      autoOrbitLabel.textContent = `Auto-Orbit: ${state.autoOrbit ? 'On' : 'Off'}`;
      startOrbitTimer();
    });
  }

  // Drag / Swipe Orbit
  if (carouselViewport) {
    let dragging = false, startX = 0, startAngle = 0, moved = 0;

    carouselViewport.addEventListener('mouseenter', stopOrbitTimer);
    carouselViewport.addEventListener('mouseleave', () => { if (!dragging) startOrbitTimer(); });

    carouselViewport.addEventListener('pointerdown', (e) => {
      dragging = true;
      moved = 0;
      startX = e.clientX;
      startAngle = currentAngle;
      stopOrbitTimer();
      carouselViewport.classList.add('is-dragging');
    });

    window.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      moved = Math.abs(dx);
      currentAngle = startAngle + dx * 0.22;
      carouselRing.style.transform = `translateZ(-${getOrbitRadius()}px) rotateY(${currentAngle}deg)`;
    });

    window.addEventListener('pointerup', () => {
      if (!dragging) return;
      dragging = false;
      carouselViewport.classList.remove('is-dragging');
      const snappedSteps = Math.round(-currentAngle / stepAngle);
      currentAngle = -snappedSteps * stepAngle;
      state.orbitIndex = normalizeIdx(snappedSteps);
      layoutCarouselSlides();
      syncOrbitUI();
      if (moved > 8) {
        // Prevent accidental click open after dragging
        const swallow = (ev) => ev.stopPropagation();
        carouselRing.addEventListener('click', swallow, { capture: true, once: true });
        setTimeout(() => carouselRing.removeEventListener('click', swallow, { capture: true }), 40);
      }
      startOrbitTimer();
    });
  }

  window.addEventListener('resize', layoutCarouselSlides);
  buildCarousel();
  startOrbitTimer();

  /* ------------------------------------------------------------
     8. Cursor-Tracked 3D Tilt & Specular Glare Physics
  ------------------------------------------------------------ */
  function attachTilt(el, maxDeg = 8) {
    if (RM || !el) return;
    el.addEventListener('pointermove', (e) => {
      if (window.innerWidth < 900) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const ry = (px - 0.5) * maxDeg * 2;
      const rx = -(py - 0.5) * maxDeg * 2;
      el.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
      el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
    });
    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  }

  document.querySelectorAll('.tilt-card').forEach((card) => {
    attachTilt(card, Number(card.dataset.tiltMax) || 7);
  });

  /* ------------------------------------------------------------
     9. Filterable Bento Grid & Archive Index List
  ------------------------------------------------------------ */
  const filterPillsEl = document.getElementById('filterPills');
  const resultsMetaEl = document.getElementById('resultsMeta');
  const projectsGridEl = document.getElementById('projectsGrid');
  const projectsListEl = document.getElementById('projectsList');
  const emptyStateEl = document.getElementById('emptyState');
  const searchInput = document.getElementById('searchInput');
  const resetFiltersBtn = document.getElementById('resetFiltersBtn');
  const hoverPreviewEl = document.getElementById('listHoverPreview');

  function getCountForFilter(id) {
    return id === 'all' ? projects.length : projects.filter((p) => p.filterGroup === id).length;
  }

  function renderFilters() {
    if (!filterPillsEl) return;
    filterPillsEl.innerHTML = filters
      .map((f) => {
        const active = state.filter === f.id ? 'active' : '';
        return `
          <button type="button" class="filter-pill ${active}" data-filter="${f.id}" role="tab" aria-selected="${state.filter === f.id}">
            <span>${f.label}</span>
            <span class="filter-count">${getCountForFilter(f.id)}</span>
          </button>`;
      })
      .join('');
    filterPillsEl.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.filter = btn.dataset.filter;
        renderFilters();
        renderProjects();
      });
    });
  }

  function getFilteredProjects() {
    const q = state.search.trim().toLowerCase();
    return projects.filter((p) => {
      if (state.filter !== 'all' && p.filterGroup !== state.filter) return false;
      if (!q) return true;
      return [p.title, p.subtitle, p.category, p.description, p.displayUrl, ...(p.deliverables || []), ...(p.stack || [])]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }

  function renderProjects() {
    const list = getFilteredProjects();
    if (resultsMetaEl) resultsMetaEl.innerHTML = `Showing <strong>${list.length}</strong> of ${projects.length} projects`;
    if (emptyStateEl) emptyStateEl.hidden = list.length > 0;
    if (!list.length) {
      projectsGridEl.innerHTML = '';
      projectsListEl.innerHTML = '';
      return;
    }

    const showWide = state.filter === 'all' && !state.search.trim();
    projectsGridEl.hidden = state.view !== 'grid';
    projectsListEl.hidden = state.view !== 'list';

    projectsGridEl.innerHTML = list
      .map((p) => {
        const wideClass = showWide && p.size === 'wide' ? 'is-wide' : '';
        const visitAction = p.liveUrl
          ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="card-visit-btn" data-stop-card>Visit Site ↗</a>`
          : `<button type="button" class="card-visit-btn" data-open-id="${p.id}">Preview →</button>`;

        return `
          <article class="project-card tilt-card ${wideClass}" style="--card-aura:${hexToRgba(p.accent || '#e07a5f', 0.28)}" data-open-id="${p.id}" tabindex="0" role="button" aria-label="Open case study for ${p.title}">
            <div class="tilt-glare" aria-hidden="true"></div>
            <div class="card-preview">
              <div class="browser-bar">
                <div class="browser-dots"><i></i><i></i><i></i></div>
                <span class="browser-url">${p.displayUrl}</span>
                ${p.liveUrl ? '<span class="browser-live-pill">LIVE</span>' : ''}
              </div>
              <div class="card-stage">
                ${renderPreviewMedia(p)}
                <span class="card-inspect-pill">Inspect Case Study →</span>
              </div>
            </div>
            <div class="card-body">
              <div class="card-meta-top">
                <div class="card-badges">
                  <span class="cat-pill">${p.category}</span>
                  <span class="status-pill ${statusClass(p.status)}">${p.statusLabel}</span>
                </div>
                <span class="card-num">${p.num}</span>
              </div>
              <h3 class="card-title">${p.title}</h3>
              <p class="card-desc">${p.description}</p>
              <div class="chip-row">
                ${(p.deliverables || []).slice(0, 4).map((d) => `<span class="chip">${d}</span>`).join('')}
              </div>
              <div class="card-footer">
                <span class="card-domain">${p.displayUrl}</span>
                <div class="card-actions">
                  <button type="button" class="card-detail-btn" data-open-id="${p.id}">Details</button>
                  ${visitAction}
                </div>
              </div>
            </div>
          </article>`;
      })
      .join('');

    projectsListEl.innerHTML = list
      .map((p) => {
        const visitBtn = p.liveUrl
          ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="card-visit-btn" data-stop-card>Visit ↗</a>`
          : `<button type="button" class="card-detail-btn" data-open-id="${p.id}">Preview</button>`;
        return `
          <div class="list-row" data-open-id="${p.id}" data-preview="${p.previewImage || ''}" tabindex="0" role="button">
            <span class="list-num">${p.num}</span>
            <div><div class="list-title">${p.title}</div><div class="list-sub">${p.subtitle}</div></div>
            <span class="list-cat">${p.category}</span>
            <span class="list-domain">${p.displayUrl}</span>
            <div class="card-actions">${visitBtn}</div>
          </div>`;
      })
      .join('');

    projectsGridEl.querySelectorAll('.project-card').forEach((card) => {
      attachTilt(card, card.classList.contains('is-wide') ? 4.5 : 6.5);
    });

    document.querySelectorAll('[data-stop-card]').forEach((el) => {
      el.addEventListener('click', (e) => e.stopPropagation());
    });

    document.querySelectorAll('#projectsGrid .project-card, #projectsList .list-row').forEach((el) => {
      el.addEventListener('click', () => openModalById(el.dataset.openId));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModalById(el.dataset.openId);
        }
      });
    });

    document.querySelectorAll('#projectsList .list-row').forEach((row) => {
      row.addEventListener('mouseenter', () => {
        const src = row.dataset.preview;
        if (!src || !hoverPreviewEl) return;
        hoverPreviewEl.innerHTML = `<img src="${src}" alt="">`;
        hoverPreviewEl.classList.add('visible');
      });
      row.addEventListener('mousemove', (e) => {
        if (!hoverPreviewEl || !hoverPreviewEl.classList.contains('visible')) return;
        hoverPreviewEl.style.left = Math.min(window.innerWidth - 310, e.clientX + 24) + 'px';
        hoverPreviewEl.style.top = Math.min(window.innerHeight - 200, e.clientY - 92) + 'px';
      });
      row.addEventListener('mouseleave', () => hoverPreviewEl?.classList.remove('visible'));
    });
  }

  searchInput?.addEventListener('input', (e) => {
    state.search = e.target.value;
    renderProjects();
  });

  resetFiltersBtn?.addEventListener('click', () => {
    state.filter = 'all';
    state.search = '';
    if (searchInput) searchInput.value = '';
    renderFilters();
    renderProjects();
  });

  document.querySelectorAll('.view-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.view = btn.dataset.view;
      document.querySelectorAll('.view-btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      hoverPreviewEl?.classList.remove('visible');
      renderProjects();
    });
  });

  /* ------------------------------------------------------------
     10. Case Study Detail Modal
  ------------------------------------------------------------ */
  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalBrowser = document.getElementById('modalBrowser');
  const modalPrev = document.getElementById('modalPrev');
  const modalNext = document.getElementById('modalNext');

  function populateModal(index) {
    const p = projects[index];
    if (!p) return;
    state.activeModalIndex = index;

    document.getElementById('modalNum').textContent = p.num;
    document.getElementById('modalCat').textContent = p.category;
    const statusEl = document.getElementById('modalStatus');
    statusEl.textContent = p.statusLabel;
    statusEl.className = `status-pill ${statusClass(p.status)}`;

    document.getElementById('modalUrl').textContent = p.displayUrl;
    document.getElementById('modalPreviewStage').innerHTML = p.previewImage
      ? `<img src="${p.previewImage}" alt="${p.title} preview">`
      : buildMockupHTML(p.mockupType);

    document.getElementById('modalTitle').textContent = p.title;
    document.getElementById('modalSubtitle').textContent = p.subtitle;
    document.getElementById('modalDesc').textContent = p.description;
    document.getElementById('modalDeliverables').innerHTML = (p.deliverables || []).map((d) => `<span class="chip">${d}</span>`).join('');
    document.getElementById('modalStack').innerHTML = (p.stack || []).map((s) => `<span class="chip">${s}</span>`).join('');
    document.getElementById('modalChallenge').textContent = p.challenge;
    document.getElementById('modalApproach').textContent = p.approach;
    document.getElementById('modalOutcome').textContent = p.outcome;

    document.getElementById('modalCtaGroup').innerHTML = p.liveUrl
      ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary">Visit Live Site ↗</a>`
      : `<a href="mailto:contact@twopencils.design?subject=Live%20Demo%20Request%20%E2%80%94%20${encodeURIComponent(p.title)}" class="btn-primary">Request Live Demo ↗</a>`;

    document.getElementById('modalCounter').textContent = `${index + 1} / ${projects.length}`;
    document.getElementById('modalBody').scrollTop = 0;
  }

  function openModalById(id) {
    const idx = projects.findIndex((p) => p.id === id);
    if (idx === -1) return;
    stopOrbitTimer();
    populateModal(idx);
    modal.hidden = false;
    document.body.classList.add('modal-open');
    modalClose.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    state.activeModalIndex = -1;
    startOrbitTimer();
  }

  document.querySelectorAll('[data-open-project]').forEach((el) => {
    el.addEventListener('click', () => openModalById(el.dataset.openProject));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModalById(el.dataset.openProject);
      }
    });
  });

  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  modalPrev?.addEventListener('click', () => populateModal((state.activeModalIndex - 1 + count) % count));
  modalNext?.addEventListener('click', () => populateModal((state.activeModalIndex + 1) % count));

  document.querySelectorAll('.device-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.device-btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      if (modalBrowser) modalBrowser.dataset.device = btn.dataset.device;
    });
  });

  document.addEventListener('keydown', (e) => {
    if (modal.hidden) {
      if (e.key === 'Escape' && menuOverlay.classList.contains('active')) setMenu(false);
      return;
    }
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight') modalNext.click();
    if (e.key === 'ArrowLeft') modalPrev.click();
  });

  /* ------------------------------------------------------------
     11. Copy Email & Safe Scroll Reveal
  ------------------------------------------------------------ */
  const copyBtn = document.getElementById('copyEmailBtn');
  const copyText = document.getElementById('copyEmailText');
  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('contact@twopencils.design');
    } catch {
      const tmp = document.createElement('input');
      tmp.value = 'contact@twopencils.design';
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      tmp.remove();
    }
    const prev = copyText.textContent;
    copyText.textContent = 'Copied! ✓';
    setTimeout(() => (copyText.textContent = prev), 2200);
  });

  const revealTargets = document.querySelectorAll('.portal-card, .cap-card, .process-step, .quote-card, .trust-card');
  revealTargets.forEach((el) => el.classList.add('reveal'));
  if (!RM && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '160px 0px' }
    );
    revealTargets.forEach((el) => io.observe(el));
    setTimeout(() => revealTargets.forEach((el) => el.classList.add('in')), 1000);
  } else {
    revealTargets.forEach((el) => el.classList.add('in'));
  }

  renderFilters();
  renderProjects();
})();
