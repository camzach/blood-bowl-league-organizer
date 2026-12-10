import {
  startOfMonth,
  startOfWeek,
  addDays,
  isSameDay,
  isSameMonth,
  addMonths,
  endOfMonth,
  endOfWeek,
  differenceInDays,
} from "date-fns";
import classNames from "classnames";
import { Link, useNavigate, useSearchParams } from "react-router";
import { shownMonth } from "~/app/utils/shown-month";
import type fetchGames from "./fetch-games";
import { Button } from "~/app/components/button";
import styles from "./schedule.module.css";

type Props = {
  year?: number;
  month?: number;
  games: Awaited<ReturnType<typeof fetchGames>>["games"];
};

export default function Calendar(props: Props) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // oxlint-disable-next-line react/purity
  const today = new Date();
  const shown = shownMonth(today, props.year, props.month);

  const firstDay = startOfWeek(startOfMonth(shown));
  const nDays = differenceInDays(endOfWeek(endOfMonth(shown)), firstDay);

  const nextMonth = addMonths(shown, 1);
  const nextMonthSearch = new URLSearchParams(searchParams);
  nextMonthSearch.set("month", nextMonth.getMonth().toString());
  nextMonthSearch.set("year", nextMonth.getFullYear().toString());

  const lastMonth = addMonths(shown, -1);
  const lastMonthSearch = new URLSearchParams(searchParams);
  lastMonthSearch.set("month", lastMonth.getMonth().toString());
  lastMonthSearch.set("year", lastMonth.getFullYear().toString());

  return (
    <div className={styles.calendar}>
      <span className={styles.monthNav}>
        <Button
          type="button"
          onClick={() => navigate(`?${lastMonthSearch.toString()}`)}
        >
          &lt;
        </Button>
        <h1>
          {shown.toLocaleDateString("default", {
            month: "long",
            year: "numeric",
          })}
        </h1>
        <Button
          type="button"
          onClick={() => navigate(`?${nextMonthSearch.toString()}`)}
        >
          &gt;
        </Button>
      </span>
      <div className={styles.grid}>
        {Array.from(Array(nDays + 1), (_, i) => addDays(firstDay, i)).map(
          (date) => {
            const gameList = props.games.filter(
              (game) => game.time && isSameDay(game.time, date),
            );
            return (
              <div
                className={classNames(
                  styles.day,
                  isSameDay(today, date) && styles.today,
                  !isSameMonth(date, shown) && styles.otherMonth,
                )}
                key={date.toString()}
              >
                <span className={styles.dayNumber}>
                  {date.toLocaleDateString("default", { day: "numeric" })}
                </span>
                <div className={styles.dayGames}>
                  {gameList.map((game) => (
                    <Game key={game.id} game={game} />
                  ))}
                </div>
              </div>
            );
          },
        )}
      </div>
    </div>
  );
}

function Game({
  game,
}: {
  game: Awaited<ReturnType<typeof fetchGames>>["games"][number];
}) {
  return (
    <Link
      to={`/game/${game.id}`}
      className={classNames(
        styles.game,
        game.state === "scheduled" ? styles.gameScheduled : styles.gameComplete,
      )}
    >
      {game.awayDetails.teamName} @ {game.homeDetails.teamName}
    </Link>
  );
}
