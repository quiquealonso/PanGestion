// Comun a todas las paginas de la web: aviso de privacidad y analitica opcional (GoatCounter, sin cookies).
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.remove('no-js');

  /** Texto en el idioma de la pagina (ver i18n.js). */
  function t(text) {
    return window.I18N ? window.I18N.t(text) : text;
  }

  // ---------- Modo claro / oscuro (el tema inicial lo pone tema.js) ----------
  function paintTheme() {
    var dark = root.getAttribute('data-theme') === 'dark';
    document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
      button.setAttribute('aria-pressed', String(dark));
      button.setAttribute('aria-label', t(dark ? 'Activar modo claro' : 'Activar modo oscuro'));
    });
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0B1324' : '#FFF8EC');
  }
  document.addEventListener('click', function (event) {
    var button = event.target.closest && event.target.closest('[data-theme-toggle]');
    if (!button) return;
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try {
      localStorage.setItem('pangestion.tema', next);
    } catch (e) {
      // Sin almacenamiento el tema dura lo que dure la pagina
    }
    paintTheme();
    document.dispatchEvent(new CustomEvent('themechange', { detail: { theme: next } }));
  });
  document.addEventListener('langchange', paintTheme);
  paintTheme();

  // ---------- Aviso de privacidad ----------
  // La web no usa cookies de seguimiento, asi que no hace falta pedir consentimiento: solo se informa, una vez.
  var KEY = 'pangestion.aviso-privacidad';
  var seen = false;
  try {
    seen = localStorage.getItem(KEY) === '1';
  } catch (e) {
    seen = false;
  }
  if (!seen) {
    var notice = document.createElement('div');
    notice.className = 'privacy-notice';
    notice.setAttribute('role', 'region');
    var paintNotice = function () {
      notice.setAttribute('aria-label', t('Aviso de privacidad'));
      notice.innerHTML =
        '<p>' + t('🍪 Aquí no hay cookies de publicidad ni de seguimiento. Solo guardamos en tu navegador lo imprescindible para que todo funcione.') +
        ' <a href="privacidad.html">' + t('Más información') + '</a></p>' +
        '<button type="button" class="btn btn--small">' + t('Entendido') + '</button>';
    };
    paintNotice();
    document.addEventListener('langchange', paintNotice);
    notice.addEventListener('click', function (event) {
      if (!event.target.closest('button')) return;
      try {
        localStorage.setItem(KEY, '1');
      } catch (e) {
        // Sin almacenamiento (modo privado): se oculta hasta la proxima visita
      }
      notice.remove();
    });
    document.addEventListener('DOMContentLoaded', function () {
      document.body.appendChild(notice);
    });
    if (document.readyState !== 'loading') document.body.appendChild(notice);
  }

  // ---------- Analitica (GoatCounter: sin cookies ni datos personales) ----------
  // Se activa poniendo el codigo de GoatCounter en <body data-goatcounter="pangestion">. Vacio = sin analitica.
  function analytics() {
    var code = document.body.dataset.goatcounter;
    if (!code || !/^[a-z0-9-]+$/.test(code)) return;
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://gc.zgo.at/count.js';
    script.dataset.goatcounter = 'https://' + code + '.goatcounter.com/count';
    document.head.appendChild(script);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', analytics);
  else analytics();
})();
