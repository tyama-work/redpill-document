---
sidebar_position: 1
title: Scheduler
---

# Scheduler

The scheduler runs the trading day as a sequence of blocks, organised into three
schedules that execute in order. The **Initializing** schedule runs once at startup, the
**Prestart** schedule runs daily before the market opens, and the **Each Time Interval**
schedule repeats on every trade step while the market is open.

Each block can be enabled, disabled, or replaced <V1/>, and the scheduler also gains
**Routing** <V1/>, a programmable switch that selects between schedules.

---

## Initializing schedule

Run once when the app starts.

```text
[Initialize bank]        Set up the internal bank system.
        │
[Fetch data]             Fetch stock data.
        │
[Update Indicator]       Calculate historical indicators.
        │
[Analyze cluster model]  Build clusters from selected pretrained weights (+5 more (v1.0)).
        │                Pro: train the clustering model and predict.
[Approve decision model] Selected approve-ticker decision model (+5 more (v1.0)).
        │                Pro: train and predict (v1.0).
[Create first Strategy]
        │
[Backtest]
        │
        ▼
   Go to real / paper trade
```

---

## Prestart market schedule

Run daily, before the market opens.

```text
[Materials Evaluate] (v1.5)
        │   News and catalyst feeds are read and ranked by AI (pro) (v1.0),
        │   by a trained light model (v1.0), or by a human. The score affects
        │   which stocks are approved.
[Entry Decision Rule] (v1.0)
        │   Decide whether to enter the market today, comparing VIX / Gold vs SPY.
        │   Skips holidays.
[Market Analyze]
        │   A pretrained model reads long-span context above the trading interval
        │   to estimate the long-context win rate and cluster.
[Waiting Market / Go Premarket]
        │   Wait for the open, or enter premarket (v1.0).
[Create the Approve Stocks]
        │   Predict the decision model to build the limited set of stocks
        │   allowed to enter the market.
        ▼
   Go to Each Time Interval
```

Roadmap markers above: **Materials Evaluate** <V1 label="v1.5"/>, **Entry Decision
Rule** <V1/>, premarket entry <V1/>, AI / trained-model scoring <V1 label="pro"/> <V1/>.

---

## Daily each-time-interval schedule

Run on every trade step while the market is open.

```text
[Update Indicators]              Update the indicators a strategy requires.
        │
[Strategy calculates signal]     All stages run and detect the entry signal.
        │
[Human in the loop / Order to Broker]
        │
[Add held stock to Portfolio] ──▶ [Calculate Exit signal]
        │
[Write the Bank]
```

This is the loop that actually places and closes trades. The **interval** (1m / 5m /
15m / 1h / 1d …) sets how often it runs.
