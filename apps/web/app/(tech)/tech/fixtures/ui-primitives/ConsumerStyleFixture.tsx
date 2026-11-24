"use client";

import { cn } from "@jongminchung/ui/lib/utils";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import Drawer from "@mui/material/Drawer";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import { useState } from "react";

export function ConsumerStyleFixture() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <section className="grid gap-3" aria-label="Consumer style contracts">
      <p
        data-token-example="metadata"
        className={cn(
          "text-base tracking-normal text-foreground",
          "text-metadata tracking-metadata",
        )}
      >
        Metadata
      </p>
      <p
        data-token-example="caption"
        className={cn("text-metadata text-muted-foreground", "text-caption")}
      >
        Caption
      </p>
      <Button onClick={() => setDialogOpen(true)}>Open custom dialog</Button>
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        aria-labelledby="consumer-dialog-title"
        maxWidth={false}
        slotProps={{
          paper: {
            className: "grid w-full max-w-72 gap-6 rounded-md p-6 sm:max-w-lg",
          },
        }}
      >
        <DialogTitle id="consumer-dialog-title">Custom dialog</DialogTitle>
      </Dialog>
      <Button onClick={() => setDrawerOpen(true)}>Open custom sheet</Button>
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        slotProps={{
          paper: {
            "aria-labelledby": "consumer-drawer-title",
            className: "w-64 gap-6 rounded-lg p-6",
          },
        }}
      >
        <h2 id="consumer-drawer-title">Custom sheet</h2>
      </Drawer>
      <Select
        defaultValue="alpha"
        className="h-10 w-64 rounded-md text-caption"
        inputProps={{ "aria-label": "Custom branch" }}
        SelectDisplayProps={{
          className: "flex h-10 items-center rounded-md px-4 py-0 text-caption",
        }}
        MenuProps={{
          slotProps: { paper: { className: "w-64 rounded-md p-2" } },
        }}
      >
        <MenuItem value="alpha">Alpha custom</MenuItem>
        <MenuItem value="beta">Beta custom</MenuItem>
      </Select>
    </section>
  );
}
