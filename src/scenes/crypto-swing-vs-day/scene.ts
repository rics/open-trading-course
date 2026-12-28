import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 56,
			ticks: [0, 10, 20, 30, 40, 50],
			bars: [
				{ value: 48, label: 'a', tone: 'down', step: 1 },
				{ value: 0.6, label: 'b', tone: 'up', step: 2 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
