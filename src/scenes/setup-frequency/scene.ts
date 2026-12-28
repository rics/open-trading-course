import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			min: 0,
			max: 125,
			ticks: [0, 40, 80, 120],
			bars: [
				{ value: 3, label: 'a', tone: 'neutral', step: 1, note: 'na' },
				{ value: 18, label: 'b', tone: 'up', step: 2, note: 'nb' },
				{ value: 110, label: 'c', tone: 'down', step: 3, note: 'nc' },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
