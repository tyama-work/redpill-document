---
sidebar_position: 1
title: Components
---

# Components

Every part of the RED PILL pipeline is a **component** you configure from the
**Settings** screen. Each article below is one backend module — what it does and its
core options. Options are edited in the app and saved to
`redpill_core/options/<module>.json`.

| Component | Role |
| --- | --- |
| [Settings](./settings) | Edit every component's options |
| [Fetcher](./fetcher) | Pull stock data |
| [Indicator](./indicator) | Compute the columns stages read |
| [Market Analyzer](./market-analyzer) | Cluster & filter the universe |
| [Decision Maker](./decision-maker) | Pick the approved stocks |
| [Broker](./broker) | Place & cancel live orders |
| [Portfolio](./portfolio) | Spread budget across tickers |
| [Bank](./bank) | Record every trade |
| [Stats](./stats) | Metrics from the Bank |
| [Ask AI](./ask-ai) | OpenAI-compatible assistant |
| [News](./news) | Catalyst feeds that affect approval |
