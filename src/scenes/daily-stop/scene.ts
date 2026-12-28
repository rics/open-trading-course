import type { LineScene } from '../../lib/chart';

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			min: -10,
			max: 2,
			ticks: [-9, -6, -3, 0],
			format: 'signedR',
			limit: { value: -3, label: 'lim' },
			lines: [
				{ points: [0, -1, 0.5, -0.5, -1.5, -2.5, -3], label: 'with', tone: 'up', step: 1, labelAt: 'below' },
				{ points: [0, -1, 0.5, -0.5, -1.5, -2.5, -3, -5, -4, -6, -9], label: 'without', tone: 'down', step: 2, labelAt: 'below' },
			],
			xLabel: 'x',
			steps: [{ text: 's1' }, { text: 's2' }],
		},
	},
];
