import classNames from "classnames";
import type { ComponentProps } from "react";
import styles from "./card.module.css";

export function Card({ className, ...rest }: ComponentProps<"div">) {
  return <div className={classNames(styles.card, className)} {...rest} />;
}

export function CardBody({ className, ...rest }: ComponentProps<"div">) {
  return <div className={classNames(styles.body, className)} {...rest} />;
}

export function CardTitle({ className, ...rest }: ComponentProps<"h2">) {
  return <h2 className={classNames(styles.title, className)} {...rest} />;
}

export function CardActions({ className, ...rest }: ComponentProps<"div">) {
  return <div className={classNames(styles.actions, className)} {...rest} />;
}
