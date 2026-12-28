import type { LineScene } from '../../lib/chart';

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			min: -11,
			max: 1,
			ticks: [-10, -8, -6, -4, -2, 0],
			lines: [
				{ points: [0, -1, -2, -2, -2, -2, -2], label: 'stop', tone: 'entry', step: 1, labelAt: 'above' },
				{ points: [0, -1, -2, -4, -3, -7, -10], label: 'go', tone: 'down', step: 2, labelAt: 'above' },
			],
			xLabel: 'x',
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
