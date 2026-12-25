// @vitest-environment happy-dom
import { expect, it, vi } from "vite-plus/test";
import { register, SimulationElement } from "./element";

it("registers once and pauses on disconnect", async () => {
  vi.useFakeTimers();
  try {
    register("queue");
    register("queue");
    const el = document.createElement("sim-queue");
    if (!(el instanceof SimulationElement)) throw new Error("Element registration failed");
    el.setAttribute("type", "queue");
    el.lang = "en";
    document.body.append(el);
    await el.updateComplete;
    const root = el.shadowRoot;
    expect(root?.querySelectorAll("polyline")).toHaveLength(4);
    root?.querySelector("button")?.click();
    await vi.advanceTimersByTimeAsync(1100);
    await el.updateComplete;
    expect(root?.querySelector("output")?.textContent).toContain("1s");
    el.remove();
    await vi.advanceTimersByTimeAsync(2200);
    expect(root?.querySelector("output")?.textContent).toContain("1s");
  } finally {
    vi.useRealTimers();
  }
});

it("keeps the displayed step number in sync with the selected stage", async () => {
  register("flow");
  const el = document.createElement("sim-flow");
  if (!(el instanceof SimulationElement)) throw new Error("Element registration failed");
  el.setAttribute("type", "flow");
  el.setAttribute("steps", "Request|Response");
  document.body.append(el);
  await el.updateComplete;
  const root = el.shadowRoot;
  expect(root?.querySelector("small")?.textContent).toContain("1 · 2");
  root?.querySelectorAll("button")[1]?.click();
  await el.updateComplete;
  expect(root?.querySelector("small")?.textContent).toContain("2 · 2");
  expect(root?.querySelector("output")?.textContent).toBe("Response");
  el.remove();
});

it("autoplays and loops visible steps while respecting manual pause", async () => {
  vi.useFakeTimers();
  let visible: (value: boolean) => void = () => {};
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
        visible = (isIntersecting) => callback([{ isIntersecting }]);
      }
      observe() {}
      disconnect() {}
    },
  );
  register("flow");
  const el = document.createElement("sim-flow");
  try {
    if (!(el instanceof SimulationElement)) throw new Error("Element registration failed");
    el.setAttribute("type", "flow");
    el.setAttribute("steps", "Request|Response");
    document.body.append(el);
    await el.updateComplete;
    const output = () => el.shadowRoot?.querySelector("output")?.textContent;
    visible(true);
    await vi.advanceTimersByTimeAsync(1100);
    expect(output()).toBe("Response");
    visible(false);
    await vi.advanceTimersByTimeAsync(1100);
    expect(output()).toBe("Response");
    visible(true);
    await vi.advanceTimersByTimeAsync(1100);
    expect(output()).toBe("Request");
    el.shadowRoot?.querySelector<HTMLButtonElement>(".controls button")?.click();
    visible(false);
    visible(true);
    await vi.advanceTimersByTimeAsync(1100);
    expect(output()).toBe("Request");
  } finally {
    el.remove();
    vi.unstubAllGlobals();
    vi.useRealTimers();
  }
});
