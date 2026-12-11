import { HireablePlayerManager } from "./hireable-player-manager";
import { PlayerHirer } from "./player-hirer";
import StaffHirer from "./staff-hirer";
import { StaffList } from "../staff-list";
import { TeamSummary } from "../team-summary";
import { canFirePlayer } from "~/app/utils/can-fire-player";
import SongControls from "../view/touchdown-song-controls";
import { TeamTable } from "~/app/components/team-table";
import { PlayerActions } from "./player-controls/action-buttons";
import PlayerNumberSelector from "./player-controls/player-number-selector";
import PlayerNameEditor from "./player-controls/player-name-editor";
import { db } from "~/app/utils/drizzle";
import TeamState from "./team-state";
import type { TeamState as TeamStateType } from "~/db/schema/bblo";
import { useCallback } from "react";
import { useTeamLoaderData } from "../loader";
import type fetchTeam from "../fetch-team";

import { Route } from "./+types/page";
import { data, redirect } from "react-router";
import styles from "../view/team-page.module.css";

const EDITABLE_STATES: TeamStateType[] = [
  "draft",
  "hiring",
  "firing",
  "improving",
];

export async function loader({ params }: Route.LoaderArgs) {
  const team = await db.query.team.findFirst({
    where: { id: params.teamId },
    columns: { state: true },
  });
  if (!team) throw data({}, { status: 404 });
  if (!EDITABLE_STATES.includes(team.state)) {
    throw redirect(`/team/${params.teamId}`);
  }

  const skills = await db.query.skill.findMany({});

  const skillRelations = await db.query.skillRelation.findMany({});

  return { skills, skillRelations, state: team.state };
}

type Player = NonNullable<
  Awaited<ReturnType<typeof fetchTeam>>
>["players"][number];

export default function EditTeam({ loaderData }: Route.ComponentProps) {
  const { team } = useTeamLoaderData();
  const { skills, skillRelations, state } = loaderData;

  const freeNumbers = Array.from(new Array(16), (_, idx) => idx + 1).filter(
    (n) =>
      !team.players.some(
        (p) => p.membershipType === "player" && p.number === n,
      ),
  );

  const hirablePlayers = team.players.filter((p) =>
    team.state === "draft"
      ? p.membershipType === "retired"
      : p.membershipType === "journeyman",
  );

  const hasCaptainRule = team.roster.specialRules.some(
    (r) => r.name === "Team Captain",
  );

  const currentCaptain = team.players.find((p) => p.isCaptain);

  const canFire = useCallback(
    (playerId: string) => canFirePlayer(team.state, team.players, playerId),
    [team.state, team.players],
  );

  const PlayerActionsComponent = useCallback(
    (player: Player) => (
      <PlayerActions
        player={player}
        skills={skills}
        state={state}
        skillRelations={skillRelations}
        hasCaptainRule={hasCaptainRule}
        currentCaptainId={currentCaptain?.id}
        teamId={team.id}
        canFire={canFire}
      />
    ),
    [
      skills,
      state,
      skillRelations,
      hasCaptainRule,
      currentCaptain?.id,
      team.id,
      canFire,
    ],
  );

  const PlayerNumberSelectorComponent = useCallback(
    (player: Player) => (
      <PlayerNumberSelector
        id={player.id}
        number={player.number}
        teamId={team.id}
      />
    ),
    [team.id],
  );

  const PlayerNameEditorComponent = useCallback(
    (player: Player) => (
      <PlayerNameEditor id={player.id} name={player.name} teamId={team.id} />
    ),
    [team.id],
  );

  const canHire = state === "draft" || state === "hiring";
  const canFireStaff = state === "draft" || state === "firing";

  return (
    <>
      <h1 className={styles.title}>{team.name}</h1>
      {(team.state === "draft" ||
        team.state === "hiring" ||
        team.state === "firing" ||
        team.state === "improving") && (
        <TeamState
          state={team.state}
          id={team.id}
          treasury={team.treasury}
          blocked={team.players.some(
            (p) => p.pendingRandomStat || p.pendingRandomSkill,
          )}
        />
      )}
      <SongControls
        teamId={team.id}
        currentSong={team.song?.name}
        isEditable={true}
      />
      <div className={styles.tables}>
        <TeamSummary team={team} canBuyFans={team.state === "draft"} />
        <StaffList
          team={team}
          renderCount={(row) => (
            <StaffHirer
              canHire={canHire}
              canFire={canFireStaff}
              teamId={team.id}
              treasury={team.treasury}
              type={row.id}
              title={row.title}
              current={row.current}
              cost={row.cost}
              max={row.max}
            />
          )}
        />
      </div>
      <TeamTable
        players={team.players.filter((p) => p.membershipType === "player")}
        cols={[
          { id: "#", name: "#", render: PlayerNumberSelectorComponent },
          { id: "name", name: "Name", render: PlayerNameEditorComponent },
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
            id: "Actions",
            name: "Actions",
            render: PlayerActionsComponent,
          },
        ]}
      />
      <div className={styles.section}>
        <PlayerHirer
          disabled={!canHire}
          positions={team.roster.rosterSlots
            .filter(
              (slot) =>
                team.players.filter((p) =>
                  slot.position.some((pos) => pos.id === p.position.id),
                ).length < slot.max,
            )
            .flatMap((slot) => slot.position)}
          treasury={team.treasury}
          freeNumbers={freeNumbers}
          teamId={team.id}
        />
      </div>
      {canHire && hirablePlayers.length > 0 && (
        <HireablePlayerManager
          players={hirablePlayers}
          freeNumbers={freeNumbers}
          skills={skills}
          skillRelations={skillRelations}
          state={state}
          teamId={team.id}
          canFire={canFire}
        />
      )}
    </>
  );
}
