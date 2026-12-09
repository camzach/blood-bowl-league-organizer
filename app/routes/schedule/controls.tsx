import { useId } from "react";
import { Checkbox, Radio } from "~/app/components/form";
import { Button } from "~/app/components/button";
import { useSearchParams } from "react-router";
import styles from "./schedule.module.css";

type Props = {
  teams: Array<{
    id: string;
    name: string;
  }>;
};

export default function Controls({ teams }: Props) {
  const [searchParams, setSearchParams] = useSearchParams();

  const mode = searchParams.get("mode") ?? "calendar";
  const state = searchParams.get("state") ?? "any";
  const selected = searchParams.getAll("teamId");

  const id = useId();
  const anchorName = `--filters-anchor-${id.replace(/:/g, "")}`;

  return (
    <div className={styles.controls}>
      <Button
        type="button"
        size="sm"
        popoverTarget={id}
        style={{ anchorName } as React.CSSProperties}
      >
        Filters
      </Button>
      <div
        id={id}
        popover="auto"
        style={
          {
            positionAnchor: anchorName,
            top: "anchor(bottom)",
            left: "anchor(left)",
          } as React.CSSProperties
        }
      >
        <ul className={styles.filterGroups}>
          <li className={styles.filterGroup}>
            Display
            <ul>
              <li>
                <label>
                  <Radio
                    name="display"
                    value="calendar"
                    checked={mode === "calendar"}
                    onChange={(e) => {
                      setSearchParams(
                        (prev) => {
                          const next = new URLSearchParams(prev);
                          next.set("mode", e.target.value);
                          return next;
                        },
                        { replace: true },
                      );
                    }}
                  />
                  Calendar
                </label>
              </li>
              <li>
                <label>
                  <Radio
                    name="display"
                    value="list"
                    checked={mode === "list"}
                    onChange={(e) => {
                      setSearchParams(
                        (prev) => {
                          const next = new URLSearchParams(prev);
                          next.set("mode", e.target.value);
                          return next;
                        },
                        { replace: true },
                      );
                    }}
                  />
                  List
                </label>
              </li>
            </ul>
          </li>
          <li className={styles.filterGroup}>
            State
            <ul>
              <li>
                <label>
                  <Radio
                    name="state"
                    value="completed"
                    checked={state === "completed"}
                    onChange={(e) => {
                      setSearchParams(
                        (prev) => {
                          const next = new URLSearchParams(prev);
                          next.set("state", e.target.value);
                          return next;
                        },
                        { replace: true },
                      );
                    }}
                  />
                  Completed
                </label>
              </li>
              <li>
                <label>
                  <Radio
                    name="state"
                    value="scheduled"
                    checked={state === "scheduled"}
                    onChange={(e) => {
                      setSearchParams(
                        (prev) => {
                          const next = new URLSearchParams(prev);
                          next.set("state", e.target.value);
                          return next;
                        },
                        { replace: true },
                      );
                    }}
                  />
                  Scheduled
                </label>
              </li>
              <li>
                <label>
                  <Radio
                    name="state"
                    value="any"
                    checked={state === "any"}
                    onChange={(e) => {
                      setSearchParams(
                        (prev) => {
                          const next = new URLSearchParams(prev);
                          next.set("state", e.target.value);
                          return next;
                        },
                        { replace: true },
                      );
                    }}
                  />
                  Any
                </label>
              </li>
            </ul>
          </li>
          <li className={styles.filterGroupWide}>
            Teams
            <ul>
              {teams.map((team) => (
                <li key={team.id}>
                  <label className={styles.wrapLabel}>
                    <Checkbox
                      checked={selected?.includes(team.id) ?? false}
                      onChange={(e) => {
                        setSearchParams(
                          (prev) => {
                            const next = new URLSearchParams(prev);
                            const newSelected = new Set(selected);
                            if (!e.target.checked) {
                              newSelected.delete(team.id);
                            } else {
                              newSelected.add(team.id);
                            }
                            next.delete("teamId");
                            for (const id of newSelected) {
                              next.append("teamId", id);
                            }
                            return next;
                          },
                          { replace: true },
                        );
                      }}
                    />
                    {team.name}
                  </label>
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </div>
    </div>
  );
}
