"use client";
import { format, parse } from "date-fns";
import { Input } from "~/app/components/form";

type Props = {
  value?: Date;
  onChange?: (value: Date) => void;
  invalid?: boolean;
};
export default function dateTimePicker({ value, onChange, invalid }: Props) {
  return (
    <div>
      <Input
        invalid={invalid}
        type="datetime-local"
        aria-label="Scheduled time"
        value={value ? format(value, "yyyy-MM-dd'T'HH:mm") : ""}
        onChange={(e) => {
          const value = e.target.value;
          const newDate = parse(value, "yyyy-MM-dd'T'HH:mm", new Date());
          if (isNaN(newDate.getTime())) {
            return;
          }
          onChange?.(newDate);
        }}
      />
    </div>
  );
}
