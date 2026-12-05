import { useEffect, useRef } from "react";

/**
 * Fixed, full-screen animated background:
 *  - near-black night sky with soft warm brown glows (CSS)
 *  - falling snow in two depth layers, faint stars and the odd shooting star (canvas)
 *  - manga screentone + a soft spotlight that follows the cursor
 * Pauses when the tab is hidden and stays still for reduced-motion users.
 */
export function LiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;

    type Star = { x: number; y: number; r: number; phase: number; speed: number };
    /** depth 0..1: far flakes are small, dim and slow; near flakes are big, bright and fast */
    type Flake = { x: number; y: number; r: number; depth: number; vy: number; drift: number; phase: number; warm: boolean };
    type Shooting = { x: number; y: number; vx: number; vy: number; life: number };

    let stars: Star[] = [];
    let flakes: Flake[] = [];
    let shooting: Shooting | null = null;

    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    const makeFlake = (top = false): Flake => {
      const depth = Math.random();
      return {
        x: rand(0, w),
        y: top ? rand(-40, -5) : rand(0, h),
        r: 0.5 + depth * depth * 1.6,
        depth,
        vy: 0.3 + depth * 0.9,
        drift: rand(0.2, 0.8),
        phase: rand(0, Math.PI * 2),
        warm: Math.random() < 0.18, // a few flakes catch the warm light
      };
    };

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const area = (w * h) / 10000;
      stars = Array.from({ length: Math.round(area * 0.6) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: rand(0.3, 1.1),
        phase: rand(0, Math.PI * 2),
        speed: rand(0.6, 2),
      }));
      const flakeCount = Math.round(Math.min(area * 1.4, w < 640 ? 90 : 200));
      flakes = Array.from({ length: flakeCount }, () => makeFlake());
    };

    // In the light theme the "snow" becomes soft brown specks so it stays visible on cream.
    const isLight = () => document.documentElement.dataset.theme === "light";

    const drawFlake = (f: Flake) => {
      const light = isLight();
      const alpha = light ? 0.12 + f.depth * 0.4 : 0.18 + f.depth * 0.55;
      const color = light
        ? f.warm ? `rgba(168, 116, 63, ${alpha})` : `rgba(122, 86, 56, ${alpha})`
        : f.warm ? `rgba(230, 211, 184, ${alpha})` : `rgba(246, 240, 230, ${alpha})`;
      if (f.depth > 0.9) {
        // near flakes get a soft glow
        const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 2.2);
        g.addColorStop(0, color);
        g.addColorStop(1, light ? "rgba(122, 86, 56, 0)" : "rgba(246, 240, 230, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawStars = (t: number) => {
      const light = isLight();
      for (const s of stars) {
        const a = 0.2 + 0.5 * Math.abs(Math.sin(t * s.speed + s.phase));
        ctx.fillStyle = light ? `rgba(122, 86, 56, ${a * 0.35})` : `rgba(244, 236, 225, ${a * 0.7})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    let t = 0;
    let raf = 0;
    const frame = () => {
      t += 1 / 60;
      ctx.clearRect(0, 0, w, h);
      drawStars(t);

      // shooting star now and then
      if (!shooting && Math.random() < 0.003) {
        shooting = { x: rand(w * 0.2, w), y: rand(0, h * 0.4), vx: -rand(7, 11), vy: rand(2.5, 4), life: 1 };
      }
      if (shooting) {
        const s = shooting;
        const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 12, s.y - s.vy * 12);
        grad.addColorStop(0, `rgba(230, 211, 184, ${s.life})`);
        grad.addColorStop(1, "rgba(200, 160, 120, 0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.vx * 12, s.y - s.vy * 12);
        ctx.stroke();
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.012;
        if (s.life <= 0 || s.x < -100 || s.y > h + 100) shooting = null;
      }

      // snow
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += 0.01 + f.depth * 0.01;
        f.y += f.vy;
        f.x += Math.sin(f.phase) * f.drift * 0.6 + 0.15; // gentle sway + light wind
        if (f.y > h + 10 || f.x > w + 10) flakes[i] = makeFlake(true);
        else if (f.x < -10) f.x = w + 5;
        drawFlake(f);
      }

      raf = requestAnimationFrame(frame);
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, w, h);
      drawStars(0);
      flakes.forEach(drawFlake);
    };

    resize();
    if (reduce) drawStatic();
    else raf = requestAnimationFrame(frame);

    const onResize = () => {
      resize();
      if (reduce) drawStatic();
    };
    const onVisibility = () => {
      if (reduce) return;
      if (document.hidden) cancelAnimationFrame(raf);
      else raf = requestAnimationFrame(frame);
    };
    const onPointer = (e: PointerEvent) => {
      document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
      document.documentElement.style.setProperty("--my", `${e.clientY}px`);
    };

    const themeObserver = new MutationObserver(() => reduce && drawStatic());
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-night" aria-hidden="true">
      <div className="absolute inset-0 sky-gradient" />
      <div className="aurora aurora-a -left-[10vw] -top-[10vh] size-[55vw] bg-umber opacity-40" />
      <div className="aurora aurora-b -right-[15vw] top-[30vh] size-[50vw] bg-espresso opacity-25" />
      <div className="aurora aurora-c bottom-[-20vh] left-[25vw] size-[40vw] bg-umber opacity-30" />
      <canvas ref={canvasRef} className="absolute inset-0" />
      <div className="screentone absolute inset-0 opacity-15 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <div className="spotlight absolute inset-0" />
    </div>
  );
}
