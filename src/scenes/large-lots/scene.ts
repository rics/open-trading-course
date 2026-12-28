import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 450,
			ticks: [0, 150, 300, 450],
			bars: [
				{ value: 1, label: 'c1', tone: 'neutral', step: 1 },
				{ value: 400, label: 'o1', tone: 'up', step: 1 },
				{ value: 80, label: 'c2', tone: 'neutral', step: 2 },
				{ value: 400, label: 'o2', tone: 'up', step: 2 },
			],
			steps: [{ text: 's1' }, { text: 's2' }],
		},
	},
];
