"use client";

import Check from "@mui/icons-material/Check";
import ExpandMore from "@mui/icons-material/ExpandMore";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import { lazy, Suspense, useId } from "react";
import Link from "#navigation";
import { useHeaderOverlay } from "./useHeaderOverlay";

const Menu = lazy(() => import("@mui/material/Menu"));

export interface EditorialNavigationMenuOption {
  readonly href: string;
  readonly label: string;
  readonly isActive?: boolean;
}

export function EditorialNavigationMenu({
  label,
  menuLabel,
  options,
  isActive = false,
}: {
  readonly label: string;
  readonly menuLabel: string;
  readonly options: readonly EditorialNavigationMenuOption[];
  readonly isActive?: boolean;
}) {
  const id = useId();
  const { open, hasOpened, setOpen, triggerRef, restoreHiddenTriggerFocus } =
    useHeaderOverlay();

  return (
    <>
      <Button
        ref={triggerRef}
        aria-label={`${label}: ${menuLabel}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        className="min-h-11 gap-1 rounded-md px-2.5 py-1 text-sm text-inherit hover:bg-accent hover:text-foreground aria-expanded:bg-accent data-[active=true]:bg-secondary data-[active=true]:font-medium data-[active=true]:text-foreground"
        data-active={isActive}
        onClick={() => setOpen(true)}
        onKeyDown={(event) => {
          if (event.key !== "ArrowDown") return;
          event.preventDefault();
          setOpen(true);
        }}
      >
        {label}
        <ExpandMore className="size-3" />
      </Button>
      {hasOpened && (
        <Suspense fallback={null}>
          <Menu
            anchorEl={open ? () => triggerRef.current! : null}
            open={open}
            onClose={() => setOpen(false)}
            slotProps={{
              list: { id, "aria-label": menuLabel },
              paper: {
                className:
                  "mt-2.5 w-64 border bg-popover text-popover-foreground shadow-lg",
              },
              transition: { onExited: restoreHiddenTriggerFocus },
            }}
          >
            {options.map((option) => (
              <MenuItem
                aria-current={option.isActive ? "page" : undefined}
                className="min-h-11 gap-2 px-2.5 text-sm whitespace-normal aria-[current=page]:bg-accent aria-[current=page]:font-medium"
                key={option.href}
                component={Link}
                href={option.href}
                onClick={() => setOpen(false)}
              >
                {option.label}
                {option.isActive ? (
                  <Check className="ml-auto size-3.5" />
                ) : null}
              </MenuItem>
            ))}
          </Menu>
        </Suspense>
      )}
    </>
  );
}
