---
sidebar_position: 5
title: Market Analyzer
---

# Market Analyzer

The Market Analyzer examines the whole universe on a long timeframe, discards the names
you should not trade, and groups the rest into clusters that later determine which
strategy applies.

![The Cluster view — each column is a cluster, listing the tickers grouped into it](../images/cluster.png)

For each ticker it builds a small feature set — mean price, mean volume, and ATR
volatility measured over the last `analyze_span` bars. It then removes unsuitable names
through a trade-filter policy: stocks priced above the `cutoff_price_pct` percentile are
considered too expensive, those whose volatility falls below `cutoff_atr_ratio` of price
are too quiet, and those whose average volume is below `cutoff_volume_min` are too thin to
trade. The survivors are grouped into `n_clusters` clusters using K-means, and each
cluster is assigned a meaning and, over time, a win rate. The finished clusters are saved
to disk for the next steps to read. Because this analysis runs on daily bars, the grouping
reflects long-context behaviour, well above the interval you actually trade.

Clusters are how RED PILL assigns the right strategy to the right kind of stock, and they
are the prerequisite input for the [Decision Maker](./decision-maker), which cannot run
until they exist.

These options are configured under [Settings → Market Analyzer](./settings#market-analyzer).
