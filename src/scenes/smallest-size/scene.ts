import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			min: 0,
			max: 70,
			ticks: [0, 20, 40, 60],
			bars: [
				{ value: 3, label: 'a', tone: 'up', step: 1, note: 'na' },
				{ value: 18, label: 'b', tone: 'up', step: 2, note: 'nb' },
				{ value: 60, label: 'c', tone: 'down', step: 3, note: 'nc' },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
