---
sidebar_position: 8
title: Portfolio
---

# Portfolio

The Portfolio tracks what you currently hold and decides how much to buy for each new
position.

![The Portfolio view — current holdings; select one to see its history](../images/portfolio.png)

Position sizing follows a simple rule: the budget for each slot is the smaller of your
cash cap and the broker's buying power, divided by `diversion_num`.

```text
cap        = paper_cash (paper) or cash (live)      ← from the Bank
effective  = min(cap, broker buying power)
per slot   = effective / diversion_num
```

In this way the budget is spread across up to `diversion_num` names, and no order is ever
larger than the broker can fill. The number of holdings is capped at
`max_approval_ticker_num` approved tickers. As orders are submitted, filled, cancelled, or
sold, the Portfolio occupies or frees a slot and updates the available cash accordingly,
and it reconciles with the broker so that the app's view of your positions always matches
reality. Trading is confined to the window between `start_time` and `trade_end`.

These options are configured under [Settings → Portfolio](./settings#portfolio).
