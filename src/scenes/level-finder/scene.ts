import { series, type CandleScene } from '../../lib/chart';

export const BAND = 1.2;
/** Lows where price turned, used to count how many the reader's band catches. */
export const LOWS = [47.1, 46.9, 47.4, 49.8];
export const scene: CandleScene = {
	kind: 'candles',
	candles: series(54, [
		[53.2], [52.1], [52.6], [50.9], [49.4], [48.3], [47.9, 0.3, 0.8], [49.2], [50.6], [50.1], [51.8], [52.9, 0.5],
		[51.7], [50.3], [50.8], [49.1], [47.8], [48.2, 0.3, 0.9], [49.6], [51.2], [51.0], [52.4], [53.6, 0.4], [52.8],
		[51.1], [50.2], [50.9, 0.3, 0.4], [52.0], [51.3], [49.7], [48.4], [48.6, 0.4, 1.0], [50.2], [51.6], [52.7],
	]),
	range: [45, 56],
	ticks: [46, 48, 50, 52, 54],
	marks: [],
	steps: [{ until: 34, text: '' }],
};
