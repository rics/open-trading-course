# Writing guide

## Shape of a lesson

One lesson answers one question, in 3 to 7 minutes of reading.

1. Frontmatter: `lesson`, `title` (same as `curriculum.json`), `question`, `description`, `level`, `minutes`, `tags`, `synonyms`, `prerequisites`.
2. Answer to the question in the first paragraph, with the key phrase in bold.
3. Animated chart.
4. Explanation in short sections.
5. `<Mistake>`: the single most common mistake.
6. `<Exercise>`: something to observe, ideally interactive, with a possible answer.

Ready-made parts, all from `@lesson`: `LessonChart`, `Quiz` (text in `src/quizzes/<set>/`), `Checklist`, `ExpectancyLab`, `CapitalLab`, `StopLab`, `LevelFinder`, `TaxTool`, `OrderLab`, `PositionLab`, `LeverageLab`, `CostLab`, `CandleLab`, `SizeLab`, `SimLab`, `AverageLab`, `StyleLab`, `ReplayLab`, `SampleLab`, `StatsLab`, `PlanBuilder`, `ChartTypeLab`, `TrendLineLab`, `RandomPatternLab`, `ExitLab`, `IndicatorLab`, `FibLab`, `MeasureLab`, `FlowLab`, `FlowMap`, `AuctionLab`, `RuleLab`, `StyleCosts`, `SizingLab`, `RuinLab`, `KellyLab`, `AddLab`, `CorrelationLab`, `RuleGuess`, `StreakLab`, `CalibrationLab`, `FeedLab`, `ImpulseLab`, `OverfitLab`, `SurvivorLab`, `LookAheadLab`, `BrokenLab`, `TradeSheet`, `CalcLab`, `OptionLab` and `SessionLab`. `ChartQuiz` asks a question about charts and reveals what came next; see `src/scenes/swing-quiz/` for the format. Scenes can be `candles`, `bars`, `lines` or `book` (an order book that changes at each step).

Each module closes with `MM/review.mdx`: a quiz of eight questions (`src/quizzes/review-MM/`) that points back to the lessons, and one practical exercise.

The site adds the number, module, previous and next lesson, risk notice and, in Module 19, the accountant notice.

**Setups (Module 14)** follow this order: context, trigger, stop, target, when not to trade, how to test. Rules must be precise enough for two people to mark the same trades.

**Taxes, regulation, costs and contracts** need `reviewed`, `<Sources>` with official links and the date they were checked.

## Voice

- Talk to a beginner as an equal. Explain each term the first time, or link to its lesson.
- Short, direct sentences. Concrete examples with numbers.
- Say what a technique does not show. Separate what the chart records from what we suppose.
- No hype, no jokes about losses, no promises. No em dashes.
- Portuguese: Brazilian, natural, with "você". Keep market terms people really use (candle, stop, pullback) and give the Portuguese word when there is one.
- English: plain and international. Adapt examples and currency when the lesson is not about Brazil.

## Terms

`src/data/glossary.json` holds the official name of each concept in each language. Check it before translating and add new terms with the lesson.

Generic names come first. A term that belongs to an author or school is credited and listed under `synonyms`.
