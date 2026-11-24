"use client";

import Autocomplete from "@mui/material/Autocomplete";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import TextField from "@mui/material/TextField";
import { useState, type ReactNode } from "react";
import { EditorialNavigationMenu } from "#components/EditorialNavigationMenu";
import { ConsumerStyleFixture } from "./ConsumerStyleFixture";

const commands = ["Open repository", "Clone repository"];

export function PrimitiveInteractionFixture({
  children,
}: {
  readonly children?: ReactNode;
}) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [commandResult, setCommandResult] = useState("No command selected");

  return (
    <main className="mx-auto grid min-h-screen max-w-2xl content-start gap-8 p-8">
      <h1 className="text-2xl font-semibold">Shared UI interaction fixture</h1>

      <section className="grid gap-3" aria-labelledby="dialog-fixture-title">
        <h2 id="dialog-fixture-title" className="text-lg font-medium">
          Dialog
        </h2>
        <Button className="w-fit" onClick={() => setDialogOpen(true)}>
          Open dialog
        </Button>
        <Dialog
          open={dialogOpen}
          onClose={() => setDialogOpen(false)}
          aria-labelledby="fixture-dialog-title"
          aria-describedby="fixture-dialog-description"
        >
          <DialogTitle id="fixture-dialog-title">Shared dialog</DialogTitle>
          <DialogContentText
            className="px-6 pb-6"
            id="fixture-dialog-description"
          >
            Verifies dismissal and trigger focus restoration
          </DialogContentText>
        </Dialog>
      </section>

      <section className="grid gap-3" aria-labelledby="select-fixture-title">
        <h2 id="select-fixture-title" className="text-lg font-medium">
          Select
        </h2>
        <Select
          defaultValue="alpha"
          inputProps={{ "aria-label": "Fixture branch" }}
        >
          <MenuItem value="alpha">Alpha</MenuItem>
          <MenuItem value="beta">Beta</MenuItem>
          <MenuItem value="gamma">Gamma</MenuItem>
        </Select>
      </section>

      <section className="grid gap-3" aria-labelledby="menu-fixture-title">
        <h2 id="menu-fixture-title" className="text-lg font-medium">
          Menu
        </h2>
        <div className="w-fit">
          <EditorialNavigationMenu
            label="Open actions"
            menuLabel="Repository actions"
            options={[
              { href: "#dialog-fixture-title", label: "Open repository" },
              { href: "#command-fixture-title", label: "Clone repository" },
            ]}
          />
        </div>
      </section>

      <section className="grid gap-3" aria-labelledby="command-fixture-title">
        <h2 id="command-fixture-title" className="text-lg font-medium">
          Command
        </h2>
        <Autocomplete
          autoHighlight
          openOnFocus
          options={commands}
          renderInput={(params) => (
            <TextField {...params} label="Filter commands" />
          )}
          onChange={(_event, value) => {
            if (value) setCommandResult(`Selected: ${value}`);
          }}
        />
        <p role="status">{commandResult}</p>
      </section>
      <section className="grid gap-3" aria-labelledby="command-override-title">
        <h2 id="command-override-title" className="text-lg font-medium">
          Command consumer styles
        </h2>
        <Autocomplete
          options={["Custom item"]}
          className="rounded-none border"
          renderInput={(params) => (
            <TextField
              {...params}
              label="Custom command"
              slotProps={{
                ...params.slotProps,
                input: {
                  ...params.slotProps.input,
                  className: "rounded-none p-0",
                },
                htmlInput: {
                  ...params.slotProps.htmlInput,
                  className: "text-base",
                },
              }}
            />
          )}
        />
      </section>
      <ConsumerStyleFixture />
      {children}
    </main>
  );
}
