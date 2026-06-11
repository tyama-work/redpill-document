---
sidebar_position: 2
title: Quick Start
---

# Quick Start

![The live Feed — balance, open positions, and a stream of raised orders per ticker](./images/feed.png)

This guide walks through the path from a fresh install to your first supervised trade.

Begin by installing RED PILL, either as the web application or as a desktop build for
your operating system. On first launch, add your broker API key; it is stored locally on
your device and is never sent to our servers, so keep a backup somewhere safe.

With the key in place, run the
[Initializing schedule](./concepts/scheduler#initializing-schedule). This one-time
sequence sets up the internal bank, fetches historical price data, computes the
indicators, clusters the universe, and trains the approval model, leaving you with a
first working strategy. From there you can open the
[Strategy editor](./concepts/strategy-and-lanes) to adjust that strategy or build your
own from individual [stages](./concepts/stage/overview).

Before committing real capital, validate the strategy with a backtest and review the
resulting [Stats](./components/stats) and [Bank](./components/bank) history. Once the
numbers look reasonable, paper-trade for several days, and only then go live — starting
in human-in-the-loop mode so that each order waits for your approval.
