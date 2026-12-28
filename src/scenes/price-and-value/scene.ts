import type { LineScene } from '../../lib/chart';

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			min: 20,
			max: 100,
			ticks: [20, 40, 60, 80],
			lines: [
				{ points: [40.0, 41.2, 42.4, 43.6, 44.8, 46.0, 47.2, 48.4, 49.6, 50.8, 52.0, 53.2, 54.4, 55.6, 56.8, 58.0, 59.2, 60.4, 61.599999999999994, 62.8, 64.0, 65.2, 66.4, 67.6, 68.8], label: 'v', tone: 'level', step: 1, labelAt: 'below' },
				{ points: [40, 43, 48, 55, 62, 66, 63, 58, 52, 47, 44, 46, 51, 56, 60, 65, 73, 82, 88, 85, 79, 72, 68, 67, 69], label: 'p', tone: 'entry', step: 2, labelAt: 'above' },
			],
			xLabel: 'x',
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
