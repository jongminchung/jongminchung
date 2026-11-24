"use client";

import Close from "@mui/icons-material/Close";
import ViewSidebarOutlined from "@mui/icons-material/ViewSidebarOutlined";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import type { Node, Root } from "fumadocs-core/page-tree";
import { useState } from "react";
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
    <ListItemButton
      component={Link}
      href={node.url}
      selected={active}
      aria-current={active ? "page" : undefined}
      data-active={active}
      className="min-h-9 rounded-md px-3 py-1.5 text-sm text-muted-foreground aria-[current=page]:bg-secondary aria-[current=page]:font-medium aria-[current=page]:text-foreground"
      onClick={close}
    >
      {node.name}
    </ListItemButton>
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
    <List disablePadding className="grid list-none gap-0.5">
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
    </List>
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
      <nav
        aria-label={text.mobileNavigation}
        className="sticky top-16 z-30 flex h-14 items-center justify-between border-b bg-background/90 px-4 backdrop-blur-sm md:hidden"
      >
        <span className="text-sm font-semibold">
          {text.mobileNavigationLabel}
        </span>
        <IconButton
          aria-label="Open Sidebar"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? "nd-sidebar-mobile" : undefined}
          className="size-11"
          onClick={() => setOpen(true)}
        >
          <ViewSidebarOutlined className="size-5" />
        </IconButton>
      </nav>
      <Drawer
        open={open}
        onClose={close}
        slotProps={{
          paper: {
            id: "nd-sidebar-mobile",
            "aria-labelledby": "docs-sidebar-title",
            className: "w-[min(18rem,90vw)] border-r bg-popover p-3",
          },
        }}
      >
        <div className="mb-2 flex items-center justify-between gap-2 px-3">
          <h2 id="docs-sidebar-title" className="text-sm font-semibold">
            {tree.name}
          </h2>
          <IconButton
            aria-label="Close Sidebar"
            className="size-11"
            onClick={close}
          >
            <Close className="size-5" />
          </IconButton>
        </div>
        <nav aria-label={text.mobileNavigationLabel}>
          <SidebarItems nodes={tree.children} current={current} close={close} />
        </nav>
      </Drawer>
    </>
  );
}
