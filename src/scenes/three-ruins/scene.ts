import type { LineScene } from '../../lib/chart';

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			min: -14,
			max: 115,
			ticks: [0, 25, 50, 75, 100],
			format: 'percent',
			lines: [
				{ points: [100, 99, 101, 100, 102, 101, 100, 102, 101, 103, 102], label: 'rule', tone: 'up', step: 1, labelAt: 'above' },
				{ points: [100, 99, 101, 100, 102, 97, 90, 82, 72, 60, 52], label: 'nostop', tone: 'down', step: 2, labelAt: 'below' },
				{ points: [100, 99, 101, 100, 102, 100, 90, 60, 0], label: 'double', tone: 'level', step: 3, labelAt: 'below' },
			],
			xLabel: 'x',
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
