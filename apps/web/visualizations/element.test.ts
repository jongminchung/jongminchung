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
