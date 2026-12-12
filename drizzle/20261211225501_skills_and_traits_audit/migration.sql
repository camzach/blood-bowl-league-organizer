-- Audit Skills & Traits against BB2025 Core Rules & November 2026 Errata.

-- 1. Elite Skills (Block, Dodge, Guard, Mighty Blow are Elite)
UPDATE "skill"
SET "elite" = true
WHERE "name" IN ('Block', 'Dodge', 'Guard', 'Mighty Blow');--> statement-breakpoint

UPDATE "skill"
SET "elite" = false
WHERE "name" NOT IN ('Block', 'Dodge', 'Guard', 'Mighty Blow');--> statement-breakpoint

-- 2. Steady Footing (p. 136 - replaced per Nov 2026 Errata)
UPDATE "skill"
SET "rules" = E'Whenever this player would be Knocked Down or Fall over during their activation, roll a D6. On a 6, this player does not get Knocked Down or Fall Over. If this happens, they may continue their activation as normal and no Turnover will be caused.'
WHERE "name" = 'Steady Footing';--> statement-breakpoint

-- 3. Bullseye (p. 126 - updated per Nov 2026 Errata)
UPDATE "skill"
SET "rules" = E'Whenever this player performs a Throw Team-mate Action, they may re-roll up to one Scatter. In addition, if the result of the throw is a Superb Throw then the thrown player will Scatter (2) instead of (3).\nA player without the Throw Team-mate Trait or the Kick Team-mate Trait cannot have this Skill.'
WHERE "name" = 'Bullseye';--> statement-breakpoint

-- 4. Strong Arm (p. 136 - updated second paragraph per Nov 2026 Errata)
UPDATE "skill"
SET "rules" = E'When this player performs a Throw Team-mate Action, this player may apply a +1 modifier to the Passing Ability Test.\nA player without the Throw Team-mate Trait or the Kick Team-mate Trait cannot have this Skill.'
WHERE "name" = 'Strong Arm';--> statement-breakpoint

-- 5. Ball & Chain (restore complete text that was truncated)
UPDATE "skill"
SET "rules" = E'When this player is activated, the only action they can declare is a Ball & Chain Special Action; there is no limit to the number of players that can declare this Special Action each Turn.\nWhen a player performs a Ball & Chain Special Action, position the Throw-in Template over this player so it faces one of the two End Zones or either Sideline. Then roll a D6 and move this player into the square as indicated by the Throw-in Template.\nA player that moves in this manner does not have to make an Agility Test to Dodge away from another player\'s Tackle Zone; they will automatically pass. Opposition players cannot use the Shadowing or Tentacles Skills against a player performing a Ball & Chain Action. A player performing a Ball & Chain Action cannot be prevented from moving by the Chomped condition.\nIf this move takes this player off the pitch, they will risk Injury by the Crowd.\nIf this move takes this player into a square containing a Standing player (from either team) they will automatically perform a Block Action against that player; this Block Action will ignore the Foul Appearance Skill. If this player is a team-mate, then this player\'s Coach will choose which result to apply after the Block Dice have been rolled.\nIf this move takes this player into a square containing a Prone or Stunned player, that player is Pushed Back and an Armour Roll is made against them.\nIf this move takes this player into a square containing the ball, it will immediately Bounce. This will not cause a Turnover.\nA player performing a Ball & Chain Special Action can move a number of squares up to their MA. They may Rush as normal, though if they roll a 1, they will move into the square as normal first, including performing any Block Actions, Pushing Back any players or causing the ball to Bounce, before Falling Over in the square they have moved into.\nIf this player is Knocked Down, Falls Over or Placed Prone for any reason, immediately make an Injury Roll for them treating any result of Stunned as Knocked-out instead.\nA player with this Trait cannot have any of the following Skills: Diving Tackle, Eye Gouge, Frenzy, Grab, Hit & Run, Leap, Multiple Block, On the Ball, Shadowing, Steady Footing.'
WHERE "name" = 'Ball & Chain';--> statement-breakpoint

-- 6. Bloodlust (remove misplaced leading Ball & Chain paragraphs)
UPDATE "skill"
SET "rules" = E'Whenever this player is activated, after declaring their action, they must roll a D6, adding 1 to the roll if they declared a Block Action or a Blitz Action. If they roll equal to or higher than the number shown in brackets, they may activate as normal.\nIf the player rolls lower than the number shown in brackets, or rolls a natural 1, they may continue their activation as normal though they may change their declared action to a Move Action if they wish. If the player declared an Action that can only be performed once per Turn (such as a Blitz Action), this will still count as the one Blitz action for the Turn. At the end of their activation, this player may bite an adjacent Thrall Lineman team-mate regardless of the status of the Thrall Lineman.\nIf they do, immediately make an Injury Roll for the Thrall Lineman, treating any Casualty result as Badly Hurt; this will not cause a Turnover unless the Thrall Lineman was holding the ball. If this player does not bite a Thrall Lineman for any reason, then a Turnover is caused, this player becomes Distracted, and will immediately drop the ball if they were holding it. If this player was in the opposing End Zone, no Touchdown is scored. If a player who failed this roll wants to perform a Pass Action, Hand-off Action, or score, then they must bite a Thrall Lineman before they perform the Action or score.'
WHERE "name" IN ('Bloodlust (2+)', 'Bloodlust (3+)');--> statement-breakpoint

-- 7. Bullseye and Strong Arm can also be taken by Kick Team-mate players (p.126, p.136).
INSERT INTO "skill_relation" ("skill_name_a", "skill_name_b", "type")
VALUES ('Bullseye', 'Kick Team-mate', 'requires'),
       ('Strong Arm', 'Kick Team-mate', 'requires')
ON CONFLICT DO NOTHING;--> statement-breakpoint

-- November 2026 FAQ/Errata corrections to the seeded rules data.

-- p.142 Prayers to Nuffle: cost becomes 25,000.
UPDATE "inducement"
SET "price" = 25000
WHERE "name" = 'Prayer to Nuffle';--> statement-breakpoint

-- p.162 Bretonnian Knight Catcher: add Hit and Run, cost becomes 90,000.
UPDATE "position"
SET "cost" = 90000
WHERE "id" = 'UvDA7kethNfv2mp';--> statement-breakpoint
INSERT INTO "skill_to_position" ("skill_name", "position_id")
VALUES ('Hit and Run', 'UvDA7kethNfv2mp')
ON CONFLICT DO NOTHING;--> statement-breakpoint

-- p.162 Bretonnian Grail Knight: ST becomes 4, cost becomes 100,000.
UPDATE "position"
SET "st" = 4,
    "cost" = 100000
WHERE "id" = 'H8ykeEdo7FDadz1';--> statement-breakpoint

-- p.167 Dwarf Deathroller: cost becomes 120,000.
UPDATE "position"
SET "cost" = 120000
WHERE "id" = 'x27cOTFguWPd83M';--> statement-breakpoint

-- p.181 Orc Big Un Blocker: General moves from Primary to Secondary.
UPDATE "position"
SET "primary" = "primary" & ~1,
    "secondary" = "secondary" | 1
WHERE "id" = 'inf9pdtcHPQhsPS';
