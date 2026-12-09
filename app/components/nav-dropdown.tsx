"use client";

import { useId, type PropsWithChildren } from "react";
import styles from "./nav-dropdown.module.css";

type Props = {
  title: string;
  /** Expand in place (for the drawer) instead of opening a popover. */
  expand?: boolean;
};

export default function NavDropdown({
  title,
  expand,
  children,
}: PropsWithChildren<Props>) {
  const id = useId();
  const anchorName = `--nav-anchor-${id.replace(/:/g, "")}`;

  if (expand) {
    return (
      <details className={styles.details}>
        <summary className={styles.summary}>{title}</summary>
        <ul className={styles.nested}>{children}</ul>
      </details>
    );
  }

  return (
    <>
      <button
        type="button"
        popoverTarget={id}
        style={{ anchorName } as React.CSSProperties}
      >
        {title}
      </button>
      <ul
        id={id}
        popover="auto"
        onClick={(e) => {
          // Dismiss the nav when clicking a link inside it
          if ((e.target as HTMLElement).closest("a")) {
            e.currentTarget.hidePopover();
          }
        }}
        className={styles.popover}
        style={{ positionAnchor: anchorName } as React.CSSProperties}
      >
        {children}
      </ul>
    </>
  );
}
