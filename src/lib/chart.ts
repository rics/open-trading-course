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
export interface BarScene {
	kind: 'bars';
	max: number;
	ticks: number[];
	limit: { value: number; label: string };
	bars: { value: number; label: string; note: string; tone: 'up' | 'down'; step: number }[];
	steps: { text: string }[];
}
export type Scene = CandleScene | BarScene;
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
