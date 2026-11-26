
/* Nikah Invitation Background Music */
(function (global) {
  'use strict';

  const TARGET_VOLUME = 0.7;
  const FADE_MS = 1800;

  const audio = document.getElementById('bg-audio');
  const toggleBtn = document.getElementById('audio-toggle-btn');
  const icon = document.getElementById('audio-icon');
  const doorBtn = document.getElementById('open-invite-btn');

  let wantPlaying = false;
  let fadeTimer = null;

  function notify(message) {
    if (global.InviteToast) {
      global.InviteToast.show(message);
    }
  }

  function renderState(isOn) {
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', String(isOn));
    }
    if (icon) {
      icon.textContent = isOn ? '🔊' : '🔇';
    }
  }

  function fadeTo(volume, duration) {
    clearInterval(fadeTimer);

    const steps = 20;
    const delta = (volume - audio.volume) / steps;
    let count = 0;

    fadeTimer = setInterval(() => {
      count++;
      audio.volume = Math.max(0, Math.min(1, audio.volume + delta));

      if (count >= steps) {
        clearInterval(fadeTimer);
        audio.volume = volume;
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
    } catch (error) {
      wantPlaying = false;
      renderState(false);
      notify('Unable to play music. Please check the audio file.');
      console.error('Audio playback error:', error);
    }
  }

  function stop() {
    wantPlaying = false;
    clearInterval(fadeTimer);

    if (audio) audio.pause();

    renderState(false);
  }

  function toggle() {
    if (wantPlaying) {
      stop();
    } else {
      start();
    }
  }

  function init() {
    if (!audio) return;

    audio.loop = true;
    audio.volume = 0;
    renderState(false);

    // Start music when guest opens the invitation
    if (doorBtn) {
      doorBtn.addEventListener('click', start);
    }

    // Music on/off button
    if (toggleBtn) {
      toggleBtn.addEventListener('click', toggle);
    }

    audio.addEventListener('error', () => {
      wantPlaying = false;
      renderState(false);
      notify('Song file not found. Check audio/nikahsong.mp3');
    });

    document.addEventListener('visibilitychange', () => {
      if (!wantPlaying) return;

      if (document.hidden) {
        audio.pause();
      } else {
        audio.play().catch(console.error);
      }
    });
  }

  init();

  global.InviteAudio = { start, stop, toggle };

})(window);
