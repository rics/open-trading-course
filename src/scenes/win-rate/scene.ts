import { cumulative, type LineScene } from '../../lib/chart';

/** Each pattern of ten repeats four times. */
const often = [1, 1, 1, 1, 1, 1, -10, 1, 1, 1];
const seldom = [-1, 2, -1, -1, 2, -1, 2, -1, -1, 2];
const repeat = (r: number[]) => cumulative([...r, ...r, ...r, ...r]);

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			min: -10,
			max: 12,
			ticks: [-10, -5, 0, 5, 10],
			format: 'signedR',
			xLabel: 'x',
			lines: [
				{ points: repeat(often), label: 'often', tone: 'down', step: 1, labelAt: 'below' },
				{ points: repeat(seldom), label: 'seldom', tone: 'up', step: 2 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
