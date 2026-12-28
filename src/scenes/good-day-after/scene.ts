import type { LineScene } from '../../lib/chart';

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			min: -3,
			max: 8,
			ticks: [-2, 0, 2, 4, 6],
			lines: [
				{ points: [0, 1, 3, 6, 6, 6.4, 6.2, 6.8], label: 'calm', tone: 'up', step: 1, labelAt: 'above' },
				{ points: [0, 1, 3, 6, 4, 1, 2, -2], label: 'high', tone: 'down', step: 2, labelAt: 'above' },
			],
			xLabel: 'x',
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
