import { Modal } from "~/app/components/modal";
import { PropsWithChildren, useState } from "react";
import { useForm } from "react-hook-form";
import {
  Button,
  buttonClassName,
  type ButtonVariant,
} from "~/app/components/button";

type Props = {
  onSubmit: (player: string, type: "player" | "star") => void;
  className?: string;
  ariaLabel?: string;
  variant?: ButtonVariant;
  size?: "sm";
  outline?: boolean;
  stars: string[];
} & Record<
  "players" | "journeymen",
  Array<{ id: string; name: string | null; number: number }>
>;

type FormValues = {
  scoredBy: string;
};

export default function TDButton({
  players,
  journeymen,
  stars,
  onSubmit,
  className,
  ariaLabel,
  variant,
  size,
  outline,
  children,
}: PropsWithChildren<Props>) {
  const { register, handleSubmit } = useForm<FormValues>({
    defaultValues: { scoredBy: players[0].id },
  });
  const [isOpen, setIsOpen] = useState(false);

  const onFormSubmit = handleSubmit(({ scoredBy }: FormValues): void => {
    const type = stars.some((p) => p === scoredBy) ? "star" : "player";
    onSubmit(scoredBy, type);
    setIsOpen(false);
  });

  return (
    <>
      <Modal
        isOpen={isOpen}
        onRequestClose={() => setIsOpen(false)}
        title="Record Touchdown"
      >
        <label>
          Scored By:
          <select
            className="select-outlined select select-sm"
            {...register("scoredBy")}
          >
            <optgroup label="Rostered Players">
              {players.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.number}
                  {p.name && ` - ${p.name}`}
                </option>
              ))}
            </optgroup>
            {journeymen.length > 0 && (
              <optgroup label="Journeymen">
                {journeymen.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.number}
                    {p.name && ` - ${p.name}`}
                  </option>
                ))}
              </optgroup>
            )}
            {stars.length > 0 && (
              <optgroup label="Star Players">
                {stars.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </optgroup>
            )}
          </select>
        </label>
        <Button
          type="button"
          onClick={() => {
            void onFormSubmit();
          }}
        >
          Done
        </Button>
      </Modal>
      <button
        type="button"
        className={buttonClassName({ variant, size, outline, className })}
        aria-label={ariaLabel}
        onClick={() => setIsOpen(true)}
      >
        {children}
      </button>
    </>
  );
}
