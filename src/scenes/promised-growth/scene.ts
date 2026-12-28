import type { LineScene } from '../../lib/chart';

/** 1,000 growing every month for five years, in thousands. */
const grow = (rate: number) => Array.from({ length: 61 }, (_, month) => (1 + rate) ** month);
export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			max: 330,
			ticks: [0, 100, 200, 300],
			xLabel: 'x',
			lines: [
				{ points: grow(0.01), label: 'low', tone: 'entry', step: 1 },
				{ points: grow(0.1), label: 'high', tone: 'down', step: 2 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
