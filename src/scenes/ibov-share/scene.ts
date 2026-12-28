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
				{ value: 85, label: 'a', tone: 'up', step: 1 },
				{ value: 15, label: 'b', tone: 'neutral', step: 2 },
			],
			steps: [{ text: 's1' }, { text: 's2' }],
		},
	},
];
