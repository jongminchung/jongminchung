"use client";

import IconButton from "@mui/material/IconButton";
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
import { Icon } from "#components/Icon";
import type { Locale } from "#lib/content-model";
import { useHydrated } from "../../../components/useHydrated";

const SearchDialog = lazy(() =>
  import("./SearchDialog").then(({ SearchDialog }) => ({
    default: SearchDialog,
  })),
);
const OpenSearchContext = createContext(() => {});

function findVisibleTrigger() {
  return Array.from(
    document.querySelectorAll<HTMLButtonElement>("[data-docs-search-trigger]"),
  ).find((trigger) => trigger.getClientRects().length > 0);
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
    <IconButton
      aria-label={t("triggerLabel")}
      aria-haspopup="dialog"
      aria-keyshortcuts="Control+K Meta+K"
      className="size-11"
      data-docs-search-trigger="true"
      disabled={!hydrated}
      onClick={openSearch}
    >
      <Icon icon="search" />
    </IconButton>
  );
}
