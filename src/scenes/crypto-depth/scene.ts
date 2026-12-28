import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 36,
			ticks: [0, 10, 20, 30],
			bars: [
				{ value: 30, label: 'a', tone: 'up', step: 1 },
				{ value: 18, label: 'b', tone: 'up', step: 1 },
				{ value: 12, label: 'c', tone: 'neutral', step: 2 },
				{ value: 0.1, label: 'd', tone: 'down', step: 3 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
