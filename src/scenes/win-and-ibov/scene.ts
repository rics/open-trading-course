import type { LineScene } from '../../lib/chart';

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			min: 164.4,
			max: 170.4,
			ticks: [165, 166, 167, 168, 169, 170],
			lines: [
				{ points: [165.2, 165.9, 166.6, 166.1, 165.4, 166.0, 166.9, 167.5, 167.1, 166.8, 167.4, 168.0], label: 'i', tone: 'level', step: 1, labelAt: 'below' },
				{ points: [166.7, 167.5, 168.0, 167.6, 166.85, 167.55, 168.4, 168.95, 168.6, 168.2, 168.9, 169.45], label: 'w', tone: 'entry', step: 2, labelAt: 'above' },
			],
			xLabel: 'x',
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
