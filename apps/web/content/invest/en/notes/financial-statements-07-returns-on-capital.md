---
id: "financial-statements-07-returns-on-capital"
locale: "en"
title: "07. Does high ROE mean a good business?"
description: "Decompose ROE and distinguish historical accounting returns from new investment returns."
publishedAt: "2026-09-06"
updatedAt: "2026-09-06"
status: "published"
tags: ["financial-statements", "stocks", "valuation"]
series: "Financial Statements to Stock Valuation"
image: /invest/direction-of-money-financial-health.png
imageAlt: Two independent verification paths recombining inside a valuation range while a failed fragment falls beyond an exit boundary
sources:
  - kind: article
    title: "Return on Capital, Return on Invested Capital and Return on Equity: Measurement and Implications"
    creator: "Aswath Damodaran, NYU Stern"
    url: "https://pages.stern.nyu.edu/~adamodar/pdfiles/papers/returnmeasures.pdf"
---

High return on equity deserves investigation, but a small denominator or substantial leverage can raise it. Hanbit's first-year ROE is 52.9%. Decompose that number before assuming new investment can earn the same return. Amounts are KRW million.

## Match a period's income with a capital base

Net income is 28.8, opening equity is 40, and closing equity is 68.8. Using the simple average of opening and closing equity gives 54.4, so `ROE = 28.8 ÷ 54.4 = 52.9%`. Using closing equity instead produces 41.9%. Comparing those two conventions as if they were identical can distort a ranking.

For a real company with a large midyear share issue or buyback, quarterly or more detailed average balances may be needed. Align earnings attribution with the equity measured. Our simplified company has only ordinary shareholders and no noncontrolling interests.

::simulation{type="compound"}

## Decompose the result

| Component         | Calculation                 |      Result |
| ----------------- | --------------------------- | ----------: |
| Net margin        | 28.8 ÷ 200                  |       14.4% |
| Asset turnover    | 200 ÷ average assets 124.4  | 1.608 times |
| Equity multiplier | 124.4 ÷ average equity 54.4 | 2.287 times |

Multiplying the unrounded components returns 52.9%. This is an arithmetic identity: sales and average assets cancel between the fractions. It helps distinguish margins, sales generated per unit of assets, and the relationship between assets and equity. Measurement choices and leverage are central issues in interpreting accounting returns.[^returns]

Hanbit began with debt of 60 on top of equity of 40. Its small initial equity base and startup financing affect the first-year result. One-off profit or shrinking equity can also raise ROE. If average equity is near zero or negative, inspect the underlying income and equity changes before using the ratio to rank companies.

## ROIC asks a different question

ROIC generally compares after-tax operating profit with invested capital, considering business funding from creditors as well as shareholders. Treatment of excess cash, goodwill, leases, and taxes can change the result.[^returns] Establish those definitions before interpreting a high ROE as evidence of strong operating efficiency.

Rather than inventing a precise invested-capital allocation, consider an independent project: invest another 20 in equipment and working capital to obtain annual incremental after-tax operating profit of 2. Its simple incremental return is 10%, not the historical ROE of 52.9%. A complete decision would also consider the timing of investment, cash recovery, and project risk.

## Keep a short record

When ROE rises, inspect margins, turnover, borrowing, and equity movements separately. Then ask what supports the return on the next unit of investment. Strong past returns, a growing market, and attractive reinvestment opportunities are three different claims. Separating them prepares you to ask whether the share price already assumes all three.

## Continue reading

- [Previous: Where did the money the company earned go?](/en/notes/financial-statements-06-capex-and-free-cash-flow)
- [Next: Is a low P/E stock really cheap?](/en/notes/financial-statements-08-price-and-multiples)
- [Financial statements to stock valuation · full series](/en/series/financial-statements-to-stock-valuation)
- [All Invest series](/en/series)

[^returns]: Aswath Damodaran, NYU Stern, [Return on Capital, Return on Invested Capital and Return on Equity: Measurement and Implications](https://pages.stern.nyu.edu/~adamodar/pdfiles/papers/returnmeasures.pdf). Accounting returns, capital measurement, leverage, and interpretation.
