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
				{ value: 89.2, label: 'usd', tone: 'up', step: 1 },
				{ value: 28.9, label: 'eur', tone: 'neutral', step: 2 },
				{ value: 16.8, label: 'jpy', tone: 'neutral', step: 2 },
				{ value: 10.2, label: 'gbp', tone: 'neutral', step: 2 },
				{ value: 0.9, label: 'brl', tone: 'down', step: 3 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
