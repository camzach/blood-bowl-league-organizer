import { BaseTable } from "~/app/components/table";
import calculateTV from "~/app/utils/calculate-tv";
import StaffHirer from "./edit/staff-hirer";
import type fetchTeam from "./fetch-team";

type Team = NonNullable<Awaited<ReturnType<typeof fetchTeam>>>;

type Props = {
  team: Team;
  canBuyFans?: boolean;
};

export function TeamSummary({ team, canBuyFans }: Props) {
  const tv = calculateTV(team);
  const currentTv = calculateTV({
    ...team,
    players: team.players.filter(
      (p) => !p.missNextGame && p.membershipType === "player",
    ),
  });

  return (
    <BaseTable size="sm" aria-label="Team summary">
      <thead>
        <tr>
          <th scope="col">Team</th>
          <th scope="col">Value</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">TV</th>
          <td>{tv.toLocaleString()}</td>
        </tr>
        <tr>
          <th scope="row">Current TV</th>
          <td>{currentTv.toLocaleString()}</td>
        </tr>
        <tr>
          <th scope="row">Treasury</th>
          <td>{team.treasury.toLocaleString()}</td>
        </tr>
        <tr>
          <th scope="row">Dedicated Fans</th>
          <td>
            {canBuyFans ? (
              <StaffHirer
                title="Dedicated Fans"
                type="dedicatedFans"
                current={team.dedicatedFans}
                cost={10_000}
                teamId={team.id}
                treasury={team.treasury}
                min={1}
                max={6}
                canHire
                canFire
              />
            ) : (
              team.dedicatedFans
            )}
          </td>
        </tr>
      </tbody>
    </BaseTable>
  );
}
