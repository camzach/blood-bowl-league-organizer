import Table from "~/app/components/table";
import { ComponentProps, Fragment } from "react";
import { PlayerType } from ".";
import Skill from "./skill";
import styles from "./team-table.module.css";

type Base = ComponentProps<typeof Table<PlayerType>>["columns"];

export const cols = [
  {
    id: "number",
    name: "#",
    render: ({ number }) => <>{number}</>,
  },
  {
    id: "name",
    name: "Name",
    render: ({ name, isCaptain }) => (
      <>
        {name}
        {isCaptain && <span className={styles.captain}>(C)</span>}
      </>
    ),
  },
  {
    id: "position",
    name: "Position",
    render: ({ position }) => <>{position.name}</>,
  },
  {
    id: "skills",
    name: "Skills",
    render: ({ skills }) => (
      <div className={styles.preWrap}>
        {skills.map((skill, idx) => (
          <Fragment key={skill.name}>
            <Skill skill={skill} />
            {idx < skills.length - 1 ? ", " : ""}
          </Fragment>
        ))}
      </div>
    ),
  },
  {
    id: "ma",
    name: "MA",
    render: ({ ma }) => <>{ma}</>,
  },
  {
    id: "st",
    name: "ST",
    render: ({ st }) => <>{st}</>,
  },
  {
    id: "pa",
    name: "PA",
    render: ({ pa }) => <>{pa !== null ? `${pa}+` : "—"}</>,
  },
  {
    id: "ag",
    name: "AG",
    render: ({ ag }) => <>{`${ag}+`}</>,
  },
  {
    id: "av",
    name: "AV",
    render: ({ av }) => <>{`${av}+`}</>,
  },
  {
    id: "ni",
    name: "NI",
    render: ({ nigglingInjuries }) => <>{nigglingInjuries}</>,
  },
  {
    id: "mng",
    name: "MNG?",
    render: ({ missNextGame }) => <>{missNextGame ? "🤕" : null}</>,
  },
  {
    id: "spp",
    name: "SPP",
    render: ({ starPlayerPoints }) => <>{starPlayerPoints}</>,
  },
  {
    id: "tv",
    name: "TV",
    render: ({ teamValue }) => <>{`${teamValue / 1000}k`}</>,
  },
] as const satisfies ReadonlyArray<{
  -readonly [key in keyof Base[number]]: Base[number][key];
}>;
