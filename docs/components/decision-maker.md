---
sidebar_position: 6
title: Decision Maker
---

# Decision Maker

The Decision Maker, known internally as the *Expectator*, decides which stocks are
allowed to trade on a given day. It learns from history one cluster at a time and approves
only those names that show a real, measured edge.

For each cluster produced by the [Market Analyzer](./market-analyzer), it assembles
training samples from price windows — `window` bars of features used to predict outcomes
`horizon` bars ahead — and divides them into training and test sets according to
`train_ratio`. At inference it estimates both the expected return and the win rate for a
ticker within its cluster. A ticker is approved only when it clears every threshold at
once: its expected return must exceed `min_expectation`, its historical win rate must
exceed `min_winrate`, and it must be backed by at least `min_samples` trades before the
figure is trusted. To keep the work bounded, training draws on at most `max_train_tickers`
tickers. The outcome is the limited approve-stocks list, which contains the only names
permitted to enter the market that day. Pro users can train and run the model
themselves <V1 label="pro"/> <V1/>.

:::note Requires clusters
The Decision Maker reads the clusters produced by the Market Analyzer and cannot run
without them.
:::

These options are configured under [Settings → Decision Maker](./settings#decision-maker).
