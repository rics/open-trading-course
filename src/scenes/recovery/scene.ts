import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 250,
			ticks: [0, 50, 100, 150, 200],
			format: 'percent',
			bars: [
				{ value: 11, label: 'd10', tone: 'neutral', step: 1 },
				{ value: 25, label: 'd20', tone: 'neutral', step: 1 },
				{ value: 43, label: 'd30', tone: 'down', step: 2 },
				{ value: 100, label: 'd50', tone: 'down', step: 2 },
				{ value: 233, label: 'd70', tone: 'down', step: 3 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
