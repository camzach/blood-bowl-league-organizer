export function getTeamSpecialRules(team: {
  chosenSpecialRuleName: string | null;
  roster: {
    name: string;
    specialRuleToRoster: Array<{ specialRuleName: string }>;
  };
}): string[] {
  const rules = team.roster.specialRuleToRoster.map((r) => r.specialRuleName);
  if (team.chosenSpecialRuleName) rules.push(team.chosenSpecialRuleName);
  // Norse teams that choose Chaos Clash also gain Favoured of Khorne.
  if (
    team.roster.name === "Norse" &&
    team.chosenSpecialRuleName === "Chaos Clash"
  )
    rules.push("Favoured of Khorne");
  return rules;
}
