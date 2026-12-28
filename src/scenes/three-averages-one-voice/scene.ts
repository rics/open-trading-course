import { closes, sma, walk, type LineScene } from '../../lib/chart';

const prices = closes(walk(48, [[12, 52], [8, 50], [14, 58], [8, 55], [10, 60]], { seed: 6, wick: 0.4, noise: 0.5 }));

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			min: 46,
			max: 62,
			ticks: [46, 50, 54, 58, 62],
			lines: [
				{ points: prices.slice(12), label: 'price', tone: 'level', step: 1, labelAt: 'above' },
				{ points: sma(prices, 9).filter((v) => v !== null).slice(4), label: 'a', tone: 'entry', step: 2, labelAt: 'above' },
				{ points: sma(prices, 11).filter((v) => v !== null).slice(2), label: 'b', tone: 'up', step: 3, labelAt: 'below' },
				{ points: sma(prices, 13).filter((v) => v !== null), label: 'c', tone: 'down', step: 4, labelAt: 'below' },
			],
			xLabel: 'x',
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }, { text: 's4' }],
		},
	},
];
