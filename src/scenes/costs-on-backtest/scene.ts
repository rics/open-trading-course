import type { LineScene } from '../../lib/chart';

import { cumulative } from '../../lib/chart';
/** The same 60 trades, +2R or −1R, with a cost charged on each one. */
const RESULTS = 'LWLLWWLLWLLWLWLLWLLLWWLWLLWLWLLWLLWLWLLLWLWWLLLWLLWLWLLLWLWL';
const total = (cost: number) => cumulative([...RESULTS].map((r) => (r === 'W' ? 2 : -1) - cost)).map((v) => Math.round(v * 10) / 10);

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			min: -12,
			max: 16,
			ticks: [-6, 0, 6, 12],
			format: 'signedR',
			lines: [
				{ points: total(0), label: 'zero', tone: 'up', step: 1, labelAt: 'above' },
				{ points: total(0.15), label: 'mid', tone: 'entry', step: 2, labelAt: 'below' },
				{ points: total(0.3), label: 'high', tone: 'down', step: 3, labelAt: 'below' },
			],
			xLabel: 'x',
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
