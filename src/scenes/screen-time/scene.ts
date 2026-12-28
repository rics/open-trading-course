import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 200,
			ticks: [0, 60, 120, 180],
			bars: [
				{ value: 180, label: 'scalp', tone: 'down', step: 1 },
				{ value: 120, label: 'day', tone: 'neutral', step: 2 },
				{ value: 25, label: 'swing', tone: 'up', step: 3 },
				{ value: 10, label: 'position', tone: 'up', step: 4 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }, { text: 's4' }],
		},
	},
];
