import type { BarScene } from '../../lib/chart';

export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			max: 32000,
			ticks: [0, 10000, 20000, 30000],
			limit: { value: 20000, label: 'limit' },
			bars: [
				{ value: 18000, label: 'm1', note: 'n1', tone: 'up', step: 1 },
				{ value: 26000, label: 'm2', note: 'n2', tone: 'down', step: 2 },
				{ value: 20000, label: 'm3', note: 'n3', tone: 'up', step: 3 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
