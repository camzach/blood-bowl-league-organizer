import { Alert } from "~/app/components/alert";
import { activeLeagueContext } from "~/app/primary-layout";
import type { Route } from "./+types/page";
import { redirect, useFetcher } from "react-router";
import { db } from "~/app/utils/drizzle";
import ScheduleEditor from "./index";
import { useFetcherErrorNotification } from "~/app/hooks/use-fetcher-error-notification";
import { Button } from "~/app/components/button";
import { Join } from "~/app/components/join";
import { PageTitle } from "~/app/components/page-title";
import styles from "../admin.module.css";

export async function loader({ context }: Route.LoaderArgs) {
  const leagueId = context.get(activeLeagueContext)?.id;

  if (!leagueId) return redirect("/");

  const draftTeams = await db.query.team.findMany({
    where: {
      leagueId,
      state: "draft",
    },
    columns: {
      name: true,
    },
  });

  const games = await db.query.roundRobinGame.findMany({
    where: {
      season: {
        leagueId,
        isActive: true,
      },
    },
    with: {
      game: {
        with: {
          homeDetails: { with: { team: true } },
          awayDetails: { with: { team: true } },
        },
      },
    },
  });

  return { draftTeams, games };
}

export default function ScheduleManagerPage({
  loaderData,
}: Route.ComponentProps) {
  const { draftTeams, games } = loaderData;
  const scheduleFetcher = useFetcher();
  const clearFetcher = useFetcher();
  const seedBracketFetcher = useFetcher();
  const endSeasonFetcher = useFetcher();

  useFetcherErrorNotification(scheduleFetcher);
  useFetcherErrorNotification(clearFetcher);
  useFetcherErrorNotification(seedBracketFetcher);
  useFetcherErrorNotification(endSeasonFetcher);

  const isScheduling = scheduleFetcher.state !== "idle";
  const isClearing = clearFetcher.state !== "idle";
  const isSeeding = seedBracketFetcher.state !== "idle";
  const isEnding = endSeasonFetcher.state !== "idle";

  return (
    <div className={styles.page}>
      <PageTitle>Season Management</PageTitle>

      {draftTeams.length > 0 && (
        <Alert variant="warning" className={styles.alert}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={styles.alertIcon}
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
          <span>
            The following teams are still in draft mode:{" "}
            {draftTeams.map((t) => t.name).join(", ")}
          </span>
        </Alert>
      )}

      <Join className={styles.actions}>
        <Button
          type="button"
          variant="primary"
          disabled={isScheduling}
          onClick={() => {
            scheduleFetcher.submit(
              { action: "schedule" },
              { action: "/admin/action", method: "post" },
            );
          }}
        >
          {isScheduling ? "Scheduling..." : "Begin Season"}
        </Button>
        <Button
          type="button"
          variant="warning"
          disabled={isClearing}
          onClick={() => {
            clearFetcher.submit(
              { action: "clear" },
              { action: "/admin/action", method: "post" },
            );
          }}
        >
          {isClearing ? "Clearing..." : "Clear Season"}
        </Button>
        <Button
          type="button"
          variant="secondary"
          disabled={isSeeding}
          onClick={() => {
            seedBracketFetcher.submit(
              { action: "seed-bracket" },
              { action: "/admin/action", method: "post" },
            );
          }}
        >
          {isSeeding ? "Seeding..." : "Seed Bracket"}
        </Button>
        <Button
          type="button"
          variant="accent"
          disabled={isEnding}
          onClick={() => {
            endSeasonFetcher.submit(
              { action: "end-season" },
              { action: "/admin/action", method: "post" },
            );
          }}
        >
          {isEnding ? "Ending..." : "End Season"}
        </Button>
      </Join>

      <ScheduleEditor
        key={games.map((g) => g.game.id).join()}
        games={games.map((g) => ({
          id: g.game.id,
          round: g.round,
          time: g.game.scheduledTime,
          homeTeam: g.game.homeDetails?.team.name,
          awayTeam: g.game.awayDetails?.team.name,
        }))}
      />
    </div>
  );
}
