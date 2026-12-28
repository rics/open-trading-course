import type { BarScene } from '../../lib/chart';

const results = [-1, 2, -1, -1, 2, -1, 2, -1, -1, 2];
export const views: { id: string; scene: BarScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'bars',
			min: -2,
			max: 3,
			ticks: [-2, -1, 0, 1, 2, 3],
			format: 'signedR',
			bars: results.map((value) => ({ value, tone: value > 0 ? ('up' as const) : ('down' as const), step: value > 0 ? 2 : 1 })),
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }, { text: 's4' }],
		},
	},
];
