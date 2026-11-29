"use client";

import { Button } from "@jongminchung/ui/components/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@jongminchung/ui/components/sheet";
import type { Node, Root } from "fumadocs-core/page-tree";
import { PanelLeft } from "lucide-react";
import { useState } from "react";
import { useHydrated } from "#hooks/useHydrated";
import type { Locale } from "#lib/content-model";
import { getTechMessages } from "#lib/tech/copy";
import Link from "#navigation";

function SidebarLink({
  node,
  current,
  close,
}: {
  readonly node: Extract<Node, { type: "page" }>;
  readonly current: string;
  readonly close?: (() => void) | undefined;
}) {
  const active = node.url === current;
  return (
    <Link
      href={node.url}
      aria-current={active ? "page" : undefined}
      data-active={active}
      className="flex min-h-9 items-center rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:bg-accent aria-[current=page]:bg-secondary aria-[current=page]:font-medium aria-[current=page]:text-foreground"
      onClick={close}
    >
      {node.name}
    </Link>
  );
}

function SidebarItems({
  nodes,
  current,
  close,
}: {
  readonly nodes: readonly Node[];
  readonly current: string;
  readonly close?: (() => void) | undefined;
}) {
  return (
    <ul className="grid list-none gap-0.5">
      {nodes.map((node, index) => (
        <li key={node.$id ?? (node.type === "page" ? node.url : index)}>
          {node.type === "page" ? (
            <SidebarLink node={node} current={current} close={close} />
          ) : node.type === "separator" ? (
            <p className="mt-3 px-3 py-1 text-xs font-semibold">{node.name}</p>
          ) : (
            <details open>
              <summary className="cursor-pointer rounded-md px-3 py-1.5 text-sm font-semibold">
                {node.name}
              </summary>
              <div className="ml-3 border-l pl-1">
                {node.index && (
                  <SidebarLink
                    node={node.index}
                    current={current}
                    close={close}
                  />
                )}
                <SidebarItems
                  nodes={node.children}
                  current={current}
                  close={close}
                />
              </div>
            </details>
          )}
        </li>
      ))}
    </ul>
  );
}

export function TechDocsSidebar({
  locale,
  tree,
  current,
}: {
  readonly locale: Locale;
  readonly tree: Root;
  readonly current: string;
}) {
  const hydrated = useHydrated();
  const [open, setOpen] = useState(false);
  const text = getTechMessages(locale).docs;
  const close = () => setOpen(false);

  return (
    <>
      <aside
        id="nd-sidebar"
        className="sticky top-16 hidden max-h-[calc(100dvh-4rem)] self-start overflow-y-auto border-r px-3 py-6 md:block"
      >
        <nav aria-label={text.mobileNavigationLabel}>
          <p className="mb-2 px-3 text-sm font-semibold">{tree.name}</p>
          <SidebarItems nodes={tree.children} current={current} />
        </nav>
      </aside>
      <Sheet open={open} onOpenChange={setOpen}>
        <nav
          aria-label={text.mobileNavigation}
          className="sticky top-16 z-30 flex h-14 items-center justify-between border-b bg-background/90 px-4 backdrop-blur-sm md:hidden"
        >
          <span className="text-sm font-semibold">
            {text.mobileNavigationLabel}
          </span>
          <SheetTrigger
            disabled={!hydrated}
            render={
              <Button
                aria-label="Open Sidebar"
                className="size-11"
                size="icon"
                variant="ghost"
              />
            }
          >
            <PanelLeft aria-hidden="true" />
          </SheetTrigger>
        </nav>
        <SheetContent
          aria-describedby={undefined}
          className="data-[side=left]:w-[min(18rem,90vw)]"
          closeLabel="Close Sidebar"
          id="nd-sidebar-mobile"
          side="left"
        >
          <SheetHeader className="shrink-0 pr-16">
            <SheetTitle>{tree.name}</SheetTitle>
          </SheetHeader>
          <nav
            aria-label={text.mobileNavigationLabel}
            className="min-h-0 overflow-y-auto overscroll-contain px-3 pb-3"
          >
            <SidebarItems
              nodes={tree.children}
              current={current}
              close={close}
            />
          </nav>
        </SheetContent>
      </Sheet>
    </>
  );
}
