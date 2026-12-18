'use strict';

/* Centraliza las llamadas /api hacia el servicio de backend en Render. */
(() => {
  const API_ORIGIN = 'https://monttech-api.onrender.com';
  const nativeFetch = window.fetch.bind(window);

  window.fetch = (input, init = {}) => {
    if (typeof input === 'string' && input.startsWith('/api/')) {
      const target = new URL(input, API_ORIGIN).toString();
      return nativeFetch(target, { ...init, credentials: 'include' });
    }
    return nativeFetch(input, init);
  };
})();
