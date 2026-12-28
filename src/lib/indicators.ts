/** Classic indicators. Each list has one value per candle, and NaN where there is not enough history. */
import type { Bar } from './chartTypes';

type Values = number[];
const mean = (v: Values) => v.reduce((a, b) => a + b, 0) / v.length;
/** Applies `f` to the last `n` values at each point. */
export const rolling = (v: Values, n: number, f: (window: Values) => number): Values => v.map((_, i) => (i < n - 1 || Number.isNaN(v[i - n + 1]) ? NaN : f(v.slice(i - n + 1, i + 1))));
export const highest = (v: Values, n: number) => rolling(v, n, (w) => Math.max(...w));
export const lowest = (v: Values, n: number) => rolling(v, n, (w) => Math.min(...w));
export const average = (v: Values, n: number) => rolling(v, n, mean);
export const deviation = (v: Values, n: number) => rolling(v, n, (w) => Math.sqrt(mean(w.map((x) => (x - mean(w)) ** 2))));
/** Exponential average with weight `k`, started with a simple average of `n` values. */
function smooth(v: Values, n: number, k: number): Values {
	const first = v.findIndex((x) => !Number.isNaN(x)) + n - 1;
	let last = 0;
	return v.map((x, i) => (i < first ? NaN : (last = i === first ? mean(v.slice(first - n + 1, first + 1)) : last + k * (x - last))));
}
export const exponential = (v: Values, n: number) => smooth(v, n, 2 / (n + 1));
/** Wilder's slower average, used in ATR, RSI and ADX. */
export const wilder = (v: Values, n: number) => smooth(v, n, 1 / n);
export const typical = (bars: Bar[]) => bars.map((k) => (k.h + k.l + k.c) / 3);
export const trueRange = (bars: Bar[]) => bars.map((k, i) => (i ? Math.max(k.h, bars[i - 1].c) - Math.min(k.l, bars[i - 1].c) : k.h - k.l));
export const atr = (bars: Bar[], n: number) => wilder(trueRange(bars), n);
/** Volume-weighted average price, restarted at every candle where `resets` is true. */
export function vwap(bars: Bar[], resets: (i: number) => boolean): Values {
	const price = typical(bars);
	let [money, volume] = [0, 0];
	return bars.map((k, i) => {
		if (resets(i)) [money, volume] = [0, 0];
		money += price[i] * k.v!;
		volume += k.v!;
		return money / volume;
	});
}
/** Typical distance between price and the VWAP since the last reset, weighted by volume. */
export function vwapDeviation(bars: Bar[], resets: (i: number) => boolean): Values {
	const price = typical(bars);
	let [money, squares, volume] = [0, 0, 0];
	return bars.map((k, i) => {
		if (resets(i)) [money, squares, volume] = [0, 0, 0];
		money += price[i] * k.v!;
		squares += price[i] ** 2 * k.v!;
		volume += k.v!;
		return Math.sqrt(Math.max(0, squares / volume - (money / volume) ** 2));
	});
}
/** Up and down changes turned into a scale from 0 to 100. */
const balance = (up: Values, down: Values) => up.map((u, i) => (u + down[i] === 0 ? 50 : (100 * u) / (u + down[i])));
const changes = (v: Values, side: number) => v.map((x, i) => (i ? Math.max(0, (x - v[i - 1]) * side) : NaN));
export const rsi = (v: Values, n: number) => balance(wilder(changes(v, 1), n), wilder(changes(v, -1), n));
export function stochastic(bars: Bar[], n: number): Values {
	const [high, low] = [highest(bars.map((k) => k.h), n), lowest(bars.map((k) => k.l), n)];
	return average(bars.map((k, i) => (100 * (k.c - low[i])) / (high[i] - low[i])), 3);
}
export function cci(bars: Bar[], n: number): Values {
	return rolling(typical(bars), n, (w) => (w.at(-1)! - mean(w)) / (0.015 * mean(w.map((x) => Math.abs(x - mean(w))))));
}
export function moneyFlow(bars: Bar[], n: number): Values {
	const price = typical(bars);
	const flow = (side: number) => rolling(bars.map((k, i) => (i && (price[i] - price[i - 1]) * side > 0 ? price[i] * k.v! : 0)), n, mean);
	return balance(flow(1), flow(-1));
}
export function balanceVolume(bars: Bar[]): Values {
	let total = 0;
	return bars.map((k, i) => (total += i ? Math.sign(k.c - bars[i - 1].c) * k.v! : 0));
}
export function directional(bars: Bar[], n: number): { adx: Values; plus: Values; minus: Values } {
	const moves = bars.map((k, i) => (i ? [k.h - bars[i - 1].h, bars[i - 1].l - k.l] : [NaN, NaN]));
	const range = atr(bars, n);
	const side = (a: number, b: number) => wilder(moves.map((m) => (Number.isNaN(m[0]) ? NaN : m[a] > m[b] && m[a] > 0 ? m[a] : 0)), n).map((v, i) => (100 * v) / range[i]);
	const [plus, minus] = [side(0, 1), side(1, 0)];
	return { plus, minus, adx: wilder(plus.map((p, i) => (100 * Math.abs(p - minus[i])) / (p + minus[i])), n) };
}
export function macd(v: Values, fast = 12, slow = 26, signal = 9): { line: Values; signal: Values } {
	const [a, b] = [exponential(v, fast), exponential(v, slow)];
	const line = a.map((x, i) => x - b[i]);
	return { line, signal: exponential(line, signal) };
}
/** Parabolic SAR: dots that speed up towards price and change sides when touched. */
export function parabolic(bars: Bar[], step = 0.02, limit = 0.2): Values {
	let [up, stop, extreme, speed] = [bars[1].c >= bars[0].c, bars[0].l, bars[0].h, step];
	if (!up) [stop, extreme] = [bars[0].h, bars[0].l];
	return bars.map((k, i) => {
		if (!i) return stop;
		stop += speed * (extreme - stop);
		const near = bars.slice(Math.max(0, i - 2), i);
		stop = up ? Math.min(stop, ...near.map((b) => b.l)) : Math.max(stop, ...near.map((b) => b.h));
		if (up ? k.l < stop : k.h > stop) {
			[stop, up, extreme, speed] = [extreme, !up, up ? k.l : k.h, step];
		} else if (up ? k.h > extreme : k.l < extreme) {
			extreme = up ? k.h : k.l;
			speed = Math.min(limit, speed + step);
		}
		return stop;
	});
}
export function ichimoku(bars: Bar[]) {
	const middle = (n: number) => {
		const [high, low] = [highest(bars.map((k) => k.h), n), lowest(bars.map((k) => k.l), n)];
		return high.map((h, i) => (h + low[i]) / 2);
	};
	const ahead = (v: Values) => [...Array(26).fill(NaN), ...v];
	const [turn, base, long] = [middle(9), middle(26), middle(52)];
	return { turn, base, a: ahead(turn.map((x, i) => (x + base[i]) / 2)), b: ahead(long) };
}
/** Classic floor pivots from the high, low and close of the previous session. */
export function pivots(session: Bar[]) {
	const [h, l, c] = [Math.max(...session.map((k) => k.h)), Math.min(...session.map((k) => k.l)), session.at(-1)!.c];
	const p = (h + l + c) / 3;
	return { P: p, R1: 2 * p - l, S1: 2 * p - h, R2: p + h - l, S2: p - h + l };
}
/** Size of each pullback as a share of the leg before it, from the turning points of a line. Kagi points are the turns. */
export const retracements = (turns: number[]) =>
	turns.slice(2).flatMap((_, i) => {
		const share = Math.abs(turns[i + 2] - turns[i + 1]) / Math.abs(turns[i + 1] - turns[i]);
		return share < 1 ? [share * 100] : [];
	});
