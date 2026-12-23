'use client';

import { useEffect, useRef } from 'react';

type Point = { x: number; y: number };

export default function SnakeBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const SPACING = 7;
    let W = 0, H = 0, COUNT = 0, GIRTH = 0;
    let spine: Point[] = [];
    let heading = 0, time = 0, last = 0, frame = 0;
    const mouse = { x: 0, y: 0, moved: -Infinity };

    const follow = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.moved = performance.now();
    };

    const reset = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const small = W < 700;
      COUNT = small ? 75 : 150;
      GIRTH = small ? 15 : 27; // half-width of the thickest part
      // Start already coiled in an S shape
      spine = [{ x: W * 0.75, y: H * 0.55 }];
      for (let i = 1; i < COUNT; i++) {
        const a = Math.PI + Math.sin(i * 0.07) * 1.1;
        const p = spine[i - 1];
        spine.push({ x: p.x + Math.cos(a) * SPACING, y: p.y + Math.sin(a) * SPACING });
      }
      heading = 0;
    };

    const update = (dt: number) => {
      time += dt;
      const head = spine[0];
      let turn = Math.sin(time * 0.45) * 0.5 + Math.sin(time * 0.21 + 2) * 0.4;
      const margin = Math.min(W, H) * 0.22;
      // Chase the mouse (or finger) for 4 seconds after it last moved
      const chasing = performance.now() - mouse.moved < 4000;
      if (chasing) {
        const want = Math.atan2(mouse.y - head.y, mouse.x - head.x);
        turn = Math.atan2(Math.sin(want - heading), Math.cos(want - heading)) * 2.5;
      } else if (head.x < margin || head.x > W - margin || head.y < margin || head.y > H - margin) {
        const want = Math.atan2(H / 2 - head.y, W / 2 - head.x);
        turn = Math.atan2(Math.sin(want - heading), Math.cos(want - heading)) * 1.1;
      }
      heading += turn * dt;
      const a = heading + Math.sin(time * 2.6) * 0.55; // the slither
      const speed = chasing ? 140 : 70;
      head.x += Math.cos(a) * speed * dt;
      head.y += Math.sin(a) * speed * dt;
      for (let i = 1; i < spine.length; i++) {
        const prev = spine[i - 1], p = spine[i];
        const d = Math.hypot(p.x - prev.x, p.y - prev.y) || 1;
        p.x = prev.x + ((p.x - prev.x) / d) * SPACING;
        p.y = prev.y + ((p.y - prev.y) / d) * SPACING;
      }
    };

    const radius = (i: number) => {
      const t = i / (COUNT - 1);
      if (t < 0.1) return GIRTH * (0.62 + t * 3.8); // neck
      if (t < 0.45) return GIRTH;
      return GIRTH * Math.max(0.06, 1 - Math.pow((t - 0.45) / 0.55, 1.3)); // tail
    };

    // Direction pointing from the tail towards the head
    const angle = (i: number) => {
      const a = spine[Math.max(0, i - 1)], b = spine[Math.min(COUNT - 1, i + 1)];
      return Math.atan2(a.y - b.y, a.x - b.x);
    };

    const bodyPath = () => {
      const left: Point[] = [], right: Point[] = [];
      for (let i = 0; i < COUNT; i++) {
        const a = angle(i), r = radius(i), p = spine[i];
        left.push({ x: p.x - Math.sin(a) * r, y: p.y + Math.cos(a) * r });
        right.push({ x: p.x + Math.sin(a) * r, y: p.y - Math.cos(a) * r });
      }
      const path = new Path2D();
      path.moveTo(left[0].x, left[0].y);
      for (const p of left) path.lineTo(p.x, p.y);
      for (let i = right.length - 1; i >= 0; i--) path.lineTo(right[i].x, right[i].y);
      path.closePath();
      return path;
    };

    const drawScales = () => {
      // Tail first, so scales nearer the head overlap the ones behind
      for (let i = COUNT - 2; i >= 1; i--) {
        const r = radius(i), p = spine[i];
        const across = 7;
        const size = (r * 2) / across;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(angle(i));
        for (let k = 0; k < across; k++) {
          const u = (k + 0.5 + (i % 2) * 0.5) / across * 2 - 1;
          if (Math.abs(u) > 1) continue;
          const y = u * r;
          const round = Math.sqrt(1 - u * u * 0.85); // darker at the sides
          const diamond = Math.abs(((i % 16) - 8) / 8) * 0.75; // back pattern
          const marked = Math.abs(Math.abs(u) - diamond) < 0.17;
          const light = marked ? 8 + round * 12 : 14 + round * 32;
          const len = Math.max(3, size * 0.95);
          ctx.beginPath();
          ctx.moveTo(len * 0.8, y);
          ctx.quadraticCurveTo(0, y + size * 0.85, -len, y);
          ctx.quadraticCurveTo(0, y - size * 0.85, len * 0.8, y);
          ctx.fillStyle = `hsl(125 85% ${light}%)`;
          ctx.fill();
          ctx.lineWidth = 0.8;
          ctx.strokeStyle = 'rgba(0, 20, 0, 0.85)';
          ctx.stroke();
        }
        ctx.restore();
      }
    };

    const drawHead = () => {
      const g = GIRTH;
      ctx.save();
      ctx.translate(spine[0].x, spine[0].y);
      ctx.rotate(angle(1));

      // Forked tongue, flicking every few seconds
      const flick = time % 3.2;
      if (flick < 0.7) {
        const out = g * 1.5 * Math.sin((flick / 0.7) * Math.PI);
        const tip = g * 1.6 + out;
        const wave = Math.sin(time * 30) * 2;
        ctx.strokeStyle = '#ff2b4a';
        ctx.lineWidth = Math.max(1.5, g * 0.09);
        ctx.beginPath();
        ctx.moveTo(g * 1.5, 0);
        ctx.lineTo(tip, wave);
        ctx.lineTo(tip + g * 0.45, wave - g * 0.28);
        ctx.moveTo(tip, wave);
        ctx.lineTo(tip + g * 0.45, wave + g * 0.28);
        ctx.stroke();
      }

      // Wedge-shaped viper head
      const head = new Path2D();
      head.moveTo(-g * 0.5, -g * 0.65);
      head.bezierCurveTo(g * 0.2, -g * 1.35, g * 0.9, -g * 0.8, g * 1.75, -g * 0.22);
      head.quadraticCurveTo(g * 1.95, 0, g * 1.75, g * 0.22);
      head.bezierCurveTo(g * 0.9, g * 0.8, g * 0.2, g * 1.35, -g * 0.5, g * 0.65);
      head.closePath();
      const skin = ctx.createRadialGradient(g * 0.5, 0, 0, g * 0.5, 0, g * 1.4);
      skin.addColorStop(0, 'hsl(125 85% 42%)');
      skin.addColorStop(1, 'hsl(125 85% 15%)');
      ctx.fillStyle = skin;
      ctx.fill(head);

      // Head scales
      ctx.save();
      ctx.clip(head);
      ctx.strokeStyle = 'rgba(0, 20, 0, 0.7)';
      ctx.lineWidth = 1;
      const s = g * 0.26;
      for (let x = -g * 0.5, col = 0; x < g * 1.9; x += s, col++) {
        for (let y = -g * 1.2 + (col % 2) * (s / 2); y < g * 1.2; y += s) {
          ctx.beginPath();
          ctx.arc(x, y, s * 0.6, -Math.PI / 2, Math.PI / 2);
          ctx.stroke();
        }
      }
      ctx.restore();

      for (const side of [-1, 1]) {
        // Glowing red eye with a slit pupil
        ctx.shadowColor = '#ff1f1f';
        ctx.shadowBlur = 14;
        ctx.fillStyle = '#ff2a2a';
        ctx.beginPath();
        ctx.ellipse(g * 0.75, side * g * 0.55, g * 0.22, g * 0.17, side * 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#120000';
        ctx.beginPath();
        ctx.ellipse(g * 0.77, side * g * 0.55, g * 0.17, g * 0.04, side * 0.45, 0, Math.PI * 2);
        ctx.fill();
        // Brow ridge and nostril
        ctx.strokeStyle = '#031a03';
        ctx.lineWidth = g * 0.11;
        ctx.beginPath();
        ctx.moveTo(g * 0.35, side * g * 0.8);
        ctx.quadraticCurveTo(g * 0.8, side * g * 0.82, g * 1.1, side * g * 0.45);
        ctx.stroke();
        ctx.fillStyle = '#031a03';
        ctx.beginPath();
        ctx.arc(g * 1.6, side * g * 0.14, g * 0.06, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const body = bodyPath();
      ctx.save();
      ctx.shadowColor = 'rgba(0, 255, 70, 0.55)';
      ctx.shadowBlur = 22;
      ctx.fillStyle = 'hsl(125 85% 10%)';
      ctx.fill(body);
      ctx.restore();
      drawScales();
      drawHead();
    };

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000 || 0, 0.05);
      last = now;
      update(dt);
      draw();
      frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      reset();
      if (still) draw();
    };

    resize();
    if (!still) frame = requestAnimationFrame(loop);
    window.addEventListener('resize', resize);
    if (!still) {
      window.addEventListener('pointermove', follow);
      window.addEventListener('pointerdown', follow);
    }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', follow);
      window.removeEventListener('pointerdown', follow);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 50,
        opacity: 0.6, // raise for a bolder snake, lower for a fainter one
        mixBlendMode: 'screen', // only lightens, so text stays readable
      }}
    />
  );
}