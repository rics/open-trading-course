import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 550,
			ticks: [0, 100, 200, 300, 400, 500],
			bars: [
				{ value: 500, label: 'a', tone: 'neutral', step: 1 },
				{ value: 125, label: 'b', tone: 'neutral', step: 2 },
				{ value: 20, label: 'c', tone: 'neutral', step: 3 },
				{ value: 7, label: 'd', tone: 'neutral', step: 4 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }, { text: 's4' }],
		},
	},
];
