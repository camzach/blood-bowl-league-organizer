import calculateTV from "~/app/utils/calculate-tv";
import { Checkbox } from "~/app/components/form";
import { TeamTable } from "~/app/components/team-table";
import EditButton from "./edit-button";
import SongControls from "./touchdown-song-controls";
import { useTeamLoaderData } from "../loader";
import styles from "./team-page.module.css";

export default function Component() {
  const { team, isEditable } = useTeamLoaderData();

  return (
    <>
      <h1 className={styles.title}>
        {team.name}
        {isEditable &&
          (team.state === "draft" ||
            team.state === "hiring" ||
            team.state === "firing" ||
            team.state === "improving") && <EditButton teamId={team.id} />}
      </h1>
      <div className={styles.summary}>
        <span>TV - {calculateTV(team).toLocaleString()}</span>
        <span>
          Current TV -{" "}
          {calculateTV({
            ...team,
            players: team.players.filter((p) => !p.missNextGame),
          }).toLocaleString()}
        </span>
      </div>
      Treasury -- {team.treasury}
      <br />
      Dedicated Fans -- {team.dedicatedFans}
      {team.song && (
        <SongControls
          teamId={team.id}
          currentSong={team.song.name}
          isEditable={false}
        />
      )}
      <TeamTable players={team.players} />
      <table>
        <thead>
          <tr>
            <th />
            <th>Cost</th>
            <th>Count</th>
            <th>Team Value</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Rerolls</td>
            <td>
              {team.state === "draft"
                ? team.roster.rerollCost.toLocaleString()
                : (team.roster.rerollCost * 2).toLocaleString()}
            </td>
            <td>{team.rerolls}</td>
            <td>{(team.rerolls * team.roster.rerollCost).toLocaleString()}</td>
          </tr>
          <tr>
            <td>Assistant Coaches</td>
            <td>10,000</td>
            <td>{team.assistantCoaches}</td>
            <td>{(team.assistantCoaches * 10000).toLocaleString()}</td>
          </tr>
          <tr>
            <td>Cheerleaders</td>
            <td>10,000</td>
            <td>{team.cheerleaders}</td>
            <td>{team.cheerleaders * 10000}</td>
          </tr>
          <tr>
            <td>Apothecary</td>
            <td>50,000</td>
            <td>
              <Checkbox checked={team.apothecary} disabled />
            </td>
            <td>{(team.apothecary ? 50_000 : 0).toLocaleString()}</td>
          </tr>
        </tbody>
      </table>
    </>
  );
}
