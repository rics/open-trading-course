import type { LineScene } from '../../lib/chart';

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			max: 11,
			ticks: [0, 5, 10],
			lines: [
				{ points: [1, 1, 2, 2, 3, 5, 7, 9, 10], label: 'heat', tone: 'down', step: 1, labelAt: 'above' },
				{ points: [9, 9, 9, 8, 7, 5, 3, 1.5, 1], label: 'mind', tone: 'entry', step: 1, labelAt: 'above' },
			],
			xLabel: 'x',
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }, { text: 's4' }],
		},
	},
];
