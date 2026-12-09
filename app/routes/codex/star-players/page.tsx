import {
  Collapse,
  CollapseTitle,
  CollapseContent,
} from "~/app/components/collapse";
import { useMemo, useState, Fragment } from "react";
import { SearchFilter } from "../search-filter";
import { Badge } from "~/app/components/badge";
import Table from "~/app/components/table";
import { Input, Select } from "~/app/components/form";
import Skill from "~/app/components/team-table/skill";
import { Route } from "./+types/page";
import { activeLeagueContext } from "~/app/primary-layout";
import { db } from "~/app/utils/drizzle";
import styles from "../codex.module.css";

export async function loader({ context }: Route.LoaderArgs) {
  const leagueId = context.get(activeLeagueContext)?.id;

  const starPlayers = await db.query.starPlayer.findMany({
    with: { skills: true, specialRules: true },
    orderBy: { name: "asc" },
  });

  const teams = leagueId
    ? await db.query.team.findMany({
        where: { leagueId },
        columns: { name: true, id: true },
        with: {
          roster: {
            columns: { name: true },
            with: {
              specialRules: { where: { visible: true } },
            },
          },
          specialRuleChoice: true,
        },
        orderBy: { name: "asc" },
      })
    : [];

  return { teams, starPlayers };
}

export default function Component({ loaderData }: Route.ComponentProps) {
  const { starPlayers, teams } = loaderData;
  const [starPlayerName, setStarPlayerName] = useState("");
  const [selectedTeamId, setSelectedTeamId] = useState<string | "all">("all");
  const [priceCap, setPriceCap] = useState(0);

  const applicableSpecialRules = useMemo(() => {
    if (selectedTeamId === "all") return [];

    const team = teams?.find((t) => t.id === selectedTeamId);
    if (!team) return [];

    const rules = new Set(team.roster.specialRules.map((r) => r.name));
    if (team.specialRuleChoice) {
      rules.add(team.specialRuleChoice.name);
    }

    return Array.from(rules);
  }, [selectedTeamId, teams]);

  console.log(applicableSpecialRules);

  const filteredStarPlayers = useMemo(
    () =>
      starPlayers.filter(
        (starPlayer) =>
          starPlayer.name
            .toLowerCase()
            .includes(starPlayerName.toLowerCase()) &&
          (selectedTeamId === "all" ||
            starPlayer.specialRules.some((rule) =>
              applicableSpecialRules.includes(rule.name),
            )) &&
          (priceCap === 0 || starPlayer.hiringFee <= priceCap),
      ),
    [
      starPlayers,
      starPlayerName,
      selectedTeamId,
      priceCap,
      applicableSpecialRules,
    ],
  );

  return (
    <div className={styles.layout}>
      <div className={styles.filters}>
        <Collapse>
          <CollapseTitle>Filters</CollapseTitle>
          <CollapseContent>
            <div className={styles.filterStack}>
              <SearchFilter
                placeholder="Search star players..."
                onSearch={setStarPlayerName}
              />
              <div className={styles.filterRow}>
                {teams && (
                  <Select
                    className={styles.filterControl}
                    onChange={(e) => setSelectedTeamId(e.target.value)}
                    value={selectedTeamId}
                  >
                    <option value="all">All Teams</option>
                    {teams.map((team) => (
                      <option key={team.id} value={team.id}>
                        {team.name}
                      </option>
                    ))}
                  </Select>
                )}
                <Input
                  type="number"
                  placeholder="Price Cap"
                  className={styles.filterControl}
                  value={priceCap}
                  step={1000}
                  onChange={(e) => setPriceCap(e.target.valueAsNumber)}
                />
              </div>
              {selectedTeamId !== "all" &&
                applicableSpecialRules.length > 0 && (
                  <div className={styles.filterWrap}>
                    <p className={styles.filterLabel}>
                      Applicable Special Rules:
                    </p>
                    {applicableSpecialRules.map((rule) => (
                      <Badge key={rule} variant="primary">
                        {rule}
                      </Badge>
                    ))}
                  </div>
                )}
            </div>
          </CollapseContent>
        </Collapse>
      </div>
      <div className={styles.results}>
        <h1 className={styles.heading}>Star Players</h1>
        <Table
          rows={filteredStarPlayers.map((p) => ({ ...p, id: p.name }))}
          columns={[
            {
              id: "name",
              name: "Name",
              Component: ({ name }) => name,
            },
            {
              id: "ma",
              name: "MA",
              Component: ({ ma }) => ma,
            },
            {
              id: "st",
              name: "ST",
              Component: ({ st }) => st,
            },
            {
              id: "ag",
              name: "AG",
              Component: ({ ag }) => ag,
            },
            {
              id: "pa",
              name: "PA",
              Component: ({ pa }) => pa ?? "-",
            },
            {
              id: "av",
              name: "AV",
              Component: ({ av }) => av,
            },
            {
              id: "skills",
              name: "Skills",
              Component: ({ skills }) => (
                <div className={styles.preWrap}>
                  {skills.map((skill, idx) => (
                    <Fragment key={skill.name}>
                      <Skill skill={skill} />
                      {idx < skills.length - 1 ? ", " : ""}
                    </Fragment>
                  ))}
                </div>
              ),
            },
            {
              id: "specialAbility",
              name: "Special Ability",
              Component: ({ specialAbility }) => specialAbility,
            },
            {
              id: "hiringFee",
              name: "Hiring Fee",
              Component: ({ hiringFee }) => hiringFee.toLocaleString(),
            },
            {
              id: "playsFor",
              name: "Plays For",
              Component: ({ specialRules }) =>
                specialRules.map((r) => r.name).join(", "),
            },
          ]}
        />
      </div>
    </div>
  );
}
