import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 30,
			ticks: [0, 10, 20, 30],
			format: 'percent',
			bars: [
				{ value: 25, label: 'scalp', tone: 'down', step: 1 },
				{ value: 5, label: 'day', tone: 'neutral', step: 2 },
				{ value: 0.7, label: 'swing', tone: 'up', step: 3 },
				{ value: 0.1, label: 'position', tone: 'up', step: 3 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
