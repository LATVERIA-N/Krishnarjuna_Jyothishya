// ============================================================
//  KRISHNARJUNA JYOTHISHA: script.js
//   1. Background frames, played by scrolling the whole page
//   2. The light that follows the cursor
//   3. Speech bubble and draggable objects
//   4. Lights and Plain view buttons
// ============================================================
(function () {
  'use strict';

  const root = document.documentElement;
  const isStudio = () => root.classList.contains('studio');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

  // ── 1. FRAMES ───────────────────────────────────────────────
  // Public/Frames/KAJ_BG-001.jpg … KAJ_BG-150.jpg (names are case-sensitive on GitHub Pages)
  const FRAME_COUNT = 150;
  const PARALLEL_LOADS = 8;
  const canvas = document.getElementById('frames');
  const ctx = canvas.getContext('2d');
  const frames = new Array(FRAME_COUNT);
  let position = 0;   // eased frame position
  let drawn = null;   // image currently on the canvas
  let ticking = false;
  let loading = false;

  const frameUrl = (i) => 'Public/Frames/KAJ_BG-' + String(i + 1).padStart(3, '0') + '.jpg';

  function targetFrame() {
    const scrollable = root.scrollHeight - innerHeight;
    return scrollable > 0 ? clamp(scrollY / scrollable, 0, 1) * (FRAME_COUNT - 1) : 0;
  }

  // Nearest loaded frame, so a slow or missing file never leaves a gap.
  function nearestFrame(i) {
    for (let d = 0; d < FRAME_COUNT; d++) {
      if (frames[i - d]) return frames[i - d];
      if (frames[i + d]) return frames[i + d];
    }
    return null;
  }

  function draw() {
    const img = nearestFrame(Math.round(position));
    if (!img || img === drawn || !canvas.width) return;
    const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
    const w = img.naturalWidth * scale;
    const h = img.naturalHeight * scale;
    ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
    drawn = img;
  }

  function tick() {
    const gap = targetFrame() - position;
    position += reducedMotion || Math.abs(gap) < 0.4 ? gap : gap * 0.18;
    draw();
    ticking = Math.abs(targetFrame() - position) > 0.01;
    if (ticking) requestAnimationFrame(tick);
  }

  function update() {
    if (ticking || !isStudio()) return;
    ticking = true;
    requestAnimationFrame(tick);
  }

  function resize() {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    const w = Math.round(canvas.clientWidth * ratio);
    const h = Math.round(canvas.clientHeight * ratio);
    if (w === canvas.width && h === canvas.height) return;
    canvas.width = w;
    canvas.height = h;
    drawn = null;
    draw();
    update();
  }

  // First frame, then evenly spread ones, then the gaps: scrolling works early on slow phones.
  function loadFrames() {
    if (loading) return;
    loading = true;
    const queue = [];
    for (let step = 16; step >= 1; step /= 2) {
      for (let i = 0; i < FRAME_COUNT; i += step) if (!queue.includes(i)) queue.push(i);
    }
    const next = () => {
      if (!queue.length) return;
      const i = queue.shift();
      const img = new Image();
      img.src = frameUrl(i);
      img.decode()
        .then(() => { frames[i] = img; update(); }, () => { /* missing frame: its neighbour is drawn */ })
        .then(next);
    };
    for (let n = 0; n < PARALLEL_LOADS; n++) next();
  }

  addEventListener('scroll', update, { passive: true });
  new ResizeObserver(resize).observe(canvas);

  // ── 2. THE LIGHT ────────────────────────────────────────────
  const shade = document.getElementById('shade');
  let light = null;

  function moveLight(x, y) {
    if (!light) {
      requestAnimationFrame(() => {
        shade.style.setProperty('--lx', light.x + 'px');
        shade.style.setProperty('--ly', light.y + 'px');
        light = null;
      });
    }
    light = { x, y };
  }

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'touch') moveLight(e.clientX, e.clientY);
  }, { passive: true });

  // Touch screens have no cursor: the light goes where you tap, then drifts by itself.
  if (matchMedia('(hover: none)').matches) {
    let lastTouch = -Infinity;
    addEventListener('pointerdown', (e) => {
      lastTouch = performance.now();
      moveLight(e.clientX, e.clientY);
    }, { passive: true });
    if (!reducedMotion) {
      const drift = (t) => {
        if (isStudio() && t - lastTouch > 2500) {
          moveLight(innerWidth * (0.5 + Math.cos(t / 2600) * 0.28), innerHeight * (0.34 + Math.sin(t / 1900) * 0.12));
        }
        requestAnimationFrame(drift);
      };
      requestAnimationFrame(drift);
    }
  }

  // ── 3. SPEECH BUBBLE AND DRAGGING ───────────────────────────
  const bubble = document.getElementById('bubble');
  let bubbleTimer = 0;

  function hush() {
    clearTimeout(bubbleTimer);
    bubble.classList.remove('on');
  }

  function say(el) {
    if (!el.dataset.say || !isStudio()) return;
    bubble.textContent = el.dataset.say;
    const r = el.getBoundingClientRect();
    const x = clamp(r.left + r.width / 2 - bubble.offsetWidth / 2, 10, innerWidth - bubble.offsetWidth - 10);
    const above = r.top - bubble.offsetHeight - 10;
    const y = above > 64 ? above : Math.min(r.bottom + 10, innerHeight - bubble.offsetHeight - 10);
    bubble.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    bubble.classList.add('on');
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(hush, 2800);
  }

  addEventListener('scroll', hush, { passive: true });

  document.querySelectorAll('.obj').forEach((el) => {
    let start = null;
    let moved = false;
    let x = 0;
    let y = 0;

    el.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') say(el); });
    el.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'touch') hush(); });
    el.addEventListener('focus', () => { if (el.matches(':focus-visible')) say(el); });
    el.addEventListener('blur', hush);
    el.addEventListener('dragstart', (e) => e.preventDefault());

    // Touch is left alone so that swiping still scrolls.
    el.addEventListener('pointerdown', (e) => {
      moved = false;
      if (e.pointerType === 'touch' || e.button !== 0 || !isStudio() || e.target.closest('[data-nodrag]')) return;
      start = { px: e.clientX, py: e.clientY, x, y };
    });
    el.addEventListener('pointermove', (e) => {
      if (!start) return;
      if (!e.buttons) { drop(); return; }   // released outside the object
      const dx = e.clientX - start.px;
      const dy = e.clientY - start.py;
      if (!moved) {
        if (Math.hypot(dx, dy) < 5) return;
        moved = true;
        el.setPointerCapture(e.pointerId);
        el.classList.add('dragging');
        hush();
      }
      x = start.x + dx;
      y = start.y + dy;
      el.style.setProperty('--dx', x + 'px');
      el.style.setProperty('--dy', y + 'px');
    });
    const drop = () => { start = null; el.classList.remove('dragging'); };
    el.addEventListener('pointerup', drop);
    el.addEventListener('pointercancel', drop);

    el.addEventListener('click', (e) => {
      if (moved && isStudio()) { e.preventDefault(); moved = false; return; }
      if (e.pointerType === 'touch') say(el);
    });
  });

  // ── 4. BUTTONS ──────────────────────────────────────────────
  const lightsButton = document.getElementById('lights');
  const plainButton = document.getElementById('plain');

  lightsButton.addEventListener('click', () => {
    lightsButton.setAttribute('aria-pressed', String(root.classList.toggle('lights-on')));
  });

  function showView() {
    plainButton.textContent = isStudio() ? 'Plain view' : 'Picture view';
    if (!isStudio()) return;
    loadFrames();
    resize();
    update();
  }

  plainButton.addEventListener('click', () => {
    // Stay on the section being read; the two views have different heights.
    const scenes = Array.from(document.querySelectorAll('.scene'));
    const current = scenes.filter((s) => s.getBoundingClientRect().top < innerHeight / 2).pop() || scenes[0];
    const toPlain = isStudio();
    hush();
    root.classList.toggle('plain', toPlain);
    root.classList.toggle('studio', !toPlain);
    showView();
    current.scrollIntoView({ behavior: 'instant' });
  });

  showView();
})();
