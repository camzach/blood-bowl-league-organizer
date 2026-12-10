import { db } from "~/app/utils/drizzle";
import NavLinks from "./components/nav-links";
import { Link, redirect, Outlet, createContext } from "react-router";
import type { Route } from "./+types/primary-layout";
import "@react-router/node";
import { auth } from "~/app/utils/auth.server";
import { isAPIError } from "better-auth/api";
import LeagueSelector from "./components/league-selector";
import SignoutButton from "./components/signout-button";
import UserMenu from "./components/user-menu";
import { eq } from "drizzle-orm";
import { bracketGame } from "~/db/schema";
import { useState } from "react";
import styles from "./primary-layout.module.css";
import { isLeagueAdmin, type ActiveLeague } from "./utils/permissions";
import { loginRedirectUrl } from "./utils/login-redirect";

type BetterAuthSession = NonNullable<
  Awaited<ReturnType<typeof auth.api.getSession>>
>;

// This is typed as non-null, but we're putting null here at startup.
// It will be replaced with a non-null value in the middleware.
// Accessing this context outside of an authenticated route will notresult
// result in type errors, but will result in runtime errors.
export const authContext = createContext<BetterAuthSession>(null!);

// The league the user currently has selected, along with their role in it.
// null if no league is selected, or the user is no longer a member of it.
export const activeLeagueContext = createContext<ActiveLeague | null>(null);

export const middleware: Route.MiddlewareFunction[] = [
  async ({ request, context }) => {
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session) {
      throw redirect(loginRedirectUrl(request));
    }

    context.set(authContext, session);
    context.set(activeLeagueContext, await getActiveLeague(request, session));
  },
];

// getActiveMember throws a BAD_REQUEST when the user has no active league or
// is no longer a member of it. Both are normal states here, so map them to null.
async function getActiveLeague(
  request: Request,
  session: BetterAuthSession,
): Promise<ActiveLeague | null> {
  if (!session.session.activeOrganizationId) return null;
  try {
    const { organizationId, role } = await auth.api.getActiveMember({
      headers: request.headers,
    });
    return { id: organizationId, role };
  } catch (error) {
    if (isAPIError(error) && error.status === "BAD_REQUEST") return null;
    throw error;
  }
}

export async function loader({ context, request }: Route.LoaderArgs) {
  const { user } = context.get(authContext);
  const activeLeagueMembership = context.get(activeLeagueContext);

  const userLeagues = await auth.api.listOrganizations({
    headers: request.headers,
  });

  const teams = activeLeagueMembership
    ? await db.query.team.findMany({
        where: {
          NOT: { state: "inactive" },
          leagueId: activeLeagueMembership.id,
        },
        orderBy: { name: "asc" },
      })
    : [];

  const activeSeason = activeLeagueMembership
    ? await db.query.season.findFirst({
        where: {
          leagueId: activeLeagueMembership.id,
          isActive: true,
        },
        extras: {
          totalBracketGames: (table) =>
            db.$count(bracketGame, eq(bracketGame.seasonId, table.id)),
        },
      })
    : null;

  const activeLeague = userLeagues.find(
    (league) => league.id === activeLeagueMembership?.id,
  );

  return {
    activeLeague,
    isLeagueAdmin: isLeagueAdmin(activeLeagueMembership),
    userLeagues,
    teams,
    activeSeason,
    user,
  };
}

export default function RootLayout({ loaderData }: Route.ComponentProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { user, teams, activeLeague, userLeagues, activeSeason } = loaderData;

  return (
    <div className={styles.drawer}>
      <div className={styles.content}>
        <header className={styles.navbar}>
          <div className={styles.start}>
            <button
              type="button"
              className={styles.menuToggle}
              aria-label="Open sidebar"
              onClick={() => setSidebarOpen(true)}
            >
              ≡
            </button>
          </div>
          <span className={styles.brand}>
            <Link to={"/"}>BBLO</Link>
          </span>
          <nav className={styles.desktopNav}>
            <NavLinks
              teams={teams}
              showPlayoffsLink={(activeSeason?.totalBracketGames ?? 0) > 0}
              isAdmin={loaderData.isLeagueAdmin}
            />
          </nav>
          <span className={styles.end}>
            <UserMenu initial={user.name[0].toUpperCase()}>
              <LeagueSelector
                leagues={userLeagues}
                activeLeagueName={activeLeague?.name ?? "No active league"}
                activeLeagueId={activeLeague?.id ?? ""}
              />
              <SignoutButton />
            </UserMenu>
          </span>
        </header>
        <main className={styles.main}>
          <Outlet />
        </main>
      </div>
      <div className={styles.side} data-open={sidebarOpen ? "true" : "false"}>
        <div
          className={styles.overlay}
          role="presentation"
          onClick={() => setSidebarOpen(false)}
        />
        <nav className={styles.panel}>
          <NavLinks
            teams={teams}
            showPlayoffsLink={(activeSeason?.totalBracketGames ?? 0) > 0}
            isAdmin={loaderData.isLeagueAdmin}
            onNavigate={() => setSidebarOpen(false)}
            expandSubmenus
          />
        </nav>
      </div>
    </div>
  );
}
