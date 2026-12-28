import type { LineScene } from '../../lib/chart';

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			min: -1,
			max: 1.4,
			ticks: [-0.5, 0, 0.5, 1],
			lines: [
				{ points: [0, 0.2, 0.4, 0.3, 0.5, 0.7, 0.6, 0.8, 0.9, 0.8, 1.0, 1.1], label: 'd', tone: 'level', step: 1, labelAt: 'above' },
				{ points: [0, 0.25, 0.5, 0.35, 0.6, 0.8, 0.3, -0.1, -0.4, -0.3, -0.6, -0.5], label: 'w', tone: 'entry', step: 2, labelAt: 'below' },
			],
			xLabel: 'x',
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
