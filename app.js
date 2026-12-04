(function () {
  'use strict';

  const DEFAULT_DATA = {
    version: '2.1.0',
    fecha: '2026-12-04',
    url: 'https://dropsneakpe.github.io/amunp-descargas/',
    notas: [
      'Perfil completo de artistas con todas sus canciones, álbumes y sencillos.',
      'Recuerda la última canción de YouTube Music al volver a abrir la app.',
      'Modo DJ sin repeticiones tempranas y control para apagar la voz del DJ.',
      'Vistas dedicadas de Biblioteca y Offline, más soporte actualizado para iPhone.'
    ],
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

  const GUIDES = {
    android: {
      label: 'Android',
      tip: 'Si ya tenías AMUNP instalado, solo toca «Actualizar» encima: tu música y tu código siguen intactos.',
      steps: [
        { title: 'Descarga Amunp.apk', desc: 'Pulsa el botón «Descargar» de Android y espera a que termine la descarga.' },
        { title: 'Permite orígenes desconocidos (solo la primera vez)', desc: 'Al abrir el archivo, Android pedirá permiso para tu navegador; actívalo y vuelve atrás.' },
        { title: 'Toca Instalar o Actualizar', desc: 'Espera unos segundos y abre AMUNP como siempre.' }
      ]
    },
    windows: {
      label: 'Windows',
      tip: 'Cierra AMUNP antes de ejecutar el instalador para evitar archivos en uso.',
      steps: [
        { title: 'Descarga Amunp-Setup.exe', desc: 'Guarda y abre el instalador oficial de Windows.' },
        { title: 'Acepta el aviso de SmartScreen si aparece', desc: 'Toca «Más información» y luego «Ejecutar de todas formas».' },
        { title: 'Instala encima', desc: 'Sigue el asistente; tu biblioteca, ajustes y sesión se conservan.' }
      ]
    },
    ios: {
      label: 'iPhone',
      tip: 'Cuenta gratuita de Apple: permite hasta 3 apps firmadas a la vez (SideStore ocupa 1). Si ya tienes SideStore configurado, pasa directo al paso 3.',
      steps: [
        { title: 'Prepara SideStore desde una PC (solo la 1.ª vez)', desc: 'En Windows instala iTunes (versión web) y SideServer/AltServer. Conecta el iPhone por cable, instala SideStore con tu Apple ID y guarda el archivo de emparejamiento (pairing file) en tu iPhone.' },
        { title: 'Activa permisos y la VPN local (solo la 1.ª vez)', desc: 'En Ajustes → General → VPN y gestión de dispositivos toca «Confiar», y activa «Modo de desarrollador» en Privacidad y seguridad (reinicia). Baja StosVPN o WireGuard de la App Store, actívala y vincula SideStore con el archivo de emparejamiento.' },
        { title: 'Guarda Amunp.ipa en Archivos', desc: 'Descarga Amunp.ipa desde esta página en Safari y guárdalo en la app Archivos (Compartir → Guardar en Archivos).' },
        { title: 'Instala AMUNP desde SideStore (sin PC)', desc: 'Con Wi-Fi y la VPN local encendidos, abre SideStore → My Apps → toca «+» y elige Amunp.ipa. Aparecerá en tu inicio sin borrar datos.' },
        { title: 'Renueva cada 4–6 días con Refresh All', desc: 'Antes de cumplir 7 días, enciende Wi-Fi y la VPN local, abre SideStore y toca «Refresh All» (se puede automatizar con Atajos). Si vence, no pierdes datos, pero deberás reconectar a la PC.' }
      ]
    }
  };

  let data = DEFAULT_DATA;
  let activePlatform = detectPlatform();
  const doneSteps = { android: new Set(), windows: new Set(), ios: new Set() };

  function detectPlatform() {
    const ua = navigator.userAgent || '';
    if (/iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'ios';
    if (/Android/i.test(ua)) return 'android';
    return 'windows';
  }

  function renderPlatformInfo() {
    const current = data.descargas[activePlatform] || data.descargas.windows;
    const label = GUIDES[activePlatform].label;
    const isDetected = activePlatform === detectPlatform();

    document.getElementById('detected-badge').textContent = isDetected
      ? `Detectado para tu ${label}`
      : `Seleccionado: ${label}`;
    document.getElementById('detected-file').textContent = `${current.archivo} · ${current.tamano}`;
    document.getElementById('primary-download').href = current.url;
    document.getElementById('primary-download-label').textContent = `Descargar para ${label}`;
    document.getElementById('detected-hash').textContent = current.sha256
      ? `sha256: ${current.sha256}`
      : 'sha256: verificado en GitHub Releases';

    ['android', 'windows', 'ios'].forEach((p) => {
      const info = data.descargas[p];
      const metaEl = document.getElementById(`meta-${p}`);
      const dlEl = document.getElementById(`dl-${p}`);
      const row = document.querySelector(`.platform-row[data-platform="${p}"]`);
      if (metaEl && info) {
        metaEl.textContent = p === 'ios'
          ? `${info.archivo} · ${info.tamano} · SideStore`
          : `${info.archivo} · ${info.tamano}`;
      }
      if (dlEl && info) dlEl.href = info.url;
      if (row) row.classList.toggle('is-active', p === activePlatform);
    });
  }

  function renderGuide() {
    const guide = GUIDES[activePlatform];
    const done = doneSteps[activePlatform];
    const list = document.getElementById('guide-steps');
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

    document.getElementById('guide-tip').textContent = guide.tip;
    const pct = Math.round((done.size / guide.steps.length) * 100);
    document.getElementById('guide-progress-text').textContent = `${done.size} de ${guide.steps.length} pasos completados`;
    document.getElementById('guide-progress-fill').style.width = `${pct}%`;

    document.querySelectorAll('.seg-btn').forEach((btn) => {
      const active = btn.dataset.tab === activePlatform;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  function renderChangelog() {
    document.getElementById('top-version').textContent = `v${data.version}`;
    document.getElementById('dock-version').textContent = `v${data.version}`;
    document.getElementById('changelog-date').textContent = `Versión ${data.version} · Publicada el ${data.fecha}`;
    const ul = document.getElementById('changelog-list');
    if (Array.isArray(data.notas) && data.notas.length) {
      ul.replaceChildren(...data.notas.map((n) => {
        const li = document.createElement('li');
        li.textContent = n;
        return li;
      }));
    }
  }

  function selectPlatform(p) {
    if (!GUIDES[p]) return;
    activePlatform = p;
    renderPlatformInfo();
    renderGuide();
  }

  document.querySelectorAll('[data-select]').forEach((btn) => {
    btn.addEventListener('click', () => selectPlatform(btn.dataset.select));
  });
  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => selectPlatform(btn.dataset.tab));
  });

  document.getElementById('copy-sha-btn').addEventListener('click', () => {
    const hash = (data.descargas[activePlatform] && data.descargas[activePlatform].sha256) || '';
    if (!hash || !navigator.clipboard) return;
    navigator.clipboard.writeText(hash).then(() => {
      const label = document.getElementById('copy-sha-label');
      label.textContent = 'Copiado';
      setTimeout(() => { label.textContent = 'SHA-256'; }, 1800);
    }).catch(() => {});
  });

  document.getElementById('copy-page-link').addEventListener('click', () => {
    const url = (data && data.url) || window.location.href;
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(url).then(() => {
      const btn = document.getElementById('copy-page-link');
      btn.textContent = 'Enlace copiado';
      setTimeout(() => { btn.textContent = 'Copiar enlace fijo'; }, 1800);
    }).catch(() => {});
  });

  renderPlatformInfo();
  renderGuide();
  renderChangelog();

  fetch('version.json', { cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : null))
    .then((remote) => {
      if (!remote || !remote.descargas) return;
      data = remote;
      renderPlatformInfo();
      renderChangelog();
    })
    .catch(() => {});
}());
