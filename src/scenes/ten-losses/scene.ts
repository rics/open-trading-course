import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 100,
			ticks: [0, 25, 50, 75, 100],
			format: 'percent',
			bars: [
				{ value: 90, label: 'l1', tone: 'up', step: 1 },
				{ value: 82, label: 'l2', tone: 'up', step: 2 },
				{ value: 60, label: 'l5', tone: 'down', step: 3 },
				{ value: 35, label: 'l10', tone: 'down', step: 4 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }, { text: 's4' }],
		},
	},
];
