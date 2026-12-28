import type { LineScene } from '../../lib/chart';

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			max: 7000,
			ticks: [0, 1500, 3000, 4500, 6000],
			lines: [
				{ points: [1000, 1100, 1210, 1331, 1464, 1611, 1772, 1949, 2144, 2358, 2594, 2853, 3138, 3452, 3797, 4177, 4595, 5054, 5560, 6116, 6727], label: 'a', tone: 'level', step: 1, labelAt: 'above' },
				{ points: [1000, 1097, 1203, 1319, 1447, 1586, 1740, 1908, 2093, 2295, 2517, 2760, 3027, 3320, 3641, 3993, 4379, 4803, 5267, 5777, 6335], label: 'b', tone: 'up', step: 2, labelAt: 'below' },
				{ points: [1000, 1078, 1162, 1253, 1350, 1456, 1569, 1692, 1824, 1966, 2119, 2285, 2463, 2655, 2862, 3085, 3326, 3585, 3865, 4166, 4491], label: 'c', tone: 'down', step: 3, labelAt: 'above' },
			],
			xLabel: 'x',
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
