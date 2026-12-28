# Design standard

The site should feel like a clear textbook whose charts move. Text is calm and plain; colour is saved for meaning.

## Colour

All colours are tokens in `src/styles/tokens.css`, each with a light and a dark value. Never write a colour anywhere else.

| Token | Meaning | Second cue, besides colour |
| --- | --- | --- |
| `--otc-up` | rising candle, target, exempt | hollow candle; dotted line |
| `--otc-down` | falling candle, stop, mistake | solid candle; dashed line |
| `--otc-level` | support, resistance, zones, core ★ | shaded band or label |
| `--otc-entry` / `--otc-accent` | entry, links, buttons, current item | solid line |
| `--otc-ink`, `--otc-text`, `--otc-muted` | headings, body, secondary text | |
| `--otc-paper`, `--otc-panel`, `--otc-panel-2`, `--otc-rule` | page, blocks, controls, borders | |

Colour is never the only cue: every line has a label and its own stroke.

## Type

- Headings and figure titles: Bricolage Grotesque.
- Text, interface and chart labels: Figtree, with tabular figures for numbers.
- Sentence case everywhere. No all-caps labels.

## Charts

- Every lesson that can be drawn has at least one animated scene: `<LessonChart scene="..." />`.
- A scene has 3 to 5 steps. Each step adds one idea and has one caption of up to two sentences, with the point in bold at the start.
- Show the failure too, either as the last step or as a separate tab.
- Order for a trade: context, signal, trigger, then stop and target together, then the result.
- Animation has one job: showing price unfold or a mark appear. No decorative motion.
- Playback starts once when the chart comes into view. The reader can pause, step and replay. With reduced motion, nothing moves by itself. Without JavaScript, the full chart and every caption are visible.
- Every scene is drawn twice, for wide screens and phones. Check that labels do not collide in either.
- Text lives in the JSON of each language, with an `alt.*` description that tells the whole story in words.
- Interactive tools use sliders and buttons that work by keyboard and touch, and answer in words.

Scene kinds: `candles`, `bars` (comparisons and results by trade) and `lines` (account curves and growth).

Scene marks for candles: `zone`, `line` (entry, stop, target, level), `note`, `ring` and `box` (risk, reward). For new kinds of drawing, extend `src/lib/chart.ts` and `ChartSvg.astro` instead of making a one-off.

## Building candle scenes

`walk(start, [[candles, target], ...])` draws a price path through its turning points, and `series` sets each candle by hand. `aggregate` builds a larger timeframe from the same candles. `overlays` adds averages (`sma`, `ema`) and `panel` adds volume or an oscillator below the price.

## Chart labels

`src/lib/labels.ts` moves line, zone and box labels to a clear spot, away from candles. `labelAt` is only a preference. Notes stay at their candle.
