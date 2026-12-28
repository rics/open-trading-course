import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			min: -70,
			max: 0,
			ticks: [0, -20, -40, -60],
			format: 'percent',
			bars: [
				{ value: -3, label: 'l1', tone: 'neutral', step: 1 },
				{ value: -15, label: 'l5', tone: 'down', step: 2 },
				{ value: -30, label: 'l10', tone: 'down', step: 3 },
				{ value: -60, label: 'l20', tone: 'down', step: 4 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }, { text: 's4' }],
		},
	},
];
