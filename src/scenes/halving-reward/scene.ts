import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 56,
			ticks: [0, 10, 20, 30, 40, 50],
			bars: [
				{ value: 50, label: 'a', tone: 'neutral', step: 1 },
				{ value: 25, label: 'b', tone: 'neutral', step: 1 },
				{ value: 12.5, label: 'c', tone: 'neutral', step: 1 },
				{ value: 6.3, label: 'd', tone: 'neutral', step: 1 },
				{ value: 3.1, label: 'e', tone: 'down', step: 2 },
			],
			steps: [{ text: 's1' }, { text: 's2' }],
		},
	},
];
