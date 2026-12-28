import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 220,
			ticks: [0, 50, 100, 150, 200],
			bars: [
				{ value: 0.5, label: 'scalp', tone: 'neutral', step: 1 },
				{ value: 2.5, label: 'day', tone: 'neutral', step: 1 },
				{ value: 20, label: 'swing', tone: 'neutral', step: 2 },
				{ value: 200, label: 'position', tone: 'neutral', step: 3 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
