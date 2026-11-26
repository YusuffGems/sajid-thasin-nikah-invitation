/* Countdown to the Nikah (11:00 AM IST, 21 Jan 2027) */
(function () {
  'use strict';

  const TARGET = new Date('2027-01-21T11:00:00+05:30').getTime();
  const els = {
    days: document.getElementById('cd-days'),
    hours: document.getElementById('cd-hours'),
    mins: document.getElementById('cd-mins'),
    secs: document.getElementById('cd-secs'),
  };

  function pad(value) {
    return String(value).padStart(2, '0');
  }

  function tick() {
    const diff = Math.max(0, TARGET - Date.now());
    const values = {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff / 3600000) % 24),
      mins: Math.floor((diff / 60000) % 60),
      secs: Math.floor((diff / 1000) % 60),
    };
    Object.keys(els).forEach((key) => {
      if (els[key]) els[key].textContent = pad(values[key]);
    });
  }

  tick();
  window.setInterval(tick, 1000);
})();
