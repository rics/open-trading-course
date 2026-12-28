/** Other ways to draw the same trades: each function turns ticks or candles into the shapes of one chart type. */
import type { Candle } from './chart';

/** One trade: price, quantity and the time candle it belongs to. */
export interface Tick { p: number; v: number; m: number }
export interface Bar extends Candle { v?: number }

const candle = (o: number): Bar => ({ o, h: o, l: o, c: o, v: 0 });
const extend = (k: Bar, t: Tick) => {
	k.h = Math.max(k.h, t.p);
	k.l = Math.min(k.l, t.p);
	k.c = t.p;
	k.v! += t.v;
};

/** Random trades grouped in `count` periods, with calm and busy stretches. `growth` makes the price multiply over time, and `trend` is how far calm and busy stretches lean to one side. */
export function randomTicks(count: number, random: () => number, growth = 0, trend = 0.05): Tick[] {
	const ticks: Tick[] = [];
	let [p, drift, left, busy] = [50, 0, 0, 1];
	for (let m = 0; m < count; m++) {
		if (left-- <= 0) {
			left = 5 + Math.floor(random() * 9);
			drift = (random() - 0.5) * trend;
			busy = random() < 0.35 ? 2.2 : 0.7;
		}
		const trades = Math.round((8 + random() * 10) * busy);
		for (let i = 0; i < trades; i++) {
			p = Math.max(5, p * (1 + growth / trades) + (drift + (random() - 0.5) * 0.55) * (p / 50));
			ticks.push({ p, v: 1 + Math.floor(random() * 9), m });
		}
	}
	return ticks;
}

/** A new bar starts when `ends` says the current one is complete. */
function group(ticks: Tick[], ends: (bar: Bar, count: number, next: Tick, last: Tick) => boolean): Bar[] {
	const bars: Bar[] = [];
	let n = 0;
	ticks.forEach((t, i) => {
		if (i === 0 || ends(bars.at(-1)!, n, t, ticks[i - 1])) {
			bars.push(candle(t.p));
			n = 0;
		}
		extend(bars.at(-1)!, t);
		n++;
	});
	return bars;
}
export const timeBars = (ticks: Tick[]) => group(ticks, (_, __, next, last) => next.m !== last.m);
export const tickBars = (ticks: Tick[], size: number) => group(ticks, (_, n) => n >= size);
export const volumeBars = (ticks: Tick[], size: number) => group(ticks, (bar) => bar.v! >= size);

/** Every closed bar has the same height, and the next one opens where it closed. */
export function rangeBars(ticks: Tick[], size: number): Bar[] {
	const bars = [candle(ticks[0].p)];
	for (const { p } of ticks) {
		for (;;) {
			const k = bars.at(-1)!;
			if (p > k.l + size) k.h = k.c = k.l + size;
			else if (p < k.h - size) k.l = k.c = k.h - size;
			else {
				extend(k, { p, v: 0, m: 0 });
				break;
			}
			bars.push(candle(k.c));
		}
	}
	return bars;
}

/** Bricks of fixed size. Turning around takes two bricks of distance from the last close. */
export function renko(prices: number[], size: number): Bar[] {
	const bricks: Bar[] = [];
	let [top, bottom] = [Math.round(prices[0] / size) * size, Math.round(prices[0] / size) * size];
	const add = (o: number, c: number) => {
		bricks.push({ o, c, h: Math.max(o, c), l: Math.min(o, c) });
		[top, bottom] = [Math.max(o, c), Math.min(o, c)];
	};
	for (const p of prices) {
		while (p >= top + size) add(top, top + size);
		while (p <= bottom - size) add(bottom, bottom - size);
	}
	return bricks;
}

/** A line is added on a new extreme. Turning around takes a close beyond the last `count` lines. */
export function lineBreak(prices: number[], count: number): Bar[] {
	const lines: Bar[] = [];
	const add = (o: number, c: number) => lines.push({ o, c, h: Math.max(o, c), l: Math.min(o, c) });
	for (const p of prices.slice(1)) {
		const last = lines.at(-1);
		if (!last) {
			if (p !== prices[0]) add(prices[0], p);
			continue;
		}
		const recent = lines.slice(-count);
		const up = last.c > last.o;
		if (p > (up ? last.h : Math.max(...recent.map((k) => k.h)))) add(up ? last.c : last.h, p);
		else if (p < (up ? Math.min(...recent.map((k) => k.l)) : last.l)) add(up ? last.l : last.c, p);
	}
	return lines;
}

/** Turning points of a line that only changes direction after moving `size` against the last extreme. */
export function kagi(prices: number[], size: number): number[] {
	const points = [prices[0]];
	let [extreme, side] = [prices[0], 0];
	for (const p of prices) {
		if (side === 0) {
			if (Math.abs(p - extreme) >= size) [side, extreme] = [Math.sign(p - extreme), p];
		} else if ((p - extreme) * side > 0) extreme = p;
		else if ((extreme - p) * side >= size) {
			points.push(extreme);
			[side, extreme] = [-side, p];
		}
	}
	return [...points, extreme];
}

/** Columns of boxes: X while rising, O while falling. A new column takes `turn` boxes against the last one. */
export function pointAndFigure(prices: number[], box: number, turn = 3): { up: boolean; from: number; to: number }[] {
	const columns: { up: boolean; from: number; to: number }[] = [];
	const start = Math.floor(prices[0] / box);
	let [high, low, up] = [start, start, null as boolean | null];
	for (const p of prices) {
		const [f, c] = [Math.floor(p / box), Math.ceil(p / box)];
		if (up === null) {
			if (f >= start + turn) up = true;
			else if (c <= start - turn) up = false;
			else continue;
			[high, low] = [Math.max(f, start), Math.min(c, start)];
		} else if (up) {
			if (f > high) high = f;
			else if (c <= high - turn) {
				columns.push({ up, from: low, to: high });
				[up, high, low] = [false, high - 1, c];
			}
		} else if (c < low) low = c;
		else if (f >= low + turn) {
			columns.push({ up, from: low, to: high });
			[up, low, high] = [true, low + 1, f];
		}
	}
	return up === null ? columns : [...columns, { up, from: low, to: high }];
}

export function heikinAshi(candles: Bar[]): Bar[] {
	const out: Bar[] = [];
	for (const k of candles) {
		const last = out.at(-1);
		const c = (k.o + k.h + k.l + k.c) / 4;
		const o = last ? (last.o + last.c) / 2 : (k.o + k.c) / 2;
		out.push({ o, c, h: Math.max(k.h, o, c), l: Math.min(k.l, o, c) });
	}
	return out;
}

/** SVG of one candle, `half` a body wide on each side of `x`. */
export function candleShape(k: Candle, x: number, half: number, y: (v: number) => number): string {
	const [top, low] = [Math.max(k.o, k.c), Math.min(k.o, k.c)];
	return `<g class="${k.c >= k.o ? 'up' : 'down'}"><path d="M${x} ${y(k.h)}V${y(top)}M${x} ${y(low)}V${y(k.l)}"/><rect x="${x - half}" y="${y(top)}" width="${half * 2}" height="${Math.max(1, y(low) - y(top))}"/></g>`;
}

/** A zone left by a fast move, and the first later candle that comes back to it (-1 if none does). */
export interface LeftZone { from: number; low: number; high: number; up: boolean; back: number }

/** Three-candle gaps: the first and the third candle do not overlap. With `block`, the zone is the last opposite candle before the move. */
export function leftZones(bars: Bar[], block = false): LeftZone[] {
	const zones: LeftZone[] = [];
	for (let i = 1; i < bars.length - 1; i++) {
		const [a, b] = [bars[i - 1], bars[i + 1]];
		const up = b.l > a.h;
		if (!up && b.h >= a.l) continue;
		let zone = { from: i - 1, low: up ? a.h : b.h, high: up ? b.l : a.l, up, back: -1 };
		if (block) {
			const j = [1, 2, 3, 4, 5].map((n) => i - n).find((j) => j >= 0 && bars[j].c < bars[j].o === up);
			if (j === undefined || zones.some((z) => z.from === j)) continue;
			zone = { ...zone, from: j, low: bars[j].l, high: bars[j].h };
		}
		zone.back = bars.findIndex((k, j) => j > i + 1 && k.l <= zone.high && k.h >= zone.low);
		zones.push(zone);
	}
	return zones;
}
