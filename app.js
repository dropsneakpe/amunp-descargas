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
      pricing: '1.er mes S/ 0 · Después S/ 10/mes',
      message: 'Hola @amunp.lr, quiero activar el plan Premium Individual de AMUNP (1 cuenta · 1.er mes S/ 0, luego S/ 10/mes, con código de invitado de 7 días al 2.º mes y reto de 40 h). ¿Cómo procedo?'
    },
    duo: {
      name: 'Premium Duo',
      pricing: '1.er mes S/ 5 · Después S/ 15/mes en total',
      message: 'Hola @amunp.lr, quiero activar el plan Premium Duo de AMUNP (2 cuentas · 1.er mes S/ 5, luego S/ 15/mes en total, con código de invitado de 7 días al 2.º mes). ¿Cómo procedo?'
    },
    familiar: {
      name: 'Premium Familiar',
      pricing: '1.er mes S/ 10 · Después S/ 25/mes en total',
      message: 'Hola @amunp.lr, quiero activar el plan Premium Familiar de AMUNP (hasta 4 cuentas independientes · 1.er mes S/ 10, luego S/ 25/mes en total, con código de invitado de 7 días al 2.º mes). ¿Cómo procedo?'
    }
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
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function detectPlatform() {
    const ua = navigator.userAgent || '';
    if (/iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'ios';
    if (/Android/i.test(ua)) return 'android';
    return 'windows';
  }

  /* ==================== NAVEGACIÓN ENTRE 3 VISTAS ==================== */
  function setView(viewName, focusCardId) {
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

    if (focusCardId) {
      document.querySelectorAll('.plan-card').forEach((c) => c.classList.remove('is-highlighted'));
      const card = document.getElementById(focusCardId);
      if (card) {
        card.classList.add('is-highlighted');
        setTimeout(() => card.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' }), 60);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'instant' });
  }

  function routeFromHash() {
    const h = (window.location.hash || '#inicio').toLowerCase();
    if (h === '#plan-individual') return setView('planes', 'card-individual');
    if (h === '#plan-duo') return setView('planes', 'card-duo');
    if (h === '#plan-familiar') return setView('planes', 'card-familiar');
    if (h === '#planes' || h === '#tarjetas-planes') return setView('planes');
    if (h === '#descargar' || h === '#guia') return setView('descargar');
    return setView('inicio');
  }

  window.addEventListener('hashchange', routeFromHash);

  /* ==================== DROPDOWN Y MENÚ MÓVIL ==================== */
  const dropdown = document.getElementById('plans-dropdown');
  const dropdownBtn = document.getElementById('plans-dropdown-btn');
  const dropdownMenu = document.getElementById('plans-menu');
  const topnav = document.getElementById('topnav');
  const navToggle = document.getElementById('nav-toggle');

  function closeDropdown() {
    if (!dropdownMenu || !dropdownBtn) return;
    dropdownMenu.hidden = true;
    dropdownBtn.setAttribute('aria-expanded', 'false');
  }

  function closeMobileNav() {
    if (!topnav || !navToggle) return;
    topnav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  let hoverOpenedAt = 0;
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
          if (dropdownMenu.hidden) hoverOpenedAt = Date.now();
          dropdownMenu.hidden = false;
          dropdownBtn.setAttribute('aria-expanded', 'true');
        }
      });
      dropdown.addEventListener('mouseleave', () => {
        if (window.innerWidth > 680) closeDropdown();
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

  document.getElementById('copy-sha-btn')?.addEventListener('click', () => {
    const detected = detectPlatform();
    const hash = (data.descargas[detected] && data.descargas[detected].sha256) || '';
    const btn = document.getElementById('copy-sha-btn');
    if (!hash || !navigator.clipboard || !btn) return;
    navigator.clipboard.writeText(hash).then(() => {
      btn.textContent = 'SHA-256 copiado';
      setTimeout(() => { btn.textContent = 'Copiar SHA-256'; }, 1800);
    }).catch(() => {});
  });

  /* ==================== ANIMACIONES CANVAS POR CÓDIGO ==================== */
  function startCanvasLoops() {
    if (reduceMotion) return;
    let phase = 0;

    const cInicio = document.getElementById('hero-inicio-canvas');
    const cPlanes = document.getElementById('hero-planes-canvas');
    const cDl = document.getElementById('hero-dl-canvas');

    function resize(c) {
      if (!c || !c.clientWidth || !c.clientHeight) return null;
      if (c.width !== c.clientWidth || c.height !== c.clientHeight) {
        c.width = c.clientWidth;
        c.height = c.clientHeight;
      }
      return c.getContext('2d');
    }

    function drawWaves(ctx, w, h, amp, alpha) {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < 4; i += 1) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(245, 165, 36, ${alpha - i * 0.04})`;
        ctx.lineWidth = 1.6;
        for (let x = 0; x <= w; x += 14) {
          const y = h * 0.52 + Math.sin(x * 0.008 + phase + i * 1.1) * (amp + i * 12) * Math.cos(x * 0.003 - phase * 0.4);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }

    function drawCircleStage(ctx, w, h) {
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      for (let r = 0; r < 5; r += 1) {
        const rad = (Math.min(w, h) * 0.28) + ((phase * 22 + r * 36) % (Math.min(w, h) * 0.22));
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.22 - r * 0.03})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }

    function frame() {
      phase += 0.022;
      if (activeView === 'inicio') {
        const ctx = resize(cInicio);
        if (ctx) drawWaves(ctx, cInicio.width, cInicio.height, 26, 0.24);
      } else if (activeView === 'planes' && !planesAnimPaused) {
        const ctx = resize(cPlanes);
        if (ctx) drawCircleStage(ctx, cPlanes.width, cPlanes.height);
      } else if (activeView === 'descargar') {
        const ctx = resize(cDl);
        if (ctx) drawWaves(ctx, cDl.width, cDl.height, 18, 0.16);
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
