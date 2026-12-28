import type { LineScene } from '../../lib/chart';

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			max: 76,
			ticks: [0, 20, 40, 60],
			lines: [
				{ points: [0, 4, 7, 11, 14, 19, 22, 27, 31, 35, 38, 43, 47, 52, 55, 60, 64, 69], label: 't', tone: 'level', step: 1, labelAt: 'above' },
				{ points: [0, 4, 7, 11, 14, 19, 22, 27, 31, 35, 38, 43, 44, 42, 43, 38, 36, 31], label: 'r', tone: 'down', step: 2, labelAt: 'below' },
			],
			xLabel: 'x',
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
