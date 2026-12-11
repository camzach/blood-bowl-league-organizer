import { Input, FileInput } from "~/app/components/form";
import { useFetcher } from "react-router";
import { useFetcherErrorNotification } from "~/app/hooks/use-fetcher-error-notification";
import { Button } from "~/app/components/button";
import { Join } from "~/app/components/join";
import PopupButton from "~/app/components/popup-button";
import styles from "./team-page.module.css";

type Props = { teamId: string; currentSong?: string; isEditable: boolean };

export default function SongControls({
  teamId,
  currentSong,
  isEditable,
}: Props) {
  const fetcher = useFetcher();

  useFetcherErrorNotification(fetcher);

  const isSubmitting = fetcher.state !== "idle";

  if (isSubmitting) return <div>Submitting song...</div>;

  const hasSong = currentSong !== undefined;

  const editor = (
    <PopupButton
      buttonText={hasSong ? "Change Touchdown Song" : "Choose a Touchdown Song"}
      variant={hasSong ? undefined : "warning"}
      outline={hasSong}
    >
      <fetcher.Form
        method="post"
        action={`/team/${teamId}/song`}
        encType="multipart/form-data"
      >
        <input type="hidden" name="teamId" value={teamId} />
        <Join orientation="vertical">
          <Input name="songName" placeholder="Song name" required />
          <FileInput name="file" accept="audio/*" required />
          <Button type="submit" disabled={isSubmitting}>
            Submit
          </Button>
        </Join>
      </fetcher.Form>
    </PopupButton>
  );

  return (
    <div className={styles.song}>
      {hasSong && (
        <>
          <span>Touchdown song: {currentSong}</span>
          <audio controls src={`/songs/${teamId}`} className={styles.audio}>
            Your browser does not support the audio element.
          </audio>
        </>
      )}
      {isEditable && editor}
    </div>
  );
}
