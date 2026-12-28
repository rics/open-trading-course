import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			min: 0,
			max: 115,
			ticks: [0, 50, 100],
			bars: [
				{ value: 100, tone: 'up', step: 1 },
				{ value: 88, tone: 'up', step: 1 },
				{ value: 72, tone: 'up', step: 1 },
				{ value: 60, tone: 'neutral', step: 2 },
				{ value: 48, tone: 'neutral', step: 2 },
				{ value: 42, tone: 'neutral', step: 2 },
				{ value: 38, tone: 'neutral', step: 2 },
				{ value: 40, tone: 'neutral', step: 2 },
				{ value: 46, tone: 'neutral', step: 2 },
				{ value: 54, tone: 'neutral', step: 2 },
				{ value: 60, tone: 'neutral', step: 2 },
				{ value: 58, tone: 'neutral', step: 2 },
				{ value: 55, tone: 'neutral', step: 2 },
				{ value: 62, tone: 'up', step: 3 },
				{ value: 74, tone: 'up', step: 3 },
				{ value: 92, tone: 'up', step: 3 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
