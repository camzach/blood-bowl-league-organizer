"use client";

import { useId, type PropsWithChildren } from "react";
import { buttonClassName } from "../button";
import styles from "./user-menu.module.css";

type Props = {
  initial: string;
};

export default function UserMenu({
  initial,
  children,
}: PropsWithChildren<Props>) {
  const id = useId();
  const anchorName = `--user-menu-anchor-${id.replace(/:/g, "")}`;

  return (
    <>
      <button
        type="button"
        popoverTarget={id}
        aria-label="User menu"
        className={buttonClassName({
          shape: "circle",
          className: styles.trigger,
        })}
        style={{ anchorName } as React.CSSProperties}
      >
        {initial}
      </button>
      <div
        id={id}
        popover="auto"
        className={styles.popover}
        style={{ positionAnchor: anchorName } as React.CSSProperties}
      >
        {children}
      </div>
    </>
  );
}
