import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 1200,
			ticks: [0, 400, 800, 1200],
			bars: [
				{ value: 1000, label: 'a', tone: 'up', step: 1 },
				{ value: 825, label: 'b', tone: 'neutral', step: 2 },
				{ value: 1000, label: 'c', tone: 'up', step: 3 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
