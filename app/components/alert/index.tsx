import classNames from "classnames";
import type { ComponentProps } from "react";
import styles from "./alert.module.css";

type Props = ComponentProps<"div"> & {
  variant?: "warning";
};

export function Alert({ variant, className, ...rest }: Props) {
  return (
    <div
      role="alert"
      className={classNames(
        styles.alert,
        variant && styles[variant],
        className,
      )}
      {...rest}
    />
  );
}
