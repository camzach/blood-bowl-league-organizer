import { TeamTable } from "~/app/components/team-table";
import EditButton from "./edit-button";
import SongControls from "./touchdown-song-controls";
import { StaffList } from "../staff-list";
import { TeamSummary } from "../team-summary";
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
      {team.song && (
        <SongControls
          teamId={team.id}
          currentSong={team.song.name}
          isEditable={false}
        />
      )}
      <div className={styles.tables}>
        <TeamSummary team={team} />
        <StaffList team={team} />
      </div>
      <TeamTable players={team.players} />
    </>
  );
}
