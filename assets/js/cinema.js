// Film-style moments: a spark portal on arrival, the skill emblems assembling, and "2 weeks"
// turning to dust. All original artwork. Skipped for visitors who prefer reduced motion.
(() => {
  const root = document.documentElement;
  const endCover = () => root.classList.remove('intro');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { endCover(); return; }

  const TAU = Math.PI * 2;
  const rand = (a, b) => a + Math.random() * (b - a);
  function fit(canvas) {
    const dpr = Math.min(2, devicePixelRatio || 1);
    const w = canvas.clientWidth, h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }
  // Runs draw(seconds, dt) every frame until it returns false.
  function play(draw) {
    let start = 0, last = 0;
    requestAnimationFrame(function step(now) {
      if (!start) start = last = now;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (draw((now - start) / 1000, dt) !== false) requestAnimationFrame(step);
    });
  }
  function whenSeen(el, amount, fn) {
    new IntersectionObserver(([e], io) => { if (e.isIntersecting) { io.disconnect(); fn(); } }, { threshold: amount }).observe(el);
  }

  /* ---- Portal: once per visit ---- */
  if (root.classList.contains('intro')) {
    const canvas = document.createElement('canvas');
    canvas.className = 'portal';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.append(canvas);
    const { ctx, w, h } = fit(canvas);
    const cx = w / 2, cy = h / 2, far = Math.hypot(w, h) / 2 + 80;
    const small = Math.min(w, h) * 0.26;
    let sparks = [];
    let skip = 0;
    const hurry = () => { skip = 1; };
    setTimeout(() => { skip = 1; canvas.remove(); endCover(); }, 3000); // slow devices
    addEventListener('wheel', hurry, { passive: true, once: true });
    addEventListener('pointerdown', hurry, { once: true });
    addEventListener('keydown', hurry, { once: true });
    play((t, dt) => {
      const draw = Math.min(1, t / 0.8);
      const open = Math.max(0, (t - 0.95) / 0.75);
      const r = small * (1 - Math.pow(1 - draw, 3)) + (far - small) * open * open * open;
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#0B1D3A';
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath(); ctx.arc(cx, cy, Math.max(0, r * (draw - 0.75) * 4), 0, TAU); ctx.fill();
      if (t < 0.02) endCover();

      const lead = t * 11;
      for (let i = 0; i < 26; i++) {
        const a = draw < 1 ? lead - rand(0, TAU * draw) : rand(0, TAU);
        const v = rand(140, 420);
        sparks.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r,
          vx: -Math.sin(a) * v + Math.cos(a) * rand(0, 160), vy: Math.cos(a) * v + Math.sin(a) * rand(0, 160),
          life: rand(0.2, 0.6), hot: Math.random() });
      }
      ctx.globalCompositeOperation = 'source-over';
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(255,178,36,.85)'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(cx, cy, r, lead - TAU * draw, lead); ctx.stroke();
      sparks = sparks.filter(p => (p.life -= dt) > 0);
      for (const p of sparks) {
        p.vy += 500 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
        ctx.strokeStyle = p.hot > 0.7 ? '#FFF3D6' : p.hot > 0.3 ? '#FFB224' : '#FF7A3C';
        ctx.globalAlpha = Math.min(1, p.life * 3);
        ctx.lineWidth = 1 + p.hot * 1.8;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 0.035, p.y - p.vy * 0.035); ctx.stroke();
      }
      ctx.globalAlpha = 1;
      if (skip || t > 1.75) { canvas.remove(); endCover(); return false; }
    });
  }

  /* ---- The team assembles ---- */
  const jobs = document.querySelector('.jobs');
  if (jobs) {
    const section = jobs.closest('section');
    const team = document.createElement('div');
    team.className = 'team armed';
    team.setAttribute('aria-hidden', 'true');
    team.innerHTML = '<canvas></canvas><i class="shock"></i>';
    const from = [[-120, -60, -720], [-50, 110, 540], [0, -130, 900], [55, 110, -540], [120, -60, 720]];
    const coins = [...jobs.querySelectorAll('.coin')].reverse().map((coin, i) => {
      const hero = coin.cloneNode(true);
      const [x, y, r] = from[i];
      hero.classList.add('hero-coin');
      hero.style.cssText = `--x:${x}vw;--y:${y}vh;--r:${r}deg;--d:${[0, 0.36, 0.72, 0.54, 0.18][i]}s;--side:${['#8C9BB0', '#3E72BF', '#B9422F', '#1C8F72', '#B97705'][i]};--tint:${['#DDE4EE', '#86B7FF', '#FF8370', '#45D0AC', '#FFB224'][i]}`;
      team.append(hero);
      return hero;
    });
    jobs.before(team);
    section.classList.add('armed');

    const canvas = team.querySelector('canvas');
    function storm() {
      const { ctx, w, h } = fit(canvas);
      const box = canvas.getBoundingClientRect();
      const spots = coins.map(c => { const r = c.getBoundingClientRect(); return [r.x + r.width / 2 - box.x, r.y + r.height / 2 - box.y]; });
      const bolt = (a, b, spread) => {
        ctx.beginPath(); ctx.moveTo(...a);
        for (let i = 1; i < 12; i++) ctx.lineTo(a[0] + (b[0] - a[0]) * i / 12 + rand(-6, 6), a[1] + (b[1] - a[1]) * i / 12 + rand(-spread, spread));
        ctx.lineTo(...b); ctx.stroke();
      };
      let next = 0;
      play(t => {
        if (t >= next) {
          next = t + 0.05;
          ctx.clearRect(0, 0, w, h);
          const fade = Math.max(0, 1 - t / 1.3);
          for (const [width, color] of [[7, 'rgba(134,183,255,.35)'], [2, '#fff']]) {
            ctx.globalAlpha = fade; ctx.lineWidth = width; ctx.strokeStyle = color; ctx.lineJoin = 'round';
            for (let i = 0; i < spots.length - 1; i++) bolt(spots[i], spots[i + 1], 26);
            bolt([w / 2 + rand(-140, 140), 0], spots[2], 34);
          }
        }
        if (t > 1.3) { ctx.clearRect(0, 0, w, h); return false; }
      });
    }
    whenSeen(team, 0.5, () => {
      team.classList.remove('armed');
      section.classList.remove('armed');
      setTimeout(() => { team.classList.add('locked'); storm(); }, 1450);
    });
    jobs.querySelectorAll('.burst').forEach(b => {
      b.classList.add('armed');
      whenSeen(b, 0.9, () => b.classList.replace('armed', 'hit'));
    });
  }

  /* ---- Dust ---- */
  const snap = document.querySelector('.snap');
  if (snap) {
    const before = snap.querySelector('.snap-before'), after = snap.querySelector('.snap-after');
    let busy = false;
    function dust() {
      if (busy) return;
      busy = true;
      snap.classList.remove('done');
      const canvas = document.createElement('canvas');
      snap.append(canvas);
      const { ctx, w, h } = fit(canvas);
      const box = canvas.getBoundingClientRect(), word = before.getBoundingClientRect();
      const style = getComputedStyle(before);
      ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      ctx.fillStyle = style.color; ctx.textBaseline = 'middle';
      const left = word.x - box.x;
      ctx.fillText(before.textContent, left, word.y - box.y + word.height / 2);
      const k = canvas.width / w, data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      const step = w < 500 ? 2 : 3, grains = [];
      for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) {
        if (data[(Math.floor(y * k) * canvas.width + Math.floor(x * k)) * 4 + 3] > 120) {
          grains.push({ x, y, wait: (x - left) / word.width * 0.9 + rand(0, 0.35), vx: rand(30, 170), vy: rand(-120, 10), life: rand(0.7, 1.3) });
        }
      }
      snap.classList.add('dusting');
      const color = style.color;
      play((t, dt) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = color;
        let alive = 0;
        for (const g of grains) {
          if (g.life <= 0) continue;
          alive++;
          if (t > 0.3 + g.wait) {
            g.life -= dt; g.vx += 130 * dt;
            g.x += g.vx * dt; g.y += (g.vy + Math.sin(g.x * 0.03 + t * 5) * 40) * dt;
          }
          ctx.globalAlpha = Math.min(1, Math.max(0, g.life) * 1.6);
          ctx.fillRect(g.x, g.y, step, step);
        }
        if (t > 1.1) snap.classList.add('done');
        if (!alive) { canvas.remove(); busy = false; return false; }
      });
    }
    snap.classList.add('ready');
    document.fonts.ready.then(() => whenSeen(snap, 1, dust));
    snap.addEventListener('click', () => { snap.classList.remove('dusting', 'done'); dust(); });
  }
})();
