import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			min: -30,
			max: 30,
			ticks: [-30, -15, 0, 15, 30],
			format: 'signed',
			bars: [
				{ value: 23.4, label: 'a', tone: 'up', step: 1 },
				{ value: -25.5, label: 'b', tone: 'down', step: 2 },
			],
			steps: [{ text: 's1' }, { text: 's2' }],
		},
	},
];
