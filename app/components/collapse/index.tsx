import classNames from "classnames";
import type { ComponentProps } from "react";
import styles from "./collapse.module.css";

export function Collapse({ className, ...rest }: ComponentProps<"details">) {
  return (
    <details className={classNames(styles.collapse, className)} {...rest} />
  );
}

export function CollapseTitle({
  className,
  ...rest
}: ComponentProps<"summary">) {
  return <summary className={classNames(styles.title, className)} {...rest} />;
}

export function CollapseContent({ className, ...rest }: ComponentProps<"div">) {
  return <div className={classNames(styles.content, className)} {...rest} />;
}
