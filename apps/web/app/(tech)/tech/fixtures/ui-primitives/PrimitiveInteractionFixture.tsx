"use client";

import { Button } from "@jongminchung/ui/components/button";
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@jongminchung/ui/components/command";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@jongminchung/ui/components/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@jongminchung/ui/components/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@jongminchung/ui/components/select";
import { useState, type ReactNode } from "react";
import { useHydrated } from "#hooks/useHydrated";
import { ConsumerStyleFixture } from "./ConsumerStyleFixture";

const branches = [
  { value: "alpha", label: "Alpha" },
  { value: "beta", label: "Beta" },
  { value: "gamma", label: "Gamma" },
];

/** 공용 primitive의 keyboard·focus browser 계약만 렌더링함 */
export function PrimitiveInteractionFixture({
  children,
}: {
  readonly children?: ReactNode;
}): React.JSX.Element {
  const hydrated = useHydrated();
  const [commandResult, setCommandResult] = useState("No command selected");

  return (
    <main
      data-hydrated={hydrated}
      className="mx-auto grid min-h-screen max-w-2xl content-start gap-8 p-8"
    >
      <h1 className="text-2xl font-semibold">Shared UI interaction fixture</h1>

      <section className="grid gap-3" aria-labelledby="dialog-fixture-title">
        <h2 id="dialog-fixture-title" className="text-lg font-medium">
          Dialog
        </h2>
        <Dialog>
          <DialogTrigger render={<Button className="w-fit" />}>
            Open dialog
          </DialogTrigger>
          <DialogContent closeLabel="Close dialog">
            <DialogHeader>
              <DialogTitle>Shared dialog</DialogTitle>
              <DialogDescription>
                Verifies dismissal and trigger focus restoration
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </section>

      <section className="grid gap-3" aria-labelledby="select-fixture-title">
        <h2 id="select-fixture-title" className="text-lg font-medium">
          Select
        </h2>
        <Select defaultValue="alpha" items={branches}>
          <SelectTrigger aria-label="Fixture branch">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {branches.map(({ value, label }) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </section>

      <section className="grid gap-3" aria-labelledby="menu-fixture-title">
        <h2 id="menu-fixture-title" className="text-lg font-medium">
          Menu
        </h2>
        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label="Open actions: Repository actions"
            render={<Button className="w-fit" />}
          >
            Open actions
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuItem>Open repository</DropdownMenuItem>
              <DropdownMenuItem>Clone repository</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </section>

      <section className="grid gap-3" aria-labelledby="command-fixture-title">
        <h2 id="command-fixture-title" className="text-lg font-medium">
          Command
        </h2>
        <Command label="Filter commands" className="h-52 border">
          <CommandInput />
          <CommandList>
            <CommandGroup>
              <CommandItem
                value="open-repository"
                onSelect={() => setCommandResult("Selected: Open repository")}
              >
                Open repository
              </CommandItem>
              <CommandItem
                value="clone-repository"
                onSelect={() => setCommandResult("Selected: Clone repository")}
              >
                Clone repository
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
        <p role="status">{commandResult}</p>
      </section>
      <section className="grid gap-3" aria-labelledby="command-override-title">
        <h2 id="command-override-title" className="text-lg font-medium">
          Command consumer styles
        </h2>
        <Command label="Custom command" className="rounded-none border">
          <CommandInput wrapperClassName="p-0" className="text-base" />
          <CommandList>
            <CommandGroup>
              <CommandItem value="custom-item">Custom item</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </section>
      <ConsumerStyleFixture />
      {children}
    </main>
  );
}
