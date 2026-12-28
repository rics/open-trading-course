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
				{ value: 97, label: 'b1', tone: 'down', step: 1 },
				{ value: 3, label: 'b2', tone: 'neutral', step: 2 },
				{ value: 0.4, label: 'b3', tone: 'up', step: 3 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
