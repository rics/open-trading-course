import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			min: -180,
			max: 180,
			ticks: [-150, 0, 150],
			bars: [
				{ value: 140, label: 'a', tone: 'up', step: 1, note: 'na' },
				{ value: -140, label: 'b', tone: 'down', step: 1, note: 'nb' },
				{ value: -30, label: 'c', tone: 'down', step: 2, note: 'nc' },
				{ value: -30, label: 'd', tone: 'down', step: 3, note: 'nd' },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
