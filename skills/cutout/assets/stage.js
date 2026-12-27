// stage.js: the table, the stop-motion clock and the capture hook.
import { use } from './paper.js';
// The picture is 720 x 1280 units; the output can be any 9:16 size
export const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
export const ramp = (t, start, dur) => Math.min(1, Math.max(0, (t - start) / dur));
/** 0 -> 1 with a small overshoot */
export const pop = (t, start, dur = 0.45) => { const k = ramp(t, start, dur), u = k - 1; return k <= 0 ? 0 : 1 + 2.4 * u * u * u + 1.4 * u * u; };
/** Slapped on the table: big and turned one moment, flat the next. For place() */
export const slap = (t, start, dur = 0.25) => { const k = ramp(t, start, dur); return k <= 0 ? { s: 0 } : { s: 1 + 0.55 * (1 - k) ** 2, r: 0.3 * (1 - k) ** 2, lift: 1 + 6 * (1 - k) }; };

/** paint(g, t) places the cuttings for one pose. poses: pictures per second.
    light: brightness, contrast and saturation of the photo. specks: dust and scratches of the old print */
export async function run({ paint, dur = 8, poses = 12, sounds = [], light = [1.05, 1.06, 1.14], vignette = 0.3, specks = 1 }) {
  const Q = new URLSearchParams(location.search), [w, h] = (Q.get('size') || '1080x1920').split('x').map(Number), S = w / 720;
  const make = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }, set = make(), s = set.getContext('2d'), c = make(), g = c.getContext('2d'), film = make(), f = film.getContext('2d'); document.body.appendChild(c);
  let n = 11; const R = () => { n = (n * 16807) % 2147483647; return n / 2147483647; }; for (let i = 0; i < 5200 * specks; i++) { f.fillStyle = i % 2 ? 'rgba(255,240,210,.09)' : 'rgba(20,10,10,.1)'; f.fillRect(R() * w, R() * h, (0.6 + 1.6 * R()) * S, (0.6 + 1.6 * R()) * S); }
  const shade = f.createRadialGradient(w * 0.42, h * 0.42, w * 0.3, w * 0.5, h * 0.5, w * 1.18); shade.addColorStop(0, 'rgba(255,228,165,.06)'); shade.addColorStop(1, `rgba(28,12,14,${vignette})`); f.fillStyle = shade; f.fillRect(0, 0, w, h);
  let t = 0, pose = -1, drawn = -2; const step = () => { const k = Math.floor(t * poses + 1e-4); if (k === pose) return 0; pose = k; return 1; };
  const draw = () => { if (drawn === pose) return; drawn = pose; s.setTransform(S, 0, 0, S, 0, 0); use(s, S); paint(s, pose / poses); g.filter = `brightness(${light[0]}) contrast(${light[1]}) saturate(${light[2]})`; g.drawImage(set, 0, 0); g.filter = 'none'; g.drawImage(film, 0, 0); };
  const restart = () => { t = 0; pose = -1; drawn = -2; step(); }; restart(); draw();
  window.__stage = { dur, poses, sounds, restart, advance: (x) => { t += x; return step(); }, paint: draw }; window.__ready = 1;
  if (!Q.has('capture')) { let p = 0; const loop = (now) => { t += Math.min(0.1, (now - (p || now)) / 1000); p = now; if (t > dur) restart(); step(); draw(); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
}
