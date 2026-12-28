import type { LineScene } from '../../lib/chart';

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			max: 24,
			ticks: [0, 5, 10, 15, 20],
			lines: [
				{ points: [0.0, 2.6, 5.3, 7.9, 10.5, 11.8, 13.1, 14.5, 15.8, 16.4, 17.1, 17.7, 18.4, 18.7, 19.0, 19.4, 19.7, 19.9, 20.0, 20.2, 20.3, 20.4, 20.5, 20.6, 20.7, 20.7, 20.8, 20.8, 20.8, 20.9, 20.9, 20.9], label: 'b', tone: 'entry', step: 1, labelAt: 'below' },
				{ points: [21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21], label: 'cap', tone: 'level', step: 2, labelAt: 'above' },
			],
			xLabel: 'x',
			steps: [{ text: 's1' }, { text: 's2' }],
		},
	},
];
