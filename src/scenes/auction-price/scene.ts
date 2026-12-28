import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			min: 0,
			max: 1000,
			ticks: [0, 300, 600, 900],
			bars: [
				{ value: 300, label: 'a', tone: 'neutral', step: 1 },
				{ value: 500, label: 'b', tone: 'neutral', step: 1 },
				{ value: 900, label: 'c', tone: 'up', step: 2, note: 'win' },
				{ value: 500, label: 'd', tone: 'neutral', step: 1 },
				{ value: 200, label: 'e', tone: 'neutral', step: 1 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
