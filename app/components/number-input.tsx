import classNames from "classnames";
import { Input } from "./form";
import { Button } from "./button";
import styles from "./number-input.module.css";
import hidden from "~/app/styles/visually-hidden.module.css";
import { useRef, ChangeEvent, useCallback, useId, ReactElement } from "react";

type Props = {
  className?: string;
  value: number;
  label: string;
  labelElement?: ReactElement;
  showLabel?: boolean;
  min?: number;
  max?: number;
  disabled?: boolean;
  onChange: (val: number) => void;
};
export function NumberInput({
  value,
  label,
  className,
  labelElement,
  showLabel = false,
  min,
  max,
  disabled = false,
  onChange,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    onChange(
      Math.min(
        Math.max(min ?? -Infinity, e.target.valueAsNumber),
        max ?? Infinity,
      ),
    );
  };
  const handleTick = useCallback(
    (dir: "up" | "down") => () => {
      if (dir === "up") onChange(Math.min(value + 1, max ?? Infinity));
      else onChange(Math.max(value - 1, min ?? -Infinity));
    },
    [value, min, max, onChange],
  );
  const id = useId();
  return (
    <span className={classNames(styles.root, className)}>
      <label
        htmlFor={id}
        className={classNames(
          styles.label,
          !showLabel && hidden.visuallyHidden,
        )}
      >
        {labelElement ?? label}
      </label>
      <span className={styles.controlGroup}>
        <Button
          type="button"
          size="sm"
          shape="square"
          className={styles.down}
          onClick={handleTick("down")}
          disabled={disabled || (min !== undefined && value <= min)}
        >
          -
        </Button>
        <Input
          disabled={disabled}
          size="sm"
          className={styles.input}
          style={{ appearance: "textfield" }}
          id={id}
          aria-label={label}
          value={value}
          min={min}
          max={max}
          onChange={handleChange}
          type="number"
          ref={inputRef}
        />
        <Button
          type="button"
          size="sm"
          shape="square"
          className={styles.up}
          onClick={handleTick("up")}
          disabled={disabled || (max !== undefined && value >= max)}
        >
          +
        </Button>
      </span>
    </span>
  );
}
