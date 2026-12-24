---
id: "etf-choices-2-costs-and-tracking"
locale: "ko"
title: "2. 총보수만 비교하면 놓치는 비용"
description: "펀드 내부 비용과 주문 비용을 구분하고 추적차이·스프레드·보유기간을 함께 계산합니다."
publishedAt: "2026-09-06"
updatedAt: "2026-09-06"
status: "published"
tags: ["etfs", "portfolio", "investment-accounts"]
series: "같은 투자, 다른 결과: ETF와 계좌를 고르는 법"
image: "/invest/direction-of-money-global-portfolio.png"
imageAlt: "서로 다른 시장 신호들이 하나의 정규화 격자를 지나 다섯 포트폴리오 구획으로 배분되는 장면"
sources:
  - kind: article
    title: "Mutual Fund and ETF Fees and Expenses"
    creator: "SEC · Investor.gov"
    url: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/mutual-fund-and-etf-fees-and-expenses-investor-bulletin"
  - kind: article
    title: "중개형 ISA 투자 가이드"
    creator: "삼성자산운용 · Samsung Asset Management"
    url: "https://www.samsungfund.com/etf/pension/isa.do"
  - kind: article
    title: "ETP 종목정보 및 지표 설명"
    creator: "한국거래소 · Korea Exchange"
    url: "https://m.krx.co.kr/contents/02/0204/020401/JHPETP020401M01.jsp"
  - kind: article
    title: "Updated Investor Bulletin: Exchange-Traded Funds (ETFs)"
    creator: "SEC · Investor.gov"
    url: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-24"
---

_공식 자료 확인: 2026년 9월 6일. 상품명으로 명시한 사례 외의 후보와 계산 수치는 설명을 위한 가정입니다._

ETF A의 연간 보수가 B보다 0.05%포인트 낮다. 1천만원을 투자한다면 단순히 계산한 차이는 1년에 5천원이다. 그런데 A를 사는 순간 매수·매도 호가 차이로 수만원이 나간다면 어떨까. 보수가 낮다는 사실은 맞지만, 내 거래까지 싸다는 결론은 아직 이르다.

비용을 읽을 때는 펀드 안에서 빠지는 돈과 내가 주문하면서 내는 돈을 구별하는 편이 편하다. SEC도 운용비용 비율만으로 중개수수료 등 모든 비용을 알 수 있는 것은 아니라고 설명한다.[^fees]

## 비용표와 성적표를 섞지 않는다

투자설명서의 보수·비용 항목에는 무엇이 포함되는지 확인한다. 국내 상품에서는 총보수 외에 기타비용과 매매·중개수수료 항목도 찾아본다. 과거 운용보고서에 나온 실제 비용과 앞으로 적용되는 보수율은 같은 성격의 숫자가 아니다. 보고기간과 비용 기준일을 옆에 적는다.[^isaguide]

그다음 실제 운용 성과를 확인한다. 이 글에서 **추적차이**는 같은 기간 ETF의 NAV 총수익률에서 비교지수 총수익률을 뺀 값으로 정의한다. **추적오차**는 수익률 차이가 얼마나 불규칙하게 흔들리는지를 보는 개념이다. 데이터 제공자가 사용하는 계산 주기와 연율화 방식도 확인해야 한다.[^krx]

가상의 지수가 1년 동안 10.0%, ETF가 비용 반영 후 9.7% 올랐다면 추적차이는 -0.3%포인트다. 이 차이에는 보수 외에도 현금 보유, 매매 시점, 세금 등의 영향이 섞일 수 있다. 여기서 보수 0.1%를 다시 빼고 ‘실제 성과는 9.6%’라고 계산하면 이미 반영된 비용을 또 차감하게 된다.

비용표는 차이가 생긴 이유를 찾는 데 쓰고, 성적표는 결과를 확인하는 데 쓴다. 둘을 무조건 더하지 않는다. 한 해 결과만으로 향후 추종 능력이 고정된다고 보기도 어렵다.

::simulation{type="fees"}

## 주문 한 번에도 가격 차이가 생긴다

같은 순간 매도호가가 10,020원이고 매수호가가 9,980원이라고 하자. 즉시 100주를 사고 곧바로 같은 호가에 팔면 4천원이 줄어든다. 가격 중간값 1만원 기준으로 전체 스프레드는 0.4%다. 왕복 거래를 가정한 값이므로 매수 비용에 0.4%, 매도 비용에 다시 0.4%를 붙이면 안 된다.[^etf]

이 예시의 매수 지출 100만2천원 대비 손실률은 약 0.399%다. 여기에 실제 중개수수료나 환전 비용이 있으면 별도로 더한다. 호가에 보이는 물량보다 큰 주문은 여러 가격에 체결될 수도 있다.

| 항목           | 비교 방법                           |
| -------------- | ----------------------------------- |
| 연간 내부 비용 | 동일한 보고기간과 포함 범위로 비교  |
| 추적차이       | 통화·기간·분배금 재투자 기준을 통일 |
| 매수·매도 호가 | 거래하려는 시간과 수량으로 기록     |
| 중개·환전 비용 | 내 계좌에 실제 적용되는 요율 확인   |

## 얼마나 오래 들고 있을지도 비용이다

앞서 말한 연 0.05%포인트 차이를 1천만원에 적용하면 단순 연간 차이는 5천원이다. 더 싼 ETF로 옮기는 데 총 2만원이 든다면 투자금이 일정하다는 가정에서 회수에 4년이 걸린다. 세금, 가격 변동, 복리 효과를 생략한 계산이지만, 보수 인하 소식만 보고 갈아타기 전에 쓸 만한 질문이다.

비교표에는 가장 낮은 숫자에 동그라미를 치기보다 ‘예상 보유기간’과 ‘교체에 드는 비용’을 같이 적자. 투자한 다음 한 달마다 최저 보수 상품을 찾아다니는 수고까지 감수할 만큼 차이가 큰지도 생각해 볼 수 있다.

## 시리즈 이어 읽기

1. [같은 지수를 추종하는 ETF는 정말 같을까](/ko/notes/etf-choices-1-same-index)
2. [총보수만 비교하면 놓치는 비용](/ko/notes/etf-choices-2-costs-and-tracking)
3. [분배금이 많으면 더 좋은 투자일까](/ko/notes/etf-choices-3-distributions-and-return)
4. [원화로 산 해외 ETF에도 환율이 영향을 줄까](/ko/notes/etf-choices-4-currency-and-hedging)
5. [일반계좌·ISA·연금계좌에서는 무엇을 따로 확인할까](/ko/notes/etf-choices-5-accounts-and-taxes)
6. [내 목적에 맞는 ETF 비교표 완성하기](/ko/notes/etf-choices-6-comparison-sheet)

[^fees]: SEC · Investor.gov, [Mutual Fund and ETF Fees and Expenses](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/mutual-fund-and-etf-fees-and-expenses-investor-bulletin). 2026년 9월 6일 확인.

[^isaguide]: 삼성자산운용 · Samsung Asset Management, [중개형 ISA 투자 가이드](https://www.samsungfund.com/etf/pension/isa.do). 2026년 9월 6일 확인.

[^krx]: 한국거래소 · Korea Exchange, [ETP 종목정보 및 지표 설명](https://m.krx.co.kr/contents/02/0204/020401/JHPETP020401M01.jsp). 2026년 9월 6일 확인.

[^etf]: SEC · Investor.gov, [Updated Investor Bulletin: Exchange-Traded Funds (ETFs)](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-24). 2026년 9월 6일 확인.
