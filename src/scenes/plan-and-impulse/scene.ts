import type { LineScene } from '../../lib/chart';

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			min: -13,
			max: 10,
			ticks: [-10, -5, 0, 5],
			format: 'signedR',
			lines: [
				{ points: [0, -1, 1, 0, -1, 1, 3, 2, 1, 3, 2, 1, 3, 2, 4, 3, 2, 4, 3, 2, 1, 3, 5, 4, 6, 5, 4, 6, 5, 7, 6], label: 'plan', tone: 'up', step: 1, labelAt: 'above' },
				{ points: [0, -1, 1, 0, -1, -0.4, 1.6, -0.8, -1.8, -1.1, -2.1, -3.1, -1.1, -2.1, -1.6, -2.6, -3.6, -1.6, -4.2, -5.2, -6.2, -5.6, -3.6, -4.6, -2.6, -4.8, -5.8, -5.0, -6.0, -4.0, -5.0], label: 'imp', tone: 'down', step: 2, labelAt: 'below' },
			],
			xLabel: 'x',
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
