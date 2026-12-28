import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			min: -1.1,
			max: 0.6,
			ticks: [-1, -0.5, 0, 0.5],
			bars: [
				{ value: 0.3, label: 'a', tone: 'up', step: 1 },
				{ value: 0.1, label: 'b', tone: 'up', step: 2 },
				{ value: -0.4, label: 'c', tone: 'down', step: 3 },
				{ value: -0.9, label: 'd', tone: 'down', step: 3 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
