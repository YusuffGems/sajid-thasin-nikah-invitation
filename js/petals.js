/* Falling rose petals in the hero section */
(function () {
  'use strict';

  const container = document.getElementById('hero-petals');
  if (!container) return;

  const PETAL_COUNT = 12;

  for (let i = 0; i < PETAL_COUNT; i++) {
    const petal = document.createElement('span');
    const size = 8 + Math.random() * 7;
    petal.className = 'petal';
    petal.style.left = Math.random() * 94 + '%';
    petal.style.top = '-20px';
    petal.style.width = size + 'px';
    petal.style.height = size * 0.65 + 'px';
    petal.style.background = i % 2 === 0 ? '#E6B8B8' : '#F3D6D6';
    petal.style.borderRadius = '70% 30% 70% 30%';
    petal.style.animationDelay = Math.random() * 7 + 's';
    petal.style.animationDuration = 6 + Math.random() * 5 + 's';
    container.appendChild(petal);
  }
})();
