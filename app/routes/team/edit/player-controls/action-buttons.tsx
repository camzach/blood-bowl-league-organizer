import FireButton from "./player-firer";
import { Popup } from "./advancement-modal";
import styles from "./advancement-modal.module.css";
import { sppCostTable } from "~/app/utils/advancement";
import { useState } from "react";
import { Modal } from "~/app/components/modal";
import type { TeamState } from "~/db/schema";
import { skill, skillRelation } from "~/db/schema";
import type fetchTeam from "../../fetch-team";
import CaptainButton from "./captain-button";
import HireButton from "./hire-button";
import { Button } from "~/app/components/button";

type Props = {
  player: NonNullable<Awaited<ReturnType<typeof fetchTeam>>>["players"][number];
  skills: Array<typeof skill.$inferSelect>;
  skillRelations: Array<typeof skillRelation.$inferSelect>;
  state: TeamState;
  hasCaptainRule: boolean;
  currentCaptainId: string | undefined;
  teamId: string;
  canFire: (playerId: string) => boolean;
};

export function PlayerActions({
  player,
  skills,
  skillRelations,
  state,
  hasCaptainRule,
  currentCaptainId,
  teamId,
  canFire,
}: Props) {
  const [isOpen, setOpen] = useState(false);
  const canAdvance =
    Object.values(sppCostTable).some(
      (list) => list[player.totalImprovements] <= player.starPlayerPoints,
    ) && player.totalImprovements < 6;

  // The advancement modal unmounts once the player can no longer advance, so
  // it cannot report that it is done. Close it here to avoid a stale open flag.
  if (!canAdvance && isOpen) setOpen(false);

  return (
    <>
      {state === "improving" ? (
        <Button
          type="button"
          size="sm"
          variant={
            player.pendingRandomStat || player.pendingRandomSkill
              ? "warning"
              : "accent"
          }
          onClick={() => setOpen(true)}
          disabled={!canAdvance}
        >
          Spend SPP
        </Button>
      ) : (
        <>
          {(player.membershipType === "journeyman" ||
            player.membershipType === "retired") && (
            <HireButton
              player={player.id}
              number={player.number}
              teamId={teamId}
            />
          )}
          {(state === "draft" || state === "firing") && (
            <FireButton
              id={player.id}
              teamId={teamId}
              disabled={!canFire(player.id)}
            />
          )}
        </>
      )}
      {hasCaptainRule &&
        (currentCaptainId === undefined || state === "draft") && (
          <CaptainButton
            playerId={player.id}
            disabled={currentCaptainId === player.id}
            teamId={teamId}
          />
        )}
      {canAdvance && (
        <Modal
          isOpen={isOpen}
          onRequestClose={() => setOpen(false)}
          title="Advance Player"
        >
          <div className={styles.preWrap}>
            <Popup
              player={player}
              skills={skills}
              skillRelations={skillRelations}
              teamId={teamId}
              onResolved={() => setOpen(false)}
            />
          </div>
        </Modal>
      )}
    </>
  );
}
