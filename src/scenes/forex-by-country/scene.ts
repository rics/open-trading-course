import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 60,
			ticks: [0, 20, 40, 60],
			bars: [
				{ value: 50, label: 'us', tone: 'neutral', step: 1 },
				{ value: 30, label: 'eu', tone: 'neutral', step: 2 },
				{ value: 25, label: 'jp', tone: 'neutral', step: 3 },
				{ value: 0, label: 'br', tone: 'down', step: 4 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }, { text: 's4' }],
		},
	},
];
