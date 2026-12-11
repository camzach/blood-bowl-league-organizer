import { useMemo, useState } from "react";
import Table from "~/app/components/table";
import { Chip, ChipGroup } from "~/app/components/chip";
import { FilterPanel } from "~/app/components/filter-panel";
import { SearchFilter } from "../search-filter";
import { db } from "~/app/utils/drizzle";
import styles from "../codex.module.css";
import { Route } from "./+types/page";

export async function loader() {
  const skills = await db.query.skill.findMany({
    orderBy: { category: "asc", name: "asc" },
  });
  return { skills };
}

export default function SkillsClientPage({
  loaderData: { skills },
}: Route.ComponentProps) {
  const [skillName, setSkillName] = useState("");
  const [category, setCategory] = useState<string>("all");

  const categories = useMemo(() => {
    const set = new Set(skills.map((s) => s.category));
    return ["all", ...Array.from(set)];
  }, [skills]);

  const filteredSkills = useMemo(() => {
    let filtered = skills.filter((skill) =>
      skill.name.toLowerCase().includes(skillName.toLowerCase()),
    );

    if (category !== "all") {
      filtered = filtered.filter((s) => s.category === category);
    }

    return filtered;
  }, [skills, skillName, category]);

  return (
    <div className={styles.layout}>
      <div className={styles.sidebar}>
        <FilterPanel>
          <SearchFilter
            placeholder="Search skills..."
            onSearch={setSkillName}
          />
          <ChipGroup label="Category">
            {categories.map((c) => (
              <Chip
                key={c}
                type="radio"
                name="category"
                value={c}
                checked={category === c}
                onChange={() => setCategory(c)}
              >
                {c.charAt(0).toUpperCase().concat(c.slice(1))}
              </Chip>
            ))}
          </ChipGroup>
        </FilterPanel>
      </div>
      <div className={styles.results}>
        <h1 className={styles.heading}>Skills</h1>
        <Table
          rows={filteredSkills.map((s) => ({ ...s, id: s.name }))}
          columns={[
            {
              id: "name",
              name: "Name",
              render: ({ name }) => name,
            },
            {
              id: "category",
              name: "Category",
              render: ({ category }) =>
                category.charAt(0).toUpperCase().concat(category.slice(1)),
            },
            {
              id: "type",
              name: "Active/Passive",
              render: ({ active }) =>
                active === null ? "-" : active ? "Active" : "Passive",
            },
            {
              id: "elite",
              name: "Elite",
              render: ({ elite }) => (elite ? "Yes" : "-"),
            },
            {
              id: "rules",
              name: "Rules",
              render: ({ rules }) => rules,
            },
          ]}
        />
      </div>
    </div>
  );
}
