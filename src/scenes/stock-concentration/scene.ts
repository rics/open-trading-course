import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 12,
			ticks: [0, 4, 8, 12],
			format: 'percent',
			bars: [
				{ value: 10, label: 'a', tone: 'down', step: 1 },
				{ value: 5, label: 'b', tone: 'down', step: 2 },
				{ value: 2, label: 'c', tone: 'neutral', step: 3 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
