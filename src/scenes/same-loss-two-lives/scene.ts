import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 100,
			ticks: [0, 25, 50, 75, 100],
			format: 'percent',
			bars: [
				{ value: 5, label: 'p1', tone: 'neutral', step: 1 },
				{ value: 80, label: 'p2', tone: 'down', step: 2 },
			],
			steps: [{ text: 's1' }, { text: 's2' }],
		},
	},
];
