/**
 * Draws the portrait out of tool names. Characters are springs: they fly in
 * once, part around the pointer, and the loop stops when they settle.
 */
import { portrait } from '../lib/portrait';
import { tools, type Tool } from '../lib/problems';

const INK = '#14271c';
const LIT = '#b0421c';
const FADE = 260;

interface Glyph {
  char: string; tool: Tool; weight: number;
  homeX: number; homeY: number;
  x: number; y: number; vx: number; vy: number;
}

export function createPortrait(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cols = portrait[0].length, rows = portrait.length;

  const glyphs: Glyph[] = [];
  portrait.forEach((row, j) => {
    let t = (j * 5) % tools.length, k = 0;
    [...row].forEach((digit, i) => {
      const weight = Number(digit);
      if (!weight) return;
      const angle = Math.random() * Math.PI * 2;
      const away = reduce ? 0 : 0.1 + Math.random() * 0.3;
      const homeX = (i + 0.5) / cols, homeY = (j + 0.5) / rows;
      glyphs.push({
        char: tools[t][k], tool: tools[t], weight, homeX, homeY,
        x: homeX + Math.cos(angle) * away, y: homeY + Math.sin(angle) * away, vx: 0, vy: 0,
      });
      if (++k === tools[t].length) { k = 0; t = (t + 1) % tools.length; }
    });
  });

  let width = 0, height = 0, dpr = 1, raf = 0;
  let pointer: { x: number; y: number } | null = null;
  let lit = new Set<Tool>(), wasLit = new Set<Tool>(), changedAt = 0;

  // Each character style is rendered once, then stamped.
  const stamps = new Map<string, HTMLCanvasElement>();
  function stamp(char: string, weight: number, on: boolean) {
    const key = `${char}${weight}${on}`;
    let s = stamps.get(key);
    if (s) return s;
    const cell = (width / cols) * dpr;
    s = document.createElement('canvas');
    s.width = s.height = Math.max(1, Math.ceil(cell * 2.4));
    const c = s.getContext('2d')!;
    c.fillStyle = on ? LIT : INK;
    c.globalAlpha = on ? 0.72 + weight * 0.031 : 0.5 + weight * 0.055;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    const size = cell * (on ? 1 + weight * 0.085 : 0.8 + weight * 0.105);
    c.font = `${on ? 800 : 560 + weight * 26} ${size}px "Martian Mono Variable", monospace`;
    c.fillText(char, s.width / 2, s.height / 2);
    stamps.set(key, s);
    return s;
  }

  function put(g: Glyph, on: boolean, alpha: number) {
    const s = stamp(g.char, g.weight, on);
    ctx.globalAlpha = alpha;
    ctx.drawImage(s, g.x * width * dpr - s.width / 2, g.y * height * dpr - s.height / 2);
  }

  function frame(now: number) {
    raf = 0;
    if (!width) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const mix = reduce ? 1 : Math.min(1, Math.max(0, (now - changedAt) / FADE));
    let moving = mix < 1;
    const radius = width * 0.12;
    for (const g of glyphs) {
      let ax = (g.homeX - g.x) * 0.07, ay = (g.homeY - g.y) * 0.07;
      if (pointer) {
        const dx = g.x * width - pointer.x, dy = g.y * height - pointer.y;
        const d = Math.hypot(dx, dy);
        if (d > 0 && d < radius) {
          const push = (1 - d / radius) * 0.0055;
          ax += (dx / d) * push;
          ay += (dy / d) * push;
        }
      }
      g.vx = (g.vx + ax) * 0.78;
      g.vy = (g.vy + ay) * 0.78;
      g.x += g.vx;
      g.y += g.vy;
      if (Math.abs(g.vx) + Math.abs(g.vy) > 0.00005) moving = true;

      const before = wasLit.has(g.tool), after = lit.has(g.tool);
      if (before === after) put(g, after, 1);
      else { put(g, before, 1 - mix); put(g, after, mix); }
    }
    if (moving) redraw();
  }
  const redraw = () => { if (!raf) raf = requestAnimationFrame(frame); };

  function resize() {
    const box = canvas.getBoundingClientRect();
    if (!box.width) return;
    dpr = Math.min(devicePixelRatio || 1, 2);
    width = box.width;
    height = box.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    stamps.clear();
    redraw();
  }

  if (!reduce) {
    canvas.addEventListener('pointermove', (e) => {
      const box = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - box.left, y: e.clientY - box.top };
      redraw();
    });
    const leave = () => { pointer = null; redraw(); };
    canvas.addEventListener('pointerleave', leave);
    canvas.addEventListener('pointercancel', leave);
  }
  new ResizeObserver(resize).observe(canvas);
  document.fonts.load('800 12px "Martian Mono Variable"').then(() => { stamps.clear(); redraw(); }).catch(() => {});

  return {
    light(next: Tool[]) {
      wasLit = lit;
      lit = new Set(next);
      changedAt = performance.now();
      redraw();
    },
  };
}
