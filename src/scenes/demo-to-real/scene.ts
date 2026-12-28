import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			min: 0,
			max: 0.6,
			ticks: [0, 0.2, 0.4],
			format: 'percent',
			bars: [
				{ value: 0, label: 'a', tone: 'neutral', step: 1, note: 'na' },
				{ value: 0.1, label: 'b', tone: 'up', step: 2, note: 'nb' },
				{ value: 0.2, label: 'c', tone: 'up', step: 3, note: 'nc' },
				{ value: 0.5, label: 'd', tone: 'up', step: 4, note: 'nd' },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }, { text: 's4' }],
		},
	},
];
