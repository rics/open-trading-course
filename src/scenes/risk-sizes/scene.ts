import type { LineScene } from '../../lib/chart';
/** The same 18 results, W for +1.5R and L for −1R, at three sizes of risk. */
const RESULTS = 'LWWLLLWLLLLWLLLWLL';
const curve = (risk: number) => {
	let account = 100;
	return [100, ...[...RESULTS].map((r) => Math.round((account *= 1 + (r === 'W' ? 1.5 : -1) * risk) * 10) / 10)];
};

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			min: 64,
			max: 114,
			ticks: [70, 80, 90, 100, 110],
			format: 'percent',
			lines: [
				{ points: curve(0.005), label: 'a', tone: 'up', step: 1, labelAt: 'above' },
				{ points: curve(0.02), label: 'b', tone: 'entry', step: 2, labelAt: 'above' },
				{ points: curve(0.05), label: 'c', tone: 'down', step: 3, labelAt: 'below' },
			],
			xLabel: 'x',
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
