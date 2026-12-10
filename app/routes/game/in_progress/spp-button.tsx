import { Modal } from "~/app/components/modal";
import { PropsWithChildren, useState } from "react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { gameEvent } from "../game-events";
import z from "zod";
import {
  Button,
  buttonClassName,
  type ButtonVariant,
} from "~/app/components/button";
import { Select } from "~/app/components/form";

type SPPType = "completion" | "interception" | "safeLanding" | "otherSPP";
type PlayerType = { id: string; name: string | null; number: number };
type FormValues = {
  team: "home" | "away";
  player: string;
  type: SPPType;
};

type Props = {
  onSubmit: (ev: z.infer<typeof gameEvent>) => void;
  players: PlayerType[];
  journeymen: PlayerType[];
  className?: string;
  ariaLabel?: string;
  variant?: ButtonVariant;
  size?: "sm";
  outline?: boolean;
};

export default function SPPButton({
  players,
  journeymen,
  className,
  ariaLabel,
  variant,
  size,
  outline,
  children,
  onSubmit,
}: PropsWithChildren<Props>) {
  const [isOpen, setIsOpen] = useState(false);
  const { register, setValue, handleSubmit } = useForm<FormValues>();

  useEffect(() => {
    setValue("player", [...players, ...journeymen][0].id);
  }, [journeymen, players, setValue]);

  const onSubmitForm = handleSubmit(({ player, type }) => {
    onSubmit({ type, player });
    setIsOpen(false);
  });

  return (
    <>
      <Modal
        isOpen={isOpen}
        onRequestClose={() => setIsOpen(false)}
        title="Record SPP"
      >
        <label>
          Player:
          <Select {...register("player")}>
            <optgroup label="Rostered">
              {players.map((p) => (
                <option value={p.id} key={p.id}>
                  {p.number}
                  {p.name && ` - ${p.name}`}
                </option>
              ))}
            </optgroup>
            <optgroup label="Journeymen">
              {journeymen.map((p) => (
                <option value={p.id} key={p.id}>
                  {p.number}
                  {p.name && ` - ${p.name}`}
                </option>
              ))}
            </optgroup>
          </Select>
        </label>
        <br />
        <label>
          Type of SPP:
          <Select {...register("type")}>
            <option value="interception">Interception</option>
            <option value="completion">Completion</option>
            <option value="safeLanding">Safe Landing</option>
            <option value="otherSPP">Misc.</option>
          </Select>
        </label>
        <Button
          type="button"
          onClick={() => {
            void onSubmitForm();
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
