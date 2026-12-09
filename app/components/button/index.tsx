import classNames from "classnames";
import type { ButtonHTMLAttributes } from "react";
import styles from "./button.module.css";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "accent"
  | "success"
  | "warning"
  | "error";

export type ButtonStyleProps = {
  variant?: ButtonVariant;
  size?: "sm";
  shape?: "square" | "circle";
  outline?: boolean;
  block?: boolean;
  wide?: boolean;
  className?: string;
};

/**
 * Class names for button styling, for elements that aren't a <button>
 * (e.g. a react-router <Link> that should look like one).
 */
export function buttonClassName({
  variant,
  size,
  shape,
  outline,
  block,
  wide,
  className,
}: ButtonStyleProps = {}) {
  return classNames(
    styles.button,
    variant && styles[variant],
    size && styles[size],
    shape && styles[shape],
    outline && styles.outline,
    block && styles.block,
    wide && styles.wide,
    className,
  );
}

type Props = ButtonStyleProps & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  variant,
  size,
  shape,
  outline,
  block,
  wide,
  className,
  ...rest
}: Props) {
  // `type` is deliberately not defaulted: like a native <button>, it submits
  // an enclosing form unless the caller says otherwise.
  return (
    <button
      className={buttonClassName({
        variant,
        size,
        shape,
        outline,
        block,
        wide,
        className,
      })}
      {...rest}
    />
  );
}
