# 글별 시각화 적용 현황

한국어와 영어에 동일한 모델을 사용합니다. 아래 경로는 한국어판 기준입니다.

| 글                                                                     | 모델       | 선언 또는 제외 사유                                                                              |
| ---------------------------------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------ |
| invest/ko/notes/bond-investing-1-price-and-duration.md                 | bond       | ::simulation{type="bond"}                                                                        |
| invest/ko/notes/bond-investing-2-fed-and-long-rates.md                 | bond       | ::simulation{type="bond"}                                                                        |
| invest/ko/notes/bond-investing-3-mortgages-and-property.md             | debt       | ::simulation{type="debt"}                                                                        |
| invest/ko/notes/bond-investing-4-buying-treasuries.md                  | bond       | ::simulation{type="bond"}                                                                        |
| invest/ko/notes/bond-investing-5-etfs-tips-and-currency.md             | currency   | ::simulation{type="currency"}                                                                    |
| invest/ko/notes/bond-investing-6-ladders-and-planning.md               | bond       | ::simulation{type="bond"}                                                                        |
| invest/ko/notes/direction-of-money-1-market-leadership.md              | —          | 정적 설명과 사례 중심                                                                            |
| invest/ko/notes/direction-of-money-2-factor-ranking.md                 | flow       | ::simulation{type="flow" steps="원자료\|지표 계산\|점수 부여\|순위 비교"}                        |
| invest/ko/notes/direction-of-money-3-financial-health.md               | flow       | ::simulation{type="flow" steps="원자료\|지표 계산\|점수 부여\|순위 비교"}                        |
| invest/ko/notes/direction-of-money-4-global-portfolio.md               | currency   | ::simulation{type="currency"}                                                                    |
| invest/ko/notes/direction-of-money-5-liquidity-cycle.md                | —          | 정적 설명과 사례 중심                                                                            |
| invest/ko/notes/efficiency-compounds.md                                | compound   | ::simulation{type="compound"}                                                                    |
| invest/ko/notes/etf-choices-1-same-index.md                            | fees       | ::simulation{type="fees"}                                                                        |
| invest/ko/notes/etf-choices-2-costs-and-tracking.md                    | fees       | ::simulation{type="fees"}                                                                        |
| invest/ko/notes/etf-choices-3-distributions-and-return.md              | flow       | ::simulation{type="flow" steps="시작 100\|기말 가격 104\|분배금 +2\|총수익률 6%"}                |
| invest/ko/notes/etf-choices-4-currency-and-hedging.md                  | currency   | ::simulation{type="currency"}                                                                    |
| invest/ko/notes/etf-choices-5-accounts-and-taxes.md                    | —          | 정적 설명과 사례 중심                                                                            |
| invest/ko/notes/etf-choices-6-comparison-sheet.md                      | fees       | ::simulation{type="fees"}                                                                        |
| invest/ko/notes/financial-statements-01-owning-a-business.md           | margin     | ::simulation{type="margin"}                                                                      |
| invest/ko/notes/financial-statements-02-connected-statements.md        | flow       | ::simulation{type="flow" steps="순이익\|비현금 조정\|운전자본 조정\|영업현금흐름"}               |
| invest/ko/notes/financial-statements-03-revenue-and-margins.md         | margin     | ::simulation{type="margin"}                                                                      |
| invest/ko/notes/financial-statements-04-profit-and-cash.md             | flow       | ::simulation{type="flow" steps="순이익\|비현금 조정\|운전자본 조정\|영업현금흐름"}               |
| invest/ko/notes/financial-statements-05-debt-and-solvency.md           | debt       | ::simulation{type="debt"}                                                                        |
| invest/ko/notes/financial-statements-06-capex-and-free-cash-flow.md    | flow       | ::simulation{type="flow" steps="영업현금흐름 120\|설비투자 −45\|잉여현금흐름 75"}                |
| invest/ko/notes/financial-statements-07-returns-on-capital.md          | compound   | ::simulation{type="compound"}                                                                    |
| invest/ko/notes/financial-statements-08-price-and-multiples.md         | flow       | ::simulation{type="flow" steps="주당이익 5\|주가수익비율 12배\|주가 60"}                         |
| invest/ko/notes/financial-statements-09-expectations-and-price.md      | flow       | ::simulation{type="flow" steps="주당이익 5\|주가수익비율 12배\|주가 60"}                         |
| invest/ko/notes/financial-statements-10-capital-allocation.md          | —          | 정적 설명과 사례 중심                                                                            |
| invest/ko/notes/financial-statements-11-notes-and-audit.md             | flow       | ::simulation{type="flow" steps="원문 확인\|기준일 대조\|단위 일치\|변화 비교"}                   |
| invest/ko/notes/financial-statements-12-company-analysis.md            | flow       | ::simulation{type="flow" steps="원문 확인\|기준일 대조\|단위 일치\|변화 비교"}                   |
| invest/ko/notes/gold-code-monetary-trust.md                            | —          | 정적 설명과 사례 중심                                                                            |
| invest/ko/notes/howard-marks-risk-before-return.md                     | allocation | ::simulation{type="allocation"}                                                                  |
| invest/ko/notes/investment-data-1-follow-the-source.md                 | flow       | ::simulation{type="flow" steps="원문 확인\|기준일 대조\|단위 일치\|변화 비교"}                   |
| invest/ko/notes/investment-data-2-company-filings.md                   | flow       | ::simulation{type="flow" steps="원문 확인\|기준일 대조\|단위 일치\|변화 비교"}                   |
| invest/ko/notes/investment-data-3-macro-series.md                      | flow       | ::simulation{type="flow" steps="원문 확인\|기준일 대조\|단위 일치\|변화 비교"}                   |
| invest/ko/notes/investment-data-4-flows-and-holdings.md                | flow       | ::simulation{type="flow" steps="원문 확인\|기준일 대조\|단위 일치\|변화 비교"}                   |
| invest/ko/notes/investment-data-5-build-your-own-check.md              | flow       | ::simulation{type="flow" steps="원문 확인\|기준일 대조\|단위 일치\|변화 비교"}                   |
| invest/ko/notes/latency-and-discipline.md                              | —          | 정적 설명과 사례 중심                                                                            |
| invest/ko/notes/life-finance-1-money-and-prices.md                     | —          | 정적 설명과 사례 중심                                                                            |
| invest/ko/notes/life-finance-2-income-and-cash-flow.md                 | flow       | ::simulation{type="flow" steps="수입 100\|고정비 −50\|변동비 −30\|잔액 20"}                      |
| invest/ko/notes/life-finance-3-savings-and-reserves.md                 | flow       | ::simulation{type="flow" steps="수입 100\|고정비 −50\|변동비 −30\|잔액 20"}                      |
| invest/ko/notes/life-finance-4-credit-and-debt.md                      | debt       | ::simulation{type="debt"}                                                                        |
| invest/ko/notes/life-finance-5-housing-and-family.md                   | debt       | ::simulation{type="debt"}                                                                        |
| invest/ko/notes/life-finance-6-insurance-and-protection.md             | allocation | ::simulation{type="allocation"}                                                                  |
| invest/ko/notes/life-finance-7-investing-basics.md                     | compound   | ::simulation{type="compound"}                                                                    |
| invest/ko/notes/life-finance-8-taxes-and-retirement.md                 | compound   | ::simulation{type="compound"}                                                                    |
| invest/ko/notes/operating-through-unknowns.md                          | allocation | ::simulation{type="allocation"}                                                                  |
| invest/ko/notes/reading-the-13f-difference.md                          | flow       | ::simulation{type="flow" steps="원문 확인\|기준일 대조\|단위 일치\|변화 비교"}                   |
| tech/blog/ko/ascii-3d-renderer.md                                      | projection | ::simulation{type="projection"}                                                                  |
| tech/blog/ko/beyond-beautiful-code.md                                  | —          | 정적 설명과 사례 중심                                                                            |
| tech/blog/ko/building-3d-illusion-game.md                              | projection | ::simulation{type="projection"}                                                                  |
| tech/blog/ko/building-calculator-engine.md                             | calculator | ::simulation{type="calculator"}                                                                  |
| tech/blog/ko/building-coding-agent.md                                  | flow       | ::simulation{type="flow" steps="사용자 요청\|모델의 도구 선택\|도구 실행\|결과 관찰\|응답 생성"} |
| tech/blog/ko/building-email-relay-system.md                            | retry      | ::simulation{type="retry"}                                                                       |
| tech/blog/ko/building-llm.md                                           | attention  | ::simulation{type="attention"}                                                                   |
| tech/blog/ko/building-nes-emulator.md                                  | flow       | ::simulation{type="flow" steps="PC → ROM\|Fetch\|Decode\|Execute\|PC → ROM"}                     |
| tech/blog/ko/cloud-benchmarking-solo-business.md                       | queue      | ::simulation{type="queue"}                                                                       |
| tech/blog/ko/do-we-really-know-pagination.md                           | pagination | ::simulation{type="pagination" rows="20" page-size="5"}                                          |
| tech/blog/ko/encrypted-share-vault-system.md                           | —          | 정적 설명과 사례 중심                                                                            |
| tech/blog/ko/feeling-claude-blue.md                                    | —          | 정적 설명과 사례 중심                                                                            |
| tech/blog/ko/frontend-caching-strategies.md                            | cache      | ::simulation{type="cache"}                                                                       |
| tech/blog/ko/hamssun-python-lisp.md                                    | flow       | ::simulation{type="flow" steps="(+ 1 2)\|Tokens\|AST\|Eval\|3"}                                  |
| tech/blog/ko/headless-react-component.md                               | flow       | ::simulation{type="flow" steps="키 입력\|상태 변경\|속성 계산\|DOM 갱신"}                        |
| tech/blog/ko/how-to-design-animation.md                                | frames     | ::simulation{type="frames"}                                                                      |
| tech/blog/ko/how-to-whittle-a-skill.md                                 | flow       | ::simulation{type="flow" steps="작업 범위\|지침 로드\|도구 실행\|결과 검증"}                     |
| tech/blog/ko/implementing-genetic-algorithm.md                         | fitness    | ::simulation{type="fitness"}                                                                     |
| tech/blog/ko/it-is-the-boundary-stupid.md                              | —          | 정적 설명과 사례 중심                                                                            |
| tech/blog/ko/keeping-ssh-access-under-load.md                          | queue      | ::simulation{type="queue"}                                                                       |
| tech/blog/ko/modeling-series-view-model.md                             | flow       | ::simulation{type="flow" steps="데이터\|뷰 모델\|컴포넌트\|화면"}                                |
| tech/blog/ko/react-component-based-thinking.md                         | flow       | ::simulation{type="flow" steps="데이터\|뷰 모델\|컴포넌트\|화면"}                                |
| tech/blog/ko/reading-coding-test-constraints.md                        | flow       | ::simulation{type="flow" steps="입력 크기\|연산 예산\|복잡도 비교\|알고리즘 선택"}               |
| tech/blog/ko/server-monitoring-analysis-guide.md                       | queue      | ::simulation{type="queue"}                                                                       |
| tech/blog/ko/subscription-ai-break-even.md                             | cost       | ::simulation{type="cost"}                                                                        |
| tech/blog/ko/subscription-ai-coding-workspace.md                       | flow       | ::simulation{type="flow" steps="작업 범위\|지침 로드\|도구 실행\|결과 검증"}                     |
| tech/blog/ko/subscription-ai-context-budget.md                         | budget     | ::simulation{type="budget"}                                                                      |
| tech/blog/ko/subscription-ai-model-routing.md                          | routing    | ::simulation{type="routing"}                                                                     |
| tech/blog/ko/subscription-ai-orchestration.md                          | routing    | ::simulation{type="routing"}                                                                     |
| tech/blog/ko/subscription-ai-session-handoff.md                        | budget     | ::simulation{type="budget"}                                                                      |
| tech/blog/ko/subscription-ai-tool-output-budget.md                     | budget     | ::simulation{type="budget"}                                                                      |
| tech/blog/ko/subscription-ai-usage-baseline.md                         | cost       | ::simulation{type="cost"}                                                                        |
| tech/blog/ko/the-expensive-main-thread.md                              | frames     | ::simulation{type="frames"}                                                                      |
| tech/blog/ko/the-weight-of-trivial-code.md                             | —          | 정적 설명과 사례 중심                                                                            |
| tech/blog/ko/throughput-and-latency.md                                 | queue      | ::simulation{type="queue"}                                                                       |
| tech/docs/ko/be/collaboration.md                                       | —          | 정적 설명과 사례 중심                                                                            |
| tech/docs/ko/be/ddd.md                                                 | flow       | ::simulation{type="flow" steps="권한 확인\|애그리게이트 로드\|명령 실행\|이벤트 저장\|응답"}     |
| tech/docs/ko/be/distributed-failure-handling.md                        | retry      | ::simulation{type="retry"}                                                                       |
| tech/docs/ko/be/domain-driven-design.md                                | flow       | ::simulation{type="flow" steps="권한 확인\|애그리게이트 로드\|명령 실행\|이벤트 저장\|응답"}     |
| tech/docs/ko/be/failure-safe-distributed-transactions.md               | retry      | ::simulation{type="retry"}                                                                       |
| tech/docs/ko/be/index.md                                               | —          | 목록·탐색 페이지                                                                                 |
| tech/docs/ko/be/reconciliation-in-openstack-and-kubernetes.md          | flow       | ::simulation{type="flow" steps="원하는 상태\|현재 상태 관찰\|차이 계산\|변경 적용\|재관찰"}      |
| tech/docs/ko/be/saga-state-machine-orchestrator-costs.md               | flow       | ::simulation{type="flow" steps="주문 생성\|재고 예약\|결제 실패\|예약 해제\|주문 취소"}          |
| tech/docs/ko/fe/frontend-maintainability.md                            | flow       | ::simulation{type="flow" steps="Token\|Primitive\|Composition\|Page"}                            |
| tech/docs/ko/fe/how-to-audit-tailwind-shadcn.md                        | flow       | ::simulation{type="flow" steps="Token\|Primitive\|Composition\|Page"}                            |
| tech/docs/ko/fe/index.md                                               | —          | 목록·탐색 페이지                                                                                 |
| tech/docs/ko/fe/nextjs-16.md                                           | flow       | ::simulation{type="flow" steps="Request\|Server Component\|HTML\|Hydration"}                     |
| tech/docs/ko/fe/nextjs-initial-loading-performance.md                  | frames     | ::simulation{type="frames"}                                                                      |
| tech/docs/ko/fe/node-26.md                                             | flow       | ::simulation{type="flow" steps="Timer\|Callback\|Microtasks\|Event loop"}                        |
| tech/docs/ko/fe/playwright-visual-regression-testing.md                | flow       | ::simulation{type="flow" steps="Baseline\|Screenshot\|Pixel diff\|Review"}                       |
| tech/docs/ko/fe/pnpm-11.md                                             | flow       | ::simulation{type="flow" steps="Manifest\|Lockfile\|Store\|node_modules"}                        |
| tech/docs/ko/fe/tailwind-shadcn-maintainability-reference.md           | flow       | ::simulation{type="flow" steps="Token\|Primitive\|Composition\|Page"}                            |
| tech/docs/ko/fe/tutorial-maintainable-tailwind-shadcn.md               | flow       | ::simulation{type="flow" steps="Token\|Primitive\|Composition\|Page"}                            |
| tech/docs/ko/fe/typescript-6.md                                        | flow       | ::simulation{type="flow" steps="Source\|Parse\|Bind\|Check\|Diagnostics"}                        |
| tech/docs/ko/fe/typescript-7-compatibility.md                          | flow       | ::simulation{type="flow" steps="Source\|Parse\|Bind\|Check\|Diagnostics"}                        |
| tech/docs/ko/fe/why-tailwind-shadcn-maintainability-needs-ownership.md | flow       | ::simulation{type="flow" steps="Token\|Primitive\|Composition\|Page"}                            |
| tech/docs/ko/index.md                                                  | —          | 목록·탐색 페이지                                                                                 |
| tech/docs/ko/k8s/ansible-rke2-gitops-platform.md                       | flow       | ::simulation{type="flow" steps="Inventory\|Ansible\|RKE2 server\|Agent\|Ready"}                  |
| tech/docs/ko/k8s/cilium-gateway-api-direct-public-ip.md                | flow       | ::simulation{type="flow" steps="Client\|Public IP\|Node\|Envoy\|Pod"}                            |
| tech/docs/ko/k8s/cilium-gateway-api-external-load-balancer.md          | flow       | ::simulation{type="flow" steps="Client\|External LB\|NodePort\|Envoy\|Pod"}                      |
| tech/docs/ko/k8s/cilium-gateway-api-foundations.md                     | flow       | ::simulation{type="flow" steps="Client\|Public IP\|Node\|Envoy\|Pod"}                            |
| tech/docs/ko/k8s/cilium-gateway-api-multi-control-plane.md             | flow       | ::simulation{type="flow" steps="Client\|External LB\|NodePort\|Envoy\|Pod"}                      |
| tech/docs/ko/k8s/cilium-gateway-api.md                                 | —          | 목록·탐색 페이지                                                                                 |
| tech/docs/ko/k8s/external-otlp-gateway-auth.md                         | flow       | ::simulation{type="flow" steps="SDK\|OTLP\|Gateway\|Auth\|Collector"}                            |
| tech/docs/ko/k8s/index.md                                              | —          | 목록·탐색 페이지                                                                                 |
| tech/docs/ko/k8s/opentelemetry-clickstack-cold-tier.md                 | flow       | ::simulation{type="flow" steps="SDK\|Collector\|ClickHouse\|Hot tier\|Cold tier"}                |
| tech/docs/ko/k8s/rke2spray-vs-kubespray.md                             | flow       | ::simulation{type="flow" steps="Inventory\|Group vars\|Host vars\|Playbook"}                     |
| tech/docs/ko/rke2spray/architecture.md                                 | flow       | ::simulation{type="flow" steps="Inventory\|Ansible\|RKE2 server\|Agent\|Ready"}                  |
| tech/docs/ko/rke2spray/compatibility.md                                | flow       | ::simulation{type="flow" steps="Inventory\|Group vars\|Host vars\|Playbook"}                     |
| tech/docs/ko/rke2spray/configuration.md                                | flow       | ::simulation{type="flow" steps="Inventory\|Group vars\|Host vars\|Playbook"}                     |
| tech/docs/ko/rke2spray/getting-started.md                              | flow       | ::simulation{type="flow" steps="Inventory\|Ansible\|RKE2 server\|Agent\|Ready"}                  |
| tech/docs/ko/rke2spray/index.md                                        | —          | 목록·탐색 페이지                                                                                 |
| tech/docs/ko/rke2spray/inventory-and-vault.md                          | flow       | ::simulation{type="flow" steps="Inventory\|Group vars\|Host vars\|Playbook"}                     |
| tech/docs/ko/rke2spray/operations.md                                   | flow       | ::simulation{type="flow" steps="Inventory\|Ansible\|RKE2 server\|Agent\|Ready"}                  |
| tech/docs/ko/vscode/editorconfig.md                                    | flow       | ::simulation{type="flow" steps="Save\|Format\|Lint\|CI"}                                         |
| tech/docs/ko/vscode/extensions-and-profiles.md                         | —          | 정적 설명과 사례 중심                                                                            |
| tech/docs/ko/vscode/format-lint-contract.md                            | flow       | ::simulation{type="flow" steps="Save\|Format\|Lint\|CI"}                                         |
| tech/docs/ko/vscode/go-format.md                                       | flow       | ::simulation{type="flow" steps="Save\|gopls\|gofmt\|go test"}                                    |
| tech/docs/ko/vscode/go.md                                              | flow       | ::simulation{type="flow" steps="Save\|gopls\|gofmt\|go test"}                                    |
| tech/docs/ko/vscode/graduation-lab.md                                  | flow       | ::simulation{type="flow" steps="Save\|Format\|Lint\|CI"}                                         |
| tech/docs/ko/vscode/index.md                                           | —          | 목록·탐색 페이지                                                                                 |
| tech/docs/ko/vscode/java.md                                            | flow       | ::simulation{type="flow" steps="Source\|Language server\|Build\|JUnit"}                          |
| tech/docs/ko/vscode/keyboard-shortcuts.md                              | —          | 정적 설명과 사례 중심                                                                            |
| tech/docs/ko/vscode/oxfmt-oxlint.md                                    | flow       | ::simulation{type="flow" steps="Save\|Format\|Lint\|CI"}                                         |
| tech/docs/ko/vscode/python.md                                          | flow       | ::simulation{type="flow" steps="Save\|Ruff format\|Ruff check\|pytest"}                          |
| tech/docs/ko/vscode/remote-and-team-workflow.md                        | flow       | ::simulation{type="flow" steps="VS Code\|SSH\|Remote host\|Extension host\|Workspace"}           |
| tech/docs/ko/vscode/resources.md                                       | —          | 목록·탐색 페이지                                                                                 |
| tech/docs/ko/vscode/ruff.md                                            | flow       | ::simulation{type="flow" steps="Save\|Ruff format\|Ruff check\|pytest"}                          |
| tech/docs/ko/vscode/tasks-ci.md                                        | flow       | ::simulation{type="flow" steps="Save\|Format\|Lint\|CI"}                                         |
| tech/docs/ko/vscode/typescript.md                                      | flow       | ::simulation{type="flow" steps="Source\|Parse\|Bind\|Check\|Diagnostics"}                        |
| tech/docs/ko/vscode/vscode-design.md                                   | —          | 정적 설명과 사례 중심                                                                            |
| tech/docs/ko/vscode/workspace-and-navigation.md                        | —          | 정적 설명과 사례 중심                                                                            |
| tech/docs/ko/vscode/yaml.md                                            | flow       | ::simulation{type="flow" steps="YAML\|Schema\|Validation\|Diagnostics"}                          |
