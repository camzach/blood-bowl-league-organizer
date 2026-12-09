import { useState } from "react";
import classNames from "classnames";
import type {
  skill,
  SkillCategory,
  pendingRandomSkill,
  pendingRandomStat,
  skillRelation,
} from "~/db/schema";
import { useFetcher } from "react-router";
import { getBlockedSkills } from "~/app/utils/get-blocked-skills";
import { useFetcherErrorNotification } from "~/app/hooks/use-fetcher-error-notification";
import { characteristicsByRoll, sppCostTable } from "~/app/utils/advancement";
import { Button } from "~/app/components/button";

function upperFirst(str: string) {
  return (str.charAt(0)?.toUpperCase() ?? "") + str.slice(1);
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
};
export function Popup({ player, skills, skillRelations, teamId }: Props) {
  const fetcher = useFetcher();
  const [fallbackSkill, setFallbackSkill] = useState<string | null>(null);
  const [tab, setTab] = useState<SkillCategory | "stat">(
    player.position.primary[0] ?? player.position.secondary[0],
  );

  useFetcherErrorNotification(fetcher);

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
        <div className="flex flex-col gap-2">
          <p>Choose one of the following random skills:</p>
          <div className="flex gap-2">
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
        <div className="flex flex-col gap-2">
          <p>
            You rolled a {player.pendingRandomStat.roll} for a stat increase.
            Choose one of the following:
          </p>
          <div className="flex flex-wrap gap-2">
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
          <div className="divider">OR</div>
          <p>Choose a new skill</p>
          <div className="flex gap-2">
            <select
              className="select select-bordered w-full max-w-xs"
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
            </select>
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
          <div role="tablist" className="tabs tabs-box">
            {player.position.primary.map((category) => (
              <a
                role="tab"
                key={category}
                aria-disabled={!canTakeRandom}
                className={classNames(
                  "tab px-1",
                  tab === category && "tab-active",
                  !canTakeRandom && "tab-disabled",
                )}
                onClick={() => canTakeRandom && setTab(category)}
              >
                {upperFirst(category)}
              </a>
            ))}
            {player.position.primary.length > 0 && (
              <div className="divider divider-horizontal mx-0 px-0" />
            )}
            {player.position.secondary.map((category) => (
              <a
                role="tab"
                key={category}
                aria-disabled={!canTakeSecondary}
                className={classNames(
                  "tab px-1",
                  tab === category && "tab-active",
                  !canTakeSecondary && "tab-disabled",
                )}
                onClick={() => canTakeSecondary && setTab(category)}
              >
                {upperFirst(category)}
              </a>
            ))}
            {player.position.secondary.length > 0 && (
              <div className="divider divider-horizontal mx-0 px-0" />
            )}
            <a
              role="tab"
              aria-disabled={!canTakeCharacteristic}
              className={classNames(
                "tab px-1",
                tab === "stat" && "tab-active",
                !canTakeCharacteristic && "tab-disabled",
              )}
              onClick={() => canTakeCharacteristic && setTab("stat")}
            >
              Stat
            </a>
          </div>
          <div className="divider my-0 py-0" />
          {tab !== "stat" && (
            <div className="form-control gap-2">
              <div className="grid grid-cols-4 gap-2">
                {skillsByCategory[tab].map((s) => (
                  <Button
                    type="button"
                    className="leading-4"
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
              </div>
              {player.position.primary.includes(tab) && (
                <Button
                  type="button"
                  variant="secondary"
                  wide
                  className="mx-auto"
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
          {tab === "stat" && (
            <div className="form-control gap-2">
              <Button
                type="button"
                variant="secondary"
                onClick={purchaseStat}
                disabled={hasPending || !canTakeCharacteristic}
              >
                Roll for Stat Increase
              </Button>
            </div>
          )}
        </>
      )}
    </>
  );
}
