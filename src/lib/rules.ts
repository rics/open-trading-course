/** Four simple rules on three kinds of simulated market, to compare where each style earns and loses. */
import { atr, sma, type Candle } from './chart';

export type Rule = 'trend' | 'counter' | 'reversion' | 'breakout';
export type Kind = 'trending' | 'sideways' | 'random';
export interface Trade { side: 1 | -1; from: number; to: number; entry: number; exit: number; r: number }

const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());

/** Trending markets lean to one side for a while. Sideways ones are pulled back to a centre. */
export function market(kind: Kind, count: number): Candle[] {
	let [p, lean, left] = [100, 0, 0];
	return Array.from({ length: count }, () => {
		if (kind === 'trending' && left-- <= 0) {
			left = 25 + Math.floor(Math.random() * 45);
			lean = (Math.random() < 0.5 ? -1 : 1) * (0.012 + Math.random() * 0.024);
		}
		const candle = { o: p, h: p, l: p, c: p };
		for (let i = 0; i < 8; i++) {
			p = Math.max(20, p + gauss() * 0.35 + lean + (kind === 'sideways' ? (100 - p) * 0.012 : 0));
			candle.h = Math.max(candle.h, p);
			candle.l = Math.min(candle.l, p);
		}
		return { ...candle, c: p };
	});
}
/** Runs a rule. Every trade risks 2 ATR, and the result is given in R. Decisions use closed candles only. */
export function run(rule: Rule, candles: Candle[]): Trade[] {
	const close = candles.map((k) => k.c);
	const [mean, range] = [sma(close, 20), atr(candles, 14)];
	const trades: Trade[] = [];
	let open: (Omit<Trade, 'to' | 'exit' | 'r'> & { stop: number; risk: number }) | null = null;
	for (let i = 25; i < candles.length; i++) {
		const [c, m, a] = [close[i], mean[i]!, range[i]!];
		const before = candles.slice(i - 20, i);
		const [top, bottom] = [Math.max(...before.map((k) => k.h)), Math.min(...before.map((k) => k.l))];
		const far = (c - m) / a;
		if (open) {
			const { side, stop, entry, risk, from } = open;
			const k = candles[i];
			const stopped = side > 0 ? k.l <= stop : k.h >= stop;
			const short = candles.slice(i - 10, i);
			const lost = side > 0 ? c < Math.min(...short.map((x) => x.l)) : c > Math.max(...short.map((x) => x.h));
			const done = { trend: (c - m) * side < 0, breakout: lost, reversion: (c - m) * side >= 0, counter: (c - m) * side >= 0 }[rule];
			if (stopped || done || i === candles.length - 1) {
				const exit = stopped ? (side > 0 ? Math.min(stop, k.o) : Math.max(stop, k.o)) : c;
				trades.push({ side, from, entry, to: i, exit, r: ((exit - entry) * side) / risk });
				open = null;
			}
			continue;
		}
		const crossed = (close[i - 1] - mean[i - 1]!) * (c - m) < 0;
		const side = { trend: crossed ? Math.sign(c - m) : 0, breakout: c > top ? 1 : c < bottom ? -1 : 0, reversion: Math.abs(far) >= 1.6 ? -Math.sign(far) : 0, counter: Math.abs(far) >= 2.6 ? -Math.sign(far) : 0 }[rule] as 1 | -1 | 0;
		if (side) open = { side, from: i, entry: c, risk: 2 * a, stop: c - side * 2 * a };
	}
	return trades;
}
