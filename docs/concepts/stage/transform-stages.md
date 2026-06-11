---
sidebar_position: 2
title: Transform Stages
---

# Transform Stages

A transform stage **builds a new column** from existing data so later stages can read
it. Most take three parameters:

| Param | Meaning |
| --- | --- |
| `from` | source column |
| `to` | destination column (where the result is written) |
| `constant_number` | the scalar operand (or another column) |

## Core transforms

| Stage | What it does |
| --- | --- |
| **Add** | `to = from + constant` |
| **Subtract** | `to = from − constant` |
| **Multiply** | `to = from × constant` |
| **Slope** | slope of `from` over a window |
| **LinearRegression** | fit `from` over a window (slope / intercept / predicted) |
| **Max** | rolling maximum of `from` |
| **Min** | rolling minimum of `from` |

## More transforms

| Stage | What it does | Why useful |
| --- | --- | --- |
| **Divide / Ratio** | `to = from / constant` (or `/ other_col`) | Spread ratios, normalize price-to-indicator |
| **Normalize / ZScore** | `(from − rolling_mean) / rolling_std` | Makes thresholds comparable across tickers |
| **MinMaxScale** | scale `from` into 0–1 over a window | Comparable RSI-vs-bandwidth style logic |
| **Diff / RateOfChange** | `from − from.shift(n)` or pct change | Momentum primitive feeding detect stages |
| **RollingMean / EMA** | smoothing as a stage | Build moving averages inline |
| **RollingStd / Volatility** | dispersion over a window | Volatility gating |
| **Abs** | absolute value | Distance / spread magnitude |
| **Clip** | clamp to `[min, max]` | Tame outliers before regression |
| **Cumulative** | cumsum / running total | Equity-like or volume accumulation |
| **Shift / Lag** | offset by `n` bars | Align two series for cross logic |
| **Quantile / Percentile** | rolling percentile rank of `from` | "Is the current value in the top X% of the last N bars?" |

:::note
Transform stages write back into the dataframe. Place them **before** the detect stages
that read their `to` column.
:::
