export type Locale = "ko" | "en";
export interface Model {
  title: string;
  hint: string;
  input: string;
  min: number;
  max: number;
  initial: number;
  end: number;
  frame: (
    step: number,
    value: number,
  ) => { labels: string[]; values: number[]; detail: string; limit: number };
}

export const kinds = [
  "calculator",
  "pagination",
  "cache",
  "queue",
  "frames",
  "retry",
  "budget",
  "cost",
  "routing",
  "bond",
  "compound",
  "currency",
  "allocation",
  "margin",
  "debt",
  "fees",
  "projection",
  "attention",
  "fitness",
  "flow",
] as const;
export type Kind = (typeof kinds)[number];
export function model(
  kind: Kind,
  locale: Locale,
  steps = "",
  rows = 20,
  pageSize = 5,
  workers = 8,
): Model {
  const t = (ko: string, en: string) => (locale === "ko" ? ko : en);
  const chart = (
    title: string,
    hint: string,
    input: string,
    min: number,
    max: number,
    initial: number,
    end: number,
    labels: string[],
    limit: number,
    values: (step: number, value: number) => number[],
    describe: (step: number, value: number) => string,
  ): Model => ({
    title,
    hint,
    input,
    min,
    max,
    initial,
    end,
    frame: (i, x) => ({ labels, limit, values: values(i, x), detail: describe(i, x) }),
  });
  const year = t("년", " yr");
  switch (kind) {
    case "calculator":
      return chart(
        t("연산자 우선순위", "Operator precedence"),
        t(
          "2 + 3 × x를 후위 표기법으로 평가합니다. 각 단계의 스택을 확인하세요.",
          "Evaluate 2 + 3 × x in postfix order. Watch the operand stack at each step.",
        ),
        "x",
        1,
        9,
        4,
        5,
        [t("스택 아래", "Stack bottom"), t("두 번째", "Second"), t("세 번째", "Third")],
        29,
        (i, x) =>
          [[], [2], [2, 3], [2, 3, x], [2, 3 * x], [2 + 3 * x]][i]?.concat([0, 0, 0]).slice(0, 3) ??
          [],
        (i, x) =>
          [
            "2 + 3 × " + x + " → 2 3 " + x + " × +",
            "push 2",
            "push 3",
            "push " + x,
            "3 × " + x + " = " + 3 * x,
            "2 + " + 3 * x + " = " + (2 + 3 * x),
          ][i] ?? "",
      );
    case "pagination": {
      const ids = Array.from({ length: rows }, (_, i) => i + 1);
      const page = (i: number, x: number, cursor: boolean) => {
        const data =
          i === 0
            ? ids
            : x < 0
              ? ids.slice(-x)
              : [...Array.from({ length: x }, (_, j) => j - x + 1), ...ids];
        const start = i === 0 ? 0 : cursor ? data.indexOf(pageSize + 1) : pageSize;
        return data.slice(start, start + pageSize);
      };
      return chart(
        t("페이지 경계", "Page boundaries"),
        t(
          "첫 페이지를 읽은 뒤 맨 앞의 행을 추가하거나 삭제하세요.",
          "Insert or remove rows at the front after reading page one.",
        ),
        t("행 변화", "Row change"),
        -pageSize,
        pageSize,
        Math.min(2, pageSize),
        2,
        ["Offset", "Cursor"],
        pageSize,
        (i, x) =>
          i === 0
            ? [0, 0]
            : [
                page(i, x, false).filter((id) => id <= pageSize).length,
                page(i, x, true).filter((id) => id <= pageSize).length,
              ],
        (i, x) =>
          [
            t("첫 페이지", "Page one"),
            t("목록 변경 후 다음 페이지 계산", "List changed · compute page two"),
            t("두 번째 페이지", "Page two"),
          ][i] +
          " · " +
          t("중복 행", "Repeated rows") +
          "\nOffset   " +
          page(i, x, false).join("  ") +
          "\nCursor   " +
          page(i, x, true).join("  "),
      );
    }
    case "queue":
      return chart(
        t("처리량과 대기열", "Throughput and backlog"),
        t(
          "작업자 한 명이 매초 한 건을 처리합니다. 유입량과 작업자 수를 바꿔 보세요.",
          "Each worker serves one request per second. Vary arrivals and worker count.",
        ),
        t("요청/초", "Requests/s"),
        1,
        16,
        10,
        12,
        [t("처리 완료", "Completed"), t("대기", "Waiting")],
        192,
        (i, x) => [i * Math.min(workers, x), i * Math.max(0, x - workers)],
        (i, x) =>
          i +
          "s · " +
          t("새 요청의 대기 시간", "New request wait") +
          " " +
          ((i * Math.max(0, x - workers)) / workers).toFixed(2) +
          "s",
      );
    case "cache":
      return chart(
        t("캐시 유효 시간", "Cache freshness"),
        t(
          "매초 요청합니다. CDN은 브라우저의 두 배 동안 응답을 보관합니다.",
          "One request per second. CDN freshness lasts twice as long as browser freshness.",
        ),
        "TTL (s)",
        1,
        8,
        3,
        16,
        ["Browser", "CDN", "Origin"],
        16,
        (i, x) => [i, Math.ceil(i / x), Math.ceil(i / (2 * x))],
        (i, x) =>
          i +
          "s · " +
          t("누적 요청 수", "Cumulative requests") +
          " · " +
          (i === 0
            ? "—"
            : (i - 1) % (2 * x) === 0
              ? "Origin → CDN → Browser"
              : (i - 1) % x === 0
                ? "CDN → Browser"
                : "Browser"),
      );
    case "frames":
      return chart(
        t("프레임 마감 시간", "Frame deadlines"),
        t(
          "60 Hz 화면에서 긴 작업 하나가 렌더링을 막습니다.",
          "A long task blocks rendering on a 60 Hz display.",
        ),
        "CPU (ms)",
        5,
        160,
        75,
        12,
        [t("표시", "Presented"), t("누락", "Missed")],
        12,
        (i, x) => [Math.max(0, i - Math.floor(x * 0.06)), Math.min(i, Math.floor(x * 0.06))],
        (i) => ((i * 1000) / 60).toFixed(1) + " ms",
      );
    case "retry":
      return chart(
        t("재시도 간격", "Retry intervals"),
        t(
          "실패가 계속될 때 다음 요청까지 기다리는 시간을 비교합니다.",
          "Compare time until the next attempt after repeated failures.",
        ),
        t("초기 간격 (초)", "Initial delay (s)"),
        1,
        5,
        2,
        6,
        [t("고정", "Fixed"), t("지수", "Exponential")],
        160,
        (i, x) => (i ? [x, x * 2 ** (i - 1)] : [0, 0]),
        (i) => t("실패 횟수 ", "Failures ") + i + " · s",
      );
    case "budget":
      return chart(
        t("컨텍스트 예산", "Context budget"),
        t(
          "32k 한도에서 매번 같은 크기의 도구 출력을 추가합니다.",
          "Each tool call adds a fixed output to a 32k window.",
        ),
        t("출력 (k)", "Output (k)"),
        1,
        8,
        4,
        12,
        [t("사용", "Used"), t("남음", "Free"), t("초과", "Overflow")],
        64,
        (i, x) => [Math.min(i * x, 32), Math.max(0, 32 - i * x), Math.max(0, i * x - 32)],
        (i, x) => i + " × " + x + "k = " + i * x + "k",
      );
    case "cost":
      return chart(
        t("월간 손익분기점", "Monthly break-even"),
        t(
          "월 정액 20달러와 건당 0.1달러를 비교하는 가상 예시입니다.",
          "Illustrative pricing of $20 per month versus $0.10 per request.",
        ),
        t("건/일", "Calls/day"),
        1,
        20,
        10,
        30,
        [t("정액", "Fixed"), t("종량", "Metered")],
        60,
        (i, x) => [20, i * x * 0.1],
        (i, x) => i + t("일", " d") + " · Δ $" + (i * x * 0.1 - 20).toFixed(2),
      );
    case "routing":
      return chart(
        t("모델 선택과 비용", "Routing and cost"),
        t(
          "요청당 1 또는 5 단위입니다. 고비용 경로의 비중을 바꿔 보세요.",
          "Calls cost one or five units. Vary the share routed to the expensive model.",
        ),
        "%",
        0,
        100,
        30,
        10,
        [t("전체 고비용", "All premium"), t("혼합", "Mixed")],
        500,
        (i, x) => [50 * i, i * (10 + 0.4 * x)],
        (i) => i * 10 + t("건", " calls"),
      );
    case "bond":
      return chart(
        t("할인율과 채권 가격", "Yield and bond price"),
        t(
          "만기 100을 받는 무이표채입니다. 만기까지 남은 기간을 줄여 봅니다.",
          "A zero-coupon bond pays 100 at maturity. Watch the remaining term shrink.",
        ),
        t("연 수익률 (%)", "Annual yield (%)"),
        0,
        12,
        5,
        10,
        [t("액면가", "Face"), t("현재가", "Present value")],
        100,
        (i, x) => [100, 100 / (1 + x / 100) ** (10 - i)],
        (i) => 10 - i + year + " " + t("남음", "left"),
      );
    case "fees":
    case "compound": {
      const fees = kind === "fees";
      return chart(
        fees ? t("비용의 누적", "Fee drag") : t("복리의 누적", "Compounding"),
        fees
          ? t(
              "연 6%에서 매년 비용률만큼 수익률을 차감합니다.",
              "Subtract annual costs from a 6% gross return.",
            )
          : t("원금 100에서 이자를 재투자합니다.", "Reinvest the interest on an initial 100."),
        fees ? t("연 비용 (bp)", "Annual cost (bp)") : t("연 이율 (%)", "Annual rate (%)"),
        0,
        fees ? 300 : 10,
        fees ? 100 : 5,
        20,
        fees
          ? [t("비용 전", "Gross"), t("비용 후", "Net")]
          : [t("단리", "Simple"), t("복리", "Compound")],
        fees ? 325 : 675,
        (i, x) =>
          fees
            ? [100 * 1.06 ** i, 100 * (1.06 - x / 10000) ** i]
            : [100 + i * x, 100 * (1 + x / 100) ** i],
        (i) => i + year,
      );
    }
    case "currency":
      return chart(
        t("환산 가치", "Currency translation"),
        t(
          "외화 자산 가격은 고정하고 환율만 선형으로 변화시킵니다.",
          "Hold the foreign price fixed and vary only the exchange rate linearly.",
        ),
        "Δ FX (%)",
        -30,
        30,
        15,
        12,
        [t("외화", "Foreign"), t("자국 통화", "Domestic")],
        130,
        (i, x) => [100, 100 + (x * i) / 12],
        (i) => i + t("개월", " mo"),
      );
    case "allocation":
      return chart(
        t("비중과 손실", "Exposure and loss"),
        t(
          "하나의 자산이 50% 하락하고 나머지는 그대로인 경우입니다.",
          "One asset drops 50% while the rest stay flat.",
        ),
        t("자산 비중 (%)", "Weight (%)"),
        0,
        100,
        40,
        10,
        [t("자산", "Asset"), t("포트폴리오", "Portfolio")],
        100,
        (i, x) => [100 - i * 5, 100 - (i * x) / 20],
        (i) => "Δ " + -5 * i + "%",
      );
    case "margin":
      return chart(
        t("고정비와 이익", "Fixed costs and profit"),
        t(
          "판매가 10, 변동비 4일 때 판매량에 따른 이익입니다.",
          "Each unit sells for 10 and costs 4 before fixed expenses.",
        ),
        t("고정비", "Fixed cost"),
        0,
        80,
        36,
        12,
        [t("매출", "Sales"), t("비용", "Costs")],
        130,
        (i, x) => [10 * i, x + 4 * i],
        (i, x) => i + t("개 · 이익 ", " units · profit ") + (6 * i - x),
      );
    case "debt":
      return chart(
        t("부채와 상환", "Debt repayment"),
        t(
          "원금 100, 매 기간 이자 1%를 더한 뒤 일정액을 상환합니다.",
          "Start at 100, charge 1% interest each period, then make a fixed payment.",
        ),
        t("상환액", "Payment"),
        0,
        15,
        6,
        20,
        [t("잔액", "Balance"), t("누적 이자", "Interest")],
        125,
        (i, x) => {
          let b = 100,
            total = 0;
          for (let j = 0; j < i; j++) {
            total += b * 0.01;
            b = Math.max(0, b * 1.01 - x);
          }
          return [b, total];
        },
        (i) => String(i),
      );
    case "attention":
      return chart(
        t("어텐션 가중치", "Attention weights"),
        t(
          "세 점수에 softmax를 적용합니다. 온도가 높을수록 차이가 줄어듭니다.",
          "Apply softmax to three scores. Higher temperatures flatten the distribution.",
        ),
        "T × 10",
        1,
        30,
        10,
        10,
        ["A", "B", "C"],
        100,
        (i, x) => {
          const a = [0, i / 5, i / 10].map((v) => Math.exp((v * 10) / x));
          return a.map((v) => (100 * v) / a.reduce((b, c) => b + c, 0));
        },
        (i) => "[0, " + i / 5 + ", " + i / 10 + "] → %",
      );
    case "projection":
      return chart(
        t("원근 투영", "Perspective projection"),
        t(
          "정사각형을 회전하고 카메라 거리를 바꿔 투영을 비교하세요.",
          "Rotate a square and change camera distance to compare projections.",
        ),
        "Z",
        2,
        8,
        4,
        24,
        ["θ"],
        360,
        (i) => [i * 15],
        (i) => i * 15 + "°",
      );
    case "fitness":
      return chart(
        t("선택과 돌연변이", "Selection and mutation"),
        t(
          "8비트 중 1의 수가 적합도입니다. 더 나은 자손만 남깁니다.",
          "Fitness counts set bits. Retain only improvements.",
        ),
        t("돌연변이 (%)", "Mutation (%)"),
        0,
        100,
        20,
        20,
        [t("부모", "Parent"), t("자손", "Child")],
        8,
        (i, x) => {
          let parent = 0,
            child = 0,
            seed = 17;
          for (let j = 1; j <= i; j++) {
            parent = Math.max(parent, child);
            child = 0;
            for (let k = 0; k < 8; k++) {
              seed = (seed * 16807) % 2147483647;
              if (k < parent !== seed % 100 < x) child++;
            }
          }
          return [parent, child];
        },
        (i) => t("세대 ", "Generation ") + i,
      );
    case "flow": {
      const labels = steps.split("|");
      return chart(
        t("단계별 흐름", "Step by step"),
        labels.join(" → "),
        "",
        0,
        0,
        0,
        labels.length - 1,
        labels,
        1,
        (i) => labels.map((_, j) => Number(j <= i)),
        (i) => labels[i] ?? "",
      );
    }
  }
}
