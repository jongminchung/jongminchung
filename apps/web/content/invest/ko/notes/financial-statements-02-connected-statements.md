---
id: "financial-statements-02-connected-statements"
locale: "ko"
title: "02. 재무제표는 어떤 순서로 읽어야 할까"
description: "하나의 거래가 손익·재무상태·현금흐름에 반영되는 과정을 직접 검산합니다."
publishedAt: "2026-09-06"
updatedAt: "2026-09-06"
status: "published"
tags: ["financial-statements", "stocks", "valuation"]
series: "Financial Statements to Stock Valuation"
image: /invest/direction-of-money-financial-health.png
imageAlt: 두 독립 검증 경로가 가치 범위에서 합쳐지고 실패 조각은 출구 경계 아래로 떨어지는 장면
sources:
  - kind: article
    title: "IFRS 10 Consolidated Financial Statements"
    creator: "IFRS Foundation"
    url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-10-consolidated-financial-statements/"
  - kind: article
    title: "IAS 1 Presentation of Financial Statements"
    creator: "IFRS Foundation"
    url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements/"
  - kind: article
    title: "IAS 7 Statement of Cash Flows"
    creator: "IFRS Foundation"
    url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/"
---

손익계산서부터 읽을지 재무상태표부터 읽을지 고민하기 전에 보고서의 범위를 맞추자. 같은 회사 이름이 붙어 있어도 연결과 별도, 분기와 누적, 원과 백만 원을 섞으면 계산은 맞아도 해석은 틀린다.

## 먼저 범위와 날짜를 고정한다

연결재무제표는 지배하는 기업들을 하나의 경제적 실체로 표현하는 구조다.[^group] 별도재무제표의 투자계정과 연결된 자회사 매출을 섞어 비율을 만들지 않는다. 보고서 표지에서 회계기간을, 각 표에서 단위와 연결 여부를 확인한다.

재무상태표는 특정 날짜의 상태를, 손익과 현금흐름은 기간 중 변화를 보여준다. 자본변동표와 주석도 재무제표의 일부다.[^presentation] 특히 “세 개의 표만 보면 된다”는 말 때문에 자본 거래와 회계정책을 빠뜨리지 않아야 한다.

::simulation{type="flow" steps="순이익|비현금 조정|운전자본 조정|영업현금흐름"}

## 한빛공구의 첫해 거래

금액은 모두 백만 원이다. 기초에는 현금 100, 차입금 60, 자본 40만 있다. 아래는 이미 영업을 시작할 준비가 끝난 시점 이후의 한 해다.

| 거래      | 첫해 가정                                   |
| --------- | ------------------------------------------- |
| 상품 매입 | 130을 매입하고 110 지급, 20은 외상          |
| 상품 판매 | 원가 120의 상품을 200에 판매, 150 수금      |
| 운영비    | 현금으로 30 지급                            |
| 설비      | 연초에 40 지급하고 즉시 사용, 연 감가상각 8 |
| 금융비용  | 이자 6 발생·지급, 원금 변동 없음            |
| 세금      | 세전이익의 가상 세율 20%, 7.2 발생·지급     |
| 자본 거래 | 배당·증자 없음, 기타포괄손익 없음           |

설비 감가상각은 판매·관리 목적 비용으로 전액 처리하는 사례다. 부가세, 리스, 외화, 이연법인세, 대손은 여기서 제외한다. 현금흐름에서는 이자와 세금을 영업으로 분류한다고 가정한다. 이 분류를 모든 회사와 모든 회계기간에 적용되는 규칙으로 읽지 않는다.

## 세 표와 자본변동을 맞춘다

손익은 `매출 200 - 매출원가 120 - 운영비 30 - 감가상각 8 = 영업이익 42`다. 이자 6과 세금 7.2를 빼면 순이익은 28.8이다. 주주 거래와 기타포괄손익이 없으므로 기말 자본은 `40 + 28.8 = 68.8`이다.

기말 자산은 현금 56.8, 매출채권 50, 재고 10, 설비 장부액 32로 합계 148.8이다. 부채는 차입금 60과 매입채무 20으로 합계 80이다. `자산 148.8 = 부채 80 + 자본 68.8`이 맞는다.

현금은 영업에서 3.2 감소하고 설비 취득으로 40 감소해 `100 - 3.2 - 40 = 56.8`이 된다. 현금흐름표는 영업·투자·재무 활동을 나누어 현금의 변화를 설명한다.[^cashflow] 이익 28.8과 현금 감소 43.2가 동시에 존재해도 모순이 아니다.

## 실제 보고서로 옮기는 순서

먼저 기말 현금이 재무상태표와 현금흐름표에서 어떻게 연결되는지 확인한다. 현금성자산의 범위가 다르면 관련 주석으로 조정 내역을 찾는다. 다음으로 순이익에서 자본변동표까지 따라가며 배당·증자·기타포괄손익을 구분한다. 마지막으로 전기말이 당기초와 다르면 재작성이나 회계정책 변경 설명을 찾는다.

직접 계산할 때는 단위와 기간을 숫자 옆에 붙인다. 다음 장에서는 손익계산서 안으로 들어가 성장과 이익률의 변화를 나누어 읽는다.

## 이어서 읽기

- [이전: 주식을 산다는 건 기업의 무엇을 사는 걸까](/ko/notes/financial-statements-01-owning-a-business)
- [다음: 매출은 늘었는데 왜 이익은 줄었을까](/ko/notes/financial-statements-03-revenue-and-margins)
- [재무제표에서 주식 가치평가까지 · 전체 시리즈](/ko/series/financial-statements-to-stock-valuation)
- [모든 Invest 시리즈](/ko/series)

[^group]: IFRS Foundation, [IFRS 10 Consolidated Financial Statements](https://www.ifrs.org/issued-standards/list-of-standards/ifrs-10-consolidated-financial-statements/). 지배력에 근거한 연결의 기본 구조.

[^presentation]: IFRS Foundation, [IAS 1 Presentation of Financial Statements](https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements/). 재무제표 전체 구성과 비교정보. 실제 보고서는 적용 기준 및 조기 적용 여부도 확인한다.

[^cashflow]: IFRS Foundation, [IAS 7 Statement of Cash Flows](https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/). 현금흐름의 세 활동 분류와 현금·현금성자산의 연결.
