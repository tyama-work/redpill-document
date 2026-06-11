---
sidebar_position: 4
title: Indicator
---

# Indicator

The Indicator turns raw price bars into the columns that stages read. Each indicator is
computed once and stored alongside the price data, so a strategy can reference it simply
by name.

One column is produced per indicator on every ticker's data. During live trading only the
most recent `update_window` bars are recomputed, which keeps each step fast, whereas the
initial run fills the entire history. Column names are predictable and encode both the
indicator and its period, so a stage that needs `EMA_20` or `RSI_14` reads exactly that
column.

The available indicators are listed below; the `*` in each name is the period, as in
`EMA_20`, `ATR_14`, or `BB_Upper_100`.

| Column | Indicator |
| --- | --- |
| `EMA_*` | Exponential moving average |
| `SMA` | Simple moving average |
| `RSI_*` | Relative strength index |
| `ATR_*` | Average true range (volatility) |
| `BB_Upper_* / BB_Middle_* / BB_Lower_*` | Bollinger Bands |
| `BB_BandWidth_*` | Bollinger band width |
| `Slope_*` | Slope of a series |

These options are configured under [Settings → Indicator](./settings#indicator).
