/**
 * Finds a clear spot for each label of a candle chart, so words do not sit on top of candles.
 * `labelAt` in the scene is a preference: the label moves only when that side is crowded.
 */
import { scales, type CandleScene, type Layout } from './chart';

interface Box { x1: number; x2: number; y1: number; y2: number }
interface Obstacle extends Box { weight: number; step: number; hide: number }
export interface Spot { x: number; y: number }

const LETTER = 7;
const overlap = (a: Box, b: Box) =>
	Math.max(0, Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1)) * Math.max(0, Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1));
/** Text box around a baseline, starting at `x`. */
const box = (x: number, y: number, width: number): Box => ({ x1: x - 2, x2: x + width + 2, y1: y - 12, y2: y + 4 });

/** Centre of a note's text, kept inside the drawing whatever the candle's position. */
export function noteSpot(at: number, price: number, place: 'above' | 'below', label: string, x: (i: number) => number, y: (p: number) => number, l: Layout): Spot {
	const half = label.length * 3.6;
	return { x: Math.min(Math.max(x(at), l.left + half), l.w - l.right - half), y: Math.min(Math.max(y(price) + (place === 'above' ? -34 : 42), 13), l.h - 5) };
}

export function placeLabels(scene: CandleScene, l: Layout, text: (key: string) => string): (Spot | undefined)[] {
	const { x, y, slot } = scales(scene.range, scene.candles.length, l);
	const right = l.w - l.right;
	const taken: Obstacle[] = [];
	const always = { step: 0, hide: Infinity };
	const when = (m: { step?: number; hide?: number }) => ({ step: m.step ?? 1, hide: m.hide ?? Infinity });
	scene.candles.forEach((c, i) => {
		const half = slot * 0.31;
		const [top, bottom] = [y(Math.max(c.o, c.c)), y(Math.min(c.o, c.c))];
		taken.push({ x1: x(i) - half, x2: x(i) + half, y1: top, y2: Math.max(bottom, top + 2), weight: 1, ...always });
		taken.push({ x1: x(i) - 2, x2: x(i) + 2, y1: y(c.h), y2: y(c.l), weight: 1.5, ...always });
	});
	for (const o of scene.overlays ?? []) {
		o.values.forEach((v, i) => {
			if (v !== null) taken.push({ x1: x(i) - slot / 2, x2: x(i) + slot / 2, y1: y(v) - 2, y2: y(v) + 2, weight: 1, ...when(o) });
		});
	}
	for (const m of scene.marks) {
		if (m.type === 'trend') {
			const parts = 24;
			const end = m.extend ? right : x(m.to[0]);
			const slope = (y(m.to[1]) - y(m.from[1])) / (x(m.to[0]) - x(m.from[0]));
			for (let k = 0; k < parts; k++) {
				const px = x(m.from[0]) + ((end - x(m.from[0])) * k) / parts;
				const py = y(m.from[1]) + slope * (px - x(m.from[0]));
				taken.push({ x1: px, x2: px + (end - x(m.from[0])) / parts, y1: py - 2, y2: py + 2, weight: 1.5, ...when(m) });
			}
		}
		if (m.type === 'line') taken.push({ x1: x(m.from ?? 0), x2: m.to === undefined ? right : x(m.to), y1: y(m.price) - 1.5, y2: y(m.price) + 1.5, weight: 1.5, ...when(m) });
		if (m.type === 'ring') taken.push({ x1: x(m.at) - 11, x2: x(m.at) + 11, y1: y(m.price) - 11, y2: y(m.price) + 11, weight: 2, ...when(m) });
		if (m.type === 'note') {
			const label = text(m.label);
			const s = noteSpot(m.at, m.price, m.place, label, x, y, l);
			taken.push({ ...box(s.x - label.length * 3.6, s.y, label.length * 7.2), weight: 4, ...when(m) });
		}
	}
	return scene.marks.map((m) => {
		if (m.type === 'ring' || m.type === 'note' || !m.label) return undefined;
		const width = text(m.label).length * LETTER;
		const time = when(m);
		const spots: (Spot & { cost: number })[] = [];
		const across = (from: number, to: number, y: number, extra: number, start = from) => {
			const end = Math.max(from, Math.min(to, right) - width);
			// A mark that begins near the right edge pushes its label to the left.
			const first = Math.min(from, right - width);
			for (let px = first; px <= Math.max(first, end) + 0.1; px += Math.max(4, (end - first) / 24)) spots.push({ x: px, y, cost: extra + Math.abs(px - start) * 0.05 });
		};
		if (m.type === 'trend') {
			// Follow the slope, a little above or below it.
			const [x1, y1] = [x(m.from[0]), y(m.from[1])];
			const slope = (y(m.to[1]) - y1) / (x(m.to[0]) - x1);
			const end = (m.extend ? right : x(m.to[0])) - width;
			const first = Math.max(l.left, Math.min(x1, end));
			const stop = Math.max(first, end);
			for (let px = first; px <= stop + 0.1; px += Math.max(4, (stop - first) / 24)) {
				const ys = [y1 + slope * (px - x1), y1 + slope * (px + width - x1)];
				for (const gap of [0, 10, 20]) {
					spots.push({ x: px, y: Math.min(...ys) - 7 - gap, cost: gap + (m.labelAt === 'below' ? 12 : 0) + (end - px) * 0.05 });
					spots.push({ x: px, y: Math.max(...ys) + 16 + gap, cost: gap + (m.labelAt === 'below' ? 0 : 12) + (end - px) * 0.05 });
				}
			}
		} else if (m.type === 'box') {
			const [from, to] = [x(m.from), x(m.to)];
			const [top, bottom] = [Math.min(y(m.p1), y(m.p2)), Math.max(y(m.p1), y(m.p2))];
			const centre = (from + to - width) / 2;
			const middle = (top + bottom) / 2 + 5;
			spots.push({ x: Math.min(Math.max(centre, l.left), right - width), y: middle, cost: 0 });
			for (let py = top + 15; py <= bottom - 6; py += 6) across(from + 4, to - 4, py, 6 + Math.abs(py - middle) * 0.05, centre);
		} else {
			const zone = m.type === 'zone';
			const from = zone ? x(m.from ?? 0) - slot / 2 + 6 : x(m.from ?? 0);
			const to = m.to === undefined ? right : x(m.to) + (zone ? slot / 2 : 0);
			const above = (zone ? y(m.high) : y(m.price)) - 7;
			const below = (zone ? y(m.low) : y(m.price)) + 16;
			const wantsBelow = zone ? m.labelAt !== 'above' : m.labelAt === 'below';
			const reach = Math.min(right, Math.max(to, from + width));
			across(from, reach, above, wantsBelow ? 12 : 0);
			across(from, reach, below, wantsBelow ? 0 : 12);
			if (zone && y(m.low) - y(m.high) > 24) across(from, to, (y(m.low) + y(m.high)) / 2 + 5, 18);
		}
		for (const s of spots) {
			const b = box(s.x, s.y, width);
			if (b.y1 < 0 || b.y2 > l.h || b.x1 < -2 || b.x2 > right + 6) s.cost += 1000;
			for (const t of taken) if (t.step < time.hide && time.step < t.hide) s.cost += overlap(b, t) * t.weight;
		}
		const best = spots.reduce((a, b) => (b.cost < a.cost ? b : a));
		taken.push({ ...box(best.x, best.y, width), weight: 4, ...time });
		return { x: Math.round(best.x * 10) / 10, y: Math.round(best.y * 10) / 10 };
	});
}
