---
id: "financial-statements-09-expectations-and-price"
locale: "ko"
title: "09. 좋은 실적을 발표했는데 주가는 왜 떨어질까"
description: "미래 현금흐름으로 가치 범위를 계산하고 현재 가격의 기대를 역산합니다."
publishedAt: "2026-09-06"
updatedAt: "2026-09-06"
status: "published"
tags: ["financial-statements", "stocks", "valuation"]
series: "Financial Statements to Stock Valuation"
image: /invest/direction-of-money-financial-health.png
imageAlt: 두 독립 검증 경로가 가치 범위에서 합쳐지고 실패 조각은 출구 경계 아래로 떨어지는 장면
sources:
  - kind: article
    title: "Valuation"
    creator: "Aswath Damodaran, NYU Stern"
    url: "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/lectures/val.html"
  - kind: article
    title: "Terminal Value Approaches"
    creator: "Aswath Damodaran, NYU Stern"
    url: "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/valquestions/termvalapproaches.htm"
---

실적이 좋아졌는데 주가가 떨어졌다면 먼저 무엇과 비교한 “좋음”인지 묻자. 작년보다 늘어난 이익과 현재 가격을 정당화할 미래 현금은 서로 다른 기준이다. 이 장은 한빛공구의 가정 주가 12,000원에 어떤 기대가 담겨 있는지 역산한다.

## 과거 이익에서 미래 현금으로 넘어간다

첫해 영업현금흐름 −3.2에서 장비 취득 40을 뺀 단순 FCF는 −43.2였다. 이것을 그대로 영구히 반복하거나 순이익 28.8을 영구 현금으로 바꾸어 쓰지 않는다. 여기서는 **첫해 이후 사업이 즉시 안정 상태에 들어간다는 별도 가정**으로, 필요한 재투자를 이미 차감한 다음 해 FCFF를 놓는다.

FCFF는 주주와 채권자 전체에 대응하는 현금흐름이고 이에 맞는 할인율을 적용한다. 자기자본 현금흐름과 자기자본 비용을 쓰는 계산과 구분해야 한다.[^valuation] 아래 할인율은 교육용 숫자이며 한빛공구의 실제 자본비용을 추정한 결과가 아니다.

::simulation{type="flow" steps="주당이익 5|주가수익비율 12배|주가 60"}

## 하나의 가격 대신 조건별 범위를 계산한다

일정 성장 영구모형은 `영업가치 = 다음 해 FCFF ÷ (할인율 − 영구성장률)`이다. 할인율이 성장률보다 커야 하고 장기 성장과 재투자 가정이 함께 성립해야 한다.[^terminal]

| 시나리오 | 다음 해 FCFF | 할인율 | 성장률 | 영업가치 | 주당 지분가치 |
| -------- | -----------: | -----: | -----: | -------: | ------------: |
| 보수적   |            8 |    12% |     1% |    72.73 |    약 4,953원 |
| 기준     |           10 |    10% |     2% |   125.00 |      10,180원 |
| 낙관적   |           12 |     9% |     3% |   200.00 |      17,680원 |

금액은 주당 가격을 제외하면 백만 원이다. 모든 행에서 영업가치에 초과 현금 36.8을 더하고 차입금 60을 뺀 뒤 10,000주로 나눈다. 영업 필요 현금 20은 영업에 남아 있는 자산이므로 다시 더하지 않는다. 기준 행은 `125 + 36.8 − 60 = 101.8`, 주당 10,180원이다.

이 표는 세 가지 가정의 민감도를 함께 보여주는 예시다. 할인율 하나의 효과를 분리하려면 다른 입력을 고정한 표가 추가로 필요하다. 실제 초기 기업에는 안정기에 도달하기 전의 여러 해를 따로 예측하는 편이 더 적절하다. 영구성장률을 높이면서 필요한 재투자를 그대로 두면 가치만 부풀릴 수 있다.

## 현재 가격을 정당화하려면 얼마가 필요할까

주가 12,000원의 시가총액은 120이다. 초과 현금을 차감한 영업가치는 `120 + 60 − 36.8 = 143.2`다. 할인율 10%, 성장률 2%를 고정하면 필요한 다음 해 FCFF는 `143.2 × 8% = 11.456`이다. 기준 가정 10보다 14.56% 많다.

이제 “주가가 싸 보인다”를 “다음 해부터 재투자 후 FCFF 11.456을 지속할 수 있는가”로 바꿔 쓸 수 있다. 고객 회수 기간, 판매 마진, 장비 교체비를 확인할 이유가 가격과 직접 이어진다. 반대로 할인율이나 성장률에 대한 견해가 달라지면 필요한 현금도 달라진다.

## 실적 발표를 읽는 순서

발표 전 자신이 적어둔 매출, 마진, 현금 회수와 회사 전망을 발표 후 숫자와 비교한다. 좋은 실적에도 성장 전망이 약해지거나 필요한 재투자가 커지면 자신의 가치 추정은 내려갈 수 있다. 다만 당일 주가 하락의 원인을 자료 없이 하나로 단정하지 않는다. 금리, 수급, 다른 뉴스가 동시에 바뀔 수 있다.

이번 장의 기록은 단일 목표가가 아니라 입력표다. 각 가정의 근거와 틀렸다고 판단할 조건을 적고, 다음 공시에서 그 조건부터 확인한다.

## 이어서 읽기

- [이전: PER이 낮은 주식은 정말 쌀까](/ko/notes/financial-statements-08-price-and-multiples)
- [다음: 배당·자사주·유상증자는 내 몫을 어떻게 바꿀까](/ko/notes/financial-statements-10-capital-allocation)
- [재무제표에서 주식 가치평가까지 · 전체 시리즈](/ko/series/financial-statements-to-stock-valuation)
- [모든 Invest 시리즈](/ko/series)

[^valuation]: Aswath Damodaran, NYU Stern, [Valuation](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/lectures/val.html). 현금흐름과 할인율의 범위를 맞추는 기업·자기자본 평가 원칙.

[^terminal]: Aswath Damodaran, NYU Stern, [Terminal Value Approaches](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/valquestions/termvalapproaches.htm). 안정 성장 모형, 지속 가능한 성장 및 재투자 가정의 관계.
