"use client";

import { type PropsWithChildren, useState } from "react";
import { Button, type ButtonVariant } from "./button";
import { Modal } from "./modal";

type Props = {
  className?: string;
  buttonText: string;
  variant?: ButtonVariant;
  outline?: boolean;
};
export default function PopupButton({
  className,
  buttonText,
  variant,
  outline,
  children,
}: PropsWithChildren<Props>) {
  const [show, setShow] = useState(false);
  return (
    <>
      <Button
        className={className}
        variant={variant}
        outline={outline}
        onClick={() => setShow(!show)}
      >
        {buttonText}
      </Button>
      <Modal
        isOpen={show}
        onRequestClose={() => setShow(false)}
        title={buttonText}
      >
        {children}
      </Modal>
    </>
  );
}
