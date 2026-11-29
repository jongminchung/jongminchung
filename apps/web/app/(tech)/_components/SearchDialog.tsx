"use client";

import { Alert, AlertDescription } from "@jongminchung/ui/components/alert";
import { Badge } from "@jongminchung/ui/components/badge";
import { Button } from "@jongminchung/ui/components/button";
import {
  Combobox,
  ComboboxCollection,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@jongminchung/ui/components/combobox";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@jongminchung/ui/components/dialog";
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
} from "@jongminchung/ui/components/empty";
import { InputGroupAddon } from "@jongminchung/ui/components/input-group";
import { Kbd } from "@jongminchung/ui/components/kbd";
import { Spinner } from "@jongminchung/ui/components/spinner";
import type { SortedResult } from "fumadocs-core/search";
import { useDocsSearch } from "fumadocs-core/search/client";
import { fetchClient } from "fumadocs-core/search/client/fetch";
import { Search } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { useTranslations } from "use-intl";
import type { Locale } from "#lib/content-contracts";
import { toSearchItems, type SearchItem } from "#lib/tech/search-results";
import { useRouter } from "#navigation";

const emptyResults: readonly SortedResult[] = [];
const emptyItems: readonly SearchItem[] = [];

/** `SearchDialog` UI 컴포넌트를 렌더링함 */
export function SearchDialog({
  locale,
  open,
  onOpenChange,
  finalFocus,
}: {
  readonly locale: Locale;
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly finalFocus?: () => HTMLElement | null;
}) {
  "use memo";

  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const t = useTranslations("tech.search");
  const [retryNonce, setRetryNonce] = useState(0);
  const searchClient = useMemo(
    () =>
      fetchClient({
        api: `/${locale}/search`,
        locale,
        cache: new Map(),
      }),
    [locale],
  );
  const searchDependencies = useMemo(
    () => [locale, retryNonce] as const,
    [locale, retryNonce],
  );
  const search = useDocsSearch(
    { client: searchClient, allowEmpty: true },
    searchDependencies,
  );
  const query = search.search;
  const setQuery = search.setSearch;
  const results = Array.isArray(search.query.data)
    ? search.query.data
    : emptyResults;

  // 응답이 그대로인 입력·debounce 구간에는 결과 배열을 재사용함.
  const resultLimit = query === "" ? 8 : 32;
  const items = useMemo(
    () =>
      toSearchItems(locale, results, {
        body: t("body"),
        heading: t("heading"),
        resultGroupBlog: t("resultGroupBlog"),
        title: t("title"),
      }).slice(0, resultLimit),
    [locale, resultLimit, results, t],
  );

  const loading = search.query.isLoading;
  const failed = search.query.error !== undefined;
  const availableItems = loading || failed ? emptyItems : items;

  const changeOpen = (nextOpen: boolean): void => {
    if (!nextOpen) setQuery("");
    onOpenChange(nextOpen);
  };

  const select = (item: SearchItem | null): void => {
    if (item === null) return;
    router.push(item.href);
    changeOpen(false);
  };

  return (
    <Combobox
      autoHighlight
      filter={null}
      inline
      inputValue={query}
      itemToStringLabel={(item: SearchItem) => item.label}
      itemToStringValue={(item: SearchItem) => item.href}
      items={availableItems}
      onInputValueChange={setQuery}
      onOpenChange={changeOpen}
      onValueChange={select}
      open={open}
      value={null}
    >
      <Dialog open={open} onOpenChange={changeOpen}>
        <DialogContent
          initialFocus={inputRef}
          finalFocus={finalFocus}
          className="w-full max-w-xl gap-0 overflow-hidden p-0 sm:max-w-sm"
          aria-describedby={undefined}
          showCloseButton={false}
        >
          <DialogTitle className="sr-only">{t("dialogTitle")}</DialogTitle>
          <div className="flex min-h-[54px] items-center gap-2.5 border-b px-4">
            <ComboboxInput
              ref={inputRef}
              aria-label={t("placeholder")}
              className="min-w-0 flex-1"
              placeholder={t("placeholder")}
            >
              <InputGroupAddon>
                <Search aria-hidden="true" />
              </InputGroupAddon>
            </ComboboxInput>
            <Kbd>Esc</Kbd>
          </div>
          {loading ? (
            <p
              className="flex items-center justify-center gap-2 px-4 py-[30px] text-muted-foreground"
              role="status"
            >
              <Spinner aria-hidden />
              {t("searching")}
            </p>
          ) : null}
          {failed ? (
            <Alert className="justify-items-center gap-2" variant="destructive">
              <AlertDescription>{t("failed")}</AlertDescription>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setRetryNonce((value) => value + 1)}
              >
                {t("retry")}
              </Button>
            </Alert>
          ) : null}
          {!loading && !failed && items.length === 0 ? (
            <Empty className="border-0 p-2">
              <EmptyHeader>
                <EmptyTitle>{t("noResults")}</EmptyTitle>
              </EmptyHeader>
            </Empty>
          ) : null}
          <ComboboxList
            className="max-h-[min(460px,60dvh)]"
            aria-label={t("results")}
          >
            <ComboboxGroup>
              <ComboboxCollection>
                {(item: SearchItem) => (
                  <ComboboxItem
                    className="min-h-[58px] justify-between gap-4 px-2"
                    data-href={item.href}
                    key={item.href}
                    value={item}
                  >
                    <span className="grid min-w-0 gap-1">
                      <span className="flex min-w-0 items-center gap-2">
                        <Badge className="shrink-0" variant="secondary">
                          {item.badge}
                        </Badge>
                        <strong className="truncate">{item.label}</strong>
                      </span>
                      <span className="flex gap-1.5 text-xs text-muted-foreground">
                        <span className="shrink-0 font-semibold text-primary">
                          {item.matchLabel}
                        </span>
                        <span className="truncate">{item.matchText}</span>
                      </span>
                    </span>
                    <small className="shrink-0">{item.group}</small>
                  </ComboboxItem>
                )}
              </ComboboxCollection>
            </ComboboxGroup>
          </ComboboxList>
        </DialogContent>
      </Dialog>
    </Combobox>
  );
}
