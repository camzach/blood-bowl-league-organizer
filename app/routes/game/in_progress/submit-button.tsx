"use client";
import { useState } from "react";
import { useFetcher } from "react-router";
import { Modal } from "~/app/components/modal";
import { useFetcherErrorNotification } from "~/app/hooks/use-fetcher-error-notification";
import { Die } from "~/app/components/die";
import { BaseTable } from "~/app/components/table";
import { EndGameModal } from "./end-game-modal";
import { gameEvent } from "../game-events";
import type { EndGameActionData } from "../game.action";
import z from "zod";
import { Button, type ButtonVariant } from "~/app/components/button";
import styles from "./in-progress.module.css";

type BasePlayer = {
  id: string;
  name: string | null;
  number: number;
  missNextGame: boolean;
};
type TeamProps = {
  id: string;
  name: string;
  rerolls: number;
  fanFactor: number;
  assistantCoaches: number;
  cheerleaders: number;
  song?: string;
  players: Array<BasePlayer & { nigglingInjuries: number }>;
  journeymen: Array<BasePlayer & { nigglingInjuries: number }>;
};

type Props = {
  events: Array<z.infer<typeof gameEvent>>;
  gameId: string;
  homeTeam: TeamProps;
  awayTeam: TeamProps;
  className?: string;
  variant?: ButtonVariant;
  size?: "sm";
  outline?: boolean;
};

export default function SubmitButton({
  events,
  gameId,
  className,
  variant,
  size,
  outline,
  homeTeam,
  awayTeam,
}: Props) {
  const [resultDismissed, setResultDismissed] = useState(false);
  const [mvpModalOpen, setMvpModalOpen] = useState(false);
  const fetcher = useFetcher();
  useFetcherErrorNotification(fetcher);

  const isLoading = fetcher.state !== "idle";
  const result = fetcher.data as EndGameActionData | undefined;
  const hasError = result && !result.success;

  if (isLoading)
    return (
      <Button
        variant={variant}
        size={size}
        outline={outline}
        className={className}
        disabled
      >
        Submitting...
      </Button>
    );
  if (hasError) {
    return (
      <Button
        type="button"
        onClick={(): void => {
          void navigator.clipboard.writeText(JSON.stringify(events));
        }}
        variant="error"
        className={className}
      >
        There was an error with your submission. Click to copy your submission
        parameters.
      </Button>
    );
  }

  if (result?.success && result.data) {
    return (
      <>
        <Modal
          isOpen={!resultDismissed}
          title="Post-Game Sequence"
          fit
          onRequestClose={() => setResultDismissed(true)}
        >
          <BaseTable size="sm">
            <thead>
              <tr>
                <th>Team</th>
                <td>Current Fans</td>
                <td>Fans Roll</td>
                <td>New Fans</td>
                <td>Winnings</td>
                <td>MVP</td>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{homeTeam.name}</td>
                <td className={styles.cellRight}>
                  {result.data.homeFansUpdate.currentFans}{" "}
                </td>
                <td className={styles.cellCenter}>
                  <Die result={result.data.homeFansUpdate.roll} />
                </td>
                <td>{result.data.homeFansUpdate.newFans}</td>
                <td>{result.data.homeWinnings}</td>
                <td>
                  #{result.data.homeMVP.number}
                  {result.data.homeMVP.name && " " + result.data.homeMVP.name}
                </td>
              </tr>
              <tr>
                <td>{awayTeam.name}</td>
                <td className={styles.cellRight}>
                  {result.data.awayFansUpdate.currentFans}
                </td>
                <td className={styles.cellCenter}>
                  <Die result={result.data.awayFansUpdate.roll} />
                </td>
                <td>{result.data.awayFansUpdate.newFans}</td>
                <td>{result.data.awayWinnings}</td>
                <td>
                  #{result.data.awayMVP.number}
                  {result.data.awayMVP.name && " " + result.data.awayMVP.name}
                </td>
              </tr>
            </tbody>
          </BaseTable>
        </Modal>
        <Button variant="success" className={className}>
          Success! Good game!
        </Button>
      </>
    );
  }

  return (
    <>
      {mvpModalOpen && (
        <EndGameModal
          isOpen={mvpModalOpen}
          onRequestClose={() => setMvpModalOpen(false)}
          homeTeamName={homeTeam.name}
          awayTeamName={awayTeam.name}
          homePlayers={homeTeam.players
            .concat(homeTeam.journeymen)
            .filter(
              (p) =>
                !p.missNextGame &&
                !events.some(
                  (ev) =>
                    ev.type === "casualty" &&
                    ev.player === p.id &&
                    ev.injury.type === "dead",
                ),
            )}
          awayPlayers={awayTeam.players
            .concat(awayTeam.journeymen)
            .filter(
              (p) =>
                !p.missNextGame &&
                !events.some(
                  (ev) =>
                    ev.type === "casualty" &&
                    ev.player === p.id &&
                    ev.injury.type === "dead",
                ),
            )}
          onSubmit={(homeNominees, awayNominees, homeStalled, awayStalled) => {
            fetcher.submit(
              {
                action: "end-game",
                gameId,
                events,
                homeMvpNominees: homeNominees,
                awayMvpNominees: awayNominees,
                homeStalled,
                awayStalled,
              },
              {
                action: `/game/${gameId}/action`,
                method: "post",
                encType: "application/json",
                defaultShouldRevalidate: false,
              },
            );
          }}
        />
      )}
      <Button
        type="button"
        variant={variant}
        size={size}
        outline={outline}
        className={className}
        aria-label="Done — end game"
        onClick={() => setMvpModalOpen(true)}
      >
        Done
      </Button>
    </>
  );
}
