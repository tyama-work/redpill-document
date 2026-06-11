---
sidebar_position: 9
title: Bank
---

# Bank

The Bank is the internal accounting ledger. Every order writes a row, and that ledger is
the single source of truth for your balances, profit and loss, and [Stats](./stats).

![Bank History — every transaction row with cash, invested and total equity](../images/bank.png)

Each transaction is recorded as a `DEPOSIT` or `PAYMENT` row, and every row carries a full
snapshot of the account at that moment: cash balance, invested balance, total equity,
realized and unrealized profit and loss, leverage, and margin used. Writes are directed to
the live `Bank` table during real trading, or to the `PaperBank` table when paper mode is
enabled. The balance bar and the Stats page both read directly from this ledger. Your
starting capital is taken from `cash` in live mode and from `paper_cash` in paper mode.

These options are configured under [Settings → Bank](./settings#bank).
