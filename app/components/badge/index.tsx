import classNames from "classnames";
import type { ComponentProps } from "react";
import styles from "./badge.module.css";

type Props = ComponentProps<"span"> & {
  variant?: "primary" | "success" | "info" | "warning" | "error";
};

export function Badge({ variant, className, ...rest }: Props) {
  return (
    <span
      className={classNames(
        styles.badge,
        variant && styles[variant],
        className,
      )}
      {...rest}
    />
  );
}
