/* Tap-to-open doors: unlocks scrolling and starts the song (user gesture) */
(function () {
  'use strict';

  const hero = document.getElementById('scene-hero');
  const openBtn = document.getElementById('open-invite-btn');
  const overlay = document.getElementById('door-overlay');
  let opened = false;

  function unlockPage() {
    document.body.classList.remove('invite-locked');
    document.documentElement.classList.remove('invite-locked');
    document.body.style.position = '';
    document.body.style.inset = '';
    document.body.style.width = '';
  }

  function openDoors(e) {
    if (e && e.cancelable) e.preventDefault();
    if (opened || !hero) return;
    opened = true;

    unlockPage();
    hero.classList.add('doors-opened');

    // Must run inside the tap handler so the browser allows audio.
    if (window.InviteAudio) window.InviteAudio.start();

    if (overlay) overlay.style.pointerEvents = 'none';

    window.setTimeout(() => {
      hero.classList.add('doors-closed-done');
      if (overlay) {
        overlay.style.display = 'none';
        overlay.setAttribute('aria-hidden', 'true');
      }
    }, 1000);
  }

  if (openBtn) openBtn.addEventListener('click', openDoors);
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) openDoors(e);
    });
  }
})();
