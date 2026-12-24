---
id: "bond-investing-5-etfs-tips-and-currency"
locale: "ko"
title: "5. 채권 ETF는 무엇을 골라야 할까"
description: "단기·장기·만기형 ETF, TIPS와 변동금리채를 비교하고 분배금과 환율이 수익률에 미치는 영향을 계산합니다."
publishedAt: "2026-09-06"
updatedAt: "2026-09-06"
status: "published"
tags: ["bonds", "us-treasuries", "interest-rates", "real-estate"]
series: "금리에서 시작하는 채권 투자"
image: "/invest/direction-of-money-liquidity-cycle.png"
imageAlt: "넓은 유동성 흐름이 자본지출 적층을 지나 집중된 뒤 여러 시장 경로로 확산되는 장면"
sources:
  - kind: article
    title: "iShares 0–3 Month Treasury Bond ETF · SGOV"
    creator: "BlackRock · iShares"
    url: "https://www.ishares.com/us/products/314116/ishares-0-3-month-treasury-bond-etf"
  - kind: article
    title: "iShares 20+ Year Treasury Bond ETF · TLT"
    creator: "BlackRock · iShares"
    url: "https://www.ishares.com/us/products/239454/ishares-20-year-treasury-bond-etf"
  - kind: article
    title: "Bond Funds and Income Funds"
    creator: "U.S. Securities and Exchange Commission · Investor.gov"
    url: "https://www.investor.gov/introduction-investing/investing-basics/glossary/bond-funds-and-income-funds"
  - kind: article
    title: "Build Better Bond Ladders with iBonds"
    creator: "BlackRock · iShares"
    url: "https://www.ishares.com/us/strategies/bond-etfs/build-better-bond-ladders"
  - kind: article
    title: "Treasury Inflation-Protected Securities (TIPS)"
    creator: "U.S. Department of the Treasury"
    url: "https://www.treasurydirect.gov/marketable-securities/tips/"
  - kind: article
    title: "Floating Rate Notes (FRNs)"
    creator: "U.S. Department of the Treasury"
    url: "https://www.treasurydirect.gov/marketable-securities/floating-rate-notes/"
  - kind: article
    title: "International Investing"
    creator: "U.S. Securities and Exchange Commission · Investor.gov"
    url: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/international-investing"
  - kind: article
    title: "Statement of Additional Information · Currency Hedged ETFs"
    creator: "BlackRock · iShares"
    url: "https://www.ishares.com/us/literature/sai/sai-ishares-currency-hedged-etfs-7-31.pdf"
---

_공식 자료 확인: 2026년 9월 6일. 별도 표시가 없는 수치와 사례는 원리를 설명하기 위한 가정이며 현재 금리나 상품 수익률이 아닙니다._

개별 채권 주문창이 낯설면 ETF가 편해 보인다. 주식처럼 수량을 정해 거래할 수 있고 여러 채권을 묶어 담는다. 다만 “미국 국채 ETF”라는 이름만으로는 가격이 얼마나 흔들릴지 알 수 없다.

## 단기 국채 ETF와 장기 국채 ETF는 용도가 다르다

SGOV는 만기가 0~3개월인 미국 국채에 투자하는 지수를, TLT는 잔존만기 20년 초과 미국 국채가 포함된 지수를 추종한다고 공식 페이지에 설명돼 있다.[^sgov][^tlt] 두 상품 모두 미국 국채를 담지만 만기 구간이 크게 다르다. 여기서는 구조를 비교하는 사례로 이름을 사용한다.

짧은 채권을 자주 교체하는 상품은 금리 변화에 따른 가격 민감도가 상대적으로 작지만, 시장금리가 내려가면 이후 얻는 이자도 빨리 낮아질 수 있다. 긴 채권을 담는 상품은 금리 변화에 가격이 크게 반응할 수 있다. 이자율만 보고 현금 대기용과 장기금리 전망용을 바꿔 쓰지 않아야 한다.[^fund]

개별 채권의 남은 만기는 시간이 흐르면 짧아진다. 반면 일정 만기 구간을 유지하는 일반 채권 ETF는 편입 종목을 교체한다. 내가 10년 보유했다고 해서 펀드가 내 매입액을 정해진 날짜에 상환하는 구조는 아니다.

만기형 ETF는 별도로 구별해야 한다. iShares의 iBonds처럼 정해진 종료 연도를 두는 상품군도 있다. 하지만 종료 연도가 있다는 사실이 특정 금액의 상환을 보장하지는 않는다. 최종 분배금과 만기 직전 현금 운용 방식은 해당 상품 설명서를 읽어야 한다.[^ibonds]

::simulation{type="currency"}

## 분배금이 들어와도 손실일 수 있다

ETF를 100에 샀고 1년 동안 분배금 4를 받았는데 가격이 90이 됐다면, 세금·비용을 제외하고 분배금을 현금으로 보유한 단순 수익률은 `(90 + 4 − 100) / 100 = −6%`다. 매달 돈이 입금됐다는 사실과 투자 전체의 손익은 별개다.

운용사 페이지에서는 SEC 수익률, 과거 분배 기준 수익률, 평균 만기수익률, 듀레이션이 서로 다른 항목으로 표시된다.[^tlt] 같은 기준일과 정의로 비교하고, 어느 수치도 다음 1년의 총수익률을 확정해 주는 숫자로 읽지 않는다.

매수할 때는 시장가격과 순자산가치, 매수·매도 호가 차이, 비용도 확인한다. 거래가 성립하는 가격과 펀드 자산을 평가한 값은 다른 개념이다. 가격을 통제하고 싶다면 지정가를 고려할 수 있지만 원하는 가격에서 체결되지 않을 수 있다.

## 물가가 걱정되면 TIPS가 답일까

TIPS는 미국 소비자물가에 따라 원금이 조정되는 국채다. 만기에는 조정된 원금과 최초 원금 중 큰 금액을 지급하는 장치가 있다.[^tips] 이것이 내가 유통시장에서 지급한 프리미엄까지 보장한다는 뜻은 아니다.

물가연동 구조가 있어도 중간 시장가격은 실질금리 변화에 따라 떨어질 수 있다. TIPS ETF를 사면 개별 채권의 만기 원금 장치를 내 ETF 매입액에 그대로 적용할 수도 없다. 또 미국 물가에 연동된다는 것은 한국의 생활물가를 그대로 보전한다는 뜻이 아니다.[^tips][^fund]

다른 선택지인 미 재무부 FRN은 2년 만기 변동금리채다. 이자는 13주 Treasury Bill 경매금리에 연결되는 지수 부분과 고정 스프레드로 구성되며 분기마다 지급된다.[^frn] 이자율이 조정되므로 고정금리 장기채와 역할이 다르지만, 달러 환율 위험까지 사라지는 것은 아니다.

## 원화로 쓰려는 돈이면 환율 계산이 남는다

해외자산의 수익과 통화 변화는 함께 계좌 성과에 영향을 준다.[^fx] 달러 기준으로 4% 벌었는데 원/달러 환율이 1,400원에서 1,260원으로 10% 하락했다고 하자. 모든 달러 현금흐름을 마지막에 환전한다고 단순화하면 원화 수익률은 다음과 같다.

```text
(1 + 달러 수익률) × (기말 원/달러 환율 ÷ 기초 환율) − 1
= 1.04 × 0.90 − 1
= −6.4%
```

이자가 들어올 때마다 환전했다면 각 환전일을 따로 계산해야 한다. 한국 거래소에서 원화로 매수하는 ETF라고 자동으로 환헤지가 되는 것도 아니다. 상품 설명서에서 환헤지 여부, 대상 통화와 운용 방식을 확인한다.

환헤지는 환율 움직임의 영향을 줄이려는 운용이다. 헤지 거래에도 비용과 불완전하게 맞물릴 위험이 있으며, 금리 위험을 없애주는 것은 아니다. 운용사의 파생상품·환헤지 설명에서도 이런 차이를 확인할 수 있다.[^hedge]

## 상품 이름보다 확인할 여섯 칸

| 항목        | 적어둘 내용                                |
| ----------- | ------------------------------------------ |
| 편입 자산   | 국채인지 회사채인지, 현물인지 파생상품인지 |
| 만기 구조   | 일정 구간 유지인지 종료 연도가 있는지      |
| 금리 민감도 | 최신 듀레이션과 기준일                     |
| 현금흐름    | 분배 정책과 분배금 재투자 여부             |
| 통화        | 자산 통화, 지출 통화, 헤지 방식            |
| 거래 조건   | 호가 차이, 비용, 세금 확인 경로            |

직접 국채, 미국 상장 ETF, 국내 상장 ETF의 세후 결과를 비교하려면 같은 세율을 일괄 적용하지 말고 해당 상품과 계좌의 세금 안내를 따로 확인하자. 이 글의 계산은 모두 세전이며, 절세 문구만으로 상품 구조를 결정하지 않는다. 내가 이해할 수 있는 현금흐름과 감당할 수 있는 가격 변화가 먼저다.

## 이 시리즈의 글

1. [국채라서 샀는데 왜 손실이 날까](/ko/notes/bond-investing-1-price-and-duration)
2. [연준이 금리를 내렸는데 장기금리는 왜 오를까](/ko/notes/bond-investing-2-fed-and-long-rates)
3. [미국 국채 금리가 우리 집 문제로 이어지는 길](/ko/notes/bond-investing-3-mortgages-and-property)
4. [미국 국채를 직접 살 때 주문창에서 읽을 것](/ko/notes/bond-investing-4-buying-treasuries)
5. [채권 ETF는 무엇을 골라야 할까](/ko/notes/bond-investing-5-etfs-tips-and-currency)
6. [금리 예측보다 먼저 만드는 채권 운용 계획](/ko/notes/bond-investing-6-ladders-and-planning)

[^sgov]: BlackRock · iShares, [iShares 0–3 Month Treasury Bond ETF · SGOV](https://www.ishares.com/us/products/314116/ishares-0-3-month-treasury-bond-etf). 2026년 9월 6일 확인.

[^tlt]: BlackRock · iShares, [iShares 20+ Year Treasury Bond ETF · TLT](https://www.ishares.com/us/products/239454/ishares-20-year-treasury-bond-etf). 2026년 9월 6일 확인.

[^fund]: U.S. Securities and Exchange Commission · Investor.gov, [Bond Funds and Income Funds](https://www.investor.gov/introduction-investing/investing-basics/glossary/bond-funds-and-income-funds). 2026년 9월 6일 확인.

[^ibonds]: BlackRock · iShares, [Build Better Bond Ladders with iBonds](https://www.ishares.com/us/strategies/bond-etfs/build-better-bond-ladders). 2026년 9월 6일 확인.

[^tips]: U.S. Department of the Treasury, [Treasury Inflation-Protected Securities (TIPS)](https://www.treasurydirect.gov/marketable-securities/tips/). 2026년 9월 6일 확인.

[^frn]: U.S. Department of the Treasury, [Floating Rate Notes (FRNs)](https://www.treasurydirect.gov/marketable-securities/floating-rate-notes/). 2026년 9월 6일 확인.

[^fx]: U.S. Securities and Exchange Commission · Investor.gov, [International Investing](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/international-investing). 2026년 9월 6일 확인.

[^hedge]: BlackRock · iShares, [Statement of Additional Information · Currency Hedged ETFs](https://www.ishares.com/us/literature/sai/sai-ishares-currency-hedged-etfs-7-31.pdf). 2026년 9월 6일 확인.
