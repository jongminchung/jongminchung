"use client";

import {
  Link as RouterLink,
  useLocation,
  useNavigate,
  useRouter as useTanStackRouter,
} from "@tanstack/react-router";
import type { ComponentProps } from "react";

export default function Link({
  children,
  href,
  prefetch,
  scroll,
  target,
  ...props
}: Omit<ComponentProps<"a">, "href"> & {
  href: string;
  prefetch?: boolean | null;
  scroll?: boolean;
}) {
  const router = useTanStackRouter({ warn: false });
  if (
    !router ||
    !href.startsWith("/") ||
    href.startsWith("//") ||
    props.download ||
    /(?:\.(?:xml|txt|png|svg|pdf|excalidraw)|^\/og)(?:[?#/]|$)/u.test(href)
  ) {
    return (
      <a {...props} href={href} target={target}>
        {children}
      </a>
    );
  }
  return (
    <RouterLink
      {...props}
      to={href}
      activeOptions={{ exact: true }}
      {...(target === undefined ? {} : { target })}
      preload={prefetch === false ? false : "intent"}
      resetScroll={scroll !== false}
    >
      {children}
    </RouterLink>
  );
}

export function usePathname() {
  return useLocation({ select: (location) => location.pathname });
}

export function useSearchParams() {
  return useLocation({
    select: (location) => new URLSearchParams(location.searchStr),
  });
}

export function useRouter() {
  const navigate = useNavigate();
  return {
    push: (href: string) => void navigate({ to: href }),
    refresh: () => window.location.reload(),
  };
}
