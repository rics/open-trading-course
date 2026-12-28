/** A price with no pattern at all, and many versions of a rule tested on it. */
export const FAST = [2, 3, 4, 5, 6, 8, 10, 12, 15, 18];
export const SLOW = [20, 25, 30, 35, 40, 50, 60, 70, 80, 100];

const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());

/** Daily changes in %, with an average of zero. */
export const changes = (n: number) => Array.from({ length: n }, () => gauss());

/** Daily results of being long above and short below, with two averages. The position is decided the day before. */
export function crossing(moves: number[], fast: number, slow: number): number[] {
	const price = [0];
	moves.forEach((v) => price.push(price.at(-1)! + v));
	const sums = [0];
	price.forEach((v) => sums.push(sums.at(-1)! + v));
	const mean = (end: number, n: number) => (sums[end + 1] - sums[end + 1 - n]) / n;
	return moves.map((v, i) => (i < SLOW.at(-1)! ? 0 : mean(i, fast) > mean(i, slow) ? v : -v));
}

/** Result in units of luck: about 1 is ordinary, and above 2 looks like a discovery. */
export const score = (results: number[]) => {
	const total = results.reduce((a, b) => a + b, 0);
	return total / Math.sqrt(results.reduce((a, b) => a + b * b, 0) || 1);
};

export const running = (results: number[]) => results.reduce((list, v) => [...list, list.at(-1)! + v], [0]);

export const VERSIONS = FAST.flatMap((fast) => SLOW.map((slow) => ({ fast, slow })));
