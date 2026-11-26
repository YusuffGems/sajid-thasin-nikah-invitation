/* Background song: starts on the first tap (door open), loops, fades in, toggle button */
(function (global) {
  'use strict';

  const TARGET_VOLUME = 0.7;
  const FADE_MS = 1800;

  const audio = document.getElementById('bg-audio');
  const toggleBtn = document.getElementById('audio-toggle-btn');
  const icon = document.getElementById('audio-icon');

  let wantPlaying = false;
  let fadeTimer = null;

  function notify(text) {
    if (global.InviteToast) global.InviteToast.show(text);
  }

  function renderState(isOn) {
    if (toggleBtn) toggleBtn.setAttribute('aria-pressed', String(isOn));
    if (icon) icon.textContent = isOn ? '🔊' : '🔇';
  }

  function fadeTo(volume, duration) {
    window.clearInterval(fadeTimer);
    if (!audio) return;
    const steps = 20;
    const delta = (volume - audio.volume) / steps;
    let count = 0;
    fadeTimer = window.setInterval(() => {
      count += 1;
      audio.volume = Math.min(1, Math.max(0, audio.volume + delta));
      if (count >= steps) {
        audio.volume = volume;
        window.clearInterval(fadeTimer);
      }
    }, duration / steps);
  }

  async function start() {
    if (!audio || wantPlaying) return;
    wantPlaying = true;
    audio.volume = 0;
    try {
      await audio.play();
      renderState(true);
      fadeTo(TARGET_VOLUME, FADE_MS);
    } catch (err) {
      wantPlaying = false;
      renderState(false);
      notify(
        audio.error
          ? 'Song file could not be loaded (check audio folder)'
          : 'Tap the 🔇 button to play music'
      );
    }
  }

  function stop() {
    wantPlaying = false;
    window.clearInterval(fadeTimer);
    if (audio) audio.pause();
    renderState(false);
  }

  function toggle() {
    if (wantPlaying) stop();
    else start();
  }

  function init() {
    if (!audio) return;
    audio.loop = true;
    audio.volume = 0;
    renderState(false);

    if (toggleBtn) toggleBtn.addEventListener('click', toggle);

    audio.addEventListener('error', () => {
      wantPlaying = false;
      renderState(false);
      notify('Song file could not be loaded (check audio folder)');
    });

    document.addEventListener('visibilitychange', () => {
      if (!wantPlaying || !audio) return;
      if (document.hidden) audio.pause();
      else audio.play().catch(() => {});
    });
  }

  init();
  global.InviteAudio = { start, stop, toggle };
})(window);