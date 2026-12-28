import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 8,
			ticks: [0, 2, 4, 6, 8],
			bars: [
				{ value: 6.4, label: 'a', tone: 'down', step: 1 },
				{ value: 2.6, label: 'b', tone: 'down', step: 2 },
				{ value: 1.3, label: 'c', tone: 'neutral', step: 3 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
