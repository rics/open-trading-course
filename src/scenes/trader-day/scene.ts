import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 120,
			ticks: [0, 30, 60, 90, 120],
			bars: [
				{ value: 20, label: 'b1', tone: 'neutral', step: 1 },
				{ value: 100, label: 'b2', tone: 'neutral', step: 2 },
				{ value: 10, label: 'b3', tone: 'up', step: 3 },
				{ value: 15, label: 'b4', tone: 'neutral', step: 4 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }, { text: 's4' }],
		},
	},
];
