import type { LineScene } from '../../lib/chart';

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			min: -7,
			max: 10,
			ticks: [-6, -3, 0, 3, 6, 9],
			lines: [
				{ points: [0, 2, 1, 3, 2, 4, 6, 5, 7, 6, 8], label: 'test', tone: 'up', step: 1, labelAt: 'above' },
				{ points: [0, 1, 2, 1, 3, 2, 1, -1, -2, -4, -6], label: 'real', tone: 'entry', step: 2, labelAt: 'above' },
				{ points: [0, -1.6, -2.2, -2.6, -2.9, -3.2, -3.5, -3.7, -3.9, -4, -4.2], label: 'floor', tone: 'down', step: 3, labelAt: 'above' },
			],
			xLabel: 'x',
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }, { text: 's4' }],
		},
	},
];
