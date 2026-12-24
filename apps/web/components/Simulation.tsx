import { createElement } from "react";
import { model, type Kind, type Locale } from "../visualizations/models";
import { SimulationLoader } from "./SimulationLoader";
export function Simulation({
  type,
  locale,
  steps,
  ...attrs
}: {
  type: Kind;
  locale: Locale;
  steps?: string;
  rows?: string;
  "page-size"?: string;
}) {
  const spec = model(type, locale, steps);
  return createElement(
    "sim-" + type,
    { ...attrs, type, lang: locale, steps, style: { display: "block", marginBlock: "2rem" } },
    <strong>{spec.title}</strong>,
    <p>{spec.hint}</p>,
    <SimulationLoader kind={type} />,
  );
}
