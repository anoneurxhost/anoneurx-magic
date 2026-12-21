import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const COLORS = ["#ffffff", "#f0abfc", "#c084fc", "#818cf8", "#67e8f9", "#fde68a"];
const SECONDS = 4;

/** Stars that swirl out of the middle of the screen, then drift down and fade. */
const MagicBurst = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const still = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || still) return;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * scale;
    canvas.height = height * scale;
    ctx.scale(scale, scale);
    ctx.globalCompositeOperation = "lighter";

    const stars = Array.from({ length: width < 640 ? 160 : 320 }, () => {
      const angle = Math.random() * Math.PI * 2;
      return {
        angle,
        reach: (0.15 + Math.random() * 0.85) * Math.min(width, height) * 0.75,
        turn: (Math.random() - 0.3) * 2.5,
        size: 1 + Math.random() * 3.5,
        delay: Math.random() * 0.6,
        life: 0.55 + Math.random() * 0.45,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      };
    });

    let frame = 0;
    const start = performance.now();
    const draw = (now: number) => {
      const time = (now - start) / 1000;
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        const t = (time - s.delay) / (SECONDS * s.life);
        if (t <= 0 || t >= 1) continue;
        const out = 1 - (1 - t) ** 3;
        const angle = s.angle + s.turn * out;
        const x = width / 2 + Math.cos(angle) * s.reach * out;
        const y = height * 0.42 + Math.sin(angle) * s.reach * out + 160 * t * t;
        const r = s.size * (0.7 + 0.3 * Math.sin(time * 12 + s.angle * 9));
        ctx.globalAlpha = (1 - t) ** 1.5;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.moveTo(x, y - r * 3);
        ctx.quadraticCurveTo(x, y, x + r * 3, y);
        ctx.quadraticCurveTo(x, y, x, y + r * 3);
        ctx.quadraticCurveTo(x, y, x - r * 3, y);
        ctx.quadraticCurveTo(x, y, x, y - r * 3);
        ctx.fill();
      }
      if (time < SECONDS + 0.6) frame = requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, width, height);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [still]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 h-full w-full" />;
};

export default MagicBurst;
