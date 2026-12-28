import type { BookScene } from '../../lib/chart';

export const views: { id: string; scene: BookScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'book',
			asks: [32.14, 32.13, 32.12],
			bids: [32.10, 32.09, 32.08],
			digits: 2,
			max: 1000,
			steps: [
				{ text: 's1', asks: [900, 600, 300], bids: [500, 800, 700] },
				{ text: 's2', asks: [900, 600, 300], bids: [700, 800, 700], note: 'mine' },
				{ text: 's3', asks: [900, 600, 300], bids: [200, 800, 700], hit: [32.10] },
				{ text: 's4', asks: [900, 600, 300], bids: [0, 800, 700], hit: [32.10], note: 'done' },
			],
		},
	},
];
