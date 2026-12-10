import type { TeamTableProps } from "~/app/components/team-table";
import { Select } from "~/app/components/form";
import { TeamTable } from "~/app/components/team-table";
import { useState, useCallback } from "react";
import { PlayerActions } from "./player-controls/action-buttons";
import type { TeamState } from "~/db/schema";
import { skill, skillRelation } from "~/db/schema";
import type fetchTeam from "../fetch-team";

type FetchedTeamType = Exclude<Awaited<ReturnType<typeof fetchTeam>>, null>;

type Props = {
  players: FetchedTeamType["players"];
  freeNumbers: number[];
  skills: Array<typeof skill.$inferSelect>;
  skillRelations: Array<typeof skillRelation.$inferSelect>;
  state: TeamState;
  teamId: string;
  canFire: (playerId: string) => boolean;
};
export function HireablePlayerManager({
  skills,
  skillRelations,
  state,
  players,
  freeNumbers,
  teamId,
  canFire,
}: Props) {
  const [numbers, setNumbers] = useState(
    Object.fromEntries(
      players.map((p) => [
        p.id,
        freeNumbers.includes(p.number) ? p.number : freeNumbers[0],
      ]),
    ),
  );

  const handleNumberChange = useCallback(
    (id: string) => (n: number) => {
      setNumbers((o) => ({
        ...o,
        [id]: n,
      }));
    },
    [],
  );

  const cols: TeamTableProps<(typeof players)[number]>["cols"] = [
    {
      name: "#",
      id: "#",
      Component: (player) => (
        <NumberPicker
          freeNumbers={freeNumbers}
          currentNumber={numbers[player.id]}
          onNumberChange={handleNumberChange(player.id)}
        />
      ),
    },
    "name",
    "position",
    "skills",
    "ma",
    "st",
    "pa",
    "ag",
    "av",
    "ni",
    "mng",
    "spp",
    "tv",
    {
      name: "Seasons Played",
      id: "seasons",
      Component: (p) => <>{p.seasonsPlayed}</>,
    },
    {
      name: "Hiring fee",
      id: "hiringFee",
      Component: (p) => (
        <>{`${(p.teamValue + 20_000 * p.seasonsPlayed) / 1000}k`}</>
      ),
    },
    {
      name: "Actions",
      id: "act",
      Component: (player) => (
        <PlayerActions
          player={player}
          skills={skills}
          skillRelations={skillRelations}
          state={state}
          hasCaptainRule={false}
          currentCaptainId={undefined}
          teamId={teamId}
          canFire={canFire}
        />
      ),
    },
  ];

  return <TeamTable players={players} cols={cols} />;
}

type NumberPickerProps = {
  currentNumber: number;
  freeNumbers: number[];
  onNumberChange: (number: number) => void;
};
const NumberPicker = ({
  currentNumber,
  freeNumbers,
  onNumberChange,
}: NumberPickerProps) => (
  <Select
    size="sm"
    value={currentNumber}
    onChange={(e) => onNumberChange(+e.target.value)}
  >
    {freeNumbers.map((n) => (
      <option key={n}>{n}</option>
    ))}
  </Select>
);
