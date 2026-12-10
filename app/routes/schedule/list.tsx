import { Link } from "~/app/components/link";
import { BaseTable } from "~/app/components/table";
import { Fragment } from "react";
import LocalTimestamp from "./local-timestamp";
import type fetchGames from "./fetch-games";

type Props = {
  games: Awaited<ReturnType<typeof fetchGames>>["games"];
};

export default function Schedule({ games }: Props) {
  const rounds = games.reduce(
    (prev, curr) => {
      if (!(curr.round - 1 in prev)) {
        prev[curr.round - 1] = [curr];
      } else {
        prev[curr.round - 1].push(curr);
      }
      return prev;
    },
    [] as (typeof games)[],
  );

  return (
    <>
      {games.length === 0 ? (
        "No games currently scheduled. Ask your league administrator when the next season begins!"
      ) : (
        <BaseTable zebra>
          <thead>
            <tr>
              <th>Round</th>
              <th>Home</th>
              <th>Away</th>
              <th>Time</th>
              <th>TD</th>
              <th>Cas</th>
              <th>Link</th>
            </tr>
          </thead>
          <tbody>
            {rounds.map((round, roundIdx) => (
              <Fragment key={roundIdx}>
                {round.map(
                  ({ id, homeDetails, awayDetails, time, state }, gameIdx) => (
                    <tr key={id}>
                      {gameIdx === 0 && (
                        <td rowSpan={round.length}>{roundIdx + 1}</td>
                      )}
                      <td>{homeDetails.teamName}</td>
                      <td>{awayDetails.teamName}</td>
                      <td>
                        {time ? (
                          <LocalTimestamp time={new Date(time)} />
                        ) : (
                          "Unscheduled"
                        )}
                      </td>
                      <td>
                        {homeDetails.touchdowns} - {awayDetails.touchdowns}
                      </td>
                      <td>
                        {homeDetails.casualties} - {awayDetails.casualties}
                      </td>
                      <td>
                        <Link to={`/game/${id}`}>
                          {state === "complete" ? "View Result" : "Play"}
                        </Link>
                      </td>
                    </tr>
                  ),
                )}
              </Fragment>
            ))}
          </tbody>
        </BaseTable>
      )}
    </>
  );
}
