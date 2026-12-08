-- Night Goblin roster (BB2025).
--
-- position."primary"/"secondary" are skill-category bitmasks:
--   general=1 agility=2 mutation=4 passing=8 strength=16 trait=32 devious=64

-- New keyword.
INSERT INTO "keyword" ("name", "can_be_hated") VALUES
  ('Squig', true);--> statement-breakpoint

-- New skills.
INSERT INTO "skill" ("name", "category", "elite", "active", "rules") VALUES
  ('Squig Rage', 'trait', false, false, E'Whenever this player is activated, before declaring their action, they must roll a D6. On a 3+, the player may activate as normal.\nOn a 1-2, the player must declare a Block Action targeting an opposition player they are Marking if able (using the Jump Up Skill if applicable) – they may do this even if they have the Ball & Chain Trait and couldn''t normally do so. If the player cannot declare a Block Action against an opposition player, but are adjacent to at least one team-mate, then they may choose an adjacent team-mate to be immediately Knocked Down (this will not cause a Turnover unless the chosen team-mate was holding the ball); this player may then continue their activation as normal. If this player cannot declare a Block Action against an opposition player, is not adjacent to a team-mate, or chooses to not Knock Down a team-mate, then this player becomes Distracted.'),
  ('Squig Restraint', 'trait', false, false, 'Team-mates within 3 squares of a Standing player with this Trait do not roll for their Squig Rage Trait at the start of their activation and may activate as normal.');--> statement-breakpoint

-- Roster.
INSERT INTO "roster" ("name", "reroll_cost", "tier") VALUES
  ('Night Goblin', 70000, 3);--> statement-breakpoint

INSERT INTO "special_rule_to_roster" ("special_rule_name", "roster_name") VALUES
  ('Underworld Challenge',   'Night Goblin'),
  ('Bribery and Corruption', 'Night Goblin'),
  ('Apothecary Allowed',     'Night Goblin');--> statement-breakpoint

INSERT INTO "roster_slot" ("roster_name", "id", "max") VALUES
  ('Night Goblin', 'D4T8A1y8ZCjxdUw', 16),
  ('Night Goblin', 'LFU3B4tAD2UG6Ga', 2),
  ('Night Goblin', 'gOI9s4dWHiaRPNt', 2),
  ('Night Goblin', 'DJMLl9ybRTrX7mh', 2),
  ('Night Goblin', 'Wdm0t5cWEfM5NVv', 2),
  ('Night Goblin', 'ENrXtvtl2GohHEM', 1);--> statement-breakpoint

INSERT INTO "position" ("id", "name", "cost", "ma", "st", "ag", "pa", "av", "primary", "secondary", "roster_slot_id") VALUES
  ('8UXDs4R0O74kStM', 'Night Goblin Lineman', 45000, 6, 2, 3, 4,    8, 66, 25, 'D4T8A1y8ZCjxdUw'),
  ('1RhSAjyTCNenHkF', 'Squig Herder',         55000, 6, 2, 3, 5,    8, 66, 25, 'LFU3B4tAD2UG6Ga'),
  ('loiQLMyxwdufyS1', 'Squig Hopper',         80000, 7, 3, 3, 4,    8, 66, 25, 'gOI9s4dWHiaRPNt'),
  ('P5iyd8mVFxoIxZR', 'Squig Wrangler',       70000, 3, 7, 3, NULL, 8, 80,  3, 'DJMLl9ybRTrX7mh'),
  ('fWg2ypfrx9O43u3', 'Cave Squig',           85000, 6, 4, 3, NULL, 9,  0, 83, 'Wdm0t5cWEfM5NVv'),
  ('Gzl1xpZm8wwBGPX', 'Trained Troll',       115000, 4, 5, 5, 5,   10, 16, 11, 'ENrXtvtl2GohHEM');--> statement-breakpoint

INSERT INTO "skill_to_position" ("skill_name", "position_id") VALUES
  -- Night Goblin Lineman
  ('Dodge',               '8UXDs4R0O74kStM'),
  ('Right Stuff',         '8UXDs4R0O74kStM'),
  ('Shadowing',           '8UXDs4R0O74kStM'),
  ('Stunty',              '8UXDs4R0O74kStM'),
  ('Taunt',               '8UXDs4R0O74kStM'),
  -- Squig Herder
  ('Dodge',               '1RhSAjyTCNenHkF'),
  ('Disturbing Presence', '1RhSAjyTCNenHkF'),
  ('Fend',                '1RhSAjyTCNenHkF'),
  ('Squig Restraint',     '1RhSAjyTCNenHkF'),
  ('Stunty',              '1RhSAjyTCNenHkF'),
  -- Squig Hopper
  ('Dodge',               'loiQLMyxwdufyS1'),
  ('Jump Up',             'loiQLMyxwdufyS1'),
  ('Monstrous Mouth',     'loiQLMyxwdufyS1'),
  ('Pogo',                'loiQLMyxwdufyS1'),
  ('Squig Rage',          'loiQLMyxwdufyS1'),
  -- Squig Wrangler
  ('Ball & Chain',        'P5iyd8mVFxoIxZR'),
  ('No Ball',             'P5iyd8mVFxoIxZR'),
  ('Squig Rage',          'P5iyd8mVFxoIxZR'),
  ('Stunty',              'P5iyd8mVFxoIxZR'),
  -- Cave Squig
  ('Frenzy',              'fWg2ypfrx9O43u3'),
  ('Jump Up',             'fWg2ypfrx9O43u3'),
  ('Monstrous Mouth',     'fWg2ypfrx9O43u3'),
  ('No Ball',             'fWg2ypfrx9O43u3'),
  ('Pogo',                'fWg2ypfrx9O43u3'),
  ('Squig Rage',          'fWg2ypfrx9O43u3'),
  -- Trained Troll
  ('Always Hungry',       'Gzl1xpZm8wwBGPX'),
  ('Mighty Blow',         'Gzl1xpZm8wwBGPX'),
  ('Projectile Vomit',    'Gzl1xpZm8wwBGPX'),
  ('Really Stupid',       'Gzl1xpZm8wwBGPX'),
  ('Regeneration',        'Gzl1xpZm8wwBGPX'),
  ('Throw Team-mate',     'Gzl1xpZm8wwBGPX');--> statement-breakpoint

INSERT INTO "keyword_to_position" ("keyword_name", "position_id") VALUES
  ('Goblin',  '8UXDs4R0O74kStM'),
  ('Lineman', '8UXDs4R0O74kStM'),
  ('Goblin',  '1RhSAjyTCNenHkF'),
  ('Special', '1RhSAjyTCNenHkF'),
  ('Goblin',  'loiQLMyxwdufyS1'),
  ('Special', 'loiQLMyxwdufyS1'),
  ('Squig',   'loiQLMyxwdufyS1'),
  ('Goblin',  'P5iyd8mVFxoIxZR'),
  ('Special', 'P5iyd8mVFxoIxZR'),
  ('Squig',   'P5iyd8mVFxoIxZR'),
  ('Special', 'fWg2ypfrx9O43u3'),
  ('Squig',   'fWg2ypfrx9O43u3'),
  ('Big Guy', 'Gzl1xpZm8wwBGPX'),
  ('Troll',   'Gzl1xpZm8wwBGPX');
