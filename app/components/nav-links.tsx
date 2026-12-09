"use client";

import { Link } from "react-router";
import classNames from "classnames";
import NavDropdown from "./nav-dropdown";
import styles from "./nav-links.module.css";

export default function NavLinks(props: {
  teams: Array<{ name: string; id: string }>;
  showPlayoffsLink: boolean;
  isAdmin: boolean;
  onNavigate?: () => void;
  expandSubmenus?: boolean;
}) {
  return (
    <ul
      className={classNames(styles.menu, styles.horizontal)}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) props.onNavigate?.();
      }}
    >
      <li>
        <NavDropdown title="Codex" expand={props.expandSubmenus}>
          <li>
            <Link to="/codex/skills">Skills</Link>
          </li>
          <li>
            <Link to="/codex/star-players">Star Players</Link>
          </li>
        </NavDropdown>
      </li>
      <li>
        <NavDropdown title="Teams" expand={props.expandSubmenus}>
          {props.teams.map((team) => (
            <li key={team.id}>
              <Link to={`/team/${team.id}`}>{team.name}</Link>
            </li>
          ))}
        </NavDropdown>
      </li>
      <li>
        <Link to="/schedule">Schedule</Link>
      </li>
      <li>
        <Link to="/league-table">League Table</Link>
      </li>
      {props.showPlayoffsLink && (
        <li>
          <Link to="/playoffs">Playoffs</Link>
        </li>
      )}
      {props.isAdmin && (
        <li>
          <NavDropdown title="Admin" expand={props.expandSubmenus}>
            <li>
              <Link to="/admin/schedule-manager">Schedule Manager</Link>
            </li>
            <li>
              <Link to="/admin/discord-guild-linker">Discord Integration</Link>
            </li>
            <li>
              <Link to="/admin/invite-manager">Invite Manager</Link>
            </li>
          </NavDropdown>
        </li>
      )}
    </ul>
  );
}
