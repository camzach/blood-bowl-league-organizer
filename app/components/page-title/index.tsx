import classNames from "classnames";
import type { ComponentProps } from "react";
import styles from "./page-title.module.css";

export function PageTitle({ className, ...rest }: ComponentProps<"h1">) {
  return <h1 className={classNames(styles.title, className)} {...rest} />;
}
