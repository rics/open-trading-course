/** Plays the chart scenes. Each candle opens, travels to its extremes and closes, like on a live screen. */
const MS_PER_CANDLE = 150;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

interface CandleEl { el: SVGGElement; wick: SVGLineElement; body: SVGRectElement; o: number; h: number; l: number; c: number }

/** Draws a candle at time t (0 = just opened, 1 = closed) and returns the current price position. */
function drawCandle(k: CandleEl, t: number): number {
	// Up candles usually test the low first; down candles, the high.
	const [first, second] = k.c <= k.o ? [k.l, k.h] : [k.h, k.l];
	let now: number;
	if (t >= 1) now = k.c;
	else if (t < 0.3) now = lerp(k.o, first, t / 0.3);
	else if (t < 0.75) now = lerp(first, second, (t - 0.3) / 0.45);
	else now = lerp(second, k.c, (t - 0.75) / 0.25);
	const seen = [k.o, now, ...(t >= 0.3 ? [first] : []), ...(t >= 0.75 ? [second] : [])];
	k.wick.setAttribute('y1', String(Math.min(...seen)));
	k.wick.setAttribute('y2', String(Math.max(...seen)));
	k.body.setAttribute('y', String(Math.min(k.o, now)));
	k.body.setAttribute('height', String(Math.max(1.5, Math.abs(now - k.o))));
	return now;
}

class View {
	step: number;
	playing = false;
	private until: number[];
	private shown: number;
	private charts: { candles: CandleEl[]; tag: SVGGElement | null; tagText: SVGTextElement | null; svg: SVGSVGElement }[];
	private marks: SVGElement[];
	private followers: { el: SVGElement; at: number }[];
	private values: SVGElement[];
	private captions: HTMLElement[];
	private dots: HTMLButtonElement[];
	private play: HTMLButtonElement;
	private frame = 0;
	private timer = 0;

	constructor(readonly root: HTMLElement, private words: DOMStringMap) {
		this.until = root.dataset.until!.split(' ').map(Number);
		this.step = this.until.length;
		this.shown = this.until.at(-1)!;
		this.charts = [...root.querySelectorAll<SVGSVGElement>('svg.chart')].map((svg) => ({
			svg,
			tag: svg.querySelector<SVGGElement>('.price-tag'),
			tagText: svg.querySelector<SVGTextElement>('.price-tag text'),
			candles: [...svg.querySelectorAll<SVGGElement>('.candle')].map((el) => {
				const [o, h, l, c] = el.dataset.y!.split(' ').map(Number);
				return { el, wick: el.querySelector('line')!, body: el.querySelector('rect')!, o, h, l, c };
			}),
		}));
		this.marks = [...root.querySelectorAll<SVGElement>('.mark')];
		this.followers = [...root.querySelectorAll<SVGElement>('[data-follow]')].map((el) => ({ el, at: Number(el.dataset.follow) }));
		this.values = [...root.querySelectorAll<SVGElement>('[data-v]')];
		this.captions = [...root.querySelectorAll<HTMLElement>('.captions li')];
		this.dots = [...root.querySelectorAll<HTMLButtonElement>('.dots button')];
		this.play = root.querySelector<HTMLButtonElement>('.play')!;

		this.play.addEventListener('click', () => (this.playing ? this.stop() : this.start()));
		root.querySelector('.prev')!.addEventListener('click', () => this.manual(this.step - 1));
		root.querySelector('.next')!.addEventListener('click', () => this.manual(this.step + 1));
		this.dots.forEach((d, i) => d.addEventListener('click', () => this.manual(i + 1)));
		this.settle();
	}

	/** The reader took over: go to that step, animate it once and stay there. */
	private manual(step: number) {
		this.stop();
		this.root.querySelector('.captions')!.setAttribute('aria-live', 'polite');
		void this.go(Math.min(Math.max(step, 1), this.until.length));
	}

	start() {
		this.playing = true;
		if (this.step === this.until.length) this.reset();
		this.label();
		void this.run();
	}
	stop() {
		this.playing = false;
		cancelAnimationFrame(this.frame);
		clearTimeout(this.timer);
		if (this.shown !== this.until[this.step - 1]) this.settle();
		this.label();
	}
	private reset() {
		this.step = 0;
		this.shown = -1;
		this.settleCandles(-1);
		this.paint();
	}
	private async run() {
		while (this.playing && this.step < this.until.length) {
			await this.go(this.step + 1);
			if (!this.playing) return;
			const words = this.captions[this.step - 1].textContent!.split(/\s+/).length;
			await new Promise((r) => (this.timer = window.setTimeout(r, this.step === this.until.length ? 0 : 900 + words * 210)));
		}
		this.playing = false;
		this.label();
	}

	private go(step: number): Promise<void> {
		cancelAnimationFrame(this.frame);
		const from = this.shown;
		const to = this.until[step - 1];
		const forward = step > this.step && to > from && !calm.matches;
		this.step = step;
		this.captions.forEach((c, i) => c.classList.toggle('on', i === step - 1));
		this.dots.forEach((d, i) => d.setAttribute('aria-current', i === step - 1 ? 'step' : 'false'));
		if (!forward) {
			this.settle();
			return Promise.resolve();
		}
		return new Promise((done) => {
			let start = 0;
			const tick = (now: number) => {
				start ||= now;
				const progress = (now - start) / MS_PER_CANDLE;
				const i = from + 1 + Math.floor(progress);
				if (i > to) {
					this.settle();
					return done();
				}
				if (i !== this.shown) {
					this.settleCandles(i - 1);
					this.shown = i;
				}
				for (const c of this.charts) {
					const k = c.candles[i];
					k.el.classList.add('on');
					this.moveTag(c, drawCandle(k, progress % 1));
				}
				this.frame = requestAnimationFrame(tick);
			};
			this.frame = requestAnimationFrame(tick);
		});
	}

	private settle() {
		this.shown = this.until[this.step - 1] ?? -1;
		this.settleCandles(this.shown);
		this.paint();
	}
	private settleCandles(last: number) {
		// Averages, volume and oscillators appear when their candle closes.
		for (const f of this.followers) f.el.classList.toggle('on', f.at <= last);
		for (const c of this.charts) {
			c.candles.forEach((k, i) => {
				k.el.classList.toggle('on', i <= last);
				if (i <= last) drawCandle(k, 1);
			});
			if (c.candles[last]) this.moveTag(c, c.candles[last].c);
			c.tag?.classList.toggle('off', last < 0);
		}
	}
	private moveTag(c: (typeof this.charts)[number], y: number) {
		if (!c.tag || !c.tagText) return;
		c.tag.classList.remove('off');
		const d = c.svg.dataset;
		const [min, max, top, bottom] = [d.min, d.max, d.top, d.bottom].map(Number);
		const price = max - ((y - top) / (bottom - top)) * (max - min);
		const digits = max - min < 0.2 ? 3 : 1;
		c.tag.setAttribute('transform', `translate(0 ${y.toFixed(1)})`);
		c.tagText.textContent = price.toLocaleString(document.documentElement.lang, { minimumFractionDigits: digits, maximumFractionDigits: digits });
	}
	private paint() {
		for (const m of this.marks) {
			const hide = m.dataset.hide ? Number(m.dataset.hide) : Infinity;
			m.classList.toggle('on', Number(m.dataset.step) <= this.step && this.step < hide);
		}
		// Order books: bars and quantities take the value of the current step.
		for (const el of this.values) {
			const v = Number(el.dataset.v!.split(' ')[Math.max(this.step, 1) - 1]);
			if (el.tagName === 'text') el.textContent = v ? String(v) : '';
			else el.style.transform = `scaleX(${v})`;
		}
		this.captions.forEach((c, i) => c.classList.toggle('on', i === Math.max(this.step, 1) - 1));
		this.dots.forEach((d, i) => d.setAttribute('aria-current', i === this.step - 1 ? 'step' : 'false'));
		if (!this.playing) this.settleTags();
		this.label();
	}
	private settleTags() {
		for (const c of this.charts) if (c.candles[this.shown]) this.moveTag(c, c.candles[this.shown].c);
	}
	private label() {
		const text = this.playing ? this.words.pause! : this.step === this.until.length ? this.words.replay! : this.words.play!;
		this.play.classList.toggle('playing', this.playing);
		this.play.setAttribute('aria-label', text);
		this.play.querySelector('.label')!.textContent = text;
	}
}

class OtcChart extends HTMLElement {
	private views: View[] = [];
	private ready = false;
	connectedCallback() {
		if (this.ready) return;
		this.ready = true;
		this.classList.add('live');
		this.views = [...this.querySelectorAll<HTMLElement>('.view')].map((v) => new View(v, this.dataset));
		const tabs = [...this.querySelectorAll<HTMLButtonElement>('[role=tab]')];
		const select = (i: number, play: boolean) => {
			this.views.forEach((v, k) => {
				if (k !== i) v.stop();
				v.root.hidden = k !== i;
			});
			tabs.forEach((tab, k) => {
				tab.setAttribute('aria-selected', String(k === i));
				tab.tabIndex = k === i ? 0 : -1;
			});
			if (play && !calm.matches) this.views[i].start();
		};
		tabs.forEach((tab, i) => {
			tab.addEventListener('click', () => select(i, true));
			tab.addEventListener('keydown', (e) => {
				const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
				if (!move) return;
				const next = (i + move + tabs.length) % tabs.length;
				tabs[next].focus();
				select(next, true);
			});
		});
		select(0, false);
		if (calm.matches) return;
		// Play once, when the chart first comes into view.
		const watch = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				watch.disconnect();
				this.views[0].start();
			},
			{ threshold: 0.6 },
		);
		watch.observe(this.querySelector('.stage')!);
	}
}
customElements.define('otc-chart', OtcChart);
