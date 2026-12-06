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
      tip: 'Probado en un iPhone 14 con iOS 26. Con cuenta de Apple gratis, AMUNP funciona 7 días: renuévala con la misma computadora (paso 6). Si algo falla, escríbenos a @amunp.lr con una captura del error.',
      steps: [
        { title: 'Prepara la computadora (solo la 1.ª vez)', desc: 'Necesitas Windows 10 u 11. Si tienes iTunes o iCloud de Microsoft Store, desinstálalos (Configuración → Aplicaciones → Aplicaciones instaladas). Instala iTunes (apple.com/itunes/download/win64) e iCloud con los enlaces del video 1, instala Sideloadly desde sideloadly.io y reinicia la PC.' },
        { title: 'Descarga AMUNP en la computadora', desc: 'Con el botón «Descargar instalador» de esta pestaña, abierto en la PC (no en el iPhone). Queda Amunp.ipa en la carpeta Descargas.' },
        { title: 'Conecta el iPhone (solo la 1.ª vez)', desc: 'Con el cable y desbloqueado, toca «Confiar» y escribe tu código. Luego en el iPhone: Configuración → Privacidad y seguridad → Modo de desarrollador → actívalo, toca «Reiniciar» y al encender «Activar». Si la opción no aparece, sigue: saldrá después de instalar.' },
        { title: 'Instala AMUNP con Sideloadly', desc: 'Abre Sideloadly: en «iDevice» debe salir tu iPhone. Haz clic en el cuadro «IPA» y elige Amunp.ipa (si no lo cargas, «Start» queda gris). Escribe tu correo de Apple (revisa que termine en .com), pulsa «Start», escribe tu contraseña y el código que llega al iPhone. Espera a que diga «Done».' },
        { title: 'Confía en la app y ábrela', desc: 'En el iPhone: Configuración → General → Admón. de dispositivos y VPN (o «VPN y gestión de dispositivos») → tu correo → Confiar. Después abre AMUNP (icono dorado).' },
        { title: 'Renueva cada semana', desc: 'Antes de que pasen 7 días, conecta el iPhone a la misma PC y repite el paso 4: cargar Amunp.ipa, «Start» y esperar «Done».' }
      ]
    }
  };

  let data = DEFAULT_DATA;
  let activeView = 'inicio';
  let activePlatform = detectPlatform();
  const doneSteps = { android: new Set(), windows: new Set(), ios: new Set() };
  let planesAnimPaused = false;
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
    const orbit = document.getElementById('orbit-wrap');
    if (orbit) {
      const key = PLANS[planKey] ? planKey : 'individual';
      orbit.dataset.count = { individual: 1, duo: 2, familiar: 4 }[key];
      document.getElementById('orbit-name').textContent =
        { individual: 'Individual · 1 cuenta', duo: 'Duo · 2 cuentas', familiar: 'Familiar · 4 cuentas' }[key];
    }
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
  const MODES = {
    dj: { rgb: '245, 165, 36', speed: 1.8 },
    karaoke: { rgb: '240, 90, 170', speed: 0.9 },
    eq: { rgb: '56, 189, 248', speed: 1.2 },
    offline: { rgb: '70, 201, 122', speed: 0.4 }
  };
  const MODE_ORDER = Object.keys(MODES);
  let heroMode = 'dj';
  function selectShowcase(key) {
    const info = SHOWCASE[key];
    if (!info) return;
    heroMode = key;
    const hero = document.getElementById('inicio-hero');
    hero.dataset.mode = key;
    hero.style.setProperty('--mode-rgb', MODES[key].rgb);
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
    btn.addEventListener('click', () => selectShowcase(btn.dataset.sc));
  });

  /* ==================== DEMOS TOCABLES ==================== */
  function paintRanking(periodo) {
    const list = document.querySelector('.ranking');
    if (!list) return;
    const rows = [...list.children].sort((x, y) => y.dataset[periodo] - x.dataset[periodo]);
    const max = Number(rows[0].dataset[periodo]);
    rows.forEach((li) => {
      li.querySelector('i').style.transform = `scaleX(${li.dataset[periodo] / max})`;
      li.querySelector('b').textContent = `${li.dataset[periodo]} veces`;
      list.appendChild(li);
    });
  }
  document.querySelectorAll('.demo-options').forEach((group) => {
    group.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      group.querySelectorAll('button').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      const value = btn.dataset.value;
      if (group.dataset.demo === 'periodo') paintRanking(value);
      if (group.dataset.demo === 'verso') document.getElementById('share-verse').textContent = value;
    });
  });
  const wallPreview = document.querySelector('.wall-preview');
  document.getElementById('wall-see')?.addEventListener('input', (e) => {
    wallPreview.style.setProperty('--see', e.target.value / 100);
  });
  document.getElementById('wall-blur')?.addEventListener('input', (e) => {
    wallPreview.style.setProperty('--blur', `${e.target.value}px`);
  });
  paintRanking('mes');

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

  /* ==================== VIDEOS DE IPHONE (4 PARTES) ==================== */
  const IV_TITLES = {
    1: 'Video 1 de 4: preparar la computadora',
    2: 'Video 2 de 4: conectar el iPhone',
    3: 'Video 3 de 4: instalar AMUNP con Sideloadly',
    4: 'Video 4 de 4: renovar cada 7 días'
  };
  const ivFrame = document.getElementById('iv-frame');
  let ivObserver = null;

  // El video vive en la misma web: el marco toma la altura de su contenido.
  function fitIvFrame() {
    try {
      const doc = ivFrame && ivFrame.contentDocument;
      if (doc && doc.body) ivFrame.style.height = `${Math.ceil(doc.body.getBoundingClientRect().height)}px`;
    } catch (e) { /* sin acceso: se queda con la altura del CSS */ }
  }

  function showIosVideo(n) {
    if (!ivFrame || !IV_TITLES[n]) return;
    const url = `video-iphone-${n}.html?v=3`;
    if (!ivFrame.getAttribute('src') || !ivFrame.getAttribute('src').endsWith(url)) ivFrame.src = url;
    ivFrame.title = IV_TITLES[n];
    const open = document.getElementById('iv-open');
    if (open) open.href = url;
    document.querySelectorAll('.iv-tab').forEach((t) => {
      const on = t.dataset.iv === String(n);
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
    });
  }

  document.querySelectorAll('.iv-tab').forEach((t) => {
    t.addEventListener('click', () => showIosVideo(Number(t.dataset.iv)));
  });

  ivFrame?.addEventListener('load', () => {
    fitIvFrame();
    if (ivObserver) ivObserver.disconnect();
    try {
      if (typeof ResizeObserver === 'function') {
        ivObserver = new ResizeObserver(fitIvFrame);
        ivObserver.observe(ivFrame.contentDocument.body);
      }
    } catch (e) { /* sin acceso al documento interno */ }
  });
  window.addEventListener('resize', fitIvFrame);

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

    const device = document.getElementById('dl-device');
    if (device && device.dataset.platform !== activePlatform) {
      device.dataset.platform = activePlatform;
      // reinicia la animación de entrada y del anillo
      device.classList.remove('is-in');
      void device.offsetWidth;
      device.classList.add('is-in');
    }
    const dName = document.getElementById('device-name');
    if (dName) dName.textContent = GUIDES[activePlatform].label;

    const ivBox = document.getElementById('ios-videos');
    if (ivBox) {
      ivBox.hidden = activePlatform !== 'ios';
      // El video se carga recién cuando se abre la pestaña iPhone (así no corre oculto).
      if (!ivBox.hidden) {
        if (!ivFrame.getAttribute('src')) showIosVideo(1);
        requestAnimationFrame(fitIvFrame);
      }
    }
    // v2.2.2: en iPhone se ven los videos y también la lista de pasos (camino Sideloadly).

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
      grad.addColorStop(0, `rgba(${MODES[heroMode].rgb}, 0.20)`);
      grad.addColorStop(1, `rgba(${MODES[heroMode].rgb}, 0)`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // 36 columnas de espectro reactivas al cursor
      const cols = 36;
      const step = w / cols;
      for (let i = 0; i < cols; i += 1) {
        const dist = Math.abs((i + 0.5) / cols - pointerX);
        const boost = Math.max(0, 1 - dist * 2.4);
        const bh = 18 + Math.abs(Math.sin(phase * 1.4 + i * 0.38)) * (48 + boost * 64);
        ctx.fillStyle = `rgba(${MODES[heroMode].rgb}, ${0.08 + boost * 0.14})`;
        ctx.fillRect(i * step + step * 0.3, h - bh, Math.max(2, step * 0.35), bh);
      }

      // Ondas vivas: cada línea ondula por su cuenta y se abulta cerca del cursor
      for (let i = 0; i < 5; i += 1) {
        const base = h * (0.4 + i * 0.045);
        const amp = 22 + i * 7 + Math.sin(phase * 0.7 + i * 1.7) * 14;
        ctx.beginPath();
        ctx.strokeStyle = `rgba(${MODES[heroMode].rgb}, ${0.3 - i * 0.045})`;
        ctx.lineWidth = 1.6;
        for (let x = 0; x <= w + 10; x += 10) {
          const near = Math.exp(-(((x / w - pointerX) * 5) ** 2));
          // dos ondas en sentidos opuestos: la forma cambia, no solo se desplaza
          const y = base
            + Math.sin(x * 0.009 + phase * (1.1 + i * 0.16) + i) * amp * (0.65 + 0.35 * Math.sin(phase * 1.3 + x * 0.003))
            + Math.sin(x * 0.021 - phase * (1.9 - i * 0.2) + i * 2.3) * amp * 0.45
            + Math.sin(x * 0.05 - phase * 5) * near * 22
            + (pointerY - 0.5) * near * 90;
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
        ctx.fillStyle = `rgba(${MODES[heroMode].rgb}, 0.36)`;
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
      phase += 0.024 * (activeView === 'inicio' ? MODES[heroMode].speed : 1);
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

  renderDownloads();
  /* ==================== EQUIPO INTERACTIVO (DESCARGAR) ==================== */
  function startDlDevice() {
    const device = document.getElementById('dl-device');
    if (!device) return;
    const order = ['windows', 'android', 'ios'];
    device.addEventListener('click', () => {
      activePlatform = order[(order.indexOf(activePlatform) + 1) % order.length];
      renderDownloads();
      renderGuide();
    });
    if (reduceMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const hero = device.closest('.dl-hero');
    hero.addEventListener('pointermove', (e) => {
      const r = device.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / 360));
      const y = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / 260));
      device.style.setProperty('--rx', `${-y * 14}deg`);
      device.style.setProperty('--ry', `${x * 22}deg`);
    });
    hero.addEventListener('pointerleave', () => {
      device.style.removeProperty('--rx');
      device.style.removeProperty('--ry');
    });
  }

  /* ==================== ÓRBITA DE PLANES ==================== */
  function startPlanOrbit() {
    const wrap = document.getElementById('orbit-wrap');
    const coin = document.getElementById('circle-stage');
    if (!wrap || !coin) return;
    const dots = [...wrap.querySelectorAll('.orbit i')];
    const order = ['individual', 'duo', 'familiar'];
    let turn = 0.6;
    let prev = performance.now();
    let flips = 0;
    let tx = 0;
    let ty = 0;
    const paintCoin = () => { coin.style.transform = `rotateX(${tx}deg) rotateY(${ty + flips * 360}deg)`; };

    const next = () => {
      const current = document.getElementById('offer-cta').dataset.choosePlan;
      applyPlanOffer(order[(order.indexOf(current) + 1) % order.length]);
      if (!reduceMotion) flips += 1;
      paintCoin();
    };
    coin.addEventListener('click', next);
    coin.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        next();
      }
    });
    if (!reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      wrap.addEventListener('pointermove', (e) => {
        const r = wrap.getBoundingClientRect();
        ty = ((e.clientX - r.left) / r.width - 0.5) * 34;
        tx = -((e.clientY - r.top) / r.height - 0.5) * 34;
        paintCoin();
      });
      wrap.addEventListener('pointerleave', () => {
        tx = 0;
        ty = 0;
        paintCoin();
      });
    }

    function tick(now) {
      const dt = Math.min(40, now - prev);
      prev = now;
      if (activeView === 'planes') {
        if (!planesAnimPaused && !reduceMotion) turn += dt * 0.0009;
        const count = Number(wrap.dataset.count);
        const r = wrap.clientWidth * 0.47;
        dots.forEach((dot, i) => {
          const angle = turn + (i * Math.PI * 2) / count;
          const depth = Math.sin(angle); // > 0: delante del disco
          dot.style.opacity = i < count ? '1' : '0';
          dot.style.zIndex = depth > 0 ? '3' : '0';
          dot.style.transform =
            `translate(${Math.cos(angle) * r}px, ${depth * r * 0.34}px) scale(${0.85 + depth * 0.25})`;
        });
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ==================== DISCO INTERACTIVO ==================== */
  function startHeroDisc() {
    const disc = document.getElementById('hero-disc');
    const vinyl = document.getElementById('disc-spin');
    if (!disc || !vinyl) return;
    const IDLE = reduceMotion ? 0 : 0.012; // grados por ms: giro lento en reposo
    let angle = 0;
    let speed = IDLE;
    let dragging = false;
    let lastA = 0;
    let lastT = 0;
    let travel = 0; // grados girados a mano desde el último cambio de modo
    const stepMode = (dir) => {
      const n = MODE_ORDER.length;
      selectShowcase(MODE_ORDER[(MODE_ORDER.indexOf(heroMode) + dir + n) % n]);
    };
    let prev = performance.now();

    const pointerAngle = (e) => {
      const r = disc.getBoundingClientRect();
      return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI;
    };
    const paint = () => { vinyl.style.transform = `rotate(${angle}deg)`; };

    disc.addEventListener('pointerdown', (e) => {
      if (dragging || e.button !== 0) return;
      dragging = true;
      speed = 0;
      travel = 0;
      lastA = pointerAngle(e);
      lastT = e.timeStamp;
      disc.setPointerCapture(e.pointerId);
      disc.classList.add('is-dragging');
    });
    disc.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const a = pointerAngle(e);
      const delta = ((a - lastA + 540) % 360) - 180;
      angle += delta;
      travel += delta;
      if (Math.abs(travel) >= 90) {
        stepMode(Math.sign(travel));
        travel -= Math.sign(travel) * 90;
      }
      speed = Math.max(-1.4, Math.min(1.4, delta / Math.max(8, e.timeStamp - lastT)));
      lastA = a;
      lastT = e.timeStamp;
      paint();
    });
    const release = (e) => {
      if (!dragging) return;
      dragging = false;
      if (reduceMotion || e.timeStamp - lastT > 90) speed = IDLE;
      disc.classList.remove('is-dragging');
    };
    disc.addEventListener('pointerup', release);
    disc.addEventListener('pointercancel', release);
    disc.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      const dir = e.key === 'ArrowRight' ? 1 : -1;
      angle += dir * 90;
      stepMode(dir);
      paint();
    });

    // Inclinación 3D siguiendo el cursor (solo con mouse)
    const hero = document.getElementById('inicio-hero');
    if (!reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      hero.addEventListener('pointermove', (e) => {
        const r = disc.getBoundingClientRect();
        const x = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / 420));
        const y = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / 320));
        disc.style.setProperty('--rx', `${-y * 18}deg`);
        disc.style.setProperty('--ry', `${x * 20}deg`);
      });
      hero.addEventListener('pointerleave', () => {
        disc.style.removeProperty('--rx');
        disc.style.removeProperty('--ry');
      });
    }

    function tick(now) {
      const dt = Math.min(40, now - prev);
      prev = now;
      if (!dragging && activeView === 'inicio') {
        speed += (IDLE - speed) * (1 - Math.exp(-dt / 700)); // inercia
        angle = (angle + speed * dt) % 360;
        paint();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  renderGuide();
  routeFromHash();
  startCanvasLoops();
  selectShowcase('dj');
  startHeroDisc();
  startPlanOrbit();
  startDlDevice();

  fetch('version.json', { cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : null))
    .then((remote) => {
      if (!remote || !remote.descargas) return;
      data = remote;
      renderDownloads();
    })
    .catch(() => {});
}());
