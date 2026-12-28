import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			min: 0,
			max: 112,
			ticks: [0, 50, 100],
			bars: [
				{ value: 95, tone: 'up', step: 1 },
				{ value: 70, tone: 'up', step: 1 },
				{ value: 100, tone: 'up', step: 1 },
				{ value: 72, tone: 'up', step: 1 },
				{ value: 78, tone: 'up', step: 1 },
				{ value: 58, tone: 'up', step: 1 },
				{ value: 46, tone: 'neutral', step: 2 },
				{ value: 42, tone: 'neutral', step: 2 },
				{ value: 48, tone: 'neutral', step: 2 },
				{ value: 60, tone: 'up', step: 3 },
				{ value: 66, tone: 'up', step: 3 },
				{ value: 72, tone: 'up', step: 3 },
				{ value: 70, tone: 'up', step: 3 },
				{ value: 64, tone: 'up', step: 3 },
				{ value: 48, tone: 'up', step: 3 },
				{ value: 34, tone: 'down', step: 4 },
				{ value: 22, tone: 'down', step: 4 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }, { text: 's4' }],
		},
	},
];
