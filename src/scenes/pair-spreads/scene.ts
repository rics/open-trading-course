import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 30,
			ticks: [0, 10, 20, 30],
			bars: [
				{ value: 0.8, label: 'a', tone: 'neutral', step: 1 },
				{ value: 2.2, label: 'b', tone: 'neutral', step: 2 },
				{ value: 28, label: 'c', tone: 'down', step: 3 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
