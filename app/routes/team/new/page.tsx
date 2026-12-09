import { useState } from "react";
import { coachToTeam, team } from "~/db/schema";
import { getColumns, eq, and } from "drizzle-orm";
import { db } from "~/app/utils/drizzle";
import RosterSelector from "./roster-selector";
import { Route } from "./+types/page";
import { authContext } from "~/app/primary-layout";
import { useFetcher } from "react-router";
import { useFetcherErrorNotification } from "~/app/hooks/use-fetcher-error-notification";
import { Button } from "~/app/components/button";
import { Join } from "~/app/components/join";

export async function loader({ context }: Route.LoaderArgs) {
  const { user } = context.get(authContext)!;

  const inactiveTeams = await db
    .select(getColumns(team))
    .from(team)
    .leftJoin(coachToTeam, eq(team.id, coachToTeam.teamId))
    .where(and(eq(coachToTeam.coachId, user.id), eq(team.state, "inactive")));

  const rosters = await db.query.roster.findMany({
    columns: { name: true, tier: true },
    with: { optionalSpecialRules: true },
    orderBy: { tier: "asc", name: "asc" },
  });

  return { inactiveTeams, rosters };
}

export default function Component({ loaderData }: Route.ComponentProps) {
  const { inactiveTeams, rosters } = loaderData;
  const createFetcher = useFetcher();
  const redraftFetcher = useFetcher();
  const [redraftTeamId, setRedraftTeamId] = useState(
    inactiveTeams[0]?.id ?? "",
  );

  useFetcherErrorNotification(createFetcher);
  useFetcherErrorNotification(redraftFetcher);

  return (
    <>
      <p>You do not have a team yet!</p>
      <br />
      <createFetcher.Form method="POST" action="/team/new/create">
        <Join>
          <Button
            type="submit"
            variant="primary"
            style={{ height: "auto" }}
            disabled={createFetcher.state !== "idle"}
          >
            Create a new team
          </Button>
          <Join orientation="vertical">
            <input
              aria-label="Team name"
              className="input"
              placeholder="Team Name"
              name="name"
            />
            <RosterSelector rosters={rosters} />
          </Join>
        </Join>
      </createFetcher.Form>
      {inactiveTeams.length > 0 && (
        <>
          <div className="divider">OR</div>
          <redraftFetcher.Form
            method="POST"
            action={`/team/${redraftTeamId}/edit/state`}
          >
            <input type="hidden" name="action" value="redraft" />
            <Join>
              <Button type="submit" disabled={redraftFetcher.state !== "idle"}>
                Redraft an existing team
              </Button>
              <select
                aria-label="Team to redraft"
                className="select select-accent"
                value={redraftTeamId}
                onChange={(e) => setRedraftTeamId(e.target.value)}
              >
                {inactiveTeams.map(({ id, name, rosterName }) => (
                  <option key={id} value={id}>
                    {name} - {rosterName}
                  </option>
                ))}
              </select>
            </Join>
          </redraftFetcher.Form>
        </>
      )}
    </>
  );
}
