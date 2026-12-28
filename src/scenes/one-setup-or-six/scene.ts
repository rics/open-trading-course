import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 68,
			ticks: [0, 20, 40, 60],
			bars: [
				{ value: 60, label: 'one', tone: 'up', step: 1 },
				{ value: 10, label: 'a', tone: 'neutral', step: 2 },
				{ value: 10, label: 'b', tone: 'neutral', step: 2 },
				{ value: 10, label: 'c', tone: 'neutral', step: 2 },
				{ value: 10, label: 'd', tone: 'neutral', step: 2 },
				{ value: 10, label: 'e', tone: 'neutral', step: 2 },
				{ value: 10, label: 'f', tone: 'neutral', step: 2 },
			],
			steps: [{ text: 's1' }, { text: 's2' }],
		},
	},
];
