import classNames from "classnames";
import type { ComponentProps } from "react";
import styles from "./spinner.module.css";

export function Spinner({ className, ...rest }: ComponentProps<"span">) {
  return (
    <span
      role="status"
      aria-label="Loading"
      className={classNames(styles.spinner, className)}
      {...rest}
    />
  );
}
