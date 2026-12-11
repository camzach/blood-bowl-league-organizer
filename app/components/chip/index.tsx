import classNames from "classnames";
import type { ComponentProps, ReactNode } from "react";
import styles from "./chip.module.css";

type ChipProps = Omit<ComponentProps<"input">, "type"> & {
  type: "radio" | "checkbox";
  children: ReactNode;
};

export function Chip({ className, children, ...rest }: ChipProps) {
  return (
    <label className={classNames(styles.chip, className)}>
      <input className={styles.input} {...rest} />
      {children}
    </label>
  );
}

type ChipGroupProps = {
  label: string;
  children: ReactNode;
};

export function ChipGroup({ label, children }: ChipGroupProps) {
  return (
    <fieldset className={styles.group}>
      <legend className={styles.legend}>{label}</legend>
      <div className={styles.chips}>{children}</div>
    </fieldset>
  );
}
