import type { LineScene } from '../../lib/chart';

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			min: 92,
			max: 120,
			ticks: [95, 100, 105, 110, 115],
			lines: [
				{ points: [100, 101, 103, 104, 107, 110, 112, 114, 113, 110, 106, 103, 100, 98, 97, 99, 101], label: 's', tone: 'level', step: 1, labelAt: 'below' },
				{ points: [100, 101.3, 103.8, 105.4, 109, 112.6, 114.8, 116.6, 114.4, 110, 105, 101.4, 98.2, 96.4, 96.2, 98.8, 101], label: 'p', tone: 'entry', step: 2, labelAt: 'above' },
			],
			xLabel: 'x',
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
