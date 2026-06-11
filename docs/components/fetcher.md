---
sidebar_position: 3
title: Fetcher
---

# Fetcher

The Fetcher downloads price data and keeps your local copy current. It is the first block
of the [Initializing schedule](../concepts/scheduler#initializing-schedule), and every
later component depends on the data it provides.

It downloads OHLCV bars from the market data provider and stores them locally, one file
per ticker and organised by interval. On the very first run it back-loads `init_year_from`
years of history so that indicators and the models have enough context to work with;
thereafter each run performs an incremental update, appending only the new bars rather
than re-downloading the full series. Before trading begins, the Fetcher confirms that the
US market is open today, treating weekends as closed. It also repairs its own data: if a
ticker's file is empty or its `Close` column contains no numeric values, that file is
discarded and the ticker is re-downloaded.

The supported intervals are Tick <V1/>, 1m, 5m, 15m, 1h, 1d, 1w, and 1mo. The interval
you fetch should match what the [Indicator](./indicator) and the trading loop expect.

These options are configured under [Settings → Fetcher](./settings#fetcher).
