export const MAX_STARS = 2;

export type SelectableStar = {
  name: string;
  hiringFee: number;
  partnerName: string | null;
};

/**
 * Star players with a partner must be hired together, and a pair counts as two
 * of the team's star player slots. The server enforces this too (see
 * calculate-inducement-costs.ts); this keeps the UI from offering invalid picks.
 */

/** Chooses or drops a star along with their partner, if they have one. */
export function toggleStar(
  chosen: string[],
  star: SelectableStar,
  checked: boolean,
): string[] {
  const names = new Set(chosen);
  const group = star.partnerName ? [star.name, star.partnerName] : [star.name];
  for (const name of group) {
    if (checked) names.add(name);
    else names.delete(name);
  }
  return Array.from(names);
}

/**
 * A star can't be chosen if there isn't room for them and their partner, or if
 * their partner isn't available to this team.
 */
export function isStarDisabled(
  star: SelectableStar,
  chosen: string[],
  available: SelectableStar[],
): boolean {
  if (chosen.includes(star.name)) return false;
  if (
    star.partnerName !== null &&
    !available.some((s) => s.name === star.partnerName)
  )
    return true;
  const slotsNeeded = star.partnerName === null ? 1 : 2;
  return chosen.length + slotsNeeded > MAX_STARS;
}

/**
 * Groups partners together, placing the pair where its first member appears.
 * Everyone else ends up in a group of one.
 */
export function groupStars(stars: SelectableStar[]): SelectableStar[][] {
  const placed = new Set<string>();
  const groups: SelectableStar[][] = [];
  for (const star of stars) {
    if (placed.has(star.name)) continue;
    const partner = star.partnerName
      ? stars.find((s) => s.name === star.partnerName)
      : undefined;
    const group = partner ? [star, partner] : [star];
    for (const member of group) placed.add(member.name);
    groups.push(group);
  }
  return groups;
}
