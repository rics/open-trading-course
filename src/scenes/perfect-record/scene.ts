import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			min: 0,
			max: 1150,
			ticks: [0, 250, 500, 750, 1000],
			bars: [
				{ value: 1024, tone: 'neutral', step: 1 },
				{ value: 512, tone: 'neutral', step: 2 },
				{ value: 256, tone: 'neutral', step: 2 },
				{ value: 128, tone: 'neutral', step: 2 },
				{ value: 64, tone: 'neutral', step: 2 },
				{ value: 32, tone: 'neutral', step: 2 },
				{ value: 16, tone: 'neutral', step: 2 },
				{ value: 8, tone: 'up', step: 3 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
