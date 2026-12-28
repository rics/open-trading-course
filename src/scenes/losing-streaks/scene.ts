import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 110,
			ticks: [0, 25, 50, 75, 100],
			format: 'percent',
			bars: [
				{ value: 97.6, label: 'k5', tone: 'down', step: 1 },
				{ value: 68.9, label: 'k7', tone: 'down', step: 2 },
				{ value: 32.4, label: 'k9', tone: 'down', step: 2 },
				{ value: 12.6, label: 'k11', tone: 'down', step: 3 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
