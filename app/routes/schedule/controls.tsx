import { useSearchParams } from "react-router";
import { Chip, ChipGroup } from "~/app/components/chip";
import { FilterPanel } from "~/app/components/filter-panel";

type Props = {
  teams: Array<{
    id: string;
    name: string;
  }>;
};

export default function Controls({ teams }: Props) {
  const [searchParams, setSearchParams] = useSearchParams();

  const mode = searchParams.get("mode") ?? "calendar";
  const state = searchParams.get("state") ?? "any";
  const selected = searchParams.getAll("teamId");

  const setParam = (key: string, value: string) =>
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.set(key, value);
        return next;
      },
      { replace: true },
    );

  return (
    <FilterPanel>
      <ChipGroup label="Display">
        {[
          { id: "calendar", label: "Calendar" },
          { id: "list", label: "List" },
        ].map(({ id, label }) => (
          <Chip
            key={id}
            type="radio"
            name="display"
            value={id}
            checked={mode === id}
            onChange={(e) => setParam("mode", e.target.value)}
          >
            {label}
          </Chip>
        ))}
      </ChipGroup>

      <ChipGroup label="State">
        {[
          { id: "any", label: "Any" },
          { id: "scheduled", label: "Scheduled" },
          { id: "completed", label: "Completed" },
        ].map(({ id, label }) => (
          <Chip
            key={id}
            type="radio"
            name="state"
            value={id}
            checked={state === id}
            onChange={(e) => setParam("state", e.target.value)}
          >
            {label}
          </Chip>
        ))}
      </ChipGroup>

      {teams.length > 0 && (
        <ChipGroup label="Teams">
          {teams.map((team) => (
            <Chip
              key={team.id}
              type="checkbox"
              checked={selected.includes(team.id)}
              onChange={(e) => {
                setSearchParams(
                  (prev) => {
                    const next = new URLSearchParams(prev);
                    const newSelected = new Set(selected);
                    if (!e.target.checked) {
                      newSelected.delete(team.id);
                    } else {
                      newSelected.add(team.id);
                    }
                    next.delete("teamId");
                    for (const id of newSelected) {
                      next.append("teamId", id);
                    }
                    return next;
                  },
                  { replace: true },
                );
              }}
            >
              {team.name}
            </Chip>
          ))}
        </ChipGroup>
      )}
    </FilterPanel>
  );
}
