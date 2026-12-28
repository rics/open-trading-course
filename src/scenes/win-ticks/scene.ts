import type { BookScene } from '../../lib/chart';

export const views: { id: string; scene: BookScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'book',
			asks: [167015, 167010, 167005],
			bids: [167000, 166995, 166990],
			digits: 0,
			max: 100,
			steps: [
				{ text: 's1', asks: [80, 60, 40], bids: [50, 70, 90] },
				{ text: 's2', asks: [80, 60, 0], bids: [50, 70, 90], hit: [167005], note: 'mine' },
				{ text: 's3', asks: [80, 0, 0], bids: [50, 70, 90], hit: [167010], note: 'one' },
			],
		},
	},
];
