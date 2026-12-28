import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 24,
			ticks: [0, 5, 10, 15, 20],
			format: 'percent',
			bars: [
				{ value: 20, label: 'b1', tone: 'down', step: 1 },
				{ value: 5, label: 'b2', tone: 'neutral', step: 2 },
				{ value: 1, label: 'b3', tone: 'up', step: 3 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
