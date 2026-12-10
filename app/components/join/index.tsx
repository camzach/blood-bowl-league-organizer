import classNames from "classnames";
import type { HTMLAttributes } from "react";
import styles from "./join.module.css";

type Props = HTMLAttributes<HTMLDivElement> & {
  orientation?: "horizontal" | "vertical";
};

/**
 * Groups controls (buttons, inputs, selects) into one visually connected
 * unit: shared borders and rounded outer corners only. Children get their
 * corner radii through custom properties, so they don't need extra classes.
 */
export function Join({
  orientation = "horizontal",
  className,
  ...rest
}: Props) {
  return (
    <div
      className={classNames(styles.join, styles[orientation], className)}
      {...rest}
    />
  );
}
