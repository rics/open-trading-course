/** Small calculators for CalcLab: sliders in, bars and one sentence out. Texts live in `src/scenes/calc-<kind>/`. */
export type Unit = 'cur' | 'cur0' | 'brl' | 'brl0' | 'usd' | 'usd0' | 'pct' | 'pct1' | 'pct2' | 'int' | 'dec1' | 'dec2' | 'dec4';
export type Amount = [value: number, unit: Unit];
export interface Field { id: string; min: number; max: number; step: number; value: number; unit: Unit }
export interface Bar { id: string; amount: Amount; tone: 'up' | 'down' | 'entry' | 'level'; /** Bars in the same group share a scale. */ group?: string }
export interface Answer { bars: Bar[]; /** Text key of the sentence. */ text: string; out: Record<string, Amount> }
export interface Calc { fields: Field[]; solve: (v: Record<string, number>) => Answer }

const f = (id: string, min: number, max: number, step: number, value: number, unit: Unit): Field => ({ id, min, max, step, value, unit });

/** Position size for a mini contract, from an ATR stop. `atr` is [min, max, step, start]; stops round up to the tick. */
function minisize(perPoint: number, atr: [number, number, number, number], tick: number): Calc {
	return {
		fields: [f('account', 500, 50000, 500, 5000, 'brl0'), f('risk', 0.25, 5, 0.25, 1, 'pct2'), f('atr', ...atr, tick < 1 ? 'dec1' : 'int'), f('mult', 0.5, 4, 0.5, 1.5, 'dec1')],
		solve: ({ account, risk, atr: range, mult }) => {
			const stop = Math.ceil((range * mult) / tick) * tick;
			const money = (account * risk) / 100;
			const each = stop * perPoint;
			const n = Math.floor(money / each);
			return { bars: [{ id: 'moneyBar', amount: [money, 'brl0'], tone: 'level' }, { id: 'eachBar', amount: [each, 'brl0'], tone: 'down' }], text: n < 1 ? 'none' : 'verdict', out: { stop: [stop, tick < 1 ? 'dec1' : 'int'], each: [each, 'brl0'], n: [n, 'int'], used: [n * each, 'brl0'], need: [(100 * each) / risk, 'brl0'] } };
		},
	};
}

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
	/** Base and quote: what 1,000 euros cost in dollars before and after EUR/USD moves from 1.1000. */
	pair: {
		fields: [f('price', 1, 1.2, 0.005, 1.12, 'dec4')],
		solve: ({ price }) => {
			const gain = (price - 1.1) * 1000;
			return {
				bars: [{ id: 'before', amount: [1100, 'usd'], tone: 'level' }, { id: 'after', amount: [1000 * price, 'usd'], tone: 'entry' }],
				text: Math.abs(gain) < 0.01 ? 'same' : gain > 0 ? 'up' : 'down', out: { gain: [Math.abs(gain), 'usd'], pct: [Math.abs(gain) / 11, 'pct1'], price: [price, 'dec4'] },
			};
		},
	},
	/** The same lot and the same pips are worth different money in each pair. */
	pip: {
		fields: [f('lots', 0.01, 2, 0.01, 0.1, 'dec2'), f('pips', 1, 100, 1, 25, 'int'), f('yen', 80, 200, 1, 150, 'int')],
		solve: ({ lots, pips, yen }) => {
			const [euro, jpy] = [lots * 10 * pips, (lots * 1000 * pips) / yen];
			return { bars: [{ id: 'euroBar', amount: [euro, 'usd'], tone: 'entry' }, { id: 'yenBar', amount: [jpy, 'usd'], tone: 'level' }], text: 'verdict', out: { one: [lots * 10, 'usd'], oneYen: [(lots * 1000) / yen, 'usd'], units: [lots * 100000, 'int'] } };
		},
	},
	/** Spread and commission of a currency trade, in pips, against its target. */
	fxcost: {
		fields: [f('spread', 0, 5, 0.1, 1.2, 'dec1'), f('fee', 0, 10, 0.5, 6, 'usd'), f('target', 3, 150, 1, 12, 'int')],
		solve: ({ spread, fee, target }) => {
			const cost = spread + fee / 10;
			const share = (100 * cost) / target;
			return { bars: [{ id: 'costBar', amount: [cost, 'dec1'], tone: 'down' }, { id: 'targetBar', amount: [target, 'dec1'], tone: 'up' }], text: share >= 100 ? 'all' : share > 10 ? 'heavy' : 'light', out: { cost: [cost, 'dec1'], share: [share, 'pct'], money: [cost, 'usd'] } };
		},
	},
	/** A small balance holding a large currency position. EUR/USD at 1.10. */
	fxlev: {
		fields: [f('balance', 200, 10000, 100, 1000, 'usd0'), f('lots', 0.01, 1, 0.01, 0.3, 'dec2'), f('max', 5, 500, 5, 100, 'int'), f('move', 5, 400, 5, 60, 'int')],
		solve: ({ balance, lots, max, move }) => {
			const exposure = lots * 110000;
			const [margin, loss] = [exposure / max, lots * 10 * move];
			return {
				bars: [{ id: 'balanceBar', amount: [balance, 'usd0'], tone: 'level' }, { id: 'exposureBar', amount: [exposure, 'usd0'], tone: 'entry' }, { id: 'lossBar', amount: [loss, 'usd0'], tone: 'down' }],
				text: margin > balance ? 'refused' : loss >= balance ? 'wiped' : 'verdict',
				out: { times: [exposure / balance, 'dec1'], margin: [margin, 'usd0'], loss: [loss, 'usd0'], pct: [(100 * loss) / balance, 'pct'], wipe: [balance / (lots * 10), 'int'] },
			};
		},
	},
	/** Overnight interest on 0.1 lot (10,000 units): the rate gap, minus what the broker keeps on each side. */
	swap: {
		fields: [f('base', 0, 15, 0.25, 4, 'pct2'), f('quote', 0, 15, 0.25, 1.5, 'pct2'), f('keep', 0, 3, 0.25, 1, 'pct2'), f('nights', 1, 90, 1, 30, 'int')],
		solve: ({ base, quote, keep, nights }) => {
			const interest = (rate: number) => (10000 * rate * nights) / 36000;
			const [long, short] = [interest(base - quote - keep), interest(quote - base - keep)];
			return { bars: [{ id: 'longBar', amount: [long, 'usd'], tone: long < 0 ? 'down' : 'up' }, { id: 'shortBar', amount: [short, 'usd'], tone: short < 0 ? 'down' : 'up' }], text: long > 0 ? 'long' : short > 0 ? 'short' : 'both', out: { long: [Math.abs(long), 'usd'], short: [Math.abs(short), 'usd'], gap: [Math.abs(base - quote), 'pct2'] } };
		},
	},
	/** The dollar index: a weighted product of six currencies. The four smallest move together here. */
	dxy: {
		fields: [f('euro', -5, 5, 0.5, 2, 'pct1'), f('yen', -5, 5, 0.5, -3, 'pct1'), f('pound', -5, 5, 0.5, 0.5, 'pct1'), f('rest', -5, 5, 0.5, 0, 'pct1')],
		solve: (v) => {
			const weights = { euro: 57.6, yen: 13.6, pound: 11.9, rest: 16.9 };
			const bars = Object.entries(weights).map(([id, w]) => ({ id: `${id}Bar`, amount: [(w * v[id]) / 100, 'dec2'] as Amount, tone: v[id] < 0 ? 'down' as const : 'up' as const }));
			const total = 100 * (Object.entries(weights).reduce((p, [id, w]) => p * Math.pow(1 + v[id] / 100, w / 100), 1) - 1);
			return { bars, text: v.euro * total < 0 ? 'against' : 'verdict', out: { total: [total, 'pct2'], index: [100 + total, 'dec2'] } };
		},
	},
	/** Lots from the risk: money at risk divided by the stop in pips. EUR/USD at 1.10. */
	fxsize: {
		fields: [f('balance', 200, 20000, 100, 2000, 'usd0'), f('risk', 0.25, 5, 0.25, 1, 'pct2'), f('stop', 5, 150, 1, 25, 'int')],
		solve: ({ balance, risk, stop }) => {
			const money = (balance * risk) / 100;
			const lots = Math.floor(money / (stop * 10) * 100 + 1e-9) / 100;
			const exposure = lots * 110000;
			return { bars: [{ id: 'balanceBar', amount: [balance, 'usd0'], tone: 'level' }, { id: 'exposureBar', amount: [exposure, 'usd0'], tone: 'entry' }], text: lots === 0 ? 'none' : exposure / balance > 10 ? 'big' : 'verdict', out: { money: [money, 'usd'], lots: [lots, 'dec2'], real: [lots * 10 * stop, 'usd'], times: [exposure / balance, 'dec1'], least: [stop * 0.1, 'usd'] } };
		},
	},
	/** Mini dollar futures on B3: 10,000 dollars per contract, 10 reais per point. */
	minidollar: {
		fields: [f('contracts', 1, 10, 1, 1, 'int'), f('points', -100, 100, 0.5, -30, 'dec1'), f('money', 500, 50000, 500, 5000, 'brl0')],
		solve: ({ contracts, points, money }) => {
			const result = contracts * 10 * points;
			return { bars: [{ id: 'moneyBar', amount: [money, 'brl0'], tone: 'level' }, { id: 'resultBar', amount: [result, 'brl0'], tone: result < 0 ? 'down' : 'up' }], text: result < 0 && -result >= money ? 'wiped' : 'verdict', out: { size: [contracts * 10000, 'usd0'], result: [result, 'brl0'], pct: [(100 * result) / money, 'pct1'] } };
		},
	},
	/** Trading costs of a spot account over a month. */
	spotfee: {
		fields: [f('order', 50, 5000, 50, 500, 'cur0'), f('fee', 0, 1, 0.05, 0.25, 'pct2'), f('spread', 0, 1, 0.05, 0.1, 'pct2'), f('trades', 1, 100, 1, 20, 'int')],
		solve: ({ order, fee, spread, trades }) => {
			const each = (order * (2 * fee + spread)) / 100;
			return { bars: [{ id: 'orderBar', amount: [order, 'cur0'], tone: 'level' }, { id: 'costBar', amount: [each * trades, 'cur0'], tone: 'down' }], text: each * trades > order * 0.1 ? 'heavy' : 'light', out: { each: [2 * fee + spread, 'pct2'], cost: [each * trades, 'cur'], pct: [(100 * each * trades) / order, 'pct1'] } };
		},
	},
	/** Funding on a perpetual: charged on the position, felt on the margin. Three payments a day. */
	funding: {
		fields: [f('margin', 50, 5000, 50, 500, 'usd0'), f('lever', 1, 50, 1, 10, 'int'), f('rate', -0.1, 0.3, 0.01, 0.03, 'pct2'), f('days', 1, 60, 1, 15, 'int')],
		solve: ({ margin, lever, rate, days }) => {
			const paid = (margin * lever * rate * 3 * days) / 100;
			return { bars: [{ id: 'marginBar', amount: [margin, 'usd0'], tone: 'level' }, { id: 'fundingBar', amount: [Math.abs(paid), 'usd'], tone: paid < 0 ? 'up' : 'down' }], text: paid < 0 ? 'receive' : paid >= margin ? 'gone' : 'pay', out: { paid: [Math.abs(paid), 'usd'], pct: [Math.abs((100 * paid) / margin), 'pct1'], year: [Math.abs(rate * 3 * 365), 'pct'] } };
		},
	},
	/** How far the price can go against a leveraged position before the exchange closes it. Maintenance margin of 0.5%. */
	liquidation: {
		fields: [f('lever', 2, 100, 1, 25, 'int'), f('day', 1, 15, 0.5, 4, 'pct1')],
		solve: ({ lever, day }) => {
			const room = 100 / lever - 0.5;
			return { bars: [{ id: 'roomBar', amount: [room, 'pct1'], tone: 'entry' }, { id: 'dayBar', amount: [day, 'pct1'], tone: 'down' }], text: room <= day ? 'inside' : room < 3 * day ? 'near' : 'far', out: { room: [room, 'pct1'], price: [50000 * (1 - room / 100), 'usd0'], days: [room / day, 'dec1'] } };
		},
	},
	/** The same market order in a deep and in a shallow book. `depth` is the money resting within 1% of the price. */
	depth: {
		fields: [f('order', 100, 50000, 100, 10000, 'usd0'), f('deep', 1000000, 50000000, 1000000, 20000000, 'usd0'), f('thin', 5000, 500000, 5000, 15000, 'usd0')],
		solve: ({ order, deep, thin }) => {
			const slip = (d: number) => order / d;
			return { bars: [{ id: 'deepBar', amount: [slip(deep), 'pct2'], tone: 'up' }, { id: 'thinBar', amount: [slip(thin), 'pct2'], tone: 'down' }], text: slip(thin) > 0.5 ? 'heavy' : 'light', out: { deep: [(order * slip(deep)) / 100, 'usd'], thin: [(order * slip(thin)) / 100, 'usd'], pct: [slip(thin), 'pct2'] } };
		},
	},
	/** Position size from risk when stops are wide. */
	cryptosize: {
		fields: [f('balance', 100, 20000, 100, 2000, 'cur0'), f('risk', 0.25, 5, 0.25, 1, 'pct2'), f('stop', 1, 30, 0.5, 8, 'pct1')],
		solve: ({ balance, risk, stop }) => {
			const money = (balance * risk) / 100;
			const size = (100 * money) / stop;
			return { bars: [{ id: 'balanceBar', amount: [balance, 'cur0'], tone: 'level' }, { id: 'sizeBar', amount: [size, 'cur0'], tone: 'entry' }], text: size > balance ? 'over' : 'verdict', out: { money: [money, 'cur'], size: [size, 'cur0'], pct: [(100 * size) / balance, 'pct1'], gap: [(size * Math.min(100, stop * 3)) / 100, 'cur'] } };
		},
	},
	/** Mini index: R$ 0.20 per point. The bar shows the smallest day trade margin, R$ 155 per contract. */
	winpoint: {
		fields: [f('level', 100000, 250000, 1000, 167000, 'int'), f('points', -5000, 5000, 5, -800, 'int'), f('contracts', 1, 20, 1, 1, 'int')],
		solve: ({ level, points, contracts }) => {
			const result = points * 0.2 * contracts;
			return { bars: [{ id: 'marginBar', amount: [155 * contracts, 'brl0'], tone: 'level' }, { id: 'resultBar', amount: [result, 'brl0'], tone: result < 0 ? 'down' : 'up' }], text: result < 0 && -result > 155 * contracts ? 'past' : 'verdict', out: { size: [level * 0.2 * contracts, 'brl0'], result: [result, 'brl0'], pct: [(100 * points) / level, 'pct2'] } };
		},
	},
	/** What an ordinary fall does to an account with little more than the minimum margin. Mini index at 167,000 points. */
	minimargin: {
		fields: [f('money', 200, 20000, 100, 1000, 'brl0'), f('contracts', 1, 20, 1, 3, 'int'), f('fall', 0.1, 6, 0.1, 1.5, 'pct1')],
		solve: ({ money, contracts, fall }) => {
			const loss = (contracts * 33400 * fall) / 100;
			return { bars: [{ id: 'needBar', amount: [155 * contracts, 'brl0'], tone: 'level' }, { id: 'moneyBar', amount: [money, 'brl0'], tone: 'entry' }, { id: 'lossBar', amount: [loss, 'brl0'], tone: 'down' }], text: 155 * contracts > money ? 'short' : loss > money ? 'owe' : 'verdict', out: { size: [contracts * 33400, 'brl0'], lever: [(contracts * 33400) / money, 'int'], loss: [loss, 'brl0'], pct: [(100 * loss) / money, 'pct'], owed: [loss - money, 'brl0'] } };
		},
	},
	/** Daily settlement of a long mini index position over three days. */
	settlement: {
		fields: [f('d1', -3000, 3000, 50, -1200, 'int'), f('d2', -3000, 3000, 50, -600, 'int'), f('d3', -3000, 3000, 50, 2400, 'int'), f('contracts', 1, 10, 1, 1, 'int')],
		solve: ({ d1, d2, d3, contracts }) => {
			const k = 0.2 * contracts;
			const worst = Math.min(0, d1 * k, (d1 + d2) * k, (d1 + d2 + d3) * k);
			const day = (id: string, v: number) => ({ id, amount: [v * k, 'brl0'] as [number, 'brl0'], tone: v < 0 ? ('down' as const) : ('up' as const) });
			return { bars: [day('b1', d1), day('b2', d2), day('b3', d3)], text: worst < 0 ? 'verdict' : 'smooth', out: { total: [(d1 + d2 + d3) * k, 'brl0'], worst: [-worst, 'brl0'] } };
		},
	},
	/** Monthly cost of day trading the mini index, 20 days. Slippage in points, for the round trip. */
	minicost: {
		fields: [f('trades', 1, 50, 1, 10, 'int'), f('contracts', 1, 20, 1, 1, 'int'), f('fee', 0.5, 6, 0.1, 0.5, 'brl'), f('slip', 0, 50, 5, 10, 'int'), f('target', 50, 2000, 50, 200, 'int')],
		solve: ({ trades, contracts, fee, slip, target }) => {
			const each = fee + slip * 0.2;
			const share = (100 * each) / (target * 0.2);
			return { bars: [{ id: 'targetBar', amount: [target * 0.2, 'brl'], tone: 'up' }, { id: 'eachBar', amount: [each, 'brl'], tone: 'down' }], text: share > 10 ? 'heavy' : 'light', out: { each: [each, 'brl'], share: [share, 'pct1'], month: [each * contracts * trades * 20, 'brl0'] } };
		},
	},
	/** Win rate a scalp needs only to break even, before and after costs. Mini index, R$ 0.20 per point. */
	scalp: {
		fields: [f('target', 25, 500, 25, 75, 'int'), f('stop', 25, 500, 25, 75, 'int'), f('fee', 0.5, 6, 0.1, 0.5, 'brl'), f('slip', 0, 50, 5, 10, 'int')],
		solve: ({ target, stop, fee, slip }) => {
			const cost = fee / 0.2 + slip;
			const free = (100 * stop) / (target + stop);
			const real = Math.min(100, (100 * (stop + cost)) / (target + stop));
			return { bars: [{ id: 'freeBar', amount: [free, 'pct1'], tone: 'level' }, { id: 'realBar', amount: [real, 'pct1'], tone: 'down' }], text: real >= 65 ? 'hard' : 'verdict', out: { cost: [cost, 'dec1'], real: [real, 'pct1'], extra: [real - free, 'pct1'] } };
		},
	},
	/** Contracts from the ATR stop and the money at risk. */
	winsize: minisize(0.2, [50, 1500, 10, 250], 5),
	wdosize: minisize(10, [1, 40, 0.5, 6], 0.5),
	/** Daily limit in money, for a given number of stops. */
	dayloss: {
		fields: [f('account', 500, 50000, 500, 5000, 'brl0'), f('contracts', 1, 20, 1, 1, 'int'), f('stop', 50, 2000, 50, 250, 'int'), f('losses', 1, 6, 1, 3, 'int')],
		solve: ({ account, contracts, stop, losses }) => {
			const day = contracts * stop * 0.2 * losses;
			const pct = (100 * day) / account;
			return { bars: [{ id: 'accountBar', amount: [account, 'brl0'], tone: 'level' }, { id: 'dayBar', amount: [day, 'brl0'], tone: 'down' }], text: pct > 3 ? 'heavy' : 'verdict', out: { day: [day, 'brl0'], pct: [pct, 'pct1'], each: [contracts * stop * 0.2, 'brl0'], days: [(account * 0.2) / day, 'dec1'] } };
		},
	},
	/** Monthly day trade tax on B3: 20% after earlier day trade losses, minus the 1% already withheld. */
	daytax: {
		fields: [f('gain', 0, 20000, 100, 3000, 'brl0'), f('past', 0, 20000, 100, 1000, 'brl0'), f('held', 0, 500, 5, 40, 'brl0')],
		solve: ({ gain, past, held }) => {
			const base = Math.max(0, gain - past);
			const tax = base * 0.2;
			const due = Math.max(0, tax - held);
			return { bars: [{ id: 'gainBar', amount: [gain, 'brl0'], tone: 'up' }, { id: 'baseBar', amount: [base, 'brl0'], tone: 'level' }, { id: 'dueBar', amount: [due, 'brl0'], tone: 'down' }], text: base === 0 ? 'none' : due === 0 ? 'covered' : due < 10 ? 'small' : 'verdict', out: { base: [base, 'brl0'], tax: [tax, 'brl'], due: [due, 'brl'], left: [Math.max(0, past - gain), 'brl0'], over: [Math.max(0, held - tax), 'brl'] } };
		},
	},
	/** Weighted average cost of two purchases, and the result of selling part of them. */
	avgcost: {
		fields: [f('n1', 100, 1000, 100, 300, 'int'), f('p1', 5, 60, 1, 20, 'brl'), f('n2', 100, 1000, 100, 200, 'int'), f('p2', 5, 60, 1, 25, 'brl'), f('sold', 100, 2000, 100, 200, 'int'), f('price', 5, 60, 1, 24, 'brl')],
		solve: ({ n1, p1, n2, p2, sold, price }) => {
			const avg = (n1 * p1 + n2 * p2) / (n1 + n2);
			const n = Math.min(sold, n1 + n2);
			const gain = n * (price - avg);
			return { bars: [{ id: 'avgBar', amount: [avg, 'brl'], tone: 'level' }, { id: 'priceBar', amount: [price, 'brl'], tone: gain < 0 ? 'down' : 'up' }], text: gain < 0 ? 'loss' : 'verdict', out: { avg: [avg, 'brl'], n: [n, 'int'], gain: [Math.abs(gain), 'brl0'], left: [n1 + n2 - n, 'int'], total: [n * price, 'brl0'] } };
		},
	},
	/** Late payment fine on federal tax: 0.33% a day, up to 20%. Selic interest is left out. */
	latefine: {
		fields: [f('tax', 50, 10000, 50, 800, 'brl0'), f('days', 1, 120, 1, 20, 'int')],
		solve: ({ tax, days }) => {
			const pct = Math.min(20, days * 0.33);
			return { bars: [{ id: 'taxBar', amount: [tax, 'brl0'], tone: 'level' }, { id: 'fineBar', amount: [(tax * pct) / 100, 'brl'], tone: 'down' }], text: pct >= 20 ? 'cap' : 'verdict', out: { pct: [pct, 'pct1'], fine: [(tax * pct) / 100, 'brl'], total: [tax * (1 + pct / 100), 'brl'] } };
		},
	},
	/** Investment abroad: the gain is measured in reais, so the exchange rate is part of it. */
	abroad: {
		fields: [f('put', 500, 20000, 500, 5000, 'usd0'), f('change', -50, 100, 5, 10, 'pct'), f('buy', 4, 8, 0.1, 5, 'brl'), f('sell', 4, 8, 0.1, 5.6, 'brl')],
		solve: ({ put, change, buy, sell }) => {
			const paid = put * buy;
			const got = put * (1 + change / 100) * sell;
			const gain = got - paid;
			return { bars: [{ id: 'paidBar', amount: [paid, 'brl0'], tone: 'level' }, { id: 'gotBar', amount: [got, 'brl0'], tone: gain < 0 ? 'down' : 'up' }], text: gain <= 0 ? 'loss' : change <= 0 ? 'currency' : 'verdict', out: { usd: [(put * change) / 100, 'usd0'], gain: [Math.abs(gain), 'brl0'], tax: [Math.max(0, gain) * 0.15, 'brl0'] } };
		},
	},
	/** Weeks needed to reach 100 trades that follow the rule. */
	hundred: {
		fields: [f('week', 1, 50, 1, 5, 'int'), f('kept', 40, 100, 5, 80, 'pct'), f('off', 0, 16, 1, 6, 'int')],
		solve: ({ week, kept, off }) => {
			const good = (week * kept) / 100;
			const weeks = 100 / good;
			const months = (weeks * 52) / (52 - off) / 4.33;
			return { bars: [{ id: 'allBar', amount: [week * 4.33, 'dec1'], tone: 'level' }, { id: 'goodBar', amount: [good * 4.33, 'dec1'], tone: 'up' }], text: months > 18 ? 'slow' : months < 2 ? 'fast' : 'verdict', out: { months: [months, 'dec1'], good: [good * 4.33, 'dec1'] } };
		},
	},
};
