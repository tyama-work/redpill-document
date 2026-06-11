---
sidebar_position: 2
title: Strategy / Lane
---

# Strategy / Lane

![The Strategy editor — lanes of stages, with the selected stage's options below](../images/strategy.png)

A strategy is the complete set of rules that turns indicator data into a trading
decision. It is organised into **lanes**, and each lane is a sequence of
[stages](./stage/overview) that are evaluated in order. As a stage's condition is met it
contributes its **stage point** to a running total; once that total crosses a configured
threshold, the strategy resolves a position — Long, Short, and so on — and emits the
corresponding order.

Within a lane, stages can be combined in two ways. Sequential stages must fire one after
another, so the signal only advances when each preceding step has already been satisfied.
Parallel stages are grouped and joined by an operator: `OR` resolves as soon as any stage
in the group fires, while `AND` requires every stage in the group before the lane
advances. A stage marked **force**, such as a stop-loss, bypasses this accumulation and
fires directly, which is how protective exits are guaranteed to trigger.

The thresholds themselves are part of the strategy. Each position is defined by a
comparison against the accumulated points — for example, a total of two or more resolves
to Long, while a total of minus one or less resolves to Short. This separation of stages
from thresholds lets the same building blocks express very different behaviour.

The Strategy editor shown above presents one tab per available strategy, such as
*IntraDayStrategy*, *MeanReversionStrategy*, and *TrendFollowStrategy*. Each lane is laid
out as a row of stages, selecting a stage reveals its options below, and the controls at
the edges let you add stages to a lane or add new lanes. Edits are saved per strategy as
a JSON configuration that the engine reloads immediately.
