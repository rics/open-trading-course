import type { LineScene } from '../../lib/chart';

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			min: 80,
			max: 140,
			ticks: [80, 90, 100, 110, 120, 130],
			limit: { value: 125, label: 'peak' },
			lines: [
				{ points: [100, 106, 103, 110, 118, 125, 119, 112, 104, 100, 96, 101, 108, 105, 114, 121, 126, 130], label: 'acc', tone: 'entry', step: 1, labelAt: 'above' },
			],
			xLabel: 'x',
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
