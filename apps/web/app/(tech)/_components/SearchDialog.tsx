"use client";

import Search from "@mui/icons-material/Search";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import InputBase from "@mui/material/InputBase";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import useAutocomplete from "@mui/material/useAutocomplete";
import type { SortedResult } from "fumadocs-core/search";
import { useDocsSearch } from "fumadocs-core/search/client";
import { fetchClient } from "fumadocs-core/search/client/fetch";
import { useId, useMemo, useState } from "react";
import { useTranslations } from "use-intl";
import type { Locale } from "#lib/content-contracts";
import { toSearchItems } from "#lib/tech/search-results";
import { useRouter } from "#navigation";

const emptyResults: readonly SortedResult[] = [];

/** `SearchDialog` UI 컴포넌트를 렌더링함 */
export function SearchDialog({
  locale,
  open,
  onOpenChange,
}: {
  readonly locale: Locale;
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
}) {
  const titleId = useId();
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

  const changeOpen = (nextOpen: boolean): void => {
    if (!nextOpen) setQuery("");
    onOpenChange(nextOpen);
  };

  const {
    getRootProps,
    getInputProps,
    getListboxProps,
    getOptionProps,
    groupedOptions,
  } = useAutocomplete({
    options: items,
    value: null,
    inputValue: query,
    open,
    autoHighlight: true,
    clearOnBlur: false,
    filterOptions: (options) => options,
    getOptionLabel: (item) => item.label,
    getOptionKey: (item) => item.href,
    onInputChange: (_event, value, reason) => {
      if (reason === "input") setQuery(value);
    },
    onChange: (_event, item) => {
      if (!item) return;
      router.push(item.href);
      changeOpen(false);
    },
    onClose: (_event, reason) => {
      if (reason === "escape") changeOpen(false);
    },
  });
  const { ref, ...inputProps } = getInputProps();

  return (
    <Dialog
      open={open}
      onClose={() => changeOpen(false)}
      aria-labelledby={titleId}
      maxWidth={false}
      slotProps={{
        paper: {
          className:
            "m-0 w-full max-w-xl overflow-hidden rounded-xl border bg-popover text-popover-foreground sm:max-w-sm",
        },
      }}
    >
      <DialogTitle id={titleId} className="sr-only">
        {t("dialogTitle")}
      </DialogTitle>
      <div {...getRootProps()}>
        <div className="flex min-h-[54px] items-center gap-2.5 border-b px-4">
          <Search className="size-4 shrink-0 text-muted-foreground" />
          <InputBase
            /* oxlint-disable-next-line jsx-a11y/no-autofocus -- Focus the search input when the user opens the dialog. */
            autoFocus
            className="min-w-0 flex-1 text-sm"
            inputRef={ref}
            slotProps={{
              input: { ...inputProps, "aria-label": t("placeholder") },
            }}
            placeholder={t("placeholder")}
          />
          <kbd className="rounded-xs border px-1.5 py-0.5 text-[10px] text-muted-foreground">
            Esc
          </kbd>
        </div>
        {search.query.isLoading ? (
          <p
            className="m-0 px-4 py-[30px] text-center text-muted-foreground"
            role="status"
          >
            {t("searching")}
          </p>
        ) : null}
        {search.query.error !== undefined ? (
          <div
            className="m-0 px-4 py-[30px] text-center text-muted-foreground"
            role="alert"
          >
            <p>{t("failed")}</p>
            <Button
              variant="outlined"
              size="small"
              onClick={() => setRetryNonce((value) => value + 1)}
            >
              {t("retry")}
            </Button>
          </div>
        ) : null}
        {!search.query.isLoading &&
        search.query.error === undefined &&
        groupedOptions.length === 0 ? (
          <p className="m-0 px-4 py-[30px] text-center text-muted-foreground">
            {t("noResults")}
          </p>
        ) : null}
        {groupedOptions.length > 0 ? (
          <List
            {...getListboxProps()}
            aria-label={t("results")}
            className="grid max-h-[min(460px,60dvh)] gap-0.5 overflow-y-auto p-1.5"
          >
            {groupedOptions.map((item, index) => {
              const { key, ...optionProps } = getOptionProps({
                option: item,
                index,
              });
              return (
                <ListItemButton
                  {...optionProps}
                  component="li"
                  className="min-h-[58px] justify-between gap-3 rounded-md [&.Mui-focused]:bg-accent"
                  data-href={item.href}
                  key={key}
                >
                  <span className="grid min-w-0 gap-1">
                    <span className="flex min-w-0 items-center gap-2">
                      <Chip
                        className="h-5 shrink-0 text-[10px]"
                        size="small"
                        label={item.badge}
                      />
                      <strong className="truncate text-sm">{item.label}</strong>
                    </span>
                    <span className="flex gap-1.5 truncate text-xs text-muted-foreground">
                      <span className="shrink-0 font-semibold text-primary">
                        {item.matchLabel}
                      </span>
                      {item.matchText}
                    </span>
                  </span>
                  <small className="shrink-0 text-xs text-muted-foreground">
                    {item.group}
                  </small>
                </ListItemButton>
              );
            })}
          </List>
        ) : null}
      </div>
    </Dialog>
  );
}
