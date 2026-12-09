"use client";

import { Link } from "~/app/components/link";

type Props = {
  teamId: string;
};
export default function EditButton({ teamId }: Props) {
  return (
    <span className="text-lg">
      {" - "}
      <Link to={`/team/${teamId}/edit`}>Edit</Link>
    </span>
  );
}
