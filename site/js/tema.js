// Modo claro / oscuro de la web. Se carga en el <head> sin defer para pintar ya con el tema bueno
// (la CSP no deja scripts inline). Sin eleccion guardada se sigue el tema del sistema.
(function () {
  'use strict';
  var theme = null;
  try {
    theme = localStorage.getItem('pangestion.tema');
  } catch (e) {
    theme = null;
  }
  if (theme !== 'light' && theme !== 'dark') {
    theme = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  var root = document.documentElement;
  root.setAttribute('data-theme', theme);

  // En ingles (js/i18n.js) el texto se esconde hasta que esta traducido, como mucho 1,5 s
  try {
    var q = new URLSearchParams(location.search).get('lang');
    if (q === 'en' || (q !== 'es' && localStorage.getItem('qa-lang') === 'en')) {
      root.lang = 'en';
      root.classList.add('i18n-wait');
      setTimeout(function () {
        root.classList.remove('i18n-wait');
      }, 1500);
    }
  } catch (e) {
    // Sin almacenamiento: en espanol
  }
})();
