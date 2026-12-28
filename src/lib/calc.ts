/** Small calculators for CalcLab: sliders in, bars and one sentence out. Texts live in `src/scenes/calc-<kind>/`. */
export type Unit = 'cur' | 'cur0' | 'brl' | 'brl0' | 'usd' | 'usd0' | 'pct' | 'pct1' | 'pct2' | 'int' | 'dec1' | 'dec2' | 'dec4';
export type Amount = [value: number, unit: Unit];
export interface Field { id: string; min: number; max: number; step: number; value: number; unit: Unit }
export interface Bar { id: string; amount: Amount; tone: 'up' | 'down' | 'entry' | 'level'; /** Bars in the same group share a scale. */ group?: string }
export interface Answer { bars: Bar[]; /** Text key of the sentence. */ text: string; out: Record<string, Amount> }
export interface Calc { fields: Field[]; solve: (v: Record<string, number>) => Answer }

const f = (id: string, min: number, max: number, step: number, value: number, unit: Unit): Field => ({ id, min, max, step, value, unit });

export const CALCS: Record<string, Calc> = {
	/** Split: more shares, lower price, same total. */
	split: {
		fields: [f('factor', 2, 10, 1, 4, 'int'), f('price', 20, 200, 10, 120, 'cur')],
		solve: ({ factor, price }) => ({
			bars: [
				{ id: 'sharesBefore', amount: [100, 'int'], tone: 'level', group: 'n' }, { id: 'sharesAfter', amount: [100 * factor, 'int'], tone: 'entry', group: 'n' },
				{ id: 'priceBefore', amount: [price, 'cur'], tone: 'level', group: 'p' }, { id: 'priceAfter', amount: [price / factor, 'cur'], tone: 'entry', group: 'p' },
				{ id: 'totalBefore', amount: [100 * price, 'cur0'], tone: 'level', group: 't' }, { id: 'totalAfter', amount: [100 * price, 'cur0'], tone: 'entry', group: 't' },
			],
			text: 'verdict', out: { total: [100 * price, 'cur0'], fall: [100 - 100 / factor, 'pct'] },
		}),
	},
	/** Ex-dividend day: the price opens lower by what was paid. */
	dividend: {
		fields: [f('price', 10, 100, 5, 40, 'cur'), f('paid', 0.1, 4, 0.1, 1.2, 'cur')],
		solve: ({ price, paid }) => ({
			bars: [
				{ id: 'before', amount: [price, 'cur'], tone: 'level' }, { id: 'after', amount: [price - paid, 'cur'], tone: 'entry' }, { id: 'cash', amount: [paid, 'cur'], tone: 'up' },
			],
			text: 'verdict', out: { sum: [price, 'cur'], after: [price - paid, 'cur'], pct: [(100 * paid) / price, 'pct1'] },
		}),
	},
	/** An index moves by the weight of each company, not by how many of them rise. */
	index: {
		fields: [f('a', -10, 10, 1, -5, 'pct'), f('b', -10, 10, 1, -4, 'pct'), f('c', -10, 10, 1, 2, 'pct'), f('d', -10, 10, 1, 3, 'pct'), f('e', -10, 10, 1, 2, 'pct')],
		solve: (v) => {
			const weights: Record<string, number> = { a: 35, b: 25, c: 18, d: 12, e: 10 };
			const bars = Object.entries(weights).map(([id, w]) => ({ id: `${id}Bar`, amount: [(w * v[id]) / 100, 'dec2'] as Amount, tone: v[id] < 0 ? 'down' as const : 'up' as const }));
			const total = bars.reduce((s, b) => s + b.amount[0], 0);
			const rose = Object.keys(weights).filter((k) => v[k] > 0).length;
			return { bars, text: Math.abs(total) < 0.005 ? 'flat' : total < 0 && rose >= 3 ? 'against' : 'verdict', out: { total: [total, 'pct2'], rose: [rose, 'int'] } };
		},
	},
	/** A receipt priced abroad moves with the share and with the currency. */
	bdr: {
		fields: [f('share', -10, 10, 1, 4, 'pct'), f('fx', -10, 10, 1, -6, 'pct')],
		solve: ({ share, fx }) => {
			const price = (200 * (1 + share / 100) * 5 * (1 + fx / 100)) / 20;
			const change = (price / 50 - 1) * 100;
			return {
				bars: [{ id: 'shareBar', amount: [share, 'pct1'], tone: share < 0 ? 'down' : 'up' }, { id: 'fxBar', amount: [fx, 'pct1'], tone: fx < 0 ? 'down' : 'up' }, { id: 'bdrBar', amount: [change, 'pct1'], tone: 'entry' }],
				text: share > 0 && change < 0 ? 'eaten' : share < 0 && change > 0 ? 'saved' : 'verdict', out: { price: [price, 'brl'], change: [change, 'pct1'] },
			};
		},
	},
	/** How large an order is for the market it goes into. */
	liquidity: {
		fields: [f('order', 5000, 200000, 5000, 30000, 'cur0'), f('volume', 100000, 10000000, 100000, 800000, 'cur0'), f('spread', 0.05, 3, 0.05, 0.8, 'pct2')],
		solve: ({ order, volume, spread }) => {
			const share = (100 * order) / volume;
			const days = Math.ceil(order / (volume * 0.01));
			return {
				bars: [{ id: 'orderBar', amount: [order, 'cur0'], tone: 'entry', group: 'm' }, { id: 'limitBar', amount: [volume * 0.01, 'cur0'], tone: 'level', group: 'm' }, { id: 'costBar', amount: [(order * spread) / 100, 'cur0'], tone: 'down', group: 'c' }],
				text: share > 1 ? 'heavy' : 'fits', out: { share: [share, 'pct1'], days: [days, 'int'], cost: [(order * spread) / 100, 'cur0'] },
			};
		},
	},
	/** A stop cannot hold an overnight jump after earnings. */
	earnings: {
		fields: [f('position', 2000, 50000, 1000, 10000, 'cur0'), f('stop', 1, 10, 0.5, 4, 'pct1'), f('gap', 0, 30, 1, 14, 'pct')],
		solve: ({ position, stop, gap }) => {
			const [planned, real] = [(position * stop) / 100, (position * Math.max(stop, gap)) / 100];
			return {
				bars: [{ id: 'planned', amount: [planned, 'cur0'], tone: 'level' }, { id: 'real', amount: [real, 'cur0'], tone: 'down' }],
				text: gap > stop ? 'jumped' : 'held', out: { planned: [planned, 'cur0'], real: [real, 'cur0'], times: [real / planned, 'dec1'] },
			};
		},
	},
	/** Short sale: price, borrowing fee and dividends owed. 100 shares sold at 50. */
	short: {
		fields: [f('exit', 20, 120, 1, 44, 'cur'), f('fee', 0.5, 60, 0.5, 12, 'pct1'), f('days', 1, 180, 1, 30, 'int'), f('paid', 0, 3, 0.1, 0, 'cur')],
		solve: ({ exit, fee, days, paid }) => {
			const [move, rent, owed] = [(50 - exit) * 100, 5000 * (Math.pow(1 + fee / 100, days / 365) - 1), paid * 100];
			const total = move - rent - owed;
			return {
				bars: [{ id: 'moveBar', amount: [move, 'cur0'], tone: move < 0 ? 'down' : 'up' }, { id: 'rentBar', amount: [-rent, 'cur0'], tone: 'down' }, { id: 'owedBar', amount: [-owed, 'cur0'], tone: 'down' }, { id: 'totalBar', amount: [total, 'cur0'], tone: 'entry' }],
				text: exit > 100 ? 'beyond' : total < 0 && move > 0 ? 'costs' : total < 0 ? 'loss' : 'gain', out: { total: [total, 'cur0'], pct: [(100 * total) / 5000, 'pct'] },
			};
		},
	},
	/** Price as profit per share times the multiple the market pays. */
	multiple: {
		fields: [f('profit', 1, 10, 0.5, 4, 'cur'), f('multiple', 3, 30, 1, 10, 'int'), f('growth', -30, 50, 5, 10, 'pct'), f('next', 3, 30, 1, 8, 'int')],
		solve: ({ profit, multiple, growth, next }) => {
			const [now, later] = [profit * multiple, profit * (1 + growth / 100) * next];
			return {
				bars: [{ id: 'now', amount: [now, 'cur'], tone: 'level' }, { id: 'later', amount: [later, 'cur'], tone: later < now ? 'down' : 'up' }],
				text: growth > 0 && later < now ? 'against' : 'verdict', out: { change: [100 * (later / now - 1), 'pct'], now: [now, 'cur'], later: [later, 'cur'] },
			};
		},
	},
	/** Two pockets: what happens to the long-term savings if the trading account goes to zero. */
	pockets: {
		fields: [f('all', 5000, 200000, 5000, 50000, 'cur0'), f('share', 2, 100, 1, 10, 'pct'), f('loss', 0, 100, 5, 60, 'pct')],
		solve: ({ all, share, loss }) => {
			const trading = (all * share) / 100;
			const lost = (trading * loss) / 100;
			const pct = (share * loss) / 100;
			return {
				bars: [{ id: 'kept', amount: [all - lost, 'cur0'], tone: 'up' }, { id: 'lost', amount: [lost, 'cur0'], tone: 'down' }],
				text: pct > 20 ? 'hurt' : 'safe', out: { pct: [pct, 'pct1'], back: [100 * (1 / (1 - Math.min(pct, 99) / 100) - 1), 'pct1'] },
			};
		},
	},
};
