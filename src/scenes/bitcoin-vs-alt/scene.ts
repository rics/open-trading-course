import type { LineScene } from '../../lib/chart';

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			max: 360,
			ticks: [0, 100, 200, 300],
			lines: [
				{ points: [100, 112, 128, 120, 140, 155, 170, 162, 150, 128, 118, 104, 96, 88, 92, 80, 74, 78], label: 'b', tone: 'level', step: 1, labelAt: 'above' },
				{ points: [100, 122, 165, 150, 210, 290, 345, 280, 215, 150, 112, 84, 66, 51, 55, 38, 29, 31], label: 'a', tone: 'entry', step: 2, labelAt: 'above' },
			],
			xLabel: 'x',
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
