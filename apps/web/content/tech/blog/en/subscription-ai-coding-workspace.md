---
series: subscription-first-ai-workspace
seriesOrder: 1
title: "Comparing US$20 AI coding subscriptions without API keys"
description: "Compare the roughly US$20 Gemini CLI, Codex, Claude Code, and Cursor Pro subscriptions with SuperGrok, Z.ai, Kimi Code, and OpenCode Go, then design a no-key workflow that reduces usage per completed task."
thesis: "A subscription AI workflow is more efficient when official clients have distinct roles and exchange a shared task contract than when one service is asked to do every kind of work."
counterargument: "Parallel subscriptions add switching cost and fixed monthly spend, so a single subscription can be more economical when its quality and allowance already meet a user's needs."
publishedAt: "2026-09-04"
updatedAt: "2026-09-07"
verifiedAt: "2026-09-07"
tags: [ai, coding, subscriptions, productivity]
status: experimental
publicationStatus: published
sourceUrl: https://learn.chatgpt.com/docs/pricing
---

## Key takeaways

- **Without API keys, subscriptions cannot be combined behind one model coordinator; use each provider's official client against the same repository instead**
- **Use `Google AI Pro` at US$19.99 and `ChatGPT Plus`, `Claude Pro`, and `Cursor Pro` at US$20 as the same-budget core comparison**
- **The units are not identical, but published allowances support a rough volume comparison: high for Gemini CLI, medium to high for Codex depending on model, low to medium for Claude Code, and official user-profile guidance plus published comparisons for Cursor Pro**
- **At US$30, `SuperGrok` sits outside the same-budget core but belongs in the comparison as an independent, no-key subscription for the official `Grok Build` coding client**
- **`Z.ai GLM Coding Plan` and `OpenCode Go` also sell subscription model access, but both official connection flows require API keys, so they are excluded from the no-key workflow's execution candidates**
- **The largest token-saving lever is task design: clear sessions between tasks, bound files and verification commands, and keep an explicit handoff instead of pasting chats**
- **Use rough published-volume bands to shortlist subscriptions, then judge actual savings by allowance consumed per accepted, verified task and rework rate**

::simulation{type="flow" steps="Scope|Load instructions|Run tools|Verify output"}

## Eight parts lead from purchase candidates to cancellation

- **The series moves through comparison, measurement, optimization, operation, and purchasing decisions before adding more tools**
  - Each part produces the input for the next, so the most natural route begins with Part 1
  - A reader with existing subscriptions can begin at Part 2's baseline and reassess the portfolio in Part 8

| Order | Topic                                                                                   | Artifact for the next part                |
| ----: | --------------------------------------------------------------------------------------- | ----------------------------------------- |
|     1 | **Compare core US$20 plans and no-key connection boundaries**                           | candidate plans and role hypotheses       |
|     2 | [Baseline usage per completed task](/en/subscription-ai-usage-baseline)                 | `tasks.csv`, `baseline.csv`               |
|     3 | [Context budgets and instruction-file diet](/en/subscription-ai-context-budget)         | `context-profile.md`                      |
|     4 | [Fresh sessions, compaction, and evidence handoff](/en/subscription-ai-session-handoff) | `handoff.md`                              |
|     5 | [Budgets for logs, tests, diffs, and MCP](/en/subscription-ai-tool-output-budget)       | `tool-budget.md`                          |
|     6 | [Model routing from light to deep](/en/subscription-ai-model-routing)                   | `routing-policy.md`                       |
|     7 | [Explorer, implementer, and reviewer orchestration](/en/subscription-ai-orchestration)  | `orchestration-log.csv`                   |
|     8 | [Total cost per task and cancellation rules](/en/subscription-ai-break-even)            | monthly keep, upgrade, or cancel decision |

## The comparison needs a clear scope and unit

- **This comparison covers products used by signing into a personal monthly subscription**
  - It excludes API billing, API keys, automatic credit reloads, and key-based configuration of third-party clients
  - It also excludes optional overage credits from the base subscription comparison

- **Prices are public monthly list prices checked on 2026-09-07 and can vary by country, tax, annual billing, and promotions**
  - Price narrows the shortlist; it is not a defensible cross-vendor “price per token” calculation

| Service                 | Representative personal entry point                              | How coding usage is metered                                                    | Connection allowed without an API key                          | Role under this constraint                                                 |
| ----------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------ | -------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Google `Gemini CLI`     | `Google AI Pro` US$19.99[^gemini-pricing]                        | Paid fixed-price access provides a daily per-user model-request allowance      | Sign in to the official CLI with the subscribed Google account | Repository exploration, alternate implementation, independent verification |
| OpenAI `Codex`          | `ChatGPT Plus` US$20[^openai-pricing]                            | Codex and other agentic ChatGPT features share an allowance                    | Sign in to the official Codex app or CLI with ChatGPT          | Difficult implementation, review, final verification                       |
| Anthropic `Claude Code` | `Pro` US$20[^claude-plan]                                        | Claude and Claude Code share usage limits                                      | Sign in to the official CLI or supported IDE with Claude       | Planning, broad changes, explanation                                       |
| Anysphere `Cursor`      | `Pro` US$20[^cursor-pricing]                                     | Separate monthly pools for Cursor models and third-party models                | Sign in to the editor or Agent CLI with a Cursor account       | IDE-centered implementation, refactoring, and multi-model work             |
| xAI `Grok Build`        | `SuperGrok` US$30[^grok-pricing]                                 | Build, Chat, and other Grok products share one weekly usage pool               | Sign in to the official CLI with the SuperGrok account         | Plan review, independent implementation, and headless automation           |
| Z.ai `GLM Coding Plan`  | `Lite` US$18, `Pro` US$80, `Max` US$168[^zai-pricing]            | Credits plus five-hour and weekly limits                                       | Official setup requires a Coding Plan API key                  | Comparison candidate if keys are allowed                                   |
| Moonshot `Kimi Code`    | `Andante` ¥49, `Moderato` ¥99, `Allegretto` ¥199, `Allegro` ¥699 | Shared membership credits plus separate coding limits                          | Use the official Kimi Code CLI or VS Code OAuth                | Large-context exploration and independent auxiliary work                   |
| `OpenCode Go`           | US$10[^opencode-go]                                              | Model-priced dollar-value limits across five-hour, weekly, and monthly windows | Official setup requires an OpenCode Go API key                 | Multi-model comparison candidate if keys are allowed                       |

- **Gemini CLI publishes the most explicit request allowance in the core group**
  - Google says Google AI Pro subscribers receive higher Gemini CLI and Code Assist limits, and the linked official quota table lists 1,500 model requests per user per day for Gemini Code Assist Standard[^gemini-cli-quota]
  - A free Google login already provides 1,000 requests per day and 60 per minute, so the subscription's incremental value should include the Gemini app, storage, and other Google benefits—not only CLI requests[^gemini-cli-quota]
  - One user instruction can trigger several internal model requests, so 1,500 requests does not mean 1,500 completed coding tasks

- **Codex capacity depends on work, not a stable message quota**
  - OpenAI currently estimates 10–100 local messages for `GPT-5.6 Sol`, 25–200 for `Terra`, and 250–2,000 for `Luna` per five-hour window on Plus, with possible weekly limits[^openai-usage]
  - OpenAI labels these estimates rather than fixed caps because task, model, context, tools, retrieval, and caching affect consumption[^openai-usage]

- **Claude publishes plan prices and capacity multipliers, but session consumption still depends on conversation length and model choice**
  - Anthropic says the US$20 Pro session limit resets every five hours and a weekly limit applies across models, but it does not currently publish one fixed prompt count[^claude-plan]
  - An officially published Anthropic guidance page estimated 10–40 Claude Code prompts per five hours for Pro; treat it as a historical reference for light coding on a small repository, not a guaranteed current quota[^claude-estimate]
  - Its Claude Code guide says each turn includes prior conversation, project instructions, files read, and the new prompt[^claude-limits]

- **Cursor Pro matches the US$20 core budget but cannot be reduced to a published fixed request count**
  - Pro includes a Cursor Models pool for `Cursor Grok 4.6`, `Grok 4.5`, and `Composer 2.5`, plus an Other Models pool for providers such as Anthropic, Google, and OpenAI; both reset with the monthly billing cycle[^cursor-pricing]
  - Cursor's official user profiles say limited Agent users often stay within included usage, while daily Agent users typically consume US$60–100 in total monthly usage[^cursor-pricing]
  - An independent comparison of the US$20 plans frames Cursor Pro's advantage as multi-model, Tab, and Agent integration and its caveat as a bill that can rise when on-demand usage is enabled[^cursor-public-comparison]

- **SuperGrok bundles an official coding CLI with the broader Grok product at a separate US$30 price point**
  - SuperGrok subscribers can install and sign in to the official `Grok Build` client, which supports plan approval, diff review, and headless operation[^grok-build]
  - Paid Grok products share one weekly pool across Build, Chat, Imagine, Voice, and other features, while a long coding task consumes more than a short chat message[^grok-usage]
  - A July 2026 comparison based on more than 50 hours of use favored the then-current Claude Code for difficult repositories and ecosystem maturity while positioning Grok Build for cost-sensitive parallel work and experimentation[^grok-hands-on]

- **The core subscriptions' nominal iteration capacity can be compared approximately as follows**

| Core subscription            | Published allowance                                                        | Rough volume band | Conditions                                                        |
| ---------------------------- | -------------------------------------------------------------------------- | ----------------- | ----------------------------------------------------------------- |
| `Google AI Pro`·`Gemini CLI` | 1,500 model requests/day                                                   | High              | One prompt can generate multiple model requests                   |
| `ChatGPT Plus`·`Codex Terra` | 25–200 local messages/five hours                                           | Medium–high       | Daily-work model; `Sol` is 10–100 and `Luna` is 250–2,000         |
| `Claude Pro`·`Claude Code`   | Reference estimate of 10–40 prompts/five hours; now dynamic                | Low–medium        | Depends on codebase, conversation, model, and shared Claude usage |
| `Cursor Pro`·`Cursor Agent`  | Limited Agent users often fit; daily users typically total US$60–100/month | Fits limited use  | Varies by model price and choice of Cursor or third-party pool    |

- **These bands describe nominal opportunities to iterate, not quality or completed work**
  - Ten Claude Code prompts may complete more work than ten Gemini model requests, so a higher band does not automatically mean better value
  - The table is useful for choosing high-headroom candidates for small repeated tasks and high-completion candidates for long refactors

- **Published comparisons should inform role hypotheses rather than a permanent overall ranking**
  - An MSR 2026 study of 7,156 pull requests found that no agent led every task type and that task category had a larger effect than typical differences between tools[^agent-pr-study]
  - Cursor performed strongly on fix tasks in that study, while an independent US$20-plan comparison recommends Cursor Pro when integrated multi-model editing and completion matter[^agent-pr-study][^cursor-public-comparison]
  - A July 2026, 50-plus-hour Grok Build comparison gave the then-current Claude Code the stronger overall score but identified parallel execution and cost efficiency as Grok Build's advantages, supporting its use first on separable auxiliary tasks rather than as the sole agent for a broad change[^grok-hands-on]

- **Treat SuperGrok, Z.ai, Kimi, and OpenCode Go as reference groups with different prices or authentication—not as candidates for winning the US$20 core comparison**
  - SuperGrok costs US$30 and shares its weekly allowance across Grok features, so a coding-only nominal volume cannot be isolated[^grok-pricing][^grok-usage]
  - Z.ai combines five-hour and seven-day limits and shares its subscription quota across supported tools[^zai-faq]
  - Kimi shares one credit pool across membership features and adds separate five-hour and weekly Kimi Code limits[^kimi-membership]
  - Preserve each provider's credits, prompts, or dollar-value allowance and add a low, medium, or high volume band beside it

## The no-key rule changes what “connected” means

- **Connecting subscriptions must mean that official clients read the same Git task contract, not that one CLI routes to another provider's model**
  - Use Google login for Gemini CLI, ChatGPT login for Codex, Claude login for Claude Code, Cursor browser login for Cursor Agent, a SuperGrok account for Grok Build, and Kimi OAuth for Kimi Code
  - Gemini CLI explicitly recommends `Login with Google` for Google AI Pro subscribers, so no API key is required[^gemini-auth]
  - Cursor Agent CLI likewise recommends browser-based account login, while Grok Build provides an official SuperGrok account sign-in flow[^cursor-auth][^grok-build]
  - Keep credentials in each application's login store; never place keys in repository `.env` files, `settings.json`, shell configuration, or documentation

- **Exclude Z.ai GLM Coding Plan under this condition**
  - Its current official quick start asks individual and team subscribers to create a Coding Plan API key and configure that key with a dedicated endpoint in a supported tool[^zai-quickstart]
  - The plan does provide `GLM-5.3` and `GLM-5.3-Flash`, but it cannot be assigned an execution slot when creating an API key is prohibited[^zai-faq]

- **Exclude Kimi Code integrations with third-party agents under this condition**
  - Kimi documents automatic OAuth authentication for its official CLI and VS Code extension[^kimi-auth]
  - The same guide explicitly requires manual API-key configuration for third-party development tools[^kimi-auth]

- **OpenCode Go is also a subscription, but not a no-key alternative**
  - OpenCode documents a US$10 monthly subscription followed by copying a key into `/connect`[^opencode-go]
  - Include Go in a comparison of subscription model gateways, but do not connect it in this no-key workflow

- **Do not design around transforming one provider's subscription into another provider's allowance**
  - Subscriptions are tied to personal accounts and supported tools; Z.ai also restricts general API and unsupported-tool use of its coding-plan quota[^zai-terms]
  - Respecting that boundary still permits a handoff to the next official client when a provider is at its limit or unavailable

## Compare reference subscriptions and model gateways in their own unit

- **Grok access in SuperGrok and Cursor Pro does not represent one interchangeable subscription allowance**
  - SuperGrok shares a weekly pool between xAI's official Grok Build client and other Grok app features[^grok-usage]
  - Cursor Pro supplies `Cursor Grok 4.6`, `Grok 4.5`, and `Composer 2.5` from its monthly Cursor Models pool while tracking third-party models separately[^cursor-pricing]
  - There is no basis for transferring remaining allowance between them, so record completed-task consumption separately even when both products expose a Grok-family model

- **Z.ai GLM Coding Plan is a subscription that provides its own model family through supported tools**
  - The current FAQ says every plan supports `GLM-5.3` and `GLM-5.3-Flash`, with supported tools sharing one plan allowance[^zai-faq]
  - Z.ai recommends Lite for one project at a time, Pro for one or two, and Max for two or more, so concurrency limits matter alongside model quality when a user runs several agents[^zai-policy]
  - Lite includes 2,000 credits per five hours and 10,000 weekly; at 95–98% cache hit rates, Z.ai estimates 48–104 million weekly tokens for `GLM-5.3` or 146–317 million for Flash[^zai-usage]

- **OpenCode Go is a model gateway that bundles multiple providers behind one subscription**
  - Its current catalog includes `GLM-5.3`, `GLM-5.3-Flash`, `Kimi K3`, and `Kimi K2.7 Code`, alongside GPT, Grok, Qwen, and DeepSeek families, and the list may change[^opencode-go]
  - Its base limits are US$12 of value per five hours, US$30 weekly, and US$60 monthly; request count changes with the selected model's cost[^opencode-go]
  - The official five-hour estimates illustrate the difference: 220 requests for `GLM-5.3`, 1,580 for `GLM-5.3-Flash`, and 110 for `Kimi K3`[^opencode-go]

- **The reference group also supports a rough monthly comparison within each provider's stated assumptions**
  - Kimi estimates a simple piece of code at 0.5–2% of monthly credits, implying roughly 50–200 pieces per month if no other feature uses credits, although separate five-hour and weekly limits may bind first[^kimi-membership]
  - OpenCode Go estimates 1,080 monthly requests for `GLM-5.3`, 7,900 for `GLM-5.3-Flash`, 490 for `Kimi K3`, and 6,750 for `Kimi K2.7 Code`[^opencode-go]
  - Z.ai assumes tokens and cache rates, Kimi assumes credit percentage per task, and OpenCode assumes a typical request shape, so order-of-magnitude bands matter more than exact digits

- **The same GLM or Kimi model name does not imply the same allowance product**
  - Z.ai applies its own supported-tool, credit, and concurrency rules
  - OpenCode Go converts model costs into dollar-value limits and estimated request counts
  - Compare them only in a separate, API-key-permitted experiment using the same task sample and completed work per allowance

## Organize the workflow around shared files

- **Use compact repository files as the shared interface, not a shared model configuration**
  - Every CLI can read the same files, so work can move between subscriptions without copying a conversation transcript
  - Provider-specific configuration risks either violating the no-key condition or coupling the workflow to one tool

```text
repository/
├── AGENTS.md                 # durable rules for every agent
├── docs/ai/
│   ├── task.md               # goal, allowed paths, acceptance criteria
│   ├── context.md            # decisions, facts already checked, next files
│   ├── handoff.md            # evidence and one unresolved question
│   └── metrics.csv           # per-task allowance and outcome record
├── .gitignore                # exclude .env, private settings, credentials
└── worktrees/
    ├── feature-a/            # Codex worktree
    ├── explore-a/            # Gemini exploration worktree
    └── review-a/             # Claude, Grok, or Cursor review worktree
```

- **Put only durable project rules in `AGENTS.md`**
  - Record the package manager, prohibited commands, test commands, style rules, and definition of done
  - Put long logs and temporary investigation notes in `docs/ai/context.md` so they do not inflate every turn

- **Make `task.md` a small closed contract**
  - Include the goal, allowed paths, protected paths, exact verification command, completion criterion, and budget boundary
  - For example: fix search ordering in `apps/web`; modify `lib/search` and tests only; run the package test command; do not change design

- **Make `handoff.md` transfer evidence, not chat history**
  - Record changed files, commands run and results, unverified hypotheses, and one next question
  - A new session cannot read “the conversation above,” while pasting it creates expensive input context

- **Use separate Git worktrees when two agents may edit at once**
  - Parallel editing in one tree creates merge resolution work, which wastes both allowance and human attention
  - Give one agent modification authority and make the other read-only, or give it a separate worktree

## Reduce usage before choosing a cheaper model

- **Clear the session for a new task and compact only when continuing the same task**
  - Claude Code recommends `/clear` for a new task and `/compact` for a long continuing task because old conversation is resent on every turn[^claude-limits]
  - Apply the same principle elsewhere: write a handoff and begin a fresh session when changing tasks

- **Split broad work into read-only planning, scope approval, and implementation**
  - Ask the planning stage for candidate files, risks, and verification commands without edits
  - A few hundred tokens spent correcting a plan are likely cheaper than generating, reverting, and regenerating a wrong large diff

- **Reserve expensive reasoning and high-speed modes for the work that needs them**
  - Anthropic recommends its fast, cost-efficient model for most coding work and deeper reasoning for hard refactors, debugging, and architecture[^claude-limits]
  - Kimi says HighSpeed has the same coding ability and roughly 5–6× output speed, but consumes roughly 3× the credits; use it only when output wait time is the bottleneck[^kimi-auth]

- **Constrain tools and input before the agent starts exploring**
  - Name file paths, search terms, a maximum file count, and the needed log excerpt instead of asking it to inspect the whole repository
  - Enable web search, large MCP tools, full tests, and auto-approved commands only when the completion criterion requires them

- **Assign non-overlapping default roles to subscriptions**
  - Give only one primary agent—Codex, Claude Code, Cursor Agent, or Grok Build—write authority
  - Give Gemini CLI broad repository exploration or independent alternative verification, and use other subscriptions for plan review, failure analysis, or diff review so they do not repeat the same exploration
  - Start independent Grok Build, Kimi Code, or ZCode worktree implementation only when the primary plan's remaining allowance is the real bottleneck

## Approximate first, then validate savings per accepted task

- **It is reasonable to compare different provider units as low, medium, or high volume, but not as a precise token ranking**
  - Grok exposes weekly usage percentage, Cursor has two monthly pools, Kimi exposes shared credits, Z.ai combines credits and time windows, OpenCode Go uses model-priced dollar-value limits, and OpenAI and Anthropic share limits across product surfaces
  - Use published figures to form a pre-purchase throughput hypothesis, then correct for model, caching, and tool differences with observed task outcomes

- **Compare before and after on a representative task sample**
  - Select at least 20 tasks across bug fixes, small features, test additions, and refactors
  - Run ten baseline and ten new-workflow tasks per type where possible, against comparable repository states and the same verification command

- **Record provider-visible allowance and quality outcomes together in `metrics.csv`**

```csv
task_id,kind,provider,mode,started_at,ended_at,quota_before,quota_after,turns,tests_passed,accepted,rework_minutes
WEB-41,bugfix,codex,standard,09:10,09:34,72%,64%,7,true,true,0
WEB-42,review,claude,sonnet,10:05,10:17,55%,52%,4,true,true,6
```

- **Use allowance spent per verified, accepted task as the primary metric**
  - Record `quota_before - quota_after` in the unit each dashboard provides—percentage, credits, or remaining time
  - Compare medians within the same provider; compare accepted work count, rework time, and accepted tasks before a limit across providers

- **Require a quality floor before claiming a saving**
  - Call the change a saving only when median allowance per task falls at least 20%, test-pass and acceptance rates fall by no more than five percentage points, and median rework time does not rise
  - For work without automated tests, put a human acceptance checklist and code-review outcome in the same record

- **Treat dashboards and CLI status as source measurements, not invoices**
  - Gemini CLI exposes tokens, tool calls, and session duration through `/stats`, but Google OAuth does not expose cached-token savings, so record total usage with the completed outcome[^gemini-stats]
  - OpenAI directs Codex users to the usage dashboard and CLI `/status` for limits and reset time[^openai-usage]
  - Claude Code exposes subscription status and context through `/usage` and `/context`[^claude-cheatsheet]
  - Grok shows weekly usage and a product breakdown including Build under Settings → Usage, while Cursor shows both monthly pools in its Spending dashboard[^grok-usage][^cursor-usage]
  - Kimi describes a subscription view with remaining credits, next reset, and recent usage records[^kimi-membership]
  - Record snapshots immediately before and after a task, and do not confuse them with month-end billed amounts

## Recommended rollout

- **For the first month, choose one of Gemini CLI, Codex, Claude Code, or Cursor Agent as the sole primary editing agent and keep subscriptions already owned in read-only review roles**
  - Measure all four against the same task sample at roughly US$20 before adding a reference subscription such as US$30 SuperGrok or a higher tier

- **For a no-key configuration, consider only Gemini CLI, Codex, Claude Code, Cursor Agent, Grok Build, and the official Kimi CLI or VS Code extension as execution slots**
  - Z.ai GLM Coding Plan and OpenCode Go remain useful subscription comparison points, but their current official connection flows require keys and belong in a separate key-permitted experiment

- **Record 20 tasks over two weeks and retain only roles that improve allowance per task, acceptance rate, or rework time**
  - Without that evidence, adding subscriptions is likely an increase in fixed spend rather than a usage optimization

[^gemini-pricing]: [Google: Google AI subscriptions](https://gemini.google/subscriptions/) — US list price and included benefits for Google AI Pro

[^gemini-cli-quota]: [Google: higher Gemini CLI and Code Assist limits for AI Pro](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-cli-code-assist-higher-limits/) and [Gemini Code Assist quotas](https://docs.cloud.google.com/gemini/docs/quotas) — the paid-plan benefit, the Standard limit of 1,500 daily requests, and the fact that one prompt can trigger multiple requests; the free Google-login limit comes from the [Gemini CLI quota guide](https://google-gemini.github.io/gemini-cli/docs/quota-and-pricing.html)

[^gemini-auth]: [Google: Gemini CLI authentication setup](https://google-gemini.github.io/gemini-cli/docs/get-started/authentication.html) — browser-based Google login for Google AI Pro subscribers

[^gemini-stats]: [Google: Gemini CLI commands](https://google-gemini.github.io/gemini-cli/docs/cli/commands.html) — tokens, cached savings, and session duration reported by `/stats`

[^openai-usage]: [OpenAI: Codex pricing and usage](https://learn.chatgpt.com/docs/pricing) — model-specific Plus estimates, shared limits, dashboard, and `/status`

[^openai-pricing]: [OpenAI: Codex pricing and usage](https://learn.chatgpt.com/docs/pricing) — ChatGPT Plus monthly price and Codex availability

[^claude-plan]: [Anthropic: choose a Claude plan](https://support.claude.com/en/articles/11049762-choose-a-claude-plan) — individual plan prices and capacity multipliers

[^claude-estimate]: [Anthropic: use Claude Code with a Pro or Max plan](https://support.anthropic.com/en/articles/11145838-using-claude-code-with-your-pro-or-max-plan) — representative five-hour Claude Code prompt estimates and their variability

[^claude-limits]: [Anthropic: models, usage, and limits in Claude Code](https://support.claude.com/en/articles/14552983-models-usage-and-limits-in-claude-code) — context composition, `/clear`, `/compact`, and model roles

[^zai-faq]: [Z.ai: GLM Coding Plan FAQ](https://docs.z.ai/devpack/faq) — supported tools, credits, time windows, and subscription-use conditions

[^zai-usage]: [Z.ai: GLM Coding Plan overview](https://docs.z.ai/devpack/overview) — five-hour and weekly credits plus cache- and time-dependent estimated token ranges

[^zai-quickstart]: [Z.ai: GLM Coding Plan quick start](https://docs.z.ai/devpack/quick-start) — Coding Plan key creation, supported tools, and dedicated endpoint setup

[^zai-policy]: [Z.ai: GLM Coding Plan usage policy](https://docs.z.ai/devpack/usage-policy) — recommended concurrent projects per plan and individual-subscription boundaries

[^zai-pricing]: [Z.ai: GLM Coding Plan](https://z.ai/subscribe) — public monthly plan prices and tiers

[^zai-terms]: [Z.ai: subscriptions, fees, and payment](https://docs.z.ai/legal-agreement/subscription-terms) — restrictions on supported-tool and general-API use of subscription allowance

[^kimi-membership]: [Kimi: membership subscription benefits](https://www.kimi.com/en/help/membership/membership-overview) — plans, shared credits, Kimi Code limits, and usage records

[^kimi-auth]: [Kimi: Kimi Code membership guide](https://www.kimi.com/en/help/kimi-code/membership-guide) — official-client OAuth, third-party API-key requirements, and HighSpeed usage

[^opencode-go]: [OpenCode: Go subscription documentation](https://dev.opencode.ai/docs/go/) — price, key-based connection, current model catalog, and per-model allowance estimates

[^claude-cheatsheet]: [Anthropic: Claude Code cheatsheet](https://support.claude.com/en/articles/14553413-claude-code-cheatsheet) — `/usage` and `/context`

[^cursor-pricing]: [Cursor: models and pricing](https://cursor.com/docs/models-and-pricing) — Pro's monthly price, Cursor Models and Other Models pools, and model-dependent consumption

[^cursor-auth]: [Cursor: Agent CLI authentication](https://prod.cursor.com/docs/cli/reference/authentication) — browser-based Cursor account login without an API key

[^cursor-usage]: [Cursor: usage and limits](https://prod.cursor.com/help/models-and-usage/usage-limits) — monthly pool resets, the Spending dashboard, and optional on-demand usage

[^grok-pricing]: [xAI: Grok plans](https://x.ai/pricing) — the US$30 monthly list price and included SuperGrok features

[^grok-build]: [xAI: introducing Grok Build](https://x.ai/news/grok-build-cli) — the official coding CLI's SuperGrok login, planning, diff, and headless features

[^grok-usage]: [xAI: Grok app FAQ](https://docs.x.ai/grok/faq) — the weekly pool shared by Build, Chat, Imagine, Voice, and other features, compute weighting, and usage screen

[^cursor-public-comparison]: [1DevTool: independent Claude Pro vs ChatGPT Plus vs Cursor Pro comparison](https://1devtool.com/compare/claude-pro-vs-chatgpt-plus-vs-cursor-pro) — compares post-limit behavior, model choice, access, and suitable users across the three US$20 subscriptions

[^agent-pr-study]: [Pinna et al.: task-stratified pull-request acceptance across AI coding agents](https://arxiv.org/abs/2602.08915) — an MSR 2026 study of 7,156 pull requests across Codex, Cursor, Claude Code, and two other agents

[^grok-hands-on]: [Composio: Grok Build vs Claude Code after more than 50 hours](https://composio.dev/content/grok-build-cli-vs-claude-code) — a hands-on comparison of price, cost per completed task, parallelism, ecosystem maturity, and suitable roles
