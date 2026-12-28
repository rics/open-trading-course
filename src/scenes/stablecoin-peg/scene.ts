import type { LineScene } from '../../lib/chart';

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			max: 110,
			ticks: [0, 25, 50, 75, 100],
			lines: [
				{ points: [100, 100, 100, 100, 99.8, 97, 88, 94, 97, 99.4, 100, 100, 100, 100], label: 'a', tone: 'entry', step: 1, labelAt: 'above' },
				{ points: [100, 100, 99.6, 98.5, 92, 70, 45, 28, 15, 8, 4, 2, 1, 1], label: 'b', tone: 'down', step: 2, labelAt: 'above' },
			],
			xLabel: 'x',
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
