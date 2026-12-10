import classNames from "classnames";
import type { ComponentProps, ReactNode } from "react";
import styles from "./form.module.css";

type FieldSize = "sm";

type InputProps = Omit<ComponentProps<"input">, "size"> & {
  size?: FieldSize;
  block?: boolean;
  /** Show the error state. Also sets `aria-invalid`. */
  invalid?: boolean;
  icon?: ReactNode;
};

export function Input({
  size,
  block,
  invalid,
  icon,
  className,
  type = "text",
  ...rest
}: InputProps) {
  if (icon) {
    return (
      <label
        className={classNames(
          styles.field,
          size && styles[size],
          block && styles.block,
          invalid && styles.invalid,
          className,
        )}
      >
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
        <input
          type={type}
          aria-invalid={invalid || undefined}
          className={styles.bare}
          {...rest}
        />
      </label>
    );
  }

  return (
    <input
      type={type}
      aria-invalid={invalid || undefined}
      className={classNames(
        styles.input,
        size && styles[size],
        block && styles.block,
        invalid && styles.invalid,
        className,
      )}
      {...rest}
    />
  );
}

type SelectProps = Omit<ComponentProps<"select">, "size"> & {
  size?: FieldSize;
  block?: boolean;
  variant?: "accent";
  invalid?: boolean;
};

export function Select({
  size,
  block,
  variant,
  invalid,
  className,
  ...rest
}: SelectProps) {
  return (
    <select
      aria-invalid={invalid || undefined}
      className={classNames(
        styles.select,
        size && styles[size],
        block && styles.block,
        variant && styles[variant],
        invalid && styles.invalid,
        className,
      )}
      {...rest}
    />
  );
}

type CheckboxProps = Omit<ComponentProps<"input">, "type" | "size"> & {
  size?: FieldSize;
};

export function Checkbox({ size, className, ...rest }: CheckboxProps) {
  return (
    <input
      type="checkbox"
      className={classNames(styles.checkbox, size && styles[size], className)}
      {...rest}
    />
  );
}

type RadioProps = Omit<ComponentProps<"input">, "type" | "size">;

export function Radio({ className, ...rest }: RadioProps) {
  return (
    <input
      type="radio"
      className={classNames(styles.radio, className)}
      {...rest}
    />
  );
}

type FileInputProps = Omit<ComponentProps<"input">, "type" | "size">;

export function FileInput({ className, ...rest }: FileInputProps) {
  return (
    <input
      type="file"
      className={classNames(styles.fileInput, className)}
      {...rest}
    />
  );
}
