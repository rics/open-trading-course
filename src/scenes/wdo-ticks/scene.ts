import type { BookScene } from '../../lib/chart';

export const views: { id: string; scene: BookScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'book',
			asks: [5651, 5650.5, 5650],
			bids: [5649.5, 5649, 5648.5],
			digits: 1,
			max: 100,
			steps: [
				{ text: 's1', asks: [90, 70, 55], bids: [60, 75, 80] },
				{ text: 's2', asks: [90, 70, 55], bids: [0, 75, 80], hit: [5649.5], note: 'mine' },
				{ text: 's3', asks: [90, 70, 55], bids: [0, 0, 80], hit: [5649], note: 'one' },
			],
		},
	},
];
