import {
  Collapse,
  CollapseTitle,
  CollapseContent,
} from "~/app/components/collapse";
import { useMemo, useState } from "react";
import Table from "~/app/components/table";
import { Select } from "~/app/components/form";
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
      <div className={styles.filters}>
        <Collapse>
          <CollapseTitle>Filters</CollapseTitle>
          <CollapseContent>
            <div className={styles.filterStack}>
              <SearchFilter
                placeholder="Search skills..."
                onSearch={setSkillName}
              />
              <Select
                className={styles.filterControl}
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c.charAt(0).toUpperCase().concat(c.slice(1))}
                  </option>
                ))}
              </Select>
            </div>
          </CollapseContent>
        </Collapse>
      </div>
      <div className={styles.results}>
        <h1 className={styles.heading}>Skills</h1>
        <Table
          rows={filteredSkills.map((s) => ({ ...s, id: s.name }))}
          columns={[
            {
              id: "name",
              name: "Name",
              Component: ({ name }) => name,
            },
            {
              id: "category",
              name: "Category",
              Component: ({ category }) =>
                category.charAt(0).toUpperCase().concat(category.slice(1)),
            },
            {
              id: "rules",
              name: "Rules",
              Component: ({ rules }) => rules,
            },
          ]}
        />
      </div>
    </div>
  );
}
