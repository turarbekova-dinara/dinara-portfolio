import { useEffect, useRef } from "react";

/**
 * Fixed, full-screen animated background:
 *  – drifting violet/blue aurora blobs (CSS)
 *  – twinkling stars, falling sakura petals and the odd shooting star (canvas)
 *  – manga screentone + a soft spotlight that follows the cursor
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
    type Petal = { x: number; y: number; size: number; vy: number; vx: number; rot: number; vr: number; sway: number; hue: number };
    type Shooting = { x: number; y: number; vx: number; vy: number; life: number };

    let stars: Star[] = [];
    let petals: Petal[] = [];
    let shooting: Shooting | null = null;

    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    const makePetal = (top = false): Petal => ({
      x: rand(-50, w + 50),
      y: top ? rand(-h, 0) : rand(0, h),
      size: rand(5, 11),
      vy: rand(0.25, 0.7),
      vx: rand(-0.25, 0.35),
      rot: rand(0, Math.PI * 2),
      vr: rand(-0.015, 0.015),
      sway: rand(0, Math.PI * 2),
      hue: Math.random() < 0.6 ? 320 : 265, // pink sakura or violet petals
    });

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const area = (w * h) / 10000;
      stars = Array.from({ length: Math.round(area * 1.4) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: rand(0.3, 1.4),
        phase: rand(0, Math.PI * 2),
        speed: rand(0.6, 2),
      }));
      const petalCount = w < 640 ? 10 : 22;
      petals = Array.from({ length: petalCount }, () => makePetal());
    };

    const drawPetal = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.beginPath();
      // simple sakura petal: two curves with a notch at the tip
      const s = p.size;
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 0.9, -s * 0.6, s * 0.7, s * 0.6, 0, s);
      ctx.bezierCurveTo(-s * 0.7, s * 0.6, -s * 0.9, -s * 0.6, 0, -s);
      ctx.fillStyle = `hsla(${p.hue}, 85%, 80%, 0.55)`;
      ctx.fill();
      ctx.restore();
    };

    let t = 0;
    let raf = 0;
    const frame = () => {
      t += 1 / 60;
      ctx.clearRect(0, 0, w, h);

      // stars
      for (const s of stars) {
        const a = 0.35 + 0.65 * Math.abs(Math.sin(t * s.speed + s.phase));
        ctx.fillStyle = `rgba(226, 222, 255, ${a * 0.8})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // shooting star now and then
      if (!shooting && Math.random() < 0.004) {
        shooting = { x: rand(w * 0.2, w), y: rand(0, h * 0.4), vx: -rand(7, 11), vy: rand(2.5, 4), life: 1 };
      }
      if (shooting) {
        const s = shooting;
        const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 12, s.y - s.vy * 12);
        grad.addColorStop(0, `rgba(196, 181, 253, ${s.life})`);
        grad.addColorStop(1, "rgba(96, 165, 250, 0)");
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

      // petals
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.sway += 0.012;
        p.x += p.vx + Math.sin(p.sway) * 0.4;
        p.y += p.vy;
        p.rot += p.vr;
        if (p.y > h + 20 || p.x < -60 || p.x > w + 60) petals[i] = makePetal(true);
        drawPetal(p);
      }

      raf = requestAnimationFrame(frame);
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        ctx.fillStyle = "rgba(226, 222, 255, 0.6)";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      petals.forEach(drawPetal);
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

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-night" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#1a1250_0%,#07061a_60%)]" />
      <div className="aurora aurora-a -left-[10vw] -top-[10vh] size-[55vw] bg-violet-deep" />
      <div className="aurora aurora-b -right-[15vw] top-[30vh] size-[50vw] bg-blue-deep" />
      <div className="aurora aurora-c bottom-[-20vh] left-[25vw] size-[40vw] bg-[#3b0764]" />
      <canvas ref={canvasRef} className="absolute inset-0" />
      <div className="screentone absolute inset-0 opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <div className="spotlight absolute inset-0" />
    </div>
  );
}
