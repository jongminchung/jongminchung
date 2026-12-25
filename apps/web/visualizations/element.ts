import { LitElement, css, html, svg, nothing } from "lit";
import { model, type Kind, type Model } from "./models.ts";

export class SimulationElement extends LitElement {
  static override styles = css`
    :host {
      display: block;
      color: var(--foreground, inherit);
      font: inherit;
      line-height: 1.5;
      --ink: light-dark(#036651, #6ee7be);
      --wash: color-mix(in srgb, currentColor 7%, transparent);
      --rule: color-mix(in srgb, currentColor 17%, transparent);
    }
    :host-context([data-theme="dark"]) {
      color-scheme: dark;
    }
    section {
      padding: clamp(14px, 4%, 26px);
      border: 1px solid var(--rule);
      border-radius: 16px;
      background: var(--background, transparent);
      font-size: 14px;
    }
    header,
    footer,
    label,
    .controls,
    .row {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }
    header,
    .row {
      justify-content: space-between;
    }
    small,
    output,
    b {
      font:
        600 12px ui-monospace,
        monospace;
      font-variant-numeric: tabular-nums;
      color: var(--ink);
    }
    strong {
      font-size: 18px;
      letter-spacing: -0.025em;
    }
    p {
      margin: 8px 0 18px;
      text-wrap: pretty;
    }
    .plot {
      background: var(--wash);
      border-radius: 10px;
      padding: 16px;
      display: grid;
      gap: 14px;
    }
    .track {
      border-radius: 5px;
      height: 10px;
      background: var(--rule);
      overflow: hidden;
      margin-top: 5px;
    }
    .bar {
      height: 100%;
      background: var(--ink);
      transform-origin: left;
      transition: transform 0.34s ease;
    }
    .series:nth-of-type(2) .bar {
      background: light-dark(#b65a14, #ffba78);
    }
    .series:nth-of-type(3) .bar {
      background: light-dark(#6152ad, #c8bdff);
    }
    .flow {
      display: grid;
      position: relative;
      gap: 12px;
    }
    .rail {
      position: absolute;
      top: 20px;
      bottom: 20px;
      left: 19px;
      width: 2px;
      background: var(--rule);
    }
    .progress {
      height: 100%;
      background: var(--ink);
      transform-origin: top;
      transition: transform 0.36s;
    }
    .flow .stage {
      position: relative;
      display: flex;
      gap: 12px;
      text-align: left;
      align-items: center;
      border: 0;
      padding: 0;
      min-height: 40px;
    }
    .stage b {
      display: grid;
      place-items: center;
      border-radius: 50%;
      background: var(--background, white);
      border: 1px solid var(--rule);
      width: 36px;
      height: 36px;
      flex-shrink: 0;
      transition: background 0.3s;
    }
    .stage[aria-current="step"] {
      color: var(--ink);
      font-weight: 600;
    }
    .stage[aria-current="step"] b {
      color: var(--background, white);
      background: var(--ink);
    }
    output {
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      line-height: 1.9;
    }
    input {
      min-width: 64px;
      flex: 1;
      accent-color: var(--ink);
      height: 30px;
      margin: 0;
    }
    label {
      margin-top: 14px;
    }
    footer {
      border-top: 1px solid var(--rule);
      margin-top: 12px;
      padding-top: 14px;
    }
    button,
    select {
      font: inherit;
      background: transparent;
      color: inherit;
      border: 1px solid var(--rule);
      border-radius: 8px;
      padding: 6px 10px;
      cursor: pointer;
      min-height: 38px;
    }
    button:first-child {
      background: var(--ink);
      color: var(--background, white);
    }
    button:disabled {
      opacity: 0.45;
      cursor: default;
    }
    svg {
      width: 100%;
      height: 135px;
      color: var(--ink);
    }
    @media (prefers-reduced-motion: reduce) {
      * {
        transition: none !important;
      }
    }
  `;
  private step = 0;
  private speed = 1;
  private workers = 8;
  private parameter: number | undefined;
  private timer: number | undefined;
  private pausedByUser = false;
  private observer = new IntersectionObserver((entries) => {
    if (!this.isConnected || !entries.at(-1)?.isIntersecting) this.pause();
    else if (!this.pausedByUser) this.play(this.simulation.end);
  });
  override connectedCallback() {
    super.connectedCallback();
    this.observer.observe(this);
  }
  override disconnectedCallback() {
    this.pause();
    this.observer.disconnect();
    super.disconnectedCallback();
  }
  private pause() {
    window.clearInterval(this.timer);
    this.timer = undefined;
    this.requestUpdate();
  }
  private seek(i: number) {
    this.pausedByUser = true;
    this.pause();
    this.step = i;
  }
  private play(end: number) {
    if (this.timer !== undefined) return;
    this.timer = window.setInterval(() => {
      this.step = this.step >= end ? 0 : this.step + 1;
      this.requestUpdate();
    }, 1100 / this.speed);
    this.requestUpdate();
  }
  private trajectory(m: Model, x: number) {
    const frames = Array.from({ length: m.end + 1 }, (_, i) => m.frame(i, x));
    const limit = frames[0]?.limit ?? 1;
    const point = (i: number, v: number) => [10 + (300 * i) / m.end, 97 - (88 * v) / limit];
    const colors = ["var(--ink)", "light-dark(#aa4d0b,#ffba78)", "light-dark(#6152ad,#c8bdff)"];
    return svg`<svg viewBox="0 0 320 108" aria-hidden="true">
      ${[9, 31, 53, 75, 97].map((y) => svg`<path d=${"M10 " + y + "h300"} stroke="var(--rule)" stroke-dasharray="2 3"/>`)}
      ${frames[0]?.labels.map((_, j) => {
        const coords = frames.map((frame, i) => point(i, frame.values[j] ?? 0));
        const [cx, cy] = coords[this.step] ?? [];
        return svg`<g stroke=${colors[j]} stroke-width="2" fill="none">
          <polyline points=${coords.join(" ")} opacity=".24" stroke-dasharray="4 4"/>
          <polyline points=${coords.slice(0, this.step + 1).join(" ")}/>
          <circle cx=${cx} cy=${cy} r="4" fill="var(--background,white)"/>
        </g>`;
      })}
    </svg>`;
  }
  private flow(labels: string[]) {
    return html`<div class="flow">
      <div class="rail">
        <div
          class="progress"
          style=${"transform:scaleY(" + this.step / (labels.length - 1) + ")"}
        ></div>
      </div>
      ${labels.map((label, i) => html`<button class="stage" aria-current=${i === this.step ? "step" : "false"} @click=${() => this.seek(i)}><b>${i + 1}</b>${label}</button>`)}
    </div>`;
  }
  private projection(distance: number) {
    const a = (this.step * Math.PI) / 12;
    const points = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ].map(([x = 0, y = 0]) => {
      const scale = 65 / (distance + x * Math.sin(a));
      return [100 + scale * x * Math.cos(a), 70 + scale * y];
    });
    return svg`<svg viewBox="0 0 200 140" aria-hidden="true"><path d="M0 70H200 M100 0V140" stroke="currentColor" opacity=".25"/><polygon points=${points.join(" ")} fill="currentColor" fill-opacity=".15" stroke="currentColor"/>${points.map(([x, y]) => svg`<circle cx=${x} cy=${y} r="3" fill="currentColor"/>`)}</svg>`;
  }
  private get simulation() {
    return model(
      this.getAttribute("type") as Kind,
      this.lang === "ko" ? "ko" : "en",
      this.getAttribute("steps") ?? "",
      Number(this.getAttribute("rows") ?? 20),
      Number(this.getAttribute("page-size") ?? 5),
      this.workers,
    );
  }
  protected override render() {
    const locale = this.lang === "ko" ? "ko" : "en";
    const t = (ko: string, en: string) => (locale === "ko" ? ko : en);
    const kind = this.getAttribute("type") as Kind;
    const m = this.simulation;
    const x = this.parameter ?? m.initial;
    const f = m.frame(this.step, x);
    const offset = kind === "flow" ? 1 : 0;
    const playing = this.timer !== undefined;
    const value = (e: Event) => Number((e.target as HTMLInputElement).value);
    return html`<section aria-label=${m.title}>
      <header>
        <strong>${m.title}</strong
        ><small>${t("예시", "DEMO")} / ${this.step + offset} · ${m.end + offset}</small>
      </header>
      <p>
        ${kind === "flow" ? t("단계를 선택하면 해당 위치에서 멈춥니다.", "Select a step to pause there.") : m.hint}
      </p>
      <div class="plot">
        ${kind !== "flow" && kind !== "projection" && kind !== "pagination" ? this.trajectory(m, x) : nothing}
        ${
          kind === "projection"
            ? this.projection(x)
            : kind === "flow"
              ? this.flow(f.labels)
              : f.values.map(
                  (v, i) =>
                    html`<div class="series">
                      <div class="row">${f.labels[i]}<b>${Number(v.toFixed(2))}</b></div>
                      <div class="track">
                        <div class="bar" style=${"transform:scaleX(" + v / f.limit + ")"}></div>
                      </div>
                    </div>`,
                )
        }
        <output aria-live=${playing ? "off" : "polite"}>${f.detail}</output>
      </div>
      ${
        m.input
          ? html`<label
              >${m.input}<input
                type="range"
                min=${m.min}
                max=${m.max}
                .value=${String(x)}
                @input=${(e: Event) => {
                  this.parameter = value(e);
                  this.requestUpdate();
                }}
              /><b>${x}</b></label
            >`
          : nothing
      }
      ${
        kind === "queue"
          ? html`<label
              >${t("작업자 수", "Workers")}<input
                type="range"
                min="1"
                max="16"
                .value=${String(this.workers)}
                @input=${(e: Event) => {
                  this.workers = value(e);
                  this.requestUpdate();
                }}
              /><b>${this.workers}</b></label
            >`
          : nothing
      }
      <footer>
        <div class="controls">
          <button @click=${() => {
            this.pausedByUser = playing;
            if (playing) this.pause();
            else this.play(m.end);
          }}>
            ${playing ? t("정지", "Pause") : t("재생", "Play")}
          </button>
          <button
            aria-label=${t("처음부터", "Reset")}
            @click=${() => {
              this.parameter = undefined;
              this.workers = 8;
              this.seek(0);
            }}
          >
            ↺
          </button>
          <button
            aria-label=${t("이전 단계", "Previous")}
            ?disabled=${!this.step}
            @click=${() => this.seek(this.step - 1)}
          >
            ←
          </button>
          <button
            aria-label=${t("다음 단계", "Next")}
            ?disabled=${this.step === m.end}
            @click=${() => this.seek(this.step + 1)}
          >
            →
          </button>
        </div>
        <input
          type="range"
          aria-label=${t("진행 위치", "Timeline")}
          min="0"
          max=${m.end}
          .value=${String(this.step)}
          @input=${(e: Event) => this.seek(value(e))}
        />
        <select
          aria-label=${t("속도", "Speed")}
          @change=${(e: Event) => {
            this.speed = value(e);
            if (playing) {
              this.pause();
              this.play(m.end);
            }
          }}
        >
          ${[0.5, 1, 2].map((n) => html`<option value=${n} .selected=${this.speed === n}>${n}×</option>`)}
        </select>
      </footer>
    </section>`;
  }
}
export function register(kind: Kind) {
  const tag = "sim-" + kind;
  if (!customElements.get(tag)) customElements.define(tag, class extends SimulationElement {});
}
