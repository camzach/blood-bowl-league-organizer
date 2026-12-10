import { useState } from "react";
import { Modal } from "~/app/components/modal";
import { Button } from "~/app/components/button";
import { Checkbox } from "~/app/components/form";
import styles from "./in-progress.module.css";

type BasePlayer = {
  id: string;
  name: string | null;
  number: number;
  missNextGame: boolean;
};

type EndGameModalProps = {
  isOpen: boolean;
  onRequestClose: () => void;
  homeTeamName: string;
  awayTeamName: string;
  homePlayers: BasePlayer[];
  awayPlayers: BasePlayer[];
  onSubmit: (
    homeNominees: string[],
    awayNominees: string[],
    homeStalled: boolean,
    awayStalled: boolean,
  ) => void;
};

export function EndGameModal({
  isOpen,
  onRequestClose,
  homeTeamName,
  awayTeamName,
  homePlayers,
  awayPlayers,
  onSubmit,
}: EndGameModalProps) {
  const [homeNominees, setHomeNominees] = useState<string[]>([]);
  const [awayNominees, setAwayNominees] = useState<string[]>([]);
  const [homeStalled, setHomeStalled] = useState(false);
  const [awayStalled, setAwayStalled] = useState(false);

  const handleHomeSelect = (playerId: string) => {
    setHomeNominees((prev) =>
      prev.includes(playerId)
        ? prev.filter((id) => id !== playerId)
        : [...prev, playerId],
    );
  };

  const handleAwaySelect = (playerId: string) => {
    setAwayNominees((prev) =>
      prev.includes(playerId)
        ? prev.filter((id) => id !== playerId)
        : [...prev, playerId],
    );
  };

  const handleSubmit = () => {
    onSubmit(homeNominees, awayNominees, homeStalled, awayStalled);
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      title="MVP Nomination"
    >
      <div className={styles.modalGrid}>
        <fieldset>
          <legend className={styles.modalLegend}>{homeTeamName}</legend>
          <div className={styles.modalFieldsetRow}>
            <label>
              <Checkbox
                checked={homeStalled}
                onChange={(e) => setHomeStalled(e.target.checked)}
              />
              Stalled this game
            </label>
          </div>
          {homePlayers.map((player) => (
            <div key={player.id}>
              <label>
                <Checkbox
                  checked={homeNominees.includes(player.id)}
                  onChange={() => handleHomeSelect(player.id)}
                  disabled={
                    homeNominees.length >= 6 &&
                    !homeNominees.includes(player.id)
                  }
                />
                {player.name ?? `#${player.number}`}
              </label>
            </div>
          ))}
        </fieldset>
        <fieldset>
          <legend className={styles.modalLegend}>{awayTeamName}</legend>
          <div className={styles.modalFieldsetRow}>
            <label>
              <Checkbox
                checked={awayStalled}
                onChange={(e) => setAwayStalled(e.target.checked)}
              />
              Stalled this game
            </label>
          </div>
          {awayPlayers.map((player) => (
            <div key={player.id}>
              <label>
                <Checkbox
                  checked={awayNominees.includes(player.id)}
                  onChange={() => handleAwaySelect(player.id)}
                  disabled={
                    awayNominees.length >= 6 &&
                    !awayNominees.includes(player.id)
                  }
                />
                {player.name ?? `#${player.number}`}
              </label>
            </div>
          ))}
        </fieldset>
      </div>
      <div className={styles.modalActions}>
        <Button
          type="button"
          variant="primary"
          onClick={handleSubmit}
          disabled={homeNominees.length !== 6 || awayNominees.length !== 6}
        >
          Submit Nominations
        </Button>
      </div>
    </Modal>
  );
}
