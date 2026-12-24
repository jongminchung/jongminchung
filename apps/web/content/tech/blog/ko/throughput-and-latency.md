---
title: "처리량과 지연 시간"
description: "Little의 법칙, 처리량과 지연 시간의 관계가 보여주듯 동시성은 포화점까지만 유효하고 이후에는 큐가 지연을 비선형적으로 키웁니다."
thesis: "처리량 최적화는 동시성을 계속 늘리는 일이 아니라 지연이 폭증하기 전의 포화점을 찾아 큐를 통제하는 일입니다."
counterargument: "충분한 수평 확장과 자동 스케일링이 있다면 포화점 분석보다 자원을 늘리는 편이 단순하고 경제적이라는 반론이 가능합니다."
publishedAt: "2026-07-04"
updatedAt: "2026-08-28"
verifiedAt: "2026-08-28"
tags: [performance, concurrency, latency, system-design]
status: experimental
publicationStatus: published
sourceUrl: https://github.com/kciter/kciter.github.io/blob/develop/src/materials/throughput-and-latency/index.ts
---

## 개요

Little의 법칙, 동시성과 병렬성, 실행 모델과 사용률 곡선으로 처리량과 지연의 관계를 설명합니다.

이 문서는 원본 자료의 시각적 순서와 상호작용을 보존해 각 개념을 단계별로 살펴본다.

::simulation{type="queue"}

## 출처와 범위

문서와 데모는 kciter 원본의 기술 용어, 코드 링크, 팔레트와 반응형 배치를 기준으로 이관했다.
