import type { LineScene } from '../../lib/chart';

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			max: 140,
			ticks: [0, 40, 80, 120],
			lines: [
				{ points: [100, 103, 106, 109, 112, 115, 118, 121, 124], label: 'ad', tone: 'up', step: 1, labelAt: 'above' },
				{ points: [100, 103, 106, 109, 112, 115, 118, 121, 124, 127, 130, 18], label: 'whole', tone: 'down', step: 2, labelAt: 'above' },
			],
			xLabel: 'x',
			steps: [{ text: 's1' }, { text: 's2' }],
		},
	},
];
