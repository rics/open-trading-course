import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 70,
			ticks: [0, 20, 40, 60],
			bars: [
				{ value: 30, label: 'd1', tone: 'neutral', step: 1 },
				{ value: 30, label: 'd2', tone: 'neutral', step: 1 },
				{ value: 30, label: 'd3', tone: 'up', step: 2 },
				{ value: 30, label: 'd4', tone: 'up', step: 2 },
				{ value: 0, label: 'd5', tone: 'neutral', step: 3 },
				{ value: 60, label: 'd6', tone: 'neutral', step: 4 },
				{ value: 0, label: 'd7', tone: 'neutral', step: 3 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }, { text: 's4' }],
		},
	},
];
