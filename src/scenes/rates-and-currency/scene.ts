import type { LineScene } from '../../lib/chart';

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			max: 6,
			ticks: [0, 1, 2, 3, 4, 5],
			lines: [
				{ points: [2, 2, 2, 2, 2, 2, 2, 2.5, 2.5, 3, 3, 3.5, 3.5, 4, 4, 4, 4, 4, 4, 4], label: 'r', tone: 'level', step: 1, labelAt: 'below' },
				{ points: [1, 1.1, 1, 1.2, 1.6, 2.1, 2.7, 3.0, 3.5, 3.8, 4.4, 4.6, 5, 5.1, 4.8, 4.5, 4.6, 4.2, 4.3, 4.1], label: 'c', tone: 'entry', step: 2, labelAt: 'above' },
			],
			xLabel: 'x',
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
