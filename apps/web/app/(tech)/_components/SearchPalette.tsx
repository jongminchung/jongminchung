"use client";

import { Button } from "@jongminchung/ui/components/button";
import { Search } from "lucide-react";
import {
  createContext,
  lazy,
  Suspense,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useTranslations } from "use-intl";
import type { Locale } from "#lib/content-model";
import { useHydrated } from "../../../components/useHydrated";

const SearchDialog = lazy(() =>
  import("./SearchDialog").then((module) => ({
    default: module.SearchDialog,
  })),
);
const OpenSearchContext = createContext(() => {});

function findVisibleTrigger() {
  return Array.from(
    document.querySelectorAll<HTMLButtonElement>("[data-docs-search-trigger]"),
  ).find((trigger) => trigger.getClientRects().length > 0);
}

function restoreSearchFocus() {
  return findVisibleTrigger() ?? null;
}

export function SearchProvider({
  locale,
  children,
}: {
  readonly locale: Locale;
  readonly children: ReactNode;
}) {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k")
        return;
      if (
        event.defaultPrevented ||
        document.querySelector('[aria-modal="true"]')
      )
        return;
      event.preventDefault();
      findVisibleTrigger()?.focus();
      setOpen(true);
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  return (
    <OpenSearchContext value={() => setOpen(true)}>
      {children}
      {open !== null && (
        <Suspense fallback={null}>
          <SearchDialog
            key={locale}
            locale={locale}
            open={open}
            onOpenChange={setOpen}
            finalFocus={restoreSearchFocus}
          />
        </Suspense>
      )}
    </OpenSearchContext>
  );
}

export function SearchTrigger() {
  const openSearch = useContext(OpenSearchContext);
  const t = useTranslations("tech.search");
  const hydrated = useHydrated();

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={t("triggerLabel")}
      aria-haspopup="dialog"
      aria-keyshortcuts="Control+K Meta+K"
      className="size-11"
      data-docs-search-trigger="true"
      disabled={!hydrated}
      onClick={openSearch}
    >
      <Search aria-hidden="true" />
    </Button>
  );
}
