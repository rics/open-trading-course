import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			min: -125,
			max: 60,
			ticks: [-100, -50, 0, 50],
			bars: [
				{ value: 40, label: 'a', tone: 'up', step: 1, note: 'na' },
				{ value: 20, label: 'b', tone: 'up', step: 1, note: 'nb' },
				{ value: -20, label: 'c', tone: 'down', step: 2, note: 'nc' },
				{ value: -60, label: 'd', tone: 'down', step: 2, note: 'nd' },
				{ value: -100, label: 'e', tone: 'down', step: 3, note: 'ne' },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
