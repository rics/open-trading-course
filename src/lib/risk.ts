/** Money management experiments: results in fractions of the starting account. */
export type Scheme = 'martingale' | 'afterWin' | 'goal';

export interface Account {
	/** Balance after each trade, starting at 1. A broken account stays at 0. */
	curve: number[];
	/** Largest fall from a peak, from 0 to 1. */
	fall: number;
	trades: number;
}

/** Trades per day, used by the daily goal and the daily limit. */
export const DAY = 5;

/** Follows the same luck (numbers from 0 to 1) with a fixed risk or with a sizing scheme. */
export function account(luck: number[], win: number, pay: number, risk: number, scheme?: Scheme): Account {
	const curve = [1];
	let [balance, peak, fall, trades, wins, losses, day] = [1, 1, 0, 0, 0, 0, 0];
	luck.forEach((v, i) => {
		if (i % DAY === 0) day = 0;
		if (balance > 0 && !(scheme === 'goal' && day >= 2)) {
			const times = scheme === 'martingale' ? 2 ** losses : scheme === 'afterWin' && wins >= 2 ? 3 : 1;
			// The martingale counts on the starting balance, as its users do. The others risk a share of the current one.
			const stake = Math.min(balance, risk * times * (scheme === 'martingale' ? 1 : balance));
			const won = v < win;
			balance += won ? stake * pay : -stake;
			if (balance < 1e-4) balance = 0;
			day += won ? pay : -1;
			[wins, losses] = won ? [wins + 1, 0] : [0, losses + 1];
			if (scheme === 'afterWin' && times > 1) wins = 0;
			trades++;
		}
		peak = Math.max(peak, balance);
		fall = Math.max(fall, 1 - balance / peak);
		curve.push(balance);
	});
	return { curve, fall, trades };
}

export const luck = (n: number) => Array.from({ length: n }, () => Math.random());

export const median = (values: number[]) => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];

/** The Kelly fraction for a win rate and a payoff. Zero when there is no edge. */
export const kelly = (win: number, pay: number) => Math.max(0, win - (1 - win) / pay);

/** Typical (median) growth of the account after `n` trades risking the fraction `f`. */
export const growth = (win: number, pay: number, f: number, n: number) => Math.exp(n * (win * Math.log(1 + pay * f) + (1 - win) * Math.log(1 - f)));
