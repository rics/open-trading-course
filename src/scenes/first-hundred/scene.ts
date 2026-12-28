import type { LineScene } from '../../lib/chart';

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			min: -20,
			max: 32,
			ticks: [-20, -10, 0, 10, 20, 30],
			lines: [
				{ points: [0.0, 0.7, 10.5, 14.2, 15.0, 18.7, 22.5, 17.2, 18.0, 15.7, 19.5, 20.2, 21.0, 18.7, 19.5, 20.2, 21.0, 24.7, 22.5, 23.2, 27.0], label: 'a', tone: 'up', step: 1, labelAt: 'above' },
				{ points: [0.0, -5.2, -10.5, -9.8, -9.0, -8.3, -7.5, -6.8, -6.0, -11.3, -10.5, -9.8, -12.0, -11.3, -7.5, 2.2, 3.0, 3.7, 4.5, 8.2, 9.0], label: 'b', tone: 'entry', step: 2, labelAt: 'above' },
				{ points: [0.0, 0.7, -1.5, -6.8, -9.0, -11.3, -7.5, -9.8, -12.0, -17.3, -10.5, -3.8, 0.0, -2.3, 1.5, -3.8, -6.0, -11.3, -7.5, -3.8, -6.0], label: 'c', tone: 'down', step: 3, labelAt: 'below' },
			],
			xLabel: 'x',
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
