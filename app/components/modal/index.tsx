"use client";
import classNames from "classnames";
import { Button } from "../button";
import { PropsWithChildren, useEffect, useId, useRef } from "react";
import styles from "./modal.module.css";

type Props = {
  isOpen: boolean;
  onRequestClose?: () => void;
  className?: string;
  fit?: boolean;
  /** Rendered as the dialog's heading and used as its accessible name. */
  title?: string;
};

export function Modal({
  isOpen,
  onRequestClose,
  children,
  className,
  fit,
  title,
}: PropsWithChildren<Props>) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen) {
      if (!dialog.open) dialog.showModal();
    } else {
      if (dialog.open) dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={ref}
      className={styles.modal}
      aria-labelledby={title ? titleId : undefined}
      onClose={onRequestClose}
      onClick={(e) => {
        // Click on the backdrop (the <dialog> itself, outside the box) closes it.
        if (e.target === ref.current) onRequestClose?.();
      }}
    >
      <div className={classNames(styles.box, fit && styles.fit, className)}>
        <Button
          type="button"
          aria-label="Close"
          shape="circle"
          size="sm"
          className={styles.closeButton}
          onClick={onRequestClose}
        >
          ✕
        </Button>
        {title && (
          <h2 id={titleId} className="mb-4 text-2xl font-bold">
            {title}
          </h2>
        )}
        {children}
      </div>
    </dialog>
  );
}
