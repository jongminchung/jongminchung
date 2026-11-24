"use client";

import { cn } from "@jongminchung/ui/lib/utils";
import Close from "@mui/icons-material/Close";
import Menu from "@mui/icons-material/Menu";
import IconButton from "@mui/material/IconButton";
import { lazy, Suspense, useId } from "react";
import type { ReactNode } from "react";
import Link from "#navigation";
import type { EditorialNavigationItem } from "./EditorialChrome";
import { useHeaderOverlay } from "./useHeaderOverlay";
import { useHydrated } from "./useHydrated";

const Drawer = lazy(() => import("@mui/material/Drawer"));

/** 작은 화면에서 editorial 목적지를 대체 탐색으로 제공함 */
export function EditorialMobileNavigation({
  closeLabel,
  label,
  navigation,
  localeControl,
}: {
  readonly localeControl: ReactNode;
  readonly closeLabel: string;
  readonly label: string;
  readonly navigation: readonly EditorialNavigationItem[];
}) {
  const { open, hasOpened, setOpen, triggerRef, restoreHiddenTriggerFocus } =
    useHeaderOverlay();

  const hydrated = useHydrated();

  const id = useId();

  return (
    <>
      <IconButton
        aria-label={label}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        className="size-11 md:hidden"
        disabled={!hydrated}
        ref={triggerRef}
        onClick={() => setOpen(true)}
      >
        <Menu className="size-4" />
      </IconButton>
      {hasOpened && (
        <Suspense fallback={null}>
          <Drawer
            anchor="right"
            open={open}
            onClose={() => setOpen(false)}
            slotProps={{
              paper: {
                id,
                "aria-labelledby": `${id}-title`,
                className:
                  "grid w-3/4 max-w-sm grid-rows-[auto_minmax(0,1fr)] gap-4 overflow-hidden border-l bg-popover",
              },
              transition: { onExited: restoreHiddenTriggerFocus },
            }}
          >
            <div className="flex items-center justify-between gap-2 border-b p-4">
              <h2 id={`${id}-title`} className="font-semibold">
                {label}
              </h2>
              <IconButton
                aria-label={closeLabel}
                className="size-11"
                onClick={() => setOpen(false)}
              >
                <Close className="size-4" />
              </IconButton>
            </div>
            <nav
              aria-label={label}
              className="grid min-h-0 gap-5 overflow-y-auto overscroll-contain px-4 pb-6"
            >
              {navigation.map((item) => (
                <div className="grid gap-1" key={item.href}>
                  <Link
                    aria-current={item.isActive ? "page" : undefined}
                    className={cn(
                      "flex min-h-11 items-center rounded-md px-3 text-base font-medium transition-colors hover:bg-accent",
                      item.isActive && "bg-secondary text-foreground",
                    )}
                    href={item.href}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                  {item.options === undefined ? null : (
                    <div className="grid border-l pl-3">
                      {item.options.map((option) => (
                        <Link
                          aria-current={option.isActive ? "page" : undefined}
                          className={cn(
                            "flex min-h-11 items-center rounded-md px-3 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
                            option.isActive &&
                              "bg-secondary font-medium text-foreground",
                          )}
                          key={option.href}
                          href={option.href}
                          onClick={() => setOpen(false)}
                        >
                          {option.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div
                className="border-t pt-4"
                onClickCapture={(event) => {
                  if (
                    event.target instanceof Element &&
                    event.target.closest("a")
                  )
                    setOpen(false);
                }}
              >
                {localeControl}
              </div>
            </nav>
          </Drawer>
        </Suspense>
      )}
    </>
  );
}
