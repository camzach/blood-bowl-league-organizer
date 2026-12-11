import type { Page } from "@playwright/test";

export const playerRow = (page: Page, number: number) =>
  page
    .getByRole("table")
    .filter({ has: page.getByRole("columnheader", { name: "Position" }) })
    .getByRole("row")
    .filter({
      has: page.getByRole("cell", { name: String(number), exact: true }),
    });

export const staffRow = (page: Page, name: string) =>
  page
    .getByRole("table", { name: "Staff" })
    .getByRole("row")
    .filter({ has: page.getByRole("rowheader", { name, exact: true }) });

/** The value cell in the team summary table, e.g. "Treasury" or "Current TV". */
export const summaryValue = (page: Page, label: string) =>
  page
    .getByRole("table", { name: "Team summary" })
    .getByRole("row")
    .filter({ has: page.getByRole("rowheader", { name: label, exact: true }) })
    .getByRole("cell");
