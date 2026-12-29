// The live network behind the hero: strands carry packets, and bend towards the pointer.
(() => {
  const canvas = document.querySelector('.network');
  const hero = document.querySelector('.hero');
  if (!canvas || !hero) return;
  const ctx = canvas.getContext('2d');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COLORS = ['#FFB224', '#45D0AC', '#FF8370', '#86B7FF'];
  const STRANDS = 8;
  let NODES = 9;

  let W = 0, H = 0, frame = 0, visible = true, last = 0, time = 0;
  const pointer = { x: 0, y: 0, tx: 0, ty: 0, pull: 0, goal: 0 };
  const packets = Array.from({ length: 18 }, (_, i) => ({
    strand: i % STRANDS, at: (i * 0.37) % 1, speed: 0.04 + (i % 5) * 0.012, color: COLORS[i % 4],
  }));

  function yAt(s, x) {
    const base = H * (s + 0.7) / (STRANDS + 0.4);
    const wave = Math.sin(x * 0.0045 + s * 1.7 + time * 0.5) * 20 + Math.sin(x * 0.011 - s + time * 0.35) * 8;
    const y = base + wave;
    const dx = (x - pointer.x) / 230, dy = (pointer.y - y) / 260;
    return y + (pointer.y - y) * 0.62 * Math.exp(-dx * dx - dy * dy) * pointer.pull;
  }
  const nodeX = (s, n) => W * (n + (s % 2 ? 0.5 : 0)) / (NODES - 1);

  function paint() {
    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = 1.3;
    ctx.strokeStyle = 'rgba(134,183,255,.27)';
    for (let s = 0; s < STRANDS; s++) {
      ctx.beginPath();
      for (let x = 0; x <= W + 14; x += 14) x ? ctx.lineTo(x, yAt(s, x)) : ctx.moveTo(x, yAt(s, x));
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(134,183,255,.13)';
    ctx.beginPath();
    for (let s = 0; s < STRANDS - 1; s++) for (let n = 0; n < NODES; n++) {
      const x = nodeX(s, n), y = yAt(s, x);
      for (const m of s % 2 ? [n, n + 1] : [n - 1, n]) {
        const x2 = nodeX(s + 1, m);
        ctx.moveTo(x, y); ctx.lineTo(x2, yAt(s + 1, x2));
      }
    }
    ctx.stroke();
    for (let s = 0; s < STRANDS; s++) for (let n = 0; n < NODES; n++) {
      const x = nodeX(s, n), y = yAt(s, x);
      const near = pointer.pull * Math.max(0, 1 - Math.hypot(x - pointer.x, y - pointer.y) / 260);
      ctx.fillStyle = near > 0.05 ? `rgba(255,178,36,${0.45 + near * 0.55})` : 'rgba(134,183,255,.45)';
      ctx.beginPath(); ctx.arc(x, y, 2.4 + near * 4, 0, 7); ctx.fill();
    }
    for (const p of packets) {
      const x = p.at * W;
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(x, yAt(p.strand, x), 3.4, 0, 7); ctx.fill();
    }
  }
  function tick(now) {
    frame = 0;
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now; time += dt;
    const k = 1 - Math.exp(-dt * 7);
    pointer.x += (pointer.tx - pointer.x) * k;
    pointer.y += (pointer.ty - pointer.y) * k;
    pointer.pull += (pointer.goal - pointer.pull) * k;
    for (const p of packets) p.at = (p.at + p.speed * dt) % 1;
    paint();
    run();
  }
  function run() { if (!frame && visible && !calm) frame = requestAnimationFrame(tick); }

  function size() {
    const dpr = Math.min(2, devicePixelRatio || 1);
    W = canvas.clientWidth; H = canvas.clientHeight;
    NODES = Math.max(4, Math.round(W / 165));
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    paint();
  }
  new ResizeObserver(size).observe(canvas);
  size();
  if (calm) return;

  hero.addEventListener('pointermove', e => {
    const r = canvas.getBoundingClientRect();
    pointer.tx = e.clientX - r.left; pointer.ty = e.clientY - r.top;
    if (pointer.pull < 0.02) { pointer.x = pointer.tx; pointer.y = pointer.ty; }
    pointer.goal = 1;
  });
  ['pointerleave', 'pointercancel'].forEach(n => hero.addEventListener(n, () => { pointer.goal = 0; }));
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }).observe(canvas);
})();
