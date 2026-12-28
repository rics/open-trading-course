import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			min: -1200,
			max: 1200,
			ticks: [-1000, -500, 0, 500, 1000],
			format: 'signed',
			bars: [
				{ value: -1000, label: 'm1', tone: 'down', step: 1 },
				{ value: 600, label: 'm2', tone: 'neutral', step: 2 },
				{ value: 900, label: 'm3', tone: 'up', step: 3 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
