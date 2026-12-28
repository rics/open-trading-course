/**
 * Chart model. A scene says WHAT to draw in market terms (candle number and price).
 * `ChartSvg.astro` turns it into an SVG, and `player.ts` animates it.
 * Text never lives here: scenes hold keys, and each language has its own JSON.
 */
export interface Candle { o: number; h: number; l: number; c: number }

interface Timed {
	/** First step (from 1) in which the mark is visible. Default 1. */
	step?: number;
	/** Step from which the mark is hidden again. */
	hide?: number;
}
export type Mark = Timed &
	(
		| { type: 'zone'; low: number; high: number; from?: number; to?: number; label?: string; labelAt?: 'above' | 'below' }
		| { type: 'line'; tone: 'entry' | 'stop' | 'target' | 'level'; price: number; from?: number; to?: number; label?: string; labelAt?: 'above' | 'below' }
		| { type: 'note'; at: number; price: number; label: string; place: 'above' | 'below' }
		| { type: 'ring'; at: number; price: number }
		/** Sloped line between two points, such as a trend line. `extend` carries it to the right edge. */
		| { type: 'trend'; tone: 'entry' | 'stop' | 'target' | 'level'; from: [at: number, price: number]; to: [at: number, price: number]; extend?: boolean; label?: string; labelAt?: 'above' | 'below' }
		| { type: 'box'; tone: 'risk' | 'reward'; from: number; to: number; p1: number; p2: number; label?: string }
	);

export interface CandleScene {
	kind: 'candles';
	candles: Candle[];
	/** Visible price range. */
	range: [number, number];
	/** Price labels on the axis. */
	ticks: number[];
	marks: Mark[];
	/** Lines drawn over the candles, such as moving averages. One value per candle; null leaves a hole. */
	overlays?: { values: (number | null)[]; label: string; tone: Tone; step?: number; hide?: number }[];
	/** Smaller chart below the price: volume (bars) or an oscillator (lines). */
	panel?: Panel;
	/** Each step reveals candles up to `until` (index, inclusive) and shows its caption. */
	steps: { until: number; text: string }[];
}
export type Tone = 'up' | 'down' | 'entry' | 'level';
export interface Panel {
	min?: number;
	max: number;
	label: string;
	step?: number;
	/** One value per candle. Bars take the colour of their candle, or of their sign when `min` is negative. */
	bars?: (number | null)[];
	lines?: { values: (number | null)[]; tone: Tone }[];
	/** Horizontal references, such as 30 and 70 in the RSI. */
	levels?: number[];
}
/** How axis and value numbers are written. */
export type NumberStyle = 'plain' | 'percent' | 'signed' | 'signedR';
interface Axis {
	/** Default 0. Use a negative value to show losses below the zero line. */
	min?: number;
	max: number;
	ticks: number[];
	format?: NumberStyle;
	/** Horizontal reference line with a label. */
	limit?: { value: number; label: string };
}
export interface BarScene extends Axis {
	kind: 'bars';
	/** `label` and `note` are text keys. Leave them out when there are many bars. */
	bars: { value: number; label?: string; note?: string; tone: 'up' | 'down' | 'neutral'; step: number }[];
	steps: { text: string }[];
}
export interface LineScene extends Axis {
	kind: 'lines';
	/** Each line is drawn from left to right when its step arrives. */
	lines: { points: number[]; label: string; tone: 'up' | 'down' | 'entry' | 'level'; step: number; labelAt?: 'above' | 'below' }[];
	/** Text key for what the horizontal axis counts. */
	xLabel: string;
	steps: { text: string }[];
}
export interface BookScene {
	kind: 'book';
	/** Best ask last, best bid first: the list reads like the screen, from the highest price down. */
	asks: number[];
	bids: number[];
	/** Decimal places of the prices. */
	digits: number;
	/** Widest quantity, used to scale the bars. */
	max: number;
	/** Quantities at each step, in the order of `asks` and `bids`. `hit` marks the prices that trade. */
	steps: { text: string; asks: number[]; bids: number[]; hit?: number[]; note?: string }[];
}
export type Scene = CandleScene | BarScene | LineScene | BookScene;

export function formatNumber(v: number, lang: string, style: NumberStyle = 'plain'): string {
	const sign = style.startsWith('signed') && v > 0 ? '+' : '';
	const n = v.toLocaleString(lang, { maximumFractionDigits: 1 }).replace('-', '\u2212');
	return `${sign}${n}${style === 'percent' ? '%' : style === 'signedR' ? 'R' : ''}`;
}

/** Running total of a list of results, starting at `start`. */
export function cumulative(results: number[], start = 0): number[] {
	const out = [start];
	for (const r of results) out.push(Math.round((out.at(-1)! + r) * 100) / 100);
	return out;
}
export type Strings = Record<string, string>;

/** Builds candles from closes: `[close, upper wick, lower wick]`. Each open is the previous close. */
export function series(start: number, rows: [close: number, up?: number, down?: number][]): Candle[] {
	let o = start;
	return rows.map(([c, up = 0.25, down = 0.25]) => {
		const candle = { o, c, h: Math.max(o, c) + up, l: Math.min(o, c) - down };
		o = c;
		return candle;
	});
}

/** Repeatable pseudo-random numbers from 0 to 1, so a chart is the same in every build. */
function random(seed: number) {
	let s = seed * 7919 + 17;
	return () => (s = (s * 16807) % 2147483647) / 2147483647;
}
/**
 * Candles that travel through turning points: walk(100, [[8, 110], [5, 106]]) rises to 110 in 8 candles
 * and pulls back to 106 in 5. The last candle of each leg closes at its target and holds the extreme of the leg.
 */
export function walk(start: number, legs: [count: number, to: number][], { seed = 1, wick = 0.4, noise = 0.5 } = {}): Candle[] {
	const next = random(seed);
	/** Currency prices need five decimals; a tiny wick gives them away. */
	const unit = wick < 0.01 ? 1e5 : 100;
	const round = (v: number) => Math.round(v * unit) / unit;
	const out: Candle[] = [];
	let from = start;
	for (const [count, to] of legs) {
		const [low, high] = [Math.min(from, to), Math.max(from, to)];
		const pace = Math.max(Math.abs(to - from) / count, wick / 2);
		let o = from;
		for (let i = 1; i <= count; i++) {
			const straight = from + ((to - from) * i) / count;
			const c = i === count ? to : Math.min(high - pace * 0.15, Math.max(low + pace * 0.15, straight + (next() - 0.5) * 2 * noise * pace * 2));
			const [up, down] = i === count ? [wick, wick] : [wick * (0.2 + 0.7 * next()), wick * (0.2 + 0.7 * next())];
			const limit = i === count ? wick : wick * 0.8;
			out.push({ o: round(o), c: round(c), h: round(Math.max(o, c, Math.min(high + limit, Math.max(o, c) + up))), l: round(Math.min(o, c, Math.max(low - limit, Math.min(o, c) - down))) });
			o = c;
		}
		from = to;
	}
	return out;
}
/** Joins every `n` candles into one, as when changing to a larger timeframe. */
export function aggregate(candles: Candle[], n: number): Candle[] {
	const out: Candle[] = [];
	for (let i = 0; i < candles.length; i += n) {
		const g = candles.slice(i, i + n);
		out.push({ o: g[0].o, c: g.at(-1)!.c, h: Math.max(...g.map((k) => k.h)), l: Math.min(...g.map((k) => k.l)) });
	}
	return out;
}
export const closes = (candles: Candle[]) => candles.map((k) => k.c);
/** Simple moving average. The first `n - 1` values do not exist. */
export const sma = (values: number[], n: number): (number | null)[] =>
	values.map((_, i) => (i < n - 1 ? null : values.slice(i - n + 1, i + 1).reduce((a, b) => a + b, 0) / n));
/** Exponential moving average, started with the simple average of the first `n` values. */
export function ema(values: number[], n: number): (number | null)[] {
	const k = 2 / (n + 1);
	let last = values.slice(0, n).reduce((a, b) => a + b, 0) / n;
	return values.map((v, i) => (i < n - 1 ? null : i === n - 1 ? last : (last = v * k + last * (1 - k))));
}

export interface Layout {
	w: number;
	h: number;
	left: number;
	right: number;
	top: number;
	bottom: number;
}
/** Two drawings per chart: wide screens and phones. CSS shows the one that fits. */
export const LAYOUTS: Record<'wide' | 'narrow', Layout> = {
	wide: { w: 760, h: 430, left: 10, right: 52, top: 22, bottom: 18 },
	narrow: { w: 360, h: 400, left: 4, right: 38, top: 22, bottom: 14 },
};

export function scales(range: [number, number], count: number, l: Layout) {
	const slot = (l.w - l.left - l.right) / count;
	const plotH = l.h - l.top - l.bottom;
	const r = (n: number) => Math.round(n * 10) / 10;
	return {
		slot,
		x: (i: number) => r(l.left + (i + 0.5) * slot),
		y: (p: number) => r(l.top + ((range[1] - p) / (range[1] - range[0])) * plotH),
	};
}
/** Average true range: simple average of the last `n` ranges, counting the gap from the previous close. */
export function atr(candles: Candle[], n: number): (number | null)[] {
	return sma(candles.map((k, i) => Math.max(k.h, candles[i - 1]?.c ?? k.h) - Math.min(k.l, candles[i - 1]?.c ?? k.l)), n);
}
