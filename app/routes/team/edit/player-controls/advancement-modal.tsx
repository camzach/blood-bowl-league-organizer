import {
  Fragment,
  useEffect,
  useEffectEvent,
  useState,
  type PropsWithChildren,
} from "react";
import { Divider } from "~/app/components/divider";
import { Select } from "~/app/components/form";
import type {
  skill,
  SkillCategory,
  pendingRandomSkill,
  pendingRandomStat,
  skillRelation,
} from "~/db/schema";
import { useFetcher } from "react-router";
import type { action } from "../player/advance.action";
import { getBlockedSkills } from "~/app/utils/get-blocked-skills";
import { useFetcherErrorNotification } from "~/app/hooks/use-fetcher-error-notification";
import { characteristicsByRoll, sppCostTable } from "~/app/utils/advancement";
import { Button } from "~/app/components/button";
import styles from "./advancement-modal.module.css";

const rolls = characteristicsByRoll.map((_, index) => index + 1);

const statSpans = [...new Set(characteristicsByRoll.flat())].map((stat) => {
  const spans: Array<{ from: number; to: number }> = [];
  for (const roll of rolls) {
    if (!characteristicsByRoll[roll - 1].some((s) => s === stat)) continue;
    const last = spans.at(-1);
    if (last && last.to === roll - 1) last.to = roll;
    else spans.push({ from: roll, to: roll });
  }
  return { stat, spans };
});

function upperFirst(str: string) {
  return (str.charAt(0)?.toUpperCase() ?? "") + str.slice(1);
}

function TabGroup({
  label,
  cost,
  children,
}: PropsWithChildren<{ label: string; cost: number }>) {
  return (
    <div
      role="group"
      aria-label={`${label}, ${cost} SPP`}
      className={styles.group}
    >
      <span className={styles.groupLabel} aria-hidden="true">
        {label} · {cost} SPP
      </span>
      <div className={styles.groupTabs}>{children}</div>
    </div>
  );
}

type Props = {
  player: {
    id: string;
    skills: Array<{ name: string }>;
    totalImprovements: number;
    starPlayerPoints: number;
    position: {
      primary: Array<SkillCategory>;
      secondary: Array<SkillCategory>;
    };
    pendingRandomSkill: typeof pendingRandomSkill.$inferSelect | null;
    pendingRandomStat: typeof pendingRandomStat.$inferSelect | null;
  };
  skills: Array<typeof skill.$inferSelect>;
  skillRelations: Array<typeof skillRelation.$inferSelect>;
  teamId: string;
  onResolved?: () => void;
};
export function Popup({
  player,
  skills,
  skillRelations,
  teamId,
  onResolved,
}: Props) {
  const fetcher = useFetcher<typeof action>();
  const [fallbackSkill, setFallbackSkill] = useState<string | null>(null);
  const [tab, setTab] = useState<SkillCategory | "stat">(
    player.position.primary[0] ?? player.position.secondary[0],
  );

  useFetcherErrorNotification(fetcher);

  // Rolls return their result and leave a choice to make, so the modal stays
  // open. Learning or confirming returns nothing, which closes it.
  const handleResolved = useEffectEvent(() => onResolved?.());
  useEffect(() => {
    if (
      fetcher.data?.success &&
      !("skillName1" in fetcher.data.data || "roll" in fetcher.data.data)
    ) {
      handleResolved();
    }
  }, [fetcher.data]);

  const executeLearnSkill = (data: { player: string; skill: string }) => {
    fetcher.submit(
      { action: "learn-skill", skill: data.skill },
      {
        method: "post",
        action: `/team/${teamId}/edit/player/${data.player}/advance`,
      },
    );
  };

  const executeRollRandomSkill = (data: {
    player: string;
    category: SkillCategory;
  }) => {
    fetcher.submit(
      { action: "roll-random-skill", category: data.category },
      {
        method: "post",
        action: `/team/${teamId}/edit/player/${data.player}/advance`,
      },
    );
  };

  const executeConfirmRandomSkill = (data: {
    player: string;
    choice: string;
  }) => {
    fetcher.submit(
      { action: "confirm-random-skill", skill: data.choice },
      {
        method: "post",
        action: `/team/${teamId}/edit/player/${data.player}/advance`,
      },
    );
  };

  const executeRollRandomStat = (data: { player: string }) => {
    fetcher.submit(
      { action: "roll-random-stat" },
      {
        method: "post",
        action: `/team/${teamId}/edit/player/${data.player}/advance`,
      },
    );
  };

  const executeConfirmRandomStat = (data: {
    player: string;
    choice: string;
    fallbackSkill?: string;
  }) => {
    const payload: Record<string, string> = {
      action: "confirm-random-stat",
      choice: data.choice,
    };
    if (data.fallbackSkill) {
      payload.fallbackSkill = data.fallbackSkill;
    }
    fetcher.submit(payload, {
      method: "post",
      action: `/team/${teamId}/edit/player/${data.player}/advance`,
    });
  };

  const purchaseSkill = (skill: string) => () => {
    if (tab === "stat") return;
    executeLearnSkill({
      player: player.id,
      skill,
    });
  };

  const purchaseRandom = () => {
    if (tab === "stat") return;
    executeRollRandomSkill({
      player: player.id,
      category: tab,
    });
  };

  const purchaseStat = () => {
    executeRollRandomStat({
      player: player.id,
    });
  };

  const skillsByCategory = skills.reduce<
    Record<SkillCategory, Array<typeof skill.$inferSelect>>
  >(
    (prev, current) => ({
      ...prev,
      [current.category]: [...prev[current.category], current],
    }),
    {
      general: [],
      agility: [],
      mutation: [],
      passing: [],
      strength: [],
      trait: [],
      devious: [],
    },
  );

  const blockedSkills = getBlockedSkills(
    player.skills.map((s) => s.name),
    skillRelations,
  );

  const hasPending = !!(player.pendingRandomSkill || player.pendingRandomStat);

  const canTakeRandom =
    player.starPlayerPoints >=
    sppCostTable.random_primary[player.totalImprovements];
  const canTakePrimary =
    player.starPlayerPoints >=
    sppCostTable.chosen_primary[player.totalImprovements];
  const canTakeSecondary =
    player.starPlayerPoints >=
    sppCostTable.chosen_secondary[player.totalImprovements];
  const canTakeCharacteristic =
    player.starPlayerPoints >=
    sppCostTable.characteristic[player.totalImprovements];

  return (
    <>
      {player.pendingRandomSkill && (
        <div className={styles.pendingSection}>
          <p>Choose one of the following random skills:</p>
          <div className={styles.buttonRow}>
            <Button
              type="button"
              variant="primary"
              onClick={() =>
                executeConfirmRandomSkill({
                  player: player.id,
                  choice: player.pendingRandomSkill?.skillName1 ?? "",
                })
              }
            >
              {player.pendingRandomSkill.skillName1}
            </Button>
            <Button
              type="button"
              variant="primary"
              onClick={() =>
                executeConfirmRandomSkill({
                  player: player.id,
                  choice: player.pendingRandomSkill?.skillName2 ?? "",
                })
              }
            >
              {player.pendingRandomSkill.skillName2}
            </Button>
          </div>
        </div>
      )}
      {player.pendingRandomStat && (
        <div className={styles.pendingSection}>
          <p>
            You rolled a {player.pendingRandomStat.roll} for a stat increase.
            Choose one of the following:
          </p>
          <div className={styles.buttonWrap}>
            {characteristicsByRoll[player.pendingRandomStat.roll - 1].map(
              (stat) => (
                <Button
                  key={stat}
                  type="button"
                  variant="primary"
                  onClick={() =>
                    executeConfirmRandomStat({
                      player: player.id,
                      choice: stat,
                    })
                  }
                >
                  {stat.toUpperCase()}
                </Button>
              ),
            )}
          </div>
          <Divider>OR</Divider>
          <p>Choose a new skill</p>
          <div className={styles.buttonRow}>
            <Select
              value={fallbackSkill ?? ""}
              onChange={(e) => setFallbackSkill(e.target.value)}
            >
              <option value="" disabled>
                Select a skill
              </option>
              {player.position.primary.map((category) => (
                <optgroup key={category} label={upperFirst(category)}>
                  {skills
                    .filter((s) => s.category === category)
                    .map((s) => (
                      <option key={s.name} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                </optgroup>
              ))}
              {player.position.secondary.map((category) => (
                <optgroup key={category} label={upperFirst(category)}>
                  {skills
                    .filter((s) => s.category === category)
                    .map((s) => (
                      <option key={s.name} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                </optgroup>
              ))}
            </Select>
            <Button
              type="button"
              variant="primary"
              disabled={!fallbackSkill}
              onClick={() => {
                if (fallbackSkill) {
                  executeConfirmRandomStat({
                    player: player.id,
                    choice: "fallback_skill",
                    fallbackSkill: fallbackSkill,
                  });
                }
              }}
            >
              Confirm
            </Button>
          </div>
        </div>
      )}
      {!player.pendingRandomStat && !player.pendingRandomSkill && (
        <>
          <div role="tablist" className={styles.tablist}>
            {player.position.primary.length > 0 && (
              <TabGroup
                label="Primary"
                cost={sppCostTable.chosen_primary[player.totalImprovements]}
              >
                {player.position.primary.map((category) => (
                  <button
                    type="button"
                    role="tab"
                    key={category}
                    aria-selected={tab === category}
                    disabled={!canTakeRandom}
                    className={styles.tab}
                    onClick={() => setTab(category)}
                  >
                    {upperFirst(category)}
                  </button>
                ))}
              </TabGroup>
            )}
            {player.position.secondary.length > 0 && (
              <TabGroup
                label="Secondary"
                cost={sppCostTable.chosen_secondary[player.totalImprovements]}
              >
                {player.position.secondary.map((category) => (
                  <button
                    type="button"
                    role="tab"
                    key={category}
                    aria-selected={tab === category}
                    disabled={!canTakeSecondary}
                    className={styles.tab}
                    onClick={() => setTab(category)}
                  >
                    {upperFirst(category)}
                  </button>
                ))}
              </TabGroup>
            )}
            <TabGroup
              label="Characteristic"
              cost={sppCostTable.characteristic[player.totalImprovements]}
            >
              <button
                type="button"
                role="tab"
                aria-selected={tab === "stat"}
                disabled={!canTakeCharacteristic}
                className={styles.tab}
                onClick={() => setTab("stat")}
              >
                Stat
              </button>
            </TabGroup>
          </div>
          <Divider flush />
          {tab === "stat" ? (
            <div className={styles.panel}>
              <div
                className={styles.gantt}
                role="group"
                aria-label="Stat increase by roll"
              >
                {rolls.map((roll) => (
                  <span
                    key={roll}
                    className={styles.ganttRoll}
                    style={{ gridColumn: roll + 1 }}
                  >
                    {roll}
                  </span>
                ))}
                {statSpans.map(({ stat, spans }, row) => (
                  <Fragment key={stat}>
                    <span
                      className={styles.ganttStat}
                      style={{ gridRow: row + 2 }}
                    >
                      {stat.toUpperCase()}
                    </span>
                    {spans.map(({ from, to }) => (
                      <div
                        key={from}
                        className={styles.ganttBar}
                        style={{
                          gridRow: row + 2,
                          gridColumn: `${from + 1} / ${to + 2}`,
                        }}
                        aria-label={`${stat.toUpperCase()} on a roll of ${
                          from === to ? from : `${from} to ${to}`
                        }`}
                      />
                    ))}
                  </Fragment>
                ))}
              </div>
              <Button
                type="button"
                variant="primary"
                wide
                onClick={purchaseStat}
                disabled={hasPending || !canTakeCharacteristic}
              >
                Roll for Stat Increase
              </Button>
            </div>
          ) : (
            <div className={styles.skillsGrid}>
              {skillsByCategory[tab].map((s) => (
                <Button
                  key={s.name}
                  type="button"
                  outline={player.skills.some((ps) => ps.name === s.name)}
                  disabled={
                    hasPending ||
                    blockedSkills.has(s.name) ||
                    (player.position.primary.includes(tab) &&
                      !canTakePrimary) ||
                    (player.position.secondary.includes(tab) &&
                      !canTakeSecondary)
                  }
                  onClick={purchaseSkill(s.name)}
                >
                  {s.name}
                </Button>
              ))}
              {player.position.primary.includes(tab) && (
                <Button
                  type="button"
                  variant="primary"
                  className={styles.random}
                  onClick={purchaseRandom}
                  disabled={hasPending || !canTakeRandom}
                >
                  {`Random - ${
                    sppCostTable.random_primary[player.totalImprovements]
                  } SPP`}
                </Button>
              )}
            </div>
          )}
        </>
      )}
    </>
  );
}
