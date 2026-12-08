import { describe, expect, it } from "vitest";
import {
  groupStars,
  isStarDisabled,
  toggleStar,
} from "~/app/routes/game/inducements/star-selection";
import type { SelectableStar } from "~/app/routes/game/inducements/star-selection";

const star = (name: string, partnerName: string | null = null) => ({
  name,
  hiringFee: 100000,
  partnerName,
});

const akhorne = star("Akhorne");
const anqi = star("Anqi");
const dribl = star("Dribl", "Drull");
const drull = star("Drull", "Dribl");
const grak = star("Grak", "Crumbleberry");
const crumbleberry = star("Crumbleberry", "Grak");

const all = [akhorne, anqi, crumbleberry, dribl, drull, grak];

describe("toggleStar", () => {
  it("chooses a star with no partner on their own", () => {
    expect(toggleStar([], akhorne, true)).toEqual(["Akhorne"]);
  });

  it("chooses both members of a pair", () => {
    expect(toggleStar([], dribl, true).sort()).toEqual(["Dribl", "Drull"]);
  });

  it("drops both members of a pair from either side", () => {
    expect(toggleStar(["Dribl", "Drull"], dribl, false)).toEqual([]);
    expect(toggleStar(["Dribl", "Drull"], drull, false)).toEqual([]);
  });

  it("leaves other choices alone", () => {
    expect(toggleStar(["Akhorne"], akhorne, false)).toEqual([]);
    expect(toggleStar(["Akhorne", "Anqi"], anqi, false)).toEqual(["Akhorne"]);
  });

  it("does not duplicate a partner that is already chosen", () => {
    expect(toggleStar(["Drull"], dribl, true).sort()).toEqual([
      "Dribl",
      "Drull",
    ]);
  });
});

describe("isStarDisabled", () => {
  it("enables everyone when nothing is chosen", () => {
    for (const s of all) expect(isStarDisabled(s, [], all)).toBe(false);
  });

  it("leaves room for a single star after one single star", () => {
    expect(isStarDisabled(anqi, ["Akhorne"], all)).toBe(false);
  });

  it("disables pairs once any star is chosen, since a pair needs both slots", () => {
    expect(isStarDisabled(dribl, ["Akhorne"], all)).toBe(true);
    expect(isStarDisabled(drull, ["Akhorne"], all)).toBe(true);
    expect(isStarDisabled(grak, ["Akhorne"], all)).toBe(true);
  });

  it("disables everyone else once two single stars are chosen", () => {
    const chosen = ["Akhorne", "Anqi"];
    expect(isStarDisabled(dribl, chosen, all)).toBe(true);
    expect(isStarDisabled(grak, chosen, all)).toBe(true);
  });

  it("disables everyone else once a pair is chosen", () => {
    const chosen = ["Dribl", "Drull"];
    expect(isStarDisabled(akhorne, chosen, all)).toBe(true);
    expect(isStarDisabled(grak, chosen, all)).toBe(true);
  });

  it("keeps chosen stars enabled so they can be dropped", () => {
    expect(isStarDisabled(dribl, ["Dribl", "Drull"], all)).toBe(false);
    expect(isStarDisabled(drull, ["Dribl", "Drull"], all)).toBe(false);
    expect(isStarDisabled(akhorne, ["Akhorne", "Anqi"], all)).toBe(false);
  });

  it("disables a star whose partner is not available to the team", () => {
    const withoutDrull = all.filter((s) => s.name !== "Drull");
    expect(isStarDisabled(dribl, [], withoutDrull)).toBe(true);
  });
});

describe("groupStars", () => {
  it("keeps unpaired stars in order, each on their own", () => {
    expect(groupStars([akhorne, anqi])).toEqual([[akhorne], [anqi]]);
  });

  it("puts partners together where the first of them appears", () => {
    const groups = groupStars(all);
    expect(groups.map((g) => g.map((s) => s.name))).toEqual([
      ["Akhorne"],
      ["Anqi"],
      ["Crumbleberry", "Grak"],
      ["Dribl", "Drull"],
    ]);
  });

  it("lists every star exactly once", () => {
    const names = groupStars(all).flatMap((g) => g.map((s) => s.name));
    expect(names.sort()).toEqual(all.map((s) => s.name).sort());
  });

  it("treats a star as unpaired when their partner is not in the list", () => {
    const list: SelectableStar[] = [dribl, akhorne];
    expect(groupStars(list)).toEqual([[dribl], [akhorne]]);
  });
});
