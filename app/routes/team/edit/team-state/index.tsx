import classNames from "classnames";
import DoneImproving from "./done-improving";
import DoneHiring from "./done-hiring";
import ReadyTeam from "./ready-team";
import type { TeamState as TeamStateType } from "~/db/schema";
import styles from "./team-state.module.css";

type Props = {
  state: TeamStateType;
  id: string;
  treasury: number;
  blocked: boolean;
};

export default function TeamState({
  state,
  id,
  treasury,
  blocked = false,
}: Props) {
  return (
    <div className="my-2 inline-flex flex-col gap-2">
      <ol className={styles.steps} aria-label="Team setup steps">
        {state === "draft" ? (
          <>
            <li className={classNames(styles.step, styles.primary)}>
              Draft Team
            </li>
          </>
        ) : (
          <>
            <li className={classNames(styles.step, styles.primary)}>
              Improve Players
            </li>
            <li
              className={classNames(
                styles.step,
                (state === "hiring" || state === "firing") && styles.primary,
              )}
            >
              Hire Players
            </li>
            <li
              className={classNames(
                styles.step,
                state === "firing" && styles.primary,
              )}
            >
              Fire Players
            </li>
          </>
        )}
        <li className={styles.step}>Ready to play</li>
      </ol>

      {state === "improving" ? (
        <DoneImproving teamId={id} blocked={blocked} />
      ) : state === "hiring" ? (
        <DoneHiring teamId={id} />
      ) : (
        <ReadyTeam teamId={id} treasury={state === "draft" ? 0 : treasury} />
      )}
    </div>
  );
}
