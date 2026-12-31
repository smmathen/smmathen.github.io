import React, { useEffect, useRef } from "react";
import useReducedMotion from "../hooks/useReducedMotion";

const RADIUS = 8;
const OFFSET = 20; // rests beside the pointer rather than under it
const STIFFNESS = 26;
const DAMPING = 8.5; // a little under critical, so turns become arcs
const TRAIL_MS = 750;
const IDLE_MS = 1400;
const FADE_PER_S = 1.8;
const COLORS = {
  light: { ball: "#B9C93C", seam: "#F6EDE0", edge: "rgba(84, 94, 28, 0.7)", trail: "104, 116, 40", trailAlpha: 0.65 },
  dark: { ball: "#C8D374", seam: "#F6EDE0", edge: "rgba(31, 28, 25, 0.4)", trail: "214, 222, 146", trailAlpha: 0.4 },
};

/** A faint tennis ball that drifts after the mouse, drawn behind the page text. */
const TennisBallCursor = () => {
  const canvasRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return undefined;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return undefined;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const ball = { x: 0, y: 0, vx: 0, vy: 0, spin: 0, alpha: 0 };
    const target = { x: 0, y: 0 };
    let trail = [];
    let dirty = null;
    let raf = 0;
    let lastTs = 0;
    let lastMove = 0;
    let present = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dirty = null;
    };

    const draw = (ts) => {
      // Clear only what the last frame touched, not the whole screen.
      if (dirty) ctx.clearRect(dirty.x, dirty.y, dirty.w, dirty.h);
      dirty = null;
      if (ball.alpha <= 0) return;

      const colors = COLORS[document.documentElement.dataset.theme] || COLORS.light;
      let [minX, minY, maxX, maxY] = [ball.x, ball.y, ball.x, ball.y];
      ctx.lineCap = "butt"; // round caps overlap and make the faint line look dotted
      for (let i = 1; i < trail.length; i += 1) {
        const a = trail[i - 1];
        const b = trail[i];
        const life = Math.max(0, 1 - (ts - b.t) / TRAIL_MS);
        ctx.strokeStyle = `rgba(${colors.trail}, ${colors.trailAlpha * life * ball.alpha})`;
        ctx.lineWidth = 0.5 + 3 * life;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        minX = Math.min(minX, a.x);
        minY = Math.min(minY, a.y);
        maxX = Math.max(maxX, a.x);
        maxY = Math.max(maxY, a.y);
      }

      ctx.save();
      ctx.globalAlpha = 0.95 * ball.alpha;
      ctx.translate(ball.x, ball.y);
      ctx.rotate(ball.spin);
      ctx.beginPath();
      ctx.arc(0, 0, RADIUS, 0, Math.PI * 2);
      ctx.fillStyle = colors.ball;
      ctx.fill();
      ctx.clip();
      ctx.strokeStyle = colors.seam;
      ctx.lineWidth = 1.3;
      [-1, 1].forEach((side) => {
        ctx.beginPath();
        ctx.arc(side * RADIUS * 1.35, 0, RADIUS, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.beginPath();
      ctx.arc(0, 0, RADIUS - 0.5, 0, Math.PI * 2);
      ctx.strokeStyle = colors.edge;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      const pad = RADIUS + 4;
      dirty = {
        x: minX - pad,
        y: minY - pad,
        w: maxX - minX + pad * 2,
        h: maxY - minY + pad * 2,
      };
    };

    const tick = (ts) => {
      const dt = Math.min((ts - (lastTs || ts)) / 1000, 0.032);
      lastTs = ts;

      ball.vx += ((target.x - ball.x) * STIFFNESS - ball.vx * DAMPING) * dt;
      ball.vy += ((target.y - ball.y) * STIFFNESS - ball.vy * DAMPING) * dt;
      ball.x += ball.vx * dt;
      ball.y += ball.vy * dt;
      ball.spin += (ball.vx / RADIUS) * 0.25 * dt;

      const active = present && ts - lastMove < IDLE_MS;
      ball.alpha = Math.min(1, Math.max(0, ball.alpha + (active ? 1 : -1) * FADE_PER_S * dt));

      trail.push({ x: ball.x, y: ball.y, t: ts });
      trail = trail.filter((p) => ts - p.t < TRAIL_MS);
      draw(ts);

      // Stop entirely once faded out; the next mouse move restarts the loop.
      if (!active && ball.alpha <= 0) {
        raf = 0;
        lastTs = 0;
        trail = [];
        return;
      }
      raf = window.requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      target.x = e.clientX + OFFSET;
      target.y = e.clientY + OFFSET;
      lastMove = performance.now();
      present = true;
      if (raf) return;
      // Reappear near the pointer instead of flying across the page.
      ball.x = target.x;
      ball.y = target.y;
      ball.vx = 0;
      ball.vy = 0;
      raf = window.requestAnimationFrame(tick);
    };
    const onLeave = () => {
      present = false;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-screen h-screen -z-[1] pointer-events-none"
    />
  );
};

export default TennisBallCursor;
