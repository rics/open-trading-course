/** A small simulated market: an order book that market orders consume, one trade at a time. Prices are counted in ticks from 0. */
export interface Print { p: number; q: number; side: 1 | -1 }
export type Flow = 'free' | 'aggression' | 'absorption' | 'exhaustion' | 'iceberg' | 'spoof' | 'queue' | 'training';
/** Level that a scene is about: a wall, an iceberg or a false order. */
export interface Special { p: number; shown: number; gone?: boolean }
export interface Mine { p: number; side: 1 | -1; ahead: number; left: number }

const between = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
/** Trades in each scene, and the point at which its story turns. */
export const LENGTH: Record<Flow, number> = { free: 160, aggression: 160, absorption: 170, exhaustion: 150, iceberg: 150, spoof: 135, queue: 220, training: 60 };

export class Market {
	bid = 0;
	ask = 1;
	prints: Print[] = [];
	special?: Special;
	mine?: Mine;
	/** Chance of the next market order being a purchase. */
	lean = 0.5;
	#book = new Map<number, number>();
	#hidden = 450;
	constructor(readonly flow: Flow = 'free') {
		if (flow === 'absorption') this.special = { p: 4, shown: 90 };
		if (flow === 'iceberg') this.special = { p: 2, shown: 40 };
		if (flow === 'spoof') this.special = { p: -3, shown: 620 };
		if (flow === 'training') this.lean = Math.random() < 0.5 ? 0.3 : 0.7;
		if (this.special) this.#book.set(this.special.p, this.special.shown);
	}
	get n() {
		return this.prints.length;
	}
	get done() {
		return this.n >= LENGTH[this.flow];
	}
	size(p: number) {
		if (!this.#book.has(p)) this.#book.set(p, between(25, 90));
		return this.#book.get(p)!;
	}
	/** Quantity bought and sold by market orders at a price. */
	traded(p: number) {
		const at = this.prints.filter((t) => t.p === p);
		return { buy: volume(at, 1), sell: volume(at, -1) };
	}
	/** The scene decides who is in a hurry, and with what size. */
	#pace(): { lean: number; q: number } {
		const small = Math.random() < 0.85 ? between(1, 12) : between(15, 40);
		const { flow, n } = this;
		if (flow === 'absorption') return { lean: n < 115 ? 0.82 : 0.2, q: small };
		if (flow === 'exhaustion') return { lean: n < 100 ? 0.8 : 0.22, q: Math.max(1, Math.round(small * (n < 100 ? 2 - n / 55 : 1.1))) };
		if (flow === 'iceberg') return { lean: 0.72, q: small };
		if (flow === 'spoof') return { lean: n < 65 ? (this.bid <= this.special!.p + 1 ? 1 : 0.66) : 0.15, q: small };
		return { lean: this.lean, q: small };
	}
	step(): Print {
		const { lean, q } = this.#pace();
		const side = Math.random() < lean ? 1 : -1;
		const p = side > 0 ? this.ask : this.bid;
		const available = this.size(p);
		const print: Print = { p, q: Math.min(q, available), side };
		this.prints.push(print);
		this.#queue(p, print.q);
		this.#take(p, side, available - print.q);
		this.#drift();
		return print;
	}
	#take(p: number, side: 1 | -1, left: number) {
		const s = this.special;
		if (s && !s.gone && s.p === p) {
			const holds = this.flow === 'absorption' && this.n < 115;
			if (this.flow === 'iceberg') this.#hidden -= this.prints.at(-1)!.q;
			if (holds) left = Math.max(left, between(60, 100));
			else if (this.flow === 'iceberg' && this.#hidden > 0 && left < 12) left = Math.min(40, this.#hidden);
		}
		if (left > 0) {
			this.#book.set(p, left);
			return;
		}
		// The level is gone: the price moves one tick, and a new order appears behind it.
		if (this.mine?.p === p) this.#queue(p, Infinity);
		this.#book.set(p, between(15, 50));
		this.bid += side;
		this.ask += side;
	}
	/** Orders come and go without trading. The false order leaves when the scene turns. */
	#drift() {
		for (let i = 0; i < 2; i++) {
			const p = Math.random() < 0.5 ? this.bid - between(0, 5) : this.ask + between(0, 5);
			if (p === this.special?.p && !this.special.gone) continue;
			const [old, change] = [this.size(p), between(-14, 14)];
			const mine = this.mine?.p === p ? this.mine : undefined;
			this.#book.set(p, Math.min(140, Math.max(mine ? mine.ahead + mine.left : 12, old + change)));
			if (mine && change < 0) mine.ahead = Math.max(0, mine.ahead - Math.round((-change * mine.ahead) / old));
		}
		if (this.flow === 'spoof' && this.n === 65 && this.special) {
			this.special.gone = true;
			this.#book.set(this.special.p, between(20, 45));
		}
	}
	/** Joins the end of the queue at a price. */
	join(p: number, q = 10) {
		this.mine = { p, side: p <= this.bid ? 1 : -1, ahead: this.size(p), left: q };
		this.#book.set(p, this.size(p) + q);
	}
	#queue(p: number, q: number) {
		const m = this.mine;
		if (!m || m.p !== p || !m.left) return;
		const first = Math.min(m.ahead, q);
		m.ahead -= first;
		m.left -= Math.min(m.left, q - first);
	}
}
export const volume = (prints: Print[], side?: 1 | -1) => prints.reduce((sum, t) => sum + (!side || t.side === side ? t.q : 0), 0);
export const delta = (prints: Print[]) => volume(prints, 1) - volume(prints, -1);

export interface FlowBar { o: number; h: number; l: number; c: number; prints: Print[] }
/** Groups of trades as candles, with a different pressure in each one. */
export function flowBars(count: number, trades: number, pull = 0.3): FlowBar[] {
	const market = new Market();
	return Array.from({ length: count }, () => {
		market.lean = 0.5 + (Math.random() - 0.5) * pull;
		const prints = Array.from({ length: trades }, () => market.step());
		const prices = prints.map((t) => t.p);
		return { o: prices[0], h: Math.max(...prices), l: Math.min(...prices), c: prices.at(-1)!, prints };
	});
}
/** Point of control and value area (70%) of a distribution by price. */
export function valueArea(at: Map<number, number>) {
	const total = [...at.values()].reduce((a, b) => a + b, 0);
	const poc = [...at].reduce((best, k) => (k[1] > best[1] ? k : best))[0];
	let [low, high, sum] = [poc, poc, at.get(poc)!];
	while (sum < total * 0.7) {
		const [up, down] = [at.get(high + 1) ?? -1, at.get(low - 1) ?? -1];
		if (up < 0 && down < 0) break;
		if (up >= down) high++;
		else low--;
		sum += Math.max(up, down);
	}
	return { poc, low, high, share: sum / total };
}
