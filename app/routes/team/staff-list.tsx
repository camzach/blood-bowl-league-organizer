import type { ReactNode } from "react";
import { BaseTable } from "~/app/components/table";
import { Checkbox } from "~/app/components/form";
import type fetchTeam from "./fetch-team";

type Team = NonNullable<Awaited<ReturnType<typeof fetchTeam>>>;

export type StaffRow = {
  id: string;
  title: string;
  costLabel: string;
  cost: number;
  current: number;
  max: number;
  total: number;
};

function getStaffRows(team: Team): StaffRow[] {
  const { rerollCost } = team.roster;

  return [
    {
      id: "rerolls",
      title: "Rerolls",
      costLabel: `${rerollCost.toLocaleString()} / ${(rerollCost * 2).toLocaleString()}`,
      cost: team.state === "draft" ? rerollCost : rerollCost * 2,
      current: team.rerolls,
      max: 6,
      total: team.rerolls * rerollCost,
    },
    {
      id: "assistantCoaches",
      title: "Assistant Coaches",
      costLabel: "10,000",
      cost: 10_000,
      current: team.assistantCoaches,
      max: 10,
      total: team.assistantCoaches * 10_000,
    },
    {
      id: "cheerleaders",
      title: "Cheerleaders",
      costLabel: "10,000",
      cost: 10_000,
      current: team.cheerleaders,
      max: 10,
      total: team.cheerleaders * 10_000,
    },
    {
      id: "apothecary",
      title: "Apothecary",
      costLabel: "50,000",
      cost: 50_000,
      current: Number(team.apothecary),
      max: 1,
      total: team.apothecary ? 50_000 : 0,
    },
  ];
}

type Props = {
  team: Team;
  /** Replaces the plain count, e.g. with hire and fire controls. */
  renderCount?: (row: StaffRow) => ReactNode;
};

export function StaffList({ team, renderCount }: Props) {
  return (
    <BaseTable size="sm" aria-label="Staff">
      <thead>
        <tr>
          <th scope="col">Staff</th>
          <th scope="col">Cost</th>
          <th scope="col">Count</th>
          <th scope="col">Value</th>
        </tr>
      </thead>
      <tbody>
        {getStaffRows(team).map((row) => (
          <tr key={row.id}>
            <th scope="row">{row.title}</th>
            <td>{row.costLabel}</td>
            <td>
              {renderCount ? (
                renderCount(row)
              ) : row.max === 1 ? (
                <Checkbox checked={row.current > 0} disabled />
              ) : (
                row.current
              )}
            </td>
            <td>{row.total.toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </BaseTable>
  );
}
