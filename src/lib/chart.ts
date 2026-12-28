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
	/** Each step reveals candles up to `until` (index, inclusive) and shows its caption. */
	steps: { until: number; text: string }[];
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
