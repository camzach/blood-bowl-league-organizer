import { describe, expect, it } from "vitest";
import { getTeamSpecialRules } from "~/app/routes/game/get-team-special-rules";

const team = (
  rosterName: string,
  chosenSpecialRuleName: string | null,
  fixed: string[] = [],
) => ({
  chosenSpecialRuleName,
  roster: {
    name: rosterName,
    specialRuleToRoster: fixed.map((specialRuleName) => ({ specialRuleName })),
  },
});

describe("getTeamSpecialRules", () => {
  it("returns the roster's special rules", () => {
    expect(
      getTeamSpecialRules(
        team("Orc", null, ["Badlands Brawl", "Apothecary Allowed"]),
      ),
    ).toEqual(["Badlands Brawl", "Apothecary Allowed"]);
  });

  it("adds the chosen optional rule", () => {
    expect(
      getTeamSpecialRules(
        team("Chaos Chosen", "Favoured of Nurgle", ["Chaos Clash"]),
      ),
    ).toEqual(["Chaos Clash", "Favoured of Nurgle"]);
  });

  it("gives Norse teams that choose Chaos Clash Favoured of Khorne too", () => {
    expect(
      getTeamSpecialRules(team("Norse", "Chaos Clash", ["Apothecary Allowed"])),
    ).toEqual(["Apothecary Allowed", "Chaos Clash", "Favoured of Khorne"]);
  });

  it("does not give Norse teams that choose Old World Classic Favoured of Khorne", () => {
    expect(
      getTeamSpecialRules(
        team("Norse", "Old World Classic", ["Apothecary Allowed"]),
      ),
    ).toEqual(["Apothecary Allowed", "Old World Classic"]);
  });

  it("does not make Chaos Clash imply Favoured of Khorne for other rosters", () => {
    expect(getTeamSpecialRules(team("Chaos Chosen", "Chaos Clash"))).toEqual([
      "Chaos Clash",
    ]);
  });
});
