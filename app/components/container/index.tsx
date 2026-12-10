import classNames from "classnames";
import type { ComponentProps } from "react";
import styles from "./container.module.css";

export function Container({ className, ...rest }: ComponentProps<"div">) {
  return <div className={classNames(styles.container, className)} {...rest} />;
}
