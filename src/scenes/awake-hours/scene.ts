import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 1.2,
			ticks: [0, 0.5, 1],
			bars: [
				{ value: 0, label: 'a', tone: 'neutral', step: 1 },
				{ value: 0.5, label: 'b', tone: 'down', step: 2 },
				{ value: 1, label: 'c', tone: 'down', step: 3 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
