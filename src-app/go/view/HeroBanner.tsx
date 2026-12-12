import type { Child } from 'hono/jsx';

// trail: 2026-12-13 - demo-scene hero: a 3D wave field of glowing particles, plain canvas, no library
// Grid of points on a plane, displaced by two sine waves, slowly orbited, perspective-projected and drawn additively.
// Honours prefers-reduced-motion (draws one still frame).
const heroScript = `(() => {
  const cv = document.currentScript.previousElementSibling, x = cv.getContext('2d');
  let w = 0, h = 0;
  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    w = cv.clientWidth; h = cv.clientHeight;
    cv.width = w * d; cv.height = h * d; x.setTransform(d, 0, 0, d, 0, 0);
  };
  addEventListener('resize', size); size();
  const pts = [];
  for (let i = 0; i < 96; i++) for (let j = 0; j < 32; j++) pts.push([(i / 95 - 0.5) * 3.6, (j / 31 - 0.5) * 1.7]);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ct = Math.cos(0.38), st = Math.sin(0.38);
  const frame = (ms) => {
    const t = ms * 0.001, ca = Math.cos(t * 0.12), sa = Math.sin(t * 0.12);
    x.globalCompositeOperation = 'source-over';
    x.fillStyle = '#0B1020'; x.fillRect(0, 0, w, h);
    const g = x.createRadialGradient(w * 0.7, h * 0.6, 0, w * 0.7, h * 0.6, w * 0.6);
    g.addColorStop(0, 'rgba(31,63,224,0.35)'); g.addColorStop(1, 'rgba(31,63,224,0)');
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.globalCompositeOperation = 'lighter';
    for (const [px, pz] of pts) {
      const y = 0.16 * Math.sin(px * 2.6 + t * 1.1) * Math.cos(pz * 3.4 - t * 0.8) + 0.06 * Math.sin((px + pz) * 6 + t * 1.9);
      const X = px * ca - pz * sa, Z0 = px * sa + pz * ca;
      const Y = y * ct + Z0 * st, Z = Z0 * ct - y * st + 2.1;
      if (Z < 0.3) continue;
      const f = Math.min(w, 1100) * 0.85 / Z, sx = w * 0.5 + X * f, sy = h * 0.42 - Y * f;
      const k = Math.min(1, Math.max(0, (y + 0.22) / 0.44));
      const a = Math.min(1, Math.max(0, 1.7 / Z - 0.25));
      x.fillStyle = 'rgba(' + (31 + 110 * k | 0) + ',' + (63 + 150 * k | 0) + ',' + (224 + 31 * k | 0) + ',' + a.toFixed(3) + ')';
      x.beginPath(); x.arc(sx, sy, Math.max(0.5, (1.2 + 2.2 * k) / Z), 0, 6.2832); x.fill();
    }
    if (!still) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
})();`;

// trail: 2026-12-13 - full width; top row (logo + nav) comes from Layout
export function HeroBanner({ top, title, subtitle }: { top: Child; title: string; subtitle: string }) {
  return (
    <section class="relative h-[30rem] w-full overflow-hidden bg-[#0B1020]">
      <canvas class="absolute inset-0 h-full w-full" aria-hidden="true" />
      <script dangerouslySetInnerHTML={{ __html: heroScript }} />
      <div class="absolute inset-0 bg-linear-to-t from-[#0B1020] via-[#0B1020]/30 to-[#0B1020]/40" />
      <div class="relative mx-auto flex h-full max-w-5xl flex-col justify-between px-6 py-6">
        {top}
        <div class="pb-6">
          <h1 class="text-5xl font-semibold tracking-tight text-white">{title}</h1>
          <p class="mt-2 text-lg text-[#AFC0FF]">{subtitle}</p>
        </div>
      </div>
    </section>
  );
}
