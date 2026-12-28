import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			min: -3.4,
			max: 3,
			ticks: [-2, 0, 2],
			format: 'signed',
			bars: [
				{ value: 0.4, label: 'a', tone: 'up', step: 1 },
				{ value: -1.8, label: 'b', tone: 'down', step: 2 },
				{ value: -2.6, label: 'c', tone: 'down', step: 2 },
				{ value: 0.9, label: 'd', tone: 'up', step: 3 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
