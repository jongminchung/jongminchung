---
id: "financial-statements-06-capex-and-free-cash-flow"
locale: "en"
title: "06. Where did the money the company earned go?"
description: "Connect depreciation, capital expenditure, and maintenance spending to free cash flow."
publishedAt: "2026-09-06"
updatedAt: "2026-09-06"
status: "published"
tags: ["financial-statements", "stocks", "valuation"]
series: "Financial Statements to Stock Valuation"
image: /invest/direction-of-money-financial-health.png
imageAlt: Two independent verification paths recombining inside a valuation range while a failed fragment falls beyond an exit boundary
sources:
  - kind: article
    title: "IAS 16 Property, Plant and Equipment"
    creator: "IFRS Foundation"
    url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/"
  - kind: article
    title: "IAS 7 Statement of Cash Flows"
    creator: "IFRS Foundation"
    url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/"
  - kind: article
    title: "Non-GAAP Financial Measures"
    creator: "SEC"
    url: "https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures"
---

Falling cash is not automatically waste: equipment purchased today may work for years. Calling spending an investment does not establish that it earns a good return either. Follow Hanbit's equipment purchase of 40 through expense, cash flow, and the remaining asset. Amounts are KRW million.

## Payment and expense occur on different schedules

Hanbit buys sales and administration equipment at the start of the year and immediately puts it into use. With an assumed five-year life, zero residual value, and straight-line depreciation, annual depreciation is 8 and ending carrying value is 32. In this distributor example depreciation is an administration expense; in other settings an asset's use can lead to inclusion in inventory cost.[^ppe]

| Statement view                         | First-year amount |
| -------------------------------------- | ----------------: |
| Depreciation expense                   |                 8 |
| Investing cash outflow for acquisition |                40 |
| Ending net equipment                   |                32 |

Adding depreciation back in indirect operating cash flow reverses a noncash expense in that reconciliation. It does not make the equipment free. The payment of 40 remains in investing cash flow.[^cashflow]

::simulation{type="flow" steps="Operating cash flow 120|Capex −45|Free cash flow 75"}

## Define free cash flow before calculating it

Using the simple definition `operating cash flow − capital expenditure`, Hanbit's FCF is `−3.2 − 40 = −43.2`. Operations and equipment purchases together reduce opening cash from 100 to 56.8. FCF has no single uniform definition, so inspect a company's adjustments before comparing it with peers.[^fcf]

This measure is not the FCFF used in the later enterprise valuation. Our operating cash flow includes interest paid of 6. A cash flow for all capital providers must remove financing effects, deduct appropriate reinvestment, and use a matching discount rate. Substituting this simple FCF into an enterprise valuation without checking its scope would mix definitions.

For the same first year, simplified FCFF is `EBIT × (1 − tax rate) + depreciation − capex − increase in working capital`. Keeping the assumed 20% tax rate gives `42 × 0.8 + 8 − 40 − 40 = −38.4`. This also equals simple FCF of −43.2 plus after-tax interest of `6 × 0.8 = 4.8`. It remains a negative first-year cash flow; the stable FCFF of 10 in chapter nine is a separate future assumption.

## Maintenance and growth spending require evidence

Excluding all 40 as growth investment makes the cash profile look easier. But without that equipment, current operations might not function. Distinguish spending needed to sustain the business from spending intended to expand it. If the company does not disclose the split, do not present an exact allocation as an established fact.

Consider a separate next-year scenario: net income remains 28.8, depreciation stays 8, and working capital does not increase. Operating cash flow becomes 36.8. If replacement investment is only 8, simple FCF is 28.8. If working capital instead rises by another 40 and equipment spending is again 40, FCF returns to −43.2.

The same profit can produce very different available cash. The favorable scenario is not an automatic forecast. If growing sales keep requiring more inventory and customer credit, assuming zero working capital investment needs justification. Read investment plans alongside collection patterns.

## Keep a short record

Place equipment purchases, intangible asset spending, acquisitions, and lease-related payments next to operating cash flow. Identify which appear in the company's reported FCF. Then connect each major investment with its expected incremental cash and the date that cash should begin. “Cash fell because of investment” is only the start of the explanation.

## Continue reading

- [Previous: Does more debt always mean more danger?](/en/notes/financial-statements-05-debt-and-solvency)
- [Next: Does high ROE mean a good business?](/en/notes/financial-statements-07-returns-on-capital)
- [Financial statements to stock valuation · full series](/en/series/financial-statements-to-stock-valuation)
- [All Invest series](/en/series)

[^ppe]: IFRS Foundation, [IAS 16 Property, Plant and Equipment](https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/). Asset recognition, measurement, and depreciation; useful life and residual value here are assumptions.

[^cashflow]: IFRS Foundation, [IAS 7 Statement of Cash Flows](https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/). Noncash adjustments and cash flow classification.

[^fcf]: SEC, [Non-GAAP Financial Measures](https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures). Question 102.07 addresses the absence of a uniform FCF definition.
