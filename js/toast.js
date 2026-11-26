/* Small toast helper shared by other modules */
(function (global) {
  'use strict';

  const banner = document.getElementById('toast-banner');
  let timer = null;

  function show(text) {
    if (!banner) return;
    banner.textContent = text;
    banner.classList.remove('hidden');
    window.clearTimeout(timer);
    timer = window.setTimeout(() => banner.classList.add('hidden'), 3500);
  }

  global.InviteToast = { show };
})(window);
