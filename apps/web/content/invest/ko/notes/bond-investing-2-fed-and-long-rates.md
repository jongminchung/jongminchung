---
id: "bond-investing-2-fed-and-long-rates"
locale: "ko"
title: "2. 연준이 금리를 내렸는데 장기금리는 왜 오를까"
description: "정책금리와 장기금리의 차이, 기간 프리미엄, QE·QT와 수익률곡선을 투자자의 관점에서 읽습니다."
publishedAt: "2026-09-06"
updatedAt: "2026-09-06"
status: "published"
tags: ["bonds", "us-treasuries", "interest-rates", "real-estate"]
series: "금리에서 시작하는 채권 투자"
image: "/invest/direction-of-money-liquidity-cycle.png"
imageAlt: "넓은 유동성 흐름이 자본지출 적층을 지나 집중된 뒤 여러 시장 경로로 확산되는 장면"
sources:
  - kind: article
    title: "Monetary Policy: What Are Its Goals? How Does It Work?"
    creator: "Board of Governors of the Federal Reserve System"
    url: "https://www.federalreserve.gov/monetarypolicy/monetary-policy-what-are-its-goals-how-does-it-work.htm"
  - kind: article
    title: "Treasury Term Premia"
    creator: "Federal Reserve Bank of New York"
    url: "https://www.newyorkfed.org/research/data_indicators/term-premia-tabs"
  - kind: article
    title: "FOMC Meeting Calendars and Information"
    creator: "Board of Governors of the Federal Reserve System"
    url: "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm"
  - kind: article
    title: "The Effect of the Federal Reserve’s Securities Holdings on Longer-term Interest Rates"
    creator: "Board of Governors of the Federal Reserve System"
    url: "https://www.federalreserve.gov/econres/notes/feds-notes/effect-of-the-federal-reserves-securities-holdings-on-longer-term-interest-rates-20170420.html"
  - kind: article
    title: "10-Year Treasury Constant Maturity Rate · DGS10"
    creator: "Board of Governors of the Federal Reserve System · FRED"
    url: "https://fred.stlouisfed.org/series/DGS10"
---

_공식 자료 확인: 2026년 9월 6일. 별도 표시가 없는 수치와 사례는 원리를 설명하기 위한 가정이며 현재 금리나 상품 수익률이 아닙니다._

연준의 금리 인하 뉴스를 보고 장기 국채를 샀다. 그런데 다음 날 10년물 금리가 오르고 채권 가격은 떨어진다. 뉴스를 반대로 읽은 걸까.

연준이 결정한 금리와 내가 산 채권의 수익률이 다른 숫자라는 데서 시작하면 이해하기 쉽다. FOMC가 정하는 것은 연방기금금리의 목표 범위다. 장기금리는 앞으로의 정책과 경제를 시장이 어떻게 예상하는지까지 반영한다.[^fed]

## 오늘의 금리와 앞으로 10년의 금리

장기금리를 이해하는 출발점은 미래 단기금리의 예상 경로에 장기간 보유하는 위험에 대한 보상을 더하는 것이다. 만기와 모형에 따라 계산은 달라지지만, 뉴욕 연은의 ACM 자료는 국채 수익률에서 이런 기간 프리미엄을 추정해 보여준다. 관측된 확정값이 아니라 모형 추정치라는 점이 중요하다.[^acm]

설명용으로 장기금리를 두 항목의 합으로 단순화해 보자.

| 상황                                       | 미래 단기금리의 예상 평균 | 기간 프리미엄 | 단순화한 장기금리 |
| ------------------------------------------ | ------------------------- | ------------- | ----------------- |
| 변화 전                                    | 3.5%                      | 0.5%          | 4.0%              |
| 인하 기대는 커졌지만 장기 위험 보상도 상승 | 3.2%                      | 1.0%          | 4.2%              |

연준이 완화할 것이라는 기대가 커져도 두 번째 항목이 더 많이 오르면 장기금리는 상승할 수 있다. 이 표는 ACM 모형을 계산한 결과가 아니라 두 힘이 반대로 움직일 수 있음을 보여주는 가정이다.

인플레이션이나 국채 공급에 대한 우려가 커졌다는 해석도 이런 틀에서 검토할 수 있다. 다만 금리가 오른 하루를 두고 원인이 하나였다고 확정하기는 어렵다. 실제 자료에서 어떤 만기 구간이 움직였는지부터 봐야 한다.

::simulation{type="bond"}

## 발표보다 예상과의 차이가 중요할 때

이미 여러 차례 인하를 기대하던 시장에 한 번의 인하가 발표됐다면, 새 정보는 인하 자체보다 이후 설명일 수 있다. 추가 인하가 예상보다 적을 것이라는 해석이 나오면 장기채의 가격 반응도 달라진다.

FOMC 자료를 볼 때는 성명서, 경제전망이 발표된 회의라면 전망자료, 기자회견을 나눠 읽는다. 연준의 공식 일정 페이지에서 각 회의의 자료로 이동할 수 있다. 전망은 조건부 판단이므로 미래 금리표처럼 확정해 사용하는 것은 피한다.[^fomc]

“이번에 내렸다”와 “앞으로 얼마나 더 내릴 것인가”를 별도 문장으로 적으면 투자 판단도 덜 엉킨다. 장기채를 사는 이유가 두 번째 문장이라면, 첫 번째 뉴스가 나왔다고 매수 근거가 자동으로 완성된 것은 아니다.

## QE와 QT도 함께 읽어야 한다

연준은 정책금리뿐 아니라 보유 증권을 통해서도 장기금리에 영향을 줄 수 있다. 연준 연구는 증권 매입이 미래 정책 경로에 관한 신호를 주거나, 민간이 보유해야 하는 장기 위험의 양을 바꾸는 경로를 설명한다.[^qe]

QE는 이런 자산 매입을 통한 완화와 연결되고, QT는 보유자산 축소와 연결된다. 다만 보유자산이 줄었다고 특정 만기의 국채금리가 반드시 일정 폭 오른다는 기계적인 관계는 아니다. 재무부의 발행 구조, 민간 수요, 정책 기대가 함께 바뀐다.

이 글은 현재 연준이 어느 규모로 매입하거나 축소하고 있다는 주장을 하지 않는다. 투자 시점의 운영 방침은 최신 FOMC 자료에서 확인하고, 과거 제도의 설명과 현재 결정을 구별해야 한다.[^fomc]

## 수익률곡선은 어느 구간을 샀는지 알려준다

수익률곡선은 만기별 수익률을 한 줄로 그린 것이다. 2년물과 10년물이 같은 폭으로 움직일 이유는 없다. 짧은 금리가 내리는 동안 긴 금리가 오르면 단기채와 장기채의 결과도 다르다.

FRED의 DGS10은 10년 일정 만기 국채 수익률 자료다. 특정 채권의 매수 호가나 10년물 ETF의 수익률이 아니다. 뉴스를 확인할 때는 비교 기준으로 쓰되, 주문 전에는 실제 상품의 가격과 수익률을 다시 봐야 한다.[^dgs10]

이번 주에는 “연준 인하니까 장기채 매수” 대신 세 줄을 기록해 보자. 시장이 예상하던 경로, 내가 다르게 보는 이유, 내 예상이 틀렸을 때 감당할 가격 변화다. 세 번째 줄을 쓰기 어렵다면 첫 편의 듀레이션 계산부터 돌아가는 편이 낫다.

## 이 시리즈의 글

1. [국채라서 샀는데 왜 손실이 날까](/ko/notes/bond-investing-1-price-and-duration)
2. [연준이 금리를 내렸는데 장기금리는 왜 오를까](/ko/notes/bond-investing-2-fed-and-long-rates)
3. [미국 국채 금리가 우리 집 문제로 이어지는 길](/ko/notes/bond-investing-3-mortgages-and-property)
4. [미국 국채를 직접 살 때 주문창에서 읽을 것](/ko/notes/bond-investing-4-buying-treasuries)
5. [채권 ETF는 무엇을 골라야 할까](/ko/notes/bond-investing-5-etfs-tips-and-currency)
6. [금리 예측보다 먼저 만드는 채권 운용 계획](/ko/notes/bond-investing-6-ladders-and-planning)

[^fed]: Board of Governors of the Federal Reserve System, [Monetary Policy: What Are Its Goals? How Does It Work?](https://www.federalreserve.gov/monetarypolicy/monetary-policy-what-are-its-goals-how-does-it-work.htm). 2026년 9월 6일 확인.

[^acm]: Federal Reserve Bank of New York, [Treasury Term Premia](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs). 2026년 9월 6일 확인.

[^fomc]: Board of Governors of the Federal Reserve System, [FOMC Meeting Calendars and Information](https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm). 2026년 9월 6일 확인.

[^qe]: Board of Governors of the Federal Reserve System, [The Effect of the Federal Reserve’s Securities Holdings on Longer-term Interest Rates](https://www.federalreserve.gov/econres/notes/feds-notes/effect-of-the-federal-reserves-securities-holdings-on-longer-term-interest-rates-20170420.html). 2026년 9월 6일 확인.

[^dgs10]: Board of Governors of the Federal Reserve System · FRED, [10-Year Treasury Constant Maturity Rate · DGS10](https://fred.stlouisfed.org/series/DGS10). 2026년 9월 6일 확인.
