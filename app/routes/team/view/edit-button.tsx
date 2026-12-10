"use client";

import { Link } from "~/app/components/link";
import styles from "./team-page.module.css";

type Props = {
  teamId: string;
};
export default function EditButton({ teamId }: Props) {
  return (
    <span className={styles.inlineLarge}>
      {" - "}
      <Link to={`/team/${teamId}/edit`}>Edit</Link>
    </span>
  );
}
