import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 50,
			ticks: [0, 10, 20, 30, 40, 50],
			bars: [
				{ value: 14, label: 'a', tone: 'neutral', step: 1 },
				{ value: 38, label: 'b', tone: 'neutral', step: 2 },
				{ value: 46, label: 'c', tone: 'up', step: 3 },
				{ value: 17, label: 'd', tone: 'neutral', step: 4 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }, { text: 's4' }],
		},
	},
];
