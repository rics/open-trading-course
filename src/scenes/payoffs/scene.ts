import type { LineScene } from '../../lib/chart';

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			min: -26,
			max: 26,
			ticks: [-20, -10, 0, 10, 20],
			format: 'signed',
			lines: [
				{ points: [-20, -18, -16, -14, -12, -10, -8, -6, -4, -2, 0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20], label: 'fut', tone: 'entry', step: 1, labelAt: 'above' },
				{ points: [-4, -4, -4, -4, -4, -4, -4, -4, -4, -4, -4, -2, 0, 2, 4, 6, 8, 10, 12, 14, 16], label: 'call', tone: 'up', step: 2, labelAt: 'below' },
				{ points: [4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 2, 0, -2, -4, -6, -8, -10, -12, -14, -16], label: 'sold', tone: 'down', step: 3, labelAt: 'below' },
			],
			xLabel: 'x',
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
