import classNames from "classnames";
import type { ComponentProps } from "react";
import styles from "./divider.module.css";

type Props = ComponentProps<"div"> & {
  flush?: boolean;
};

export function Divider({ flush, className, ...rest }: Props) {
  return (
    <div
      role="separator"
      className={classNames(styles.divider, flush && styles.flush, className)}
      {...rest}
    />
  );
}
