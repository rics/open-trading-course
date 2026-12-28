import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 5,
			ticks: [0, 1, 2, 3, 4, 5],
			bars: [
				{ value: 1, label: 'a', tone: 'neutral', step: 1 },
				{ value: 4, label: 'b', tone: 'down', step: 2 },
			],
			steps: [{ text: 's1' }, { text: 's2' }],
		},
	},
];
