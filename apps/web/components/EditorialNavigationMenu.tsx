"use client";

import { Button } from "@jongminchung/ui/components/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@jongminchung/ui/components/dropdown-menu";
import { ChevronDownIcon, CheckIcon } from "lucide-react";
import Link from "#navigation";
import { useHeaderOverlay } from "./useHeaderOverlay";

export interface EditorialNavigationMenuOption {
  readonly href: string;
  readonly label: string;
  readonly isActive?: boolean;
}

/** `EditorialNavigationMenu` 상단 탐색 항목의 하위 목적지를 드롭다운으로 제공함 */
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
}): React.JSX.Element {
  const { open, setOpen, triggerRef, finalFocus } = useHeaderOverlay();

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger
        ref={triggerRef}
        render={<Button variant={isActive ? "secondary" : "ghost"} />}
        aria-label={`${label}: ${menuLabel}`}
        className="min-h-11 gap-1 rounded-md px-2.5 py-1 data-[active=true]:font-medium"
        data-active={isActive}
      >
        {label}
        <ChevronDownIcon aria-hidden="true" data-icon="inline-end" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        aria-label={menuLabel}
        finalFocus={finalFocus}
        className="w-64"
        sideOffset={10}
      >
        <DropdownMenuGroup>
          {options.map((option) => (
            <DropdownMenuItem
              aria-current={option.isActive ? "page" : undefined}
              className="min-h-11 px-2.5 aria-[current=page]:bg-accent aria-[current=page]:font-medium"
              key={option.href}
              render={<Link href={option.href} />}
            >
              {option.label}
              {option.isActive ? (
                <CheckIcon aria-hidden="true" className="ml-auto" />
              ) : null}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
