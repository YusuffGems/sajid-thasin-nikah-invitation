/* Scratch-to-reveal heart */
(function () {
  'use strict';

  const canvas = document.getElementById('scratch-canvas');
  const revealBtn = document.getElementById('reveal-heart-btn');
  if (!canvas) return;

  const BRUSH_RADIUS = 24;
  const SCRATCH_LIMIT = 45;
  let isDrawing = false;
  let isRevealed = false;
  let scratchCount = 0;

  function drawHeartPath(ctx, w, h) {
    const sx = w / 260;
    const sy = h / 240;
    ctx.beginPath();
    ctx.moveTo(130 * sx, 222 * sy);
    ctx.bezierCurveTo(130 * sx, 222 * sy, 20 * sx, 152 * sy, 20 * sx, 78 * sy);
    ctx.bezierCurveTo(20 * sx, 40 * sy, 50 * sx, 16 * sy, 84 * sx, 16 * sy);
    ctx.bezierCurveTo(106 * sx, 16 * sy, 122 * sx, 28 * sy, 130 * sx, 42 * sy);
    ctx.bezierCurveTo(138 * sx, 28 * sy, 154 * sx, 16 * sy, 176 * sx, 16 * sy);
    ctx.bezierCurveTo(210 * sx, 16 * sy, 240 * sx, 40 * sy, 240 * sx, 78 * sy);
    ctx.bezierCurveTo(240 * sx, 152 * sy, 130 * sx, 222 * sy, 130 * sx, 222 * sy);
    ctx.closePath();
  }

  function paintCover(ctx, w, h) {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#6E7559');
    grad.addColorStop(0.5, '#889072');
    grad.addColorStop(1, '#5D644A');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 240; i++) {
      ctx.fillStyle = i % 3 === 0 ? 'rgba(255,248,225,0.65)' : 'rgba(200,168,120,0.5)';
      ctx.beginPath();
      ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 1.6, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#FBF5EB';
    ctx.font = '600 13px "Noto Sans Tamil", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('இங்கே தேய்க்கவும்', w / 2, h / 2 - 4);
    ctx.font = 'italic 13px "Cormorant Garamond", serif';
    ctx.fillStyle = '#E7D0A3';
    ctx.fillText('Scratch to Reveal', w / 2, h / 2 + 16);
  }

  function initCanvas() {
    if (isRevealed) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    const w = rect.width || 256;
    const h = rect.height || 236;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);

    ctx.save();
    drawHeartPath(ctx, w, h);
    ctx.clip();
    paintCover(ctx, w, h);
    ctx.restore();

    drawHeartPath(ctx, w, h);
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = '#C8A878';
    ctx.stroke();
  }

  function revealAll() {
    if (isRevealed) return;
    isRevealed = true;
    canvas.style.opacity = '0';
    canvas.style.pointerEvents = 'none';
  }

  function scratchAt(clientX, clientY) {
    if (isRevealed) return;
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(clientX - rect.left, clientY - rect.top, BRUSH_RADIUS, 0, Math.PI * 2);
    ctx.fill();

    scratchCount += 1;
    if (scratchCount > SCRATCH_LIMIT) revealAll();
  }

  initCanvas();

  let resizeTimer;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(initCanvas, 120);
  }, { passive: true });

  canvas.addEventListener('pointerdown', (e) => {
    isDrawing = true;
    scratchAt(e.clientX, e.clientY);
  });
  window.addEventListener('pointermove', (e) => {
    if (isDrawing) scratchAt(e.clientX, e.clientY);
  });
  window.addEventListener('pointerup', () => { isDrawing = false; });

  if (revealBtn) revealBtn.addEventListener('click', revealAll);
})();
