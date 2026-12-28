import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 21,
			ticks: [0, 5, 10, 15, 20],
			format: 'percent',
			bars: [
				{ value: 17.9, label: 'market', tone: 'neutral', step: 1 },
				{ value: 16.4, label: 'average', tone: 'up', step: 2 },
				{ value: 11.4, label: 'most', tone: 'down', step: 3 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
