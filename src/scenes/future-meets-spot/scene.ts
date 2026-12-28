import type { LineScene } from '../../lib/chart';

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			min: 97,
			max: 108,
			ticks: [98, 100, 102, 104, 106],
			lines: [
				{ points: [100, 101.6, 100.5, 99.8, 101.6, 103.2, 105, 104.2, 103.4, 102.6, 102, 102.5, 101.5], label: 's', tone: 'level', step: 1, labelAt: 'below' },
				{ points: [104, 105.2, 103.6, 102.4, 103.8, 105, 106.4, 105.2, 104.1, 103, 102.2, 102.6, 101.5], label: 'f', tone: 'entry', step: 2, labelAt: 'above' },
			],
			xLabel: 'x',
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
