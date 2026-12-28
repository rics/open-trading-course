import type { LineScene } from '../../lib/chart';

/** Same wins (1) and losses (0) for both accounts. Each win or loss is 1 to 1. */
const results = [1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 1, 0, 1];
const fixed = [100];
const doubling = [100];
let stake = 1;
for (const win of results) {
	fixed.push(fixed.at(-1)! + (win ? 1 : -1));
	const balance = doubling.at(-1)!;
	if (balance <= 0) continue;
	const bet = Math.min(stake, balance);
	doubling.push(balance + (win ? bet : -bet));
	stake = win ? 1 : stake * 2;
}

export const views: { id: string; scene: LineScene }[] = [
	{
		id: 'main',
		scene: {
			kind: 'lines',
			max: 120,
			ticks: [0, 30, 60, 90, 120],
			xLabel: 'x',
			lines: [
				{ points: fixed, label: 'fixed', tone: 'entry', step: 1 },
				{ points: doubling, label: 'double', tone: 'down', step: 2 },
			],
			steps: [{ text: 's1' }, { text: 's2' }, { text: 's3' }],
		},
	},
];
