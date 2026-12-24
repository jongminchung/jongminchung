"use client";
import { useEffect, useRef } from "react";
import type { Kind } from "../visualizations/models";
export function SimulationLoader({ kind }: { kind: Kind }) {
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const element = marker.current?.parentElement;
    if (!element) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        void import("../visualizations/element").then((module) => module.register(kind));
      }
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [kind]);
  return <span hidden ref={marker} />;
}
