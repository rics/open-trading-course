import type { LineScene } from '../../lib/chart';

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			min: -4,
			max: 12,
			ticks: [-3, 0, 3, 6, 9],
			lines: [
				{ points: [0, 2, 4, 5, 7, 9, 10], label: 'demo', tone: 'up', step: 1, labelAt: 'above' },
				{ points: [0, 1, 3, 3, 5, 6, 7], label: 'small', tone: 'entry', step: 2, labelAt: 'above' },
				{ points: [0, 0, 1, -1, 0, -2, -3], label: 'full', tone: 'down', step: 3, labelAt: 'above' },
			],
			xLabel: 'x',
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
