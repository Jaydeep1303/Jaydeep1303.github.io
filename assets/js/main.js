// Drives the 3D: scroll opens the phone, dragging turns it, pointers tilt the cards.
// Everything stays readable without this file.
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stage = document.querySelector('.stage');
  const rig = document.querySelector('.rig');

  if (stage && rig) {
    const steps = [...document.querySelectorAll('.step')];
    const title = document.querySelector('.steps-title');
    const layers = [...rig.querySelectorAll('.layer')];
    const mix = (a, b, t) => a + (b - a) * t;
    const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

    const now = { p: 0, yaw: 0, tilt: 0 };
    const goal = { p: 0, yaw: 0, tilt: 0 };
    let drag = null, frame = 0, W = 0, H = 0;

    const measure = () => { W = stage.clientWidth; H = stage.clientHeight; read(); };

    // Scroll position -> how far open the phone is, and which layer is described.
    function read() {
      const vh = innerHeight;
      const narrow = innerWidth <= 800;
      const top = title.getBoundingClientRect().top;
      const from = narrow ? vh * 0.95 : vh, to = narrow ? vh * 0.55 : vh * 0.3;
      goal.p = clamp((from - top) / (from - to), 0, 1);

      const line = narrow ? vh * 0.76 : vh * 0.5;
      let active = -1, best = Infinity;
      steps.forEach((step, i) => {
        const r = step.getBoundingClientRect();
        const d = Math.abs((r.top + r.bottom) / 2 - line);
        if (d < best) { best = d; active = i; }
      });
      stage.classList.toggle('open', goal.p > 0.6);
      layers.forEach(l => {
        l.classList.toggle('on', +l.dataset.layer === active);
        l.classList.toggle('above', +l.dataset.layer < active);
      });
      wake();
    }

    function draw() {
      frame = 0;
      const ease = calm ? 1 : 0.12;
      let moving = false;
      for (const k in now) {
        const d = goal[k] - now[k];
        if (Math.abs(d) > 0.0005) { now[k] += d * ease; moving = true; } else now[k] = goal[k];
      }
      const { p, yaw, tilt } = now;
      const closed = Math.min(H / 660, W / 330);
      const open = Math.min(H / 830, W / 500);
      rig.style.setProperty('--p', p.toFixed(4));
      rig.style.setProperty('--s', mix(closed, open, p).toFixed(4));
      rig.style.setProperty('--rx', (mix(8, 57, p) + tilt).toFixed(3) + 'deg');
      rig.style.setProperty('--ry', (mix(-26, 0, p) + yaw * (1 - p)).toFixed(3) + 'deg');
      rig.style.setProperty('--rz', (mix(3, -36, p) - yaw * p).toFixed(3) + 'deg');
      if (moving) wake();
    }
    function wake() { if (!frame) frame = requestAnimationFrame(draw); }

    stage.addEventListener('pointerdown', e => {
      drag = { x: e.clientX, y: e.clientY };
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener('pointermove', e => {
      if (drag) {
        goal.yaw = clamp((e.clientX - drag.x) * 0.35, -70, 70);
        goal.tilt = clamp((drag.y - e.clientY) * 0.15, -22, 22);
      } else if (!calm && e.pointerType === 'mouse') {
        const r = stage.getBoundingClientRect();
        goal.yaw = ((e.clientX - r.left) / r.width - 0.5) * 16;
        goal.tilt = (0.5 - (e.clientY - r.top) / r.height) * 8;
      } else return;
      wake();
    });
    const release = () => { drag = null; goal.yaw = goal.tilt = 0; wake(); };
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => stage.addEventListener(n, release));

    addEventListener('scroll', read, { passive: true });
    new ResizeObserver(measure).observe(stage);
    measure();
  }

  // Mark the menu link for the section on screen.
  const links = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  if (links.length) {
    const spy = new IntersectionObserver(entries => entries.forEach(e => {
      const link = links.find(a => a.hash === '#' + e.target.id);
      if (e.isIntersecting) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }), { rootMargin: '-45% 0px -54% 0px' });
    links.forEach(a => spy.observe(document.querySelector(a.hash)));
  }

  if (!calm && matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.card, .shot, .portrait').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.parentElement.getBoundingClientRect();
        card.style.setProperty('--tx', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3));
        card.style.setProperty('--ty', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3));
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--tx', 0);
        card.style.setProperty('--ty', 0);
      });
    });
  }
})();
