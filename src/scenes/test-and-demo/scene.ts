import type { LineScene } from '../../lib/chart';

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			min: -14,
			max: 14,
			ticks: [-10, -5, 0, 5, 10],
			format: 'signedR',
			limit: { value: -10, label: 'lim' },
			lines: [
				{ points: [0, -1, 1, 0, -1, 1, 3, 2, 1, 3, 2, 1, 3, 2, 4, 3, 2, 4, 3, 2, 1, 3, 5, 4, 6, 5, 4, 6, 5, 7, 6, 5, 7, 6, 5, 7, 6, 8, 7, 6, 5], label: 'test', tone: 'up', step: 1, labelAt: 'above' },
				{ points: [0, -1.1, 0.7, -0.4, -1.5, 0.3, -0.8, -1.9, -3.0, -1.2, -2.3, -0.5, -1.6, -2.7, -0.9, -2.0, -3.1, -1.3, 0.5, -0.6, -1.7, -2.8, -1.0, -2.1, -0.3, -1.4, -2.5, -3.6, -4.7, -2.9, -4.0, -2.2, -3.3, -4.4, -2.6, -3.7, -1.9, -3.0, -1.2, -2.3, -3.4], label: 'demo', tone: 'entry', step: 2, labelAt: 'below' },
			],
			xLabel: 'x',
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
