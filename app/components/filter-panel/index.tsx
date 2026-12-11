import classNames from "classnames";
import { type ReactNode, useState } from "react";
import styles from "./filter-panel.module.css";

type Props = {
  title?: string;
  className?: string;
  children: ReactNode;
};

export function FilterPanel({ title = "Filters", className, children }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className={classNames(styles.panel, className)}>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>{title}</span>
        <span
          className={classNames(styles.icon, open && styles.open)}
          aria-hidden="true"
        />
      </button>
      <div className={classNames(styles.content, open && styles.open)}>
        {children}
      </div>
    </div>
  );
}
