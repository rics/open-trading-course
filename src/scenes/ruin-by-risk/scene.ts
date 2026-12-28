import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 100,
			ticks: [0, 25, 50, 75, 100],
			format: 'percent',
			bars: [
				{ value: 0, label: 'a', tone: 'up', step: 1 },
				{ value: 0.1, label: 'b', tone: 'up', step: 1 },
				{ value: 11, label: 'c', tone: 'neutral', step: 2 },
				{ value: 44, label: 'd', tone: 'down', step: 3 },
				{ value: 82, label: 'e', tone: 'down', step: 3 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
