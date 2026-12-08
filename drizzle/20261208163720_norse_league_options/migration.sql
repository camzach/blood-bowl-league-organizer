-- Norse choose between Old World Classic and Chaos Clash (BB2025). Choosing
-- Chaos Clash also grants Favoured of Khorne; that is applied in code
-- (getTeamSpecialRules), not here.
--
-- Existing Norse teams that picked a removed option are moved to its closest
-- replacement: Favoured of Khorne -> Chaos Clash (which now includes it) and
-- Badlands Brawl -> Old World Classic.

UPDATE "team"
SET "chosen_special_rule_name" = CASE "chosen_special_rule_name"
  WHEN 'Favoured of Khorne' THEN 'Chaos Clash'
  WHEN 'Badlands Brawl' THEN 'Old World Classic'
END
WHERE "roster_name" = 'Norse'
  AND "chosen_special_rule_name" IN ('Favoured of Khorne', 'Badlands Brawl');--> statement-breakpoint

DELETE FROM "optional_special_rule_to_roster"
WHERE "roster_name" = 'Norse'
  AND "special_rule_name" IN ('Badlands Brawl', 'Favoured of Khorne');--> statement-breakpoint

INSERT INTO "optional_special_rule_to_roster" ("special_rule_name", "roster_name")
VALUES ('Old World Classic', 'Norse')
ON CONFLICT DO NOTHING;
