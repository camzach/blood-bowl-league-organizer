import { Alert } from "~/app/components/alert";
import { Link } from "~/app/components/link";
import { PageTitle } from "~/app/components/page-title";
import styles from "./home.module.css";
import type { Route } from "./+types/home";
import { activeLeagueContext, authContext } from "../primary-layout";
import { db } from "~/app/utils/drizzle";
import { auth } from "~/app/utils/auth.server";

export async function loader({ context, request }: Route.LoaderArgs) {
  const { user } = context.get(authContext);

  const myLeagues = await auth.api.listOrganizations({
    headers: request.headers,
  });
  const activeLeague = context.get(activeLeagueContext)?.id ?? "";

  const myTeams = await db.query.team.findMany({
    where: { coaches: { id: user.id }, leagueId: activeLeague },
  });

  const teamIds = myTeams.map((mt) => mt.id);

  const upcomingGames = await db.query.roundRobinGame.findMany({
    where: {
      season: { leagueId: activeLeague, isActive: true },
      game: {
        OR: [
          { homeDetails: { teamId: { in: teamIds } } },
          { awayDetails: { teamId: { in: teamIds } } },
        ],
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

  return { activeLeague, myTeams, myLeagues, upcomingGames };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { activeLeague, myTeams, myLeagues, upcomingGames } = loaderData;
  if (!activeLeague && myLeagues.length === 0) {
    return (
      <Alert variant="warning" className={styles.warning}>
        <strong className={styles.warningTitle}>Warning!</strong>
        <span>
          You are not currently part of any leagues. Ask an admin to be added,
          or <Link to="/create-league">create your own</Link>.
        </span>
      </Alert>
    );
  }

  return (
    <>
      <PageTitle>Your Teams</PageTitle>
      {myTeams.length === 0 ? (
        <p>
          You don&apos;t have any teams yet.{" "}
          <Link to="/team/new">Create one!</Link>
        </p>
      ) : (
        <ul className={styles.teamList}>
          {myTeams.map((t) => (
            <li key={t.id}>
              <Link to={`/team/${t.id}`}>{t.name}</Link>
            </li>
          ))}
        </ul>
      )}

      <PageTitle>Upcoming Games</PageTitle>
      {upcomingGames.length === 0 ? (
        <p>No upcoming games.</p>
      ) : (
        <ul className={styles.list}>
          {upcomingGames.map((game) => (
            <li key={game.gameId}>
              <Link to={`/game/${game.gameId}/scheduled`}>
                {game.game.homeDetails?.team.name ?? "TBD"} vs{" "}
                {game.game.awayDetails?.team.name ?? "TBD"}
                on{" "}
                {game.game.scheduledTime
                  ? new Date(game.game.scheduledTime).toLocaleDateString()
                  : "TBD"}
              </Link>
            </li>
          ))}
        </ul>
      )}

      <PageTitle className={styles.quickLinksTitle}>Quick Links</PageTitle>
      <ul className={styles.quickLinks}>
        <li>
          <Link to="/schedule">View full schedule</Link>
        </li>
        <li>
          <Link to="/league-table">View league table</Link>
        </li>
      </ul>
    </>
  );
}
