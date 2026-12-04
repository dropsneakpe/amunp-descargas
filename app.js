(function () {
  'use strict';

  const DEFAULT_DATA = {
    version: '2.1.0',
    fecha: '2026-12-04',
    url: 'https://dropsneakpe.github.io/amunp-descargas/',
    descargas: {
      android: {
        archivo: 'Amunp.apk',
        tamano: '71.8 MB',
        sha256: '',
        url: 'https://github.com/dropsneakpe/amunp-descargas/releases/latest/download/Amunp.apk'
      },
      windows: {
        archivo: 'Amunp-Setup.exe',
        tamano: '22.0 MB',
        sha256: '',
        url: 'https://github.com/dropsneakpe/amunp-descargas/releases/latest/download/Amunp-Setup.exe'
      },
      ios: {
        archivo: 'Amunp.ipa',
        tamano: '21.4 MB',
        sha256: '',
        url: 'https://github.com/dropsneakpe/amunp-descargas/releases/latest/download/Amunp.ipa'
      }
    }
  };

  const PLANS = {
    individual: {
      name: 'Premium Individual',
      offerTitle: 'Prueba 1 mes de Premium Individual por S/ 0',
      offerSub: 'Después, S/ 10/mes · 1 cuenta personal',
      ctaText: 'Probar Individual por S/ 0',
      pricing: '1.er mes S/ 0 · Después S/ 10/mes',
      message: 'Hola @amunp.lr, quiero activar el plan Premium Individual de AMUNP (1 cuenta · 1.er mes S/ 0, luego S/ 10/mes, con código de invitado de 7 días al 2.º mes y reto de 40 h). ¿Cómo procedo?'
    },
    duo: {
      name: 'Premium Duo',
      offerTitle: 'Prueba 1 mes de Premium Duo por S/ 5',
      offerSub: 'Después, S/ 15/mes en total · 2 cuentas independientes',
      ctaText: 'Probar Duo por S/ 5',
      pricing: '1.er mes S/ 5 · Después S/ 15/mes en total',
      message: 'Hola @amunp.lr, quiero activar el plan Premium Duo de AMUNP (2 cuentas · 1.er mes S/ 5, luego S/ 15/mes en total, con código de invitado de 7 días al 2.º mes). ¿Cómo procedo?'
    },
    familiar: {
      name: 'Premium Familiar',
      offerTitle: 'Prueba 1 mes de Premium Familiar por S/ 10',
      offerSub: 'Después, S/ 25/mes en total · Hasta 4 cuentas',
      ctaText: 'Probar Familiar por S/ 10',
      pricing: '1.er mes S/ 10 · Después S/ 25/mes en total',
      message: 'Hola @amunp.lr, quiero activar el plan Premium Familiar de AMUNP (hasta 4 cuentas independientes · 1.er mes S/ 10, luego S/ 25/mes en total, con código de invitado de 7 días al 2.º mes). ¿Cómo procedo?'
    }
  };

  const SHOWCASE = {
    dj: { badge: 'CEREBRO DJ', title: 'Cruce automático 124 → 126 BPM', sub: 'Sin repeticiones tempranas · Voz del DJ lista' },
    karaoke: { badge: 'KARAOKE', title: 'Sílabas sincronizadas en vivo', sub: 'Exporta tarjetas de hasta 5 líneas con logo AMUNP' },
    eq: { badge: 'AUDIO PRO', title: 'Ecualizador de 10 bandas y filtro DJ', sub: 'Fondos propios, tema oscuro/claro y vista vinilo' },
    offline: { badge: 'OFFLINE', title: 'Carpeta privada sin internet', sub: 'Reproducción continua con la pantalla apagada y 0 anuncios' }
  };

  const SIM_SCENES = [
    {
      showPc: true, head: 'PC + USB → iPhone', main: 'SideStore instalado ✓',
      sub: 'Pairing file guardado en el iPhone', bar: '35%',
      pcStatus: 'SideServer + iTunes Web activos',
      caption: 'Paso 1 (solo 1.ª vez): Conecta el iPhone a la PC con cable USB para instalar SideStore y guardar el pairing file.'
    },
    {
      showPc: false, head: 'Ajustes + StosVPN', main: 'Modo desarrollador: ON',
      sub: 'Confiar en Apple ID · StosVPN conectada', bar: '55%',
      pcStatus: '',
      caption: 'Paso 2 (solo 1.ª vez): Confía en tu Apple ID, activa Modo de desarrollador, baja StosVPN/WireGuard y vincula SideStore.'
    },
    {
      showPc: false, head: 'Safari → Archivos', main: 'Amunp.ipa (21.4 MB)',
      sub: 'Guardado en En mi iPhone / Archivos', bar: '72%',
      pcStatus: '',
      caption: 'Paso 3: Descarga Amunp.ipa desde esta web en Safari y guárdalo en la app Archivos.'
    },
    {
      showPc: false, head: 'SideStore · My Apps', main: 'AMUNP instalado ✓',
      sub: 'Firmado sin PC · Listo en pantalla de inicio', bar: '100%',
      pcStatus: '',
      caption: 'Paso 4: Enciende Wi-Fi + VPN local, abre SideStore → My Apps → «+» y elige Amunp.ipa.'
    },
    {
      showPc: false, head: 'SideStore · Refresh All', main: 'Renovado: 7 días ✓',
      sub: 'Tus listas y descargas siguen intactas', bar: '100%',
      pcStatus: '',
      caption: 'Paso 5: Cada 4–6 días abre SideStore con Wi-Fi + VPN y toca «Refresh All» para no perder la firma.'
    }
  ];

  const GUIDES = {
    android: {
      label: 'Android',
      tip: 'Si ya tenías AMUNP instalado, solo actualiza encima: tu música y tu código se conservan.',
      steps: [
        { title: 'Descarga Amunp.apk', desc: 'Pulsa «Descargar instalador» y espera a que termine.' },
        { title: 'Permite instalar desde tu navegador', desc: 'Solo la primera vez: acepta el permiso en Ajustes y vuelve atrás.' },
        { title: 'Toca Instalar o Actualizar', desc: 'Abre AMUNP en segundos.' }
      ]
    },
    windows: {
      label: 'Windows',
      tip: 'Cierra AMUNP antes de actualizar encima para no dejar archivos en uso.',
      steps: [
        { title: 'Descarga Amunp-Setup.exe', desc: 'Abre el instalador oficial de Windows.' },
        { title: 'Acepta SmartScreen si aparece', desc: 'Pulsa «Más información» y «Ejecutar de todas formas».' },
        { title: 'Instala encima', desc: 'Conserva tu biblioteca, ajustes y sesión.' }
      ]
    },
    ios: {
      label: 'iPhone',
      tip: 'Cuenta gratuita de Apple: admite hasta 3 apps firmadas a la vez (SideStore ocupa 1). Si ya tienes SideStore listo, ve directo al paso 3.',
      steps: [
        { title: 'Prepara SideStore desde una PC (solo la 1.ª vez)', desc: 'En Windows instala iTunes (versión web) y SideServer/AltServer. Conecta el iPhone por cable, instala SideStore con tu Apple ID y guarda el pairing file.' },
        { title: 'Activa permisos y VPN local (solo la 1.ª vez)', desc: 'Ajustes → General → VPN y gestión de dispositivos (Confiar) y activa Modo de desarrollador en Privacidad y seguridad. Baja StosVPN o WireGuard y vincula SideStore.' },
        { title: 'Guarda Amunp.ipa en Archivos', desc: 'Descarga el archivo en Safari y guárdalo en la app Archivos.' },
        { title: 'Instala AMUNP desde SideStore (sin PC)', desc: 'Enciende Wi-Fi y la VPN local, abre SideStore → My Apps → «+» y elige Amunp.ipa.' },
        { title: 'Renueva cada 4–6 días con Refresh All', desc: 'Antes de cumplir 7 días, abre SideStore con Wi-Fi + VPN y toca «Refresh All» (no borra tus datos).' }
      ]
    }
  };

  let data = DEFAULT_DATA;
  let activeView = 'inicio';
  let activePlatform = detectPlatform();
  const doneSteps = { android: new Set(), windows: new Set(), ios: new Set() };
  let planesAnimPaused = false;
  let simStep = 0;
  let simPaused = false;
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function detectPlatform() {
    const ua = navigator.userAgent || '';
    if (/iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'ios';
    if (/Android/i.test(ua)) return 'android';
    return 'windows';
  }

  /* ==================== NAVEGACIÓN ENTRE 3 VISTAS ==================== */
  function applyPlanOffer(planKey) {
    const p = PLANS[planKey] || PLANS.individual;
    const t = document.getElementById('offer-title');
    const s = document.getElementById('offer-sub');
    const b = document.getElementById('offer-cta');
    if (t) t.textContent = p.offerTitle;
    if (s) s.textContent = p.offerSub;
    if (b) {
      b.textContent = p.ctaText;
      b.dataset.choosePlan = planKey || 'individual';
    }
  }

  function setView(viewName, selectedPlanKey) {
    const valid = ['inicio', 'planes', 'descargar'].includes(viewName) ? viewName : 'inicio';
    activeView = valid;
    ['inicio', 'planes', 'descargar'].forEach((v) => {
      const el = document.getElementById(`view-${v}`);
      if (!el) return;
      el.hidden = v !== valid;
      el.classList.toggle('is-active', v === valid);
    });
    const navDl = document.getElementById('nav-descargar');
    if (navDl) navDl.classList.toggle('is-current', valid === 'descargar');
    const plansBtn = document.getElementById('plans-dropdown-btn');
    if (plansBtn) plansBtn.classList.toggle('is-current', valid === 'planes');

    closeDropdown();
    closeMobileNav();

    if (valid === 'planes') {
      const key = selectedPlanKey || 'individual';
      applyPlanOffer(key);
      document.querySelectorAll('.plan-card').forEach((c) => c.classList.remove('is-highlighted'));
      if (selectedPlanKey) {
        document.getElementById(`card-${selectedPlanKey}`)?.classList.add('is-highlighted');
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    revealVisible();
  }

  function routeFromHash() {
    const h = (window.location.hash || '#inicio').toLowerCase();
    if (h === '#plan-individual') return setView('planes', 'individual');
    if (h === '#plan-duo') return setView('planes', 'duo');
    if (h === '#plan-familiar') return setView('planes', 'familiar');
    if (h === '#planes' || h === '#tarjetas-planes') return setView('planes');
    if (h === '#descargar' || h === '#guia') return setView('descargar');
    return setView('inicio');
  }

  window.addEventListener('hashchange', routeFromHash);

  /* ==================== DROPDOWN CON PUENTE Y RETARDO ==================== */
  const dropdown = document.getElementById('plans-dropdown');
  const dropdownBtn = document.getElementById('plans-dropdown-btn');
  const dropdownMenu = document.getElementById('plans-menu');
  const topnav = document.getElementById('topnav');
  const navToggle = document.getElementById('nav-toggle');
  let hoverOpenedAt = 0;
  let dropdownCloseTimer = 0;

  function closeDropdown() {
    clearTimeout(dropdownCloseTimer);
    if (!dropdownMenu || !dropdownBtn) return;
    dropdownMenu.hidden = true;
    dropdownBtn.setAttribute('aria-expanded', 'false');
  }

  function closeMobileNav() {
    if (!topnav || !navToggle) return;
    topnav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  if (dropdownBtn && dropdownMenu) {
    dropdownBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!dropdownMenu.hidden && Date.now() - hoverOpenedAt < 400) return;
      const open = dropdownMenu.hidden;
      dropdownMenu.hidden = !open;
      dropdownBtn.setAttribute('aria-expanded', String(open));
    });
    if (dropdown) {
      dropdown.addEventListener('mouseenter', () => {
        if (window.innerWidth > 680) {
          clearTimeout(dropdownCloseTimer);
          if (dropdownMenu.hidden) hoverOpenedAt = Date.now();
          dropdownMenu.hidden = false;
          dropdownBtn.setAttribute('aria-expanded', 'true');
        }
      });
      dropdown.addEventListener('mouseleave', () => {
        if (window.innerWidth > 680) {
          clearTimeout(dropdownCloseTimer);
          dropdownCloseTimer = setTimeout(closeDropdown, 280);
        }
      });
    }
  }

  if (navToggle && topnav) {
    navToggle.addEventListener('click', () => {
      const open = !topnav.classList.contains('is-open');
      topnav.classList.toggle('is-open', open);
      navToggle.setAttribute('aria-expanded', String(open));
    });
  }

  document.addEventListener('click', (e) => {
    if (dropdown && !dropdown.contains(e.target)) closeDropdown();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDropdown();
      closeModal();
    }
  });

  document.getElementById('nav-descargar')?.addEventListener('click', (e) => {
    if (activeView === 'descargar') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      closeMobileNav();
    }
  });

  document.getElementById('scroll-to-plans')?.addEventListener('click', () => {
    document.getElementById('tarjetas-planes')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* ==================== SHOWCASE EN VIVO (INICIO) ==================== */
  function selectShowcase(key) {
    const info = SHOWCASE[key];
    if (!info) return;
    document.getElementById('sc-badge').textContent = info.badge;
    document.getElementById('sc-title').textContent = info.title;
    document.getElementById('sc-sub').textContent = info.sub;
    document.querySelectorAll('.sc-pill').forEach((btn) => {
      const active = btn.dataset.sc === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }
  document.querySelectorAll('.sc-pill').forEach((btn) => {
    btn.addEventListener('mouseenter', () => selectShowcase(btn.dataset.sc));
    btn.addEventListener('click', () => selectShowcase(btn.dataset.sc));
  });

  /* ==================== PALABRA ROTATIVA EN PLANES ==================== */
  const WORDS = ['música', 'mezclas', 'karaoke', 'letras', 'offline'];
  let wordIdx = 0;
  const wordEl = document.getElementById('rotating-word');
  if (wordEl && !reduceMotion) {
    setInterval(() => {
      if (activeView !== 'planes' || planesAnimPaused) return;
      wordEl.classList.add('is-swapping');
      setTimeout(() => {
        wordIdx = (wordIdx + 1) % WORDS.length;
        wordEl.textContent = WORDS[wordIdx];
        wordEl.classList.remove('is-swapping');
      }, 190);
    }, 3000);
  }

  /* ==================== MODAL DE COMPRA PRIVADA (@amunp.lr) ==================== */
  const modal = document.getElementById('plan-modal');
  const modalTitle = document.getElementById('modal-plan-title');
  const modalPricing = document.getElementById('modal-plan-pricing');
  const modalMessage = document.getElementById('modal-message');
  const modalHint = document.getElementById('modal-hint');

  function openPlanModal(planKey) {
    const plan = PLANS[planKey] || PLANS.individual;
    if (!modal) return;
    modalTitle.textContent = plan.name;
    modalPricing.textContent = plan.pricing;
    modalMessage.value = plan.message;
    modalHint.textContent = 'Al pulsar el botón, copiamos tu pedido automáticamente y abrimos el chat de Instagram.';
    modal.hidden = false;
  }

  function closeModal() {
    if (modal) modal.hidden = true;
  }

  document.querySelectorAll('[data-choose-plan]').forEach((btn) => {
    btn.addEventListener('click', () => openPlanModal(btn.dataset.choosePlan));
  });

  document.getElementById('modal-close')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  function copyModalText(feedback) {
    const text = modalMessage?.value || '';
    if (navigator.clipboard && text) {
      navigator.clipboard.writeText(text).then(() => {
        if (modalHint) modalHint.textContent = feedback;
      }).catch(() => {});
    }
  }

  document.getElementById('modal-go-ig')?.addEventListener('click', () => {
    copyModalText('¡Pedido copiado! Pégalo en el chat de @amunp.lr que se acaba de abrir.');
  });

  document.getElementById('modal-copy-only')?.addEventListener('click', () => {
    copyModalText('Mensaje copiado al portapapeles.');
  });

  /* ==================== VIDEO TUTORIAL SIMULADO (IPHONE) ==================== */
  function renderSimScene(idx) {
    simStep = ((idx % SIM_SCENES.length) + SIM_SCENES.length) % SIM_SCENES.length;
    const sc = SIM_SCENES[simStep];
    document.getElementById('sim-pc')?.classList.toggle('is-hidden', !sc.showPc);
    document.getElementById('sim-usb')?.classList.toggle('is-hidden', !sc.showPc);
    const pcStatus = document.getElementById('sim-pc-status');
    if (pcStatus) pcStatus.textContent = sc.pcStatus;
    document.getElementById('sim-ios-head').textContent = sc.head;
    document.getElementById('sim-ios-main').textContent = sc.main;
    document.getElementById('sim-ios-sub').textContent = sc.sub;
    document.querySelector('#sim-ios-bar i').style.width = sc.bar;
    document.getElementById('sim-caption').textContent = sc.caption;
    document.getElementById('sim-progress-fill').style.width = `${((simStep + 1) / SIM_SCENES.length) * 100}%`;
    document.querySelectorAll('.sim-tab').forEach((t, i) => t.classList.toggle('is-active', i === simStep));
  }

  document.querySelectorAll('.sim-tab').forEach((t) => {
    t.addEventListener('click', () => renderSimScene(Number(t.dataset.simStep) || 0));
  });

  document.getElementById('sim-play-toggle')?.addEventListener('click', (e) => {
    simPaused = !simPaused;
    e.currentTarget.textContent = simPaused ? 'Reproducir' : 'Pausar';
    e.currentTarget.setAttribute('aria-pressed', String(simPaused));
  });

  if (!reduceMotion) {
    setInterval(() => {
      if (activeView === 'descargar' && activePlatform === 'ios' && !simPaused) {
        renderSimScene(simStep + 1);
      }
    }, 4500);
  }

  /* ==================== DESCARGAS Y GUÍA INTERACTIVA ==================== */
  function renderDownloads() {
    const detectedOs = detectPlatform();
    const primary = data.descargas[detectedOs] || data.descargas.windows;
    const selected = data.descargas[activePlatform] || data.descargas.windows;

    const pBtn = document.getElementById('primary-download');
    const pLbl = document.getElementById('primary-download-label');
    const metaRow = document.getElementById('dl-meta-text');
    if (pBtn) pBtn.href = primary.url;
    if (pLbl) pLbl.textContent = `Descargar para ${GUIDES[detectedOs].label}`;
    if (metaRow) metaRow.textContent = `Versión ${data.version} · ${primary.archivo} · ${primary.tamano}`;

    const sName = document.getElementById('selected-platform-name');
    const sFile = document.getElementById('selected-platform-file');
    const sBtn = document.getElementById('selected-download-btn');
    if (sName) sName.textContent = GUIDES[activePlatform].label;
    if (sFile) sFile.textContent = `${selected.archivo} · ${selected.tamano}`;
    if (sBtn) sBtn.href = selected.url;

    const simBox = document.getElementById('ios-sim-video');
    if (simBox) simBox.hidden = activePlatform !== 'ios';

    const fVer = document.getElementById('footer-version');
    if (fVer) fVer.textContent = data.version;

    document.querySelectorAll('[data-platform-btn]').forEach((btn) => {
      const active = btn.dataset.platformBtn === activePlatform;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  function renderGuide() {
    const guide = GUIDES[activePlatform];
    const done = doneSteps[activePlatform];
    const list = document.getElementById('guide-steps');
    if (!list) return;
    list.replaceChildren();

    guide.steps.forEach((step, idx) => {
      const li = document.createElement('li');
      li.className = 'step-item' + (done.has(idx) ? ' is-done' : '');
      li.tabIndex = 0;
      li.setAttribute('role', 'checkbox');
      li.setAttribute('aria-checked', String(done.has(idx)));

      const check = document.createElement('span');
      check.className = 'step-check';
      check.textContent = done.has(idx) ? '✓' : String(idx + 1);

      const body = document.createElement('div');
      body.className = 'step-body';
      const strong = document.createElement('strong');
      strong.textContent = step.title;
      const p = document.createElement('p');
      p.textContent = step.desc;
      body.append(strong, p);

      li.append(check, body);
      const toggle = () => {
        if (done.has(idx)) done.delete(idx);
        else done.add(idx);
        if (activePlatform === 'ios') renderSimScene(idx);
        renderGuide();
      };
      li.addEventListener('click', toggle);
      li.addEventListener('keydown', (e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          toggle();
        }
      });
      list.append(li);
    });

    const tipEl = document.getElementById('guide-tip');
    if (tipEl) tipEl.textContent = guide.tip;
    const pct = Math.round((done.size / guide.steps.length) * 100);
    const progText = document.getElementById('guide-progress-text');
    const progFill = document.getElementById('guide-progress-fill');
    if (progText) progText.textContent = `${done.size} de ${guide.steps.length} pasos completados`;
    if (progFill) progFill.style.width = `${pct}%`;
  }

  document.querySelectorAll('[data-platform-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activePlatform = btn.dataset.platformBtn;
      renderDownloads();
      renderGuide();
    });
  });

  /* ==================== SCROLL REVEAL ESTILO APPLE ==================== */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  function revealVisible() {
    if (reduceMotion || typeof IntersectionObserver !== 'function') {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const vh = window.innerHeight || 900;
    revealEls.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.height > 0 && r.top < vh * 0.96) el.classList.add('is-visible');
    });
  }
  if (!reduceMotion && typeof IntersectionObserver === 'function') {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((ent) => {
        if (ent.isIntersecting) ent.target.classList.add('is-visible');
      });
    }, { threshold: 0.08 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ==================== ANIMACIONES CANVAS INTERACTIVAS ==================== */
  let pointerX = 0.5;
  let pointerY = 0.45;
  document.getElementById('inicio-hero')?.addEventListener('pointermove', (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width && rect.height) {
      pointerX = (e.clientX - rect.left) / rect.width;
      pointerY = (e.clientY - rect.top) / rect.height;
    }
  });

  function startCanvasLoops() {
    if (reduceMotion) return;
    let phase = 0;

    const cInicio = document.getElementById('hero-inicio-canvas');
    const cPlanes = document.getElementById('hero-planes-canvas');
    const cDl = document.getElementById('hero-dl-canvas');

    const sparks = Array.from({ length: 24 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 100) / 100,
      r: 1.2 + (i % 3) * 0.8,
      sp: 0.4 + (i % 4) * 0.25
    }));

    function resize(c) {
      if (!c || !c.clientWidth || !c.clientHeight) return null;
      if (c.width !== c.clientWidth || c.height !== c.clientHeight) {
        c.width = c.clientWidth;
        c.height = c.clientHeight;
      }
      return c.getContext('2d');
    }

    function drawInicioStage(ctx, w, h) {
      ctx.clearRect(0, 0, w, h);
      const gx = w * (0.35 + pointerX * 0.3);
      const gy = h * (0.25 + pointerY * 0.3);
      const grad = ctx.createRadialGradient(gx, gy, 10, gx, gy, Math.max(w, h) * 0.48);
      grad.addColorStop(0, 'rgba(245, 165, 36, 0.20)');
      grad.addColorStop(1, 'rgba(245, 165, 36, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // 36 columnas de espectro reactivas al cursor
      const cols = 36;
      const step = w / cols;
      for (let i = 0; i < cols; i += 1) {
        const dist = Math.abs((i + 0.5) / cols - pointerX);
        const boost = Math.max(0, 1 - dist * 2.4);
        const bh = 18 + Math.abs(Math.sin(phase * 1.4 + i * 0.38)) * (48 + boost * 64);
        ctx.fillStyle = `rgba(245, 165, 36, ${0.08 + boost * 0.14})`;
        ctx.fillRect(i * step + step * 0.3, h - bh, Math.max(2, step * 0.35), bh);
      }

      // Ondas armónicas
      for (let i = 0; i < 4; i += 1) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(245, 165, 36, ${0.24 - i * 0.04})`;
        ctx.lineWidth = 1.6;
        for (let x = 0; x <= w; x += 14) {
          const y = h * 0.46 + Math.sin(x * 0.008 + phase + i * 1.05) * (24 + i * 11 + pointerY * 14);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Chispas doradas flotantes
      sparks.forEach((s) => {
        const sx = ((s.x + phase * 0.015 * s.sp) % 1) * w;
        const sy = ((s.y - phase * 0.02 * s.sp + 10) % 1) * h;
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 196, 86, 0.36)';
        ctx.fill();
      });
    }

    function drawCircleStage(ctx, w, h) {
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const baseR = Math.min(w, h) * 0.34;
      const bars = 56;
      for (let i = 0; i < bars; i += 1) {
        const a = (i / bars) * Math.PI * 2 + phase * 0.35;
        const amp = 8 + Math.abs(Math.sin(phase * 2.2 + i * 0.45)) * (Math.min(w, h) * 0.09);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * baseR, cy + Math.sin(a) * baseR);
        ctx.lineTo(cx + Math.cos(a) * (baseR + amp), cy + Math.sin(a) * (baseR + amp));
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.34)';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.stroke();
      }
      for (let r = 0; r < 3; r += 1) {
        const rad = Math.min(w, h) * 0.24 + ((phase * 24 + r * 44) % (Math.min(w, h) * 0.22));
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.22 - r * 0.05})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }

    function drawDlWaves(ctx, w, h) {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < 3; i += 1) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(245, 165, 36, ${0.18 - i * 0.04})`;
        ctx.lineWidth = 1.5;
        for (let x = 0; x <= w; x += 14) {
          const y = h * 0.54 + Math.sin(x * 0.008 + phase + i * 1.1) * (18 + i * 10);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }

    function frame() {
      phase += 0.024;
      if (activeView === 'inicio') {
        const ctx = resize(cInicio);
        if (ctx) drawInicioStage(ctx, cInicio.width, cInicio.height);
      } else if (activeView === 'planes' && !planesAnimPaused) {
        const ctx = resize(cPlanes);
        if (ctx) drawCircleStage(ctx, cPlanes.width, cPlanes.height);
      } else if (activeView === 'descargar') {
        const ctx = resize(cDl);
        if (ctx) drawDlWaves(ctx, cDl.width, cDl.height);
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  document.getElementById('planes-anim-toggle')?.addEventListener('click', (e) => {
    planesAnimPaused = !planesAnimPaused;
    e.currentTarget.textContent = planesAnimPaused ? '▶' : '||';
    e.currentTarget.setAttribute('aria-pressed', String(planesAnimPaused));
  });

  renderSimScene(0);
  renderDownloads();
  renderGuide();
  routeFromHash();
  startCanvasLoops();

  fetch('version.json', { cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : null))
    .then((remote) => {
      if (!remote || !remote.descargas) return;
      data = remote;
      renderDownloads();
    })
    .catch(() => {});
}());
