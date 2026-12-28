import type { LineScene } from '../../lib/chart';

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			max: 1400,
			ticks: [0, 400, 800, 1200],
			limit: { value: 500, label: 'min' },
			lines: [
				{ points: [1000, 1080, 940, 980, 760, 620, 470, 560, 780, 1010, 1150], label: 'later', tone: 'level', step: 3, labelAt: 'above' },
				{ points: [1000, 1080, 940, 980, 760, 620, 470], label: 'real', tone: 'down', step: 1, labelAt: 'below' },
			],
			xLabel: 'x',
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
