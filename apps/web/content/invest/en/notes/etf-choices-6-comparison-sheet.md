---
id: "etf-choices-6-comparison-sheet"
locale: "en"
title: "6. Finish an ETF comparison sheet for your own purpose"
description: "Bring the previous installments into a downloadable worksheet and set purchase, deferral and review rules."
publishedAt: "2026-09-06"
updatedAt: "2026-09-06"
status: "published"
tags: ["etfs", "portfolio", "investment-accounts"]
series: "같은 투자, 다른 결과: ETF와 계좌를 고르는 법"
image: "/invest/direction-of-money-global-portfolio.png"
imageAlt: "Different market signals pass through a common grid into five portfolio compartments"
sources:
  - kind: article
    title: "Nasdaq 100 Covered Call ETF — QYLD"
    creator: "Global X"
    url: "https://www.globalxetfs.com/funds/qyld"
  - kind: article
    title: "Kodex 중개형 ISA 투자 가이드북 — 2026.01"
    creator: "삼성자산운용 · Samsung Asset Management"
    url: "https://www.samsungfund.com/upload/kodex/newsroom/2026011317101936.pdf"
  - kind: article
    title: "iShares Core S&P 500 ETF — Portfolio, Performance and Documents"
    creator: "BlackRock · iShares"
    url: "https://www.ishares.com/us/products/239726/ishares-core-sp-500-etf"
  - kind: article
    title: "ETP 종목정보 및 지표 설명"
    creator: "한국거래소 · Korea Exchange"
    url: "https://m.krx.co.kr/contents/02/0204/020401/JHPETP020401M01.jsp"
---

_Official sources checked September 6, 2026. Unnamed candidates and numerical illustrations are hypothetical._

ETF comparison tables tend to expand. Trading volume joins fees; distribution rates join performance. Yet without the purpose of your money in the first column, more numbers can make the decision harder.

[Download the ETF comparison CSV](/invest/etf-comparison-template-en.csv) and fill in the purpose and spending date before entering any candidate names. This is a blank spreadsheet-compatible worksheet, without live prices or automatic tax calculations.

## Exclude candidates that fail your requirements

Consider a hypothetical reader living in Korea and investing money intended for use in fifteen years. Near-term expenses are funded separately. This decision concerns only the US large-cap equity portion of the plan. All distributions will be reinvested, and the reader is considering a brokerage ISA. This is an exercise, not a universal allocation recommendation.

| Item              | Candidate A                          | Candidate B                       | Candidate C                      |
| ----------------- | ------------------------------------ | --------------------------------- | -------------------------------- |
| Listing market    | Korea                                | Korea                             | United States                    |
| Strategy          | Plain index tracking                 | Index holdings plus written calls | Plain index tracking             |
| Currency exposure | USD, without KRW hedging             | USD, without KRW hedging          | USD                              |
| Cash use          | Reinvestment                         | Promotes large distributions      | Reinvestment                     |
| Current decision  | Continue checking costs and tracking | Exclude: different strategy       | Exclude from direct ISA purchase |

These are fictional candidates. B is excluded because its strategy differs from the intended plain index exposure, not because of its distribution ranking. C fails this account constraint, not a performance test. Verify option-writing mechanics and ISA eligibility in the actual candidate’s official documents.[^globalx][^isabook]

A surviving candidate is not automatically a purchase. Missing cost information or unsuitable quotes for the intended order size can justify deferral. A table that rejects every candidate has still done useful work.

::simulation{type="fees"}

## Put a source and date next to each figure

Record the effective date for fees, measurement period for tracking difference, holdings date for exposures and observation time for quotes. These dates serve different purposes. Last month’s holdings should not be presented as today’s portfolio.

| Evidence                        | Where to check                                    |
| ------------------------------- | ------------------------------------------------- |
| Strategy and risks              | Latest candidate prospectus                       |
| Fees and realized expenses      | Fee schedule and recent operating report          |
| Tracking performance            | NAV return and a matching benchmark               |
| Premiums and trading conditions | KRX indicator definitions and bid/ask quotes      |
| Account requirements            | Provider’s account terms and applicable tax rules |

Downloading holdings files helps move the analysis beyond product names. The official IVV page illustrates how an issuer organizes these materials. Read KRX’s calculation definitions before interpreting its indicators.[^ivv][^krx]

## Count overlapping exposures, not just ETFs

If you already own funds, compare the candidate with the existing portfolio too. Suppose half the money goes to A and half to B. Company X represents 8% of A and 12% of B.

```text
Combined weight of X = 50% × 8% + 50% × 12% = 10%
```

This simple illustration uses physical equity weights. Derivatives and leverage can make holding-value weights insufficient measures of economic exposure. Start with comparable physical funds and matching observation dates. The amount exposed to the same company says more than the number of ETF names in the account.

## Leave a sentence for your future self

Finish with a purchase rationale that can be checked later. “US equity money for use in fifteen years; benchmark and currency exposure match the purpose, and account eligibility is confirmed” is more useful than “looks attractive.”

Add a review date and specific triggers. One possible routine is a six-month document refresh, with an earlier review if benchmark, hedging policy or account conditions change. This is a suggested workflow, not a regulatory schedule. A changing short-term performance ranking need not restart the entire shopping process.

The useful result of these six installments is an explainable decision. Record what you bought, the costs you accepted and when you intend to spend the money. The same worksheet can then serve the next investment decision too.

## Continue the series

1. [Are ETFs tracking the same index really the same?](/en/notes/etf-choices-1-same-index)
2. [The costs a headline expense ratio leaves out](/en/notes/etf-choices-2-costs-and-tracking)
3. [Does a larger distribution mean a better investment?](/en/notes/etf-choices-3-distributions-and-return)
4. [Does currency matter when you buy an overseas ETF in won?](/en/notes/etf-choices-4-currency-and-hedging)
5. [What changes across a regular account, ISA and pension account?](/en/notes/etf-choices-5-accounts-and-taxes)
6. [Finish an ETF comparison sheet for your own purpose](/en/notes/etf-choices-6-comparison-sheet)

[^globalx]: Global X, [Nasdaq 100 Covered Call ETF — QYLD](https://www.globalxetfs.com/funds/qyld). Accessed September 6, 2026.

[^isabook]: 삼성자산운용 · Samsung Asset Management, [Kodex 중개형 ISA 투자 가이드북 — 2026.01](https://www.samsungfund.com/upload/kodex/newsroom/2026011317101936.pdf). Accessed September 6, 2026.

[^ivv]: BlackRock · iShares, [iShares Core S&P 500 ETF — Portfolio, Performance and Documents](https://www.ishares.com/us/products/239726/ishares-core-sp-500-etf). Accessed September 6, 2026.

[^krx]: 한국거래소 · Korea Exchange, [ETP 종목정보 및 지표 설명](https://m.krx.co.kr/contents/02/0204/020401/JHPETP020401M01.jsp). Accessed September 6, 2026.
