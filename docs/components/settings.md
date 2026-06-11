---
sidebar_position: 2
title: Settings
---

# Settings

Settings is the control panel for every component. You edit a component's options here;
saving re-validates them and writes the result to `redpill_core/options/<module>.json`.
Invalid keys are rejected, and values are coerced to the right type (interval, time,
nested models) before they are stored.

![The Settings screen — a tab per component; the Fetcher tab is open here](../images/settings.png)

The tables below list the options for each component.

---

## Fetcher

| Option | Default | Meaning |
| --- | --- | --- |
| `interval` | `1m` | Bar size to fetch. |
| `init_year_from` | `1` | Years of history to pull on first run. |

## Indicator

| Option | Default | Meaning |
| --- | --- | --- |
| `interval` | `1m` | Bar size to compute on. |
| `tickers` | `[]` | Tickers to update (empty = all in scope). |
| `update_window` | `20` | How many recent bars to recompute each step. |

## Market Analyzer

| Option | Default | Meaning |
| --- | --- | --- |
| `interval` | `1d` | Bar size for the long-context analysis. |
| `analyze_span` | `20` | Lookback length for the features. |
| `n_clusters` | `8` | Number of clusters to build. |
| `cutoff_price_pct` | `90` | Drop tickers above this price percentile. |
| `cutoff_atr_ratio` | `0.01` | Minimum volatility (ATR / price). |
| `cutoff_volume_min` | `1e6` | Minimum average volume. |

## Decision Maker

| Option | Default | Meaning |
| --- | --- | --- |
| `interval` | `1d` | Bar size for the decision model. |
| `window` | `10` | Feature lookback length. |
| `horizon` | `5` | Bars ahead the model predicts. |
| `train_ratio` | `0.7` | Train / test split. |
| `min_expectation` | `0.001` | Minimum expected edge to approve. |
| `min_winrate` | `0.55` | Minimum historical win rate to approve. |
| `min_samples` | `5` | Minimum trade samples required. |
| `max_train_tickers` | `100` | Cap on the training set size. |

## Broker

| Option | Default | Meaning |
| --- | --- | --- |
| `interval` | `1m` | Trade step size. |
| `safety_entry_price_rate` | `0.5` | Slippage guard on entries. |
| `safety_sell_price_rate` | `0.5` | Slippage guard on exits. |
| `broker_type` | `Alpaca` | Broker backend. |
| `dependent_strategies` | `["IntraDayStrategy"]` | Strategies whose indicators are auto-collected at startup. |

## Portfolio

| Option | Default | Meaning |
| --- | --- | --- |
| `diversion_num` | `10` | How many tickers to spread the budget across. |
| `interval_sec` | `60` | Trade loop period, in seconds. |
| `start_time` | `09:00` | When trading starts. |
| `trade_end` | `10:00` | When new entries stop. |
| `max_approval_ticker_num` | `60` | Cap on approved tickers. |

## Bank

| Option | Default | Meaning |
| --- | --- | --- |
| `cash` | `100000` | Starting real cash. |
| `paper_cash` | `100000` | Starting paper cash. |
| `currency_code` | `USD` | Account currency. |

:::note
**Stats**, **Ask AI**, and **News** have no stored options — Stats is computed from the
[Bank](./bank), and Ask AI reads your local API key.
:::
