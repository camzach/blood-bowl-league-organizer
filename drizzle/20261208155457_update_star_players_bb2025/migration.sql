-- Correct star player data to match the BB2025 rules (bloodbowlbase.ru).
--
-- Covers hiring fees, characteristics, skills, special ability text, league
-- eligibility and pair links. Pairs (Dribl & Drull, Swift Twins) split the pair
-- price evenly between the two players, so hiring both costs the listed total.
-- Also fixes a stray leading "E" in the Mighty Blow skill text.

-- ===== Fees, characteristics and special abilities =====

-- Akhorne The Squirrel
UPDATE "star_player"
SET "special_ability" = 'Blind Rage: Akhorne may choose to re-roll the D6 when rolling for the Dauntless Skill.'
WHERE "name" = 'Akhorne The Squirrel';--> statement-breakpoint

-- Barik Farblast
UPDATE "star_player"
SET "ag" = 4,
    "special_ability" = 'Blast It!: Whenever Barik makes a Hail Mary Pass, he may re-roll any Scatter results for determining where the ball lands, and any team-mate attempting to catch the ball applies a +1 modifier to the roll.'
WHERE "name" = 'Barik Farblast';--> statement-breakpoint

-- Bilerot Vomitflesh
UPDATE "star_player"
SET "special_ability" = 'Putrid Regurgitation: Once per half, Bilerot may use the Projectile Vomit Special Action. This may still be used even if Bilerot has already performed a Block Action this Turn.'
WHERE "name" = 'Bilerot Vomitflesh';--> statement-breakpoint

-- Boa Kon'ssstriktr
UPDATE "star_player"
SET "st" = 3,
    "special_ability" = 'Look Into My Eyes: Once per game, if Boa begins his activation Marking an opposition player in possession of the ball, he may roll a D6. On a 1, nothing happens. On a 2+, the opposition player loses possession of the ball, Boa immediately gains possession of the ball, and Boa''s activation immediately ends.'
WHERE "name" = 'Boa Kon''ssstriktr';--> statement-breakpoint

-- Bomber Dribblesnot
UPDATE "star_player"
SET "hiring_fee" = 80000,
    "special_ability" = 'Kaboom!: Once per game, if an opposition player catches a bomb thrown by Bomber, you can choose to have it explode rather than the opposition player immediately attempting to throw it again.'
WHERE "name" = 'Bomber Dribblesnot';--> statement-breakpoint

-- Captain Karina von Riesz
UPDATE "star_player"
SET "ma" = 7,
    "pa" = 3
WHERE "name" = 'Captain Karina von Riesz';--> statement-breakpoint

-- Cindy Piewhistle
UPDATE "star_player"
SET "special_ability" = 'All You Can Eat: Once per game, Cindy may perform two Throw Bomb Special Actions rather than one; though she must commit to doing so before making the first Action. If she does, immediately after performing the second Throw Bomb Special Action, roll a D6. On a 1-3, Cindy is immediately Sent-off.'
WHERE "name" = 'Cindy Piewhistle';--> statement-breakpoint

-- Count Luthor von Drakenborg
UPDATE "star_player"
SET "hiring_fee" = 300000,
    "special_ability" = 'Star of the Show: Once per game, when Count Luthor scores a Touchdown, his controlling coach gains one Team Re-roll until the end of the following Drive. If this Team Re-roll has not been used by the end of the next Drive, it is lost.'
WHERE "name" = 'Count Luthor von Drakenborg';--> statement-breakpoint

-- Deeproot Strongbranch
UPDATE "star_player"
SET "special_ability" = 'Reliable: If Deeproot makes a Fumbled Throw when performing a Throw Team-mate Action, the player that was being thrown will Bounce as normal but will automatically land safely.'
WHERE "name" = 'Deeproot Strongbranch';--> statement-breakpoint

-- Dribl
UPDATE "star_player"
SET "hiring_fee" = 115000,
    "special_ability" = 'A Sneaky Pair: Dribl & Drull must be hired as a pair. Additionally, whenever Dribl or Drull perform either a Foul Action or a Stab Special Action against an opposition player Marked by both Dribl & Drull, they may apply a +1 modifier to the roll.'
WHERE "name" = 'Dribl';--> statement-breakpoint

-- Drull
UPDATE "star_player"
SET "hiring_fee" = 115000,
    "special_ability" = 'A Sneaky Pair: Dribl & Drull must be hired as a pair. Additionally, whenever Dribl or Drull perform either a Foul Action or a Stab Special Action against an opposition player Marked by both Dribl & Drull, they may apply a +1 modifier to the roll.'
WHERE "name" = 'Drull';--> statement-breakpoint

-- Eldril Sidewinder
UPDATE "star_player"
SET "hiring_fee" = 220000,
    "pa" = 3,
    "special_ability" = 'Mesmerising Dance: Once per half, Eldril may re-roll the dice when performing a Hypnotic Gaze Special Action.'
WHERE "name" = 'Eldril Sidewinder';--> statement-breakpoint

-- Estelle la Veneaux
UPDATE "star_player"
SET "special_ability" = 'Baleful Hex: Once per game, at the beginning of Estelle''s activation, she may select an opposition player within 5 squares and roll a D6. On a 2+, the selected player becomes Distracted and cannot be activated during their team''s next Turn.'
WHERE "name" = 'Estelle la Veneaux';--> statement-breakpoint

-- Fungus the Loon
UPDATE "star_player"
SET "special_ability" = 'Whirling Dervish: Once per Activation, Fungus may re-roll the D6 when determining which direction he moves in.'
WHERE "name" = 'Fungus the Loon';--> statement-breakpoint

-- Glart Smashrip
UPDATE "star_player"
SET "hiring_fee" = 175000,
    "pa" = 6,
    "special_ability" = 'Frenzied Rush: Once per half, when Glart declares a Blitz Action he may gain the Frenzy Skill until the end of his activation. Glart may not use the Grab Skill during a Turn in which he uses this special rule.'
WHERE "name" = 'Glart Smashrip';--> statement-breakpoint

-- Gloriel Summerbloom
UPDATE "star_player"
SET "special_ability" = 'Shot to Nothing: Once per game, when Gloriel is activated she may use this special rule. If she does, Gloriel gains the Hail Mary Pass Skill until the end of her activation.'
WHERE "name" = 'Gloriel Summerbloom';--> statement-breakpoint

-- Glotl Stop
UPDATE "star_player"
SET "hiring_fee" = 260000,
    "pa" = 6,
    "special_ability" = 'Primal Savagery: Once per game, when Glotl fails an Animal Savagery roll, it may lash out at an opposition player rather than a team-mate.'
WHERE "name" = 'Glotl Stop';--> statement-breakpoint

-- Grak
UPDATE "star_player"
SET "special_ability" = 'I''ll Carry You: Grak & Crumbleberry must be hired as a pair. Additionally, once per half, if Grak begins his activation adjacent to Crumbleberry he may pick up Crumbleberry; temporarily remove Crumbleberry from the pitch. At the end of Grak''s activation, place Crumbleberry in an unoccupied square adjacent to Grak.'
WHERE "name" = 'Grak';--> statement-breakpoint

-- Crumbleberry
UPDATE "star_player"
SET "pa" = 5,
    "special_ability" = 'I''ll Carry You: Grak & Crumbleberry must be hired as a pair. Additionally, while Crumbleberry is being carried by Grak, Grak gains the Break Tackle and Dodge Skills.'
WHERE "name" = 'Crumbleberry';--> statement-breakpoint

-- Grashnak Blackhoof
UPDATE "star_player"
SET "pa" = 6,
    "special_ability" = 'Gored by the Bull: Once per game, when Grashnak performs a Block Action as part of a Blitz Action, he may roll one additional Block Dice against the opposition player regardless of their ST, to a maximum of three Block Dice. If Grashnak performs a second Block Action due to the Frenzy Skill, the second Block Action will also benefit from this rule.'
WHERE "name" = 'Grashnak Blackhoof';--> statement-breakpoint

-- Gretchen Wächter
UPDATE "star_player"
SET "ag" = 2,
    "pa" = NULL
WHERE "name" = 'Gretchen Wächter';--> statement-breakpoint

-- Griff Oberwald
UPDATE "star_player"
SET "hiring_fee" = 300000,
    "special_ability" = 'Consummate Professional: Once per game, Griff may apply a +1 modifier to an Agility Test he has made. This modifier may be applied after the roll has been made.'
WHERE "name" = 'Griff Oberwald';--> statement-breakpoint

-- Grim Ironjaw
UPDATE "star_player"
SET "hiring_fee" = 190000,
    "pa" = 6,
    "special_ability" = 'Slayer: Once per game, when an opposition Big Guy is Knocked Down as a result of a Block Action performed by Grim, you may apply an additional +1 modifier to either the Armour Roll or the Injury Roll. This modifier may be applied after the roll has been made.'
WHERE "name" = 'Grim Ironjaw';--> statement-breakpoint

-- Guffle Pusmaw
UPDATE "star_player"
SET "hiring_fee" = 150000,
    "special_ability" = 'Quick Bite: Once per game, if Guffle is Marking an opposition player who catches the ball, he may immediately make an Armour Roll against that player. If the target''s Armour is broken, Guffle immediately gains possession of the ball. No Turnover is caused as a result of using this special rule.'
WHERE "name" = 'Guffle Pusmaw';--> statement-breakpoint

-- Hakflem Skuttlespike
UPDATE "star_player"
SET "hiring_fee" = 200000,
    "ma" = 8,
    "special_ability" = 'Treacherous: Once per game, if Hakflem is adjacent to a team-mate who is in possession of the ball when he is activated, then Hakflem can choose to gain possession of the ball. If he does, then the team-mate will immediately be Knocked Down. This will not cause a Turnover even if the team-mate suffers a Casualty.'
WHERE "name" = 'Hakflem Skuttlespike';--> statement-breakpoint

-- Helmut Wulf
UPDATE "star_player"
SET "special_ability" = 'Old Pro: Once per game, Helmut may use his Pro Skill to re-roll a single dice rolled as part of an Armour Roll.'
WHERE "name" = 'Helmut Wulf';--> statement-breakpoint

-- H'thark the Unstoppable
UPDATE "star_player"
SET "special_ability" = 'Unstoppable Momentum: Whenever H''thark performs a Block Action as part of a Blitz Action, he may re-roll a single Block Dice.'
WHERE "name" = 'H''thark the Unstoppable';--> statement-breakpoint

-- Ivan 'the Animal' Deathshroud
UPDATE "star_player"
SET "special_ability" = 'Dwarven Scourge: Once per game, when an opposition player is Knocked Down as a result of a Block Action performed by Ivan, you may apply an additional +1 modifier to the Armour Roll or Injury roll. If this is against a Dwarf player this may instead be a +2 modifier.'
WHERE "name" = 'Ivan ''the Animal'' Deathshroud';--> statement-breakpoint

-- Ivar Eriksson
UPDATE "star_player"
SET "hiring_fee" = 215000,
    "special_ability" = 'Raiding Party: Once per Drive, when Ivar begins his activation he may select one Open team-mate within 5 squares. The selected player may immediately move 1 square, though they must end this move Marking an opposition player.'
WHERE "name" = 'Ivar Eriksson';--> statement-breakpoint

-- Jeremiah Kool
UPDATE "star_player"
SET "hiring_fee" = 300000,
    "special_ability" = 'The Flashing Blade: Once per game, at the start of his activation, Jeremiah may declare a Stab Special Action against an opposition player he is Marking. After performing the Stab Special Action, Jeremiah may then perform a Move Action before his activation ends.'
WHERE "name" = 'Jeremiah Kool';--> statement-breakpoint

-- Jordell Freshbreeze
UPDATE "star_player"
SET "hiring_fee" = 280000,
    "special_ability" = 'Swift as the Breeze: Once per game, Jordell can choose to pass a single Dodge, Leap or Rush Test on a 2+, regardless of any modifiers.'
WHERE "name" = 'Jordell Freshbreeze';--> statement-breakpoint

-- Kiroth Krakeneye
UPDATE "star_player"
SET "av" = 8,
    "special_ability" = 'Black Ink: Once per game, at the start of any of his activations, Kiroth can select an opposition player he is Marking. The selected player becomes Distracted until they are next activated.'
WHERE "name" = 'Kiroth Krakeneye';--> statement-breakpoint

-- Kreek Rustgouger
UPDATE "star_player"
SET "pa" = NULL
WHERE "name" = 'Kreek Rustgouger';--> statement-breakpoint

-- Maple Highgrove
UPDATE "star_player"
SET "special_ability" = 'Vicious Vines: Once per half, when Maple declares a Block Action he may do so against an opposition player who is 2 squares away following all the normal rules for performing a Block Action, though he may not follow-up.'
WHERE "name" = 'Maple Highgrove';--> statement-breakpoint

-- Max Spleenripper
UPDATE "star_player"
SET "special_ability" = 'Maximum Carnage: Once per game, after Max performs a Chainsaw Attack Special Action he may immediately perform another Chainsaw Attack Special Action that targets a different opposition player.'
WHERE "name" = 'Max Spleenripper';--> statement-breakpoint

-- Nobbla Blackwart
UPDATE "star_player"
SET "special_ability" = 'Kick ''em While They''re Down!: Once per game, Nobbla may use the Chainsaw Attack Special Action against a Prone or Stunned opposition player. This does not count as a Foul Action and so Nobbla cannot be Sent-off when using this special rule.'
WHERE "name" = 'Nobbla Blackwart';--> statement-breakpoint

-- Puggy Baconbreath
UPDATE "star_player"
SET "hiring_fee" = 130000,
    "pa" = 3,
    "av" = 8,
    "special_ability" = 'Halfling Luck: Once per game, Puggy may re-roll a single dice that was rolled either as a single dice roll, a multiple dice roll, or a dice pool, though this cannot be a dice that was rolled as part of an Armour Roll, Injury Roll or Casualty Roll.'
WHERE "name" = 'Puggy Baconbreath';--> statement-breakpoint

-- Rashnak Backstabber
UPDATE "star_player"
SET "special_ability" = 'Toxin Connoisseur: Once per game, when Rashnak successfully breaks an opposition player''s armour as a result of a Stab Special Action, you may apply an additional +1 modifier to the Injury Roll. This modifier may be applied after the roll has been made.'
WHERE "name" = 'Rashnak Backstabber';--> statement-breakpoint

-- Ripper Bolgrot
UPDATE "star_player"
SET "ma" = 5,
    "special_ability" = 'Thinking Man''s Troll: Once per half, Ripper may re-roll a single dice that was rolled either as a single dice roll, a multiple dice roll, or a dice pool, though this cannot be a dice that was rolled as part of an Armour Roll, Injury Roll or Casualty Roll.'
WHERE "name" = 'Ripper Bolgrot';--> statement-breakpoint

-- Rowana Forestfoot
UPDATE "star_player"
SET "special_ability" = 'Bounding Leap: Once per game, after declaring that she will Leap but before rolling any dice, Rowana may choose to use this special rule. If she does, Rowana suffers no negative modifiers for the Agility Test to Leap and may choose to re-roll the result.'
WHERE "name" = 'Rowana Forestfoot';--> statement-breakpoint

-- Roxanna Darknail
UPDATE "star_player"
SET "pa" = 3,
    "special_ability" = 'Slashing Nails: Once per half, when Roxanna declares a Blitz Action, she gains the Claws Skill until the end of her activation.'
WHERE "name" = 'Roxanna Darknail';--> statement-breakpoint

-- Rumbelow Sheepskin
UPDATE "star_player"
SET "pa" = 5,
    "special_ability" = 'Ram: Once per game, when an opposition player is Knocked Down as a result of a Block Action performed by Rumbelow, you may apply an additional +1 modifier to either the Armour Roll or the Injury Roll. This modifier may be applied after the roll has been made.'
WHERE "name" = 'Rumbelow Sheepskin';--> statement-breakpoint

-- Scrappa Sorehead
UPDATE "star_player"
SET "hiring_fee" = 120000,
    "pa" = 4,
    "special_ability" = 'Yoink!: Once per game, when Scrappa attempts to Intercept a Pass Action he may roll a D6. On a 2+, Scrappa doesn''t need to Intercept; instead, he will automatically Intercept the Pass Action and gains control of the ball.'
WHERE "name" = 'Scrappa Sorehead';--> statement-breakpoint

-- Scyla Anfingrimm
UPDATE "star_player"
SET "pa" = 6,
    "special_ability" = 'Fury of the Blood God: Once per game, if Scyla rolls a 1 for his Unchannelled Fury roll after declaring a Block Action then, instead of applying the usual effects of Unchannelled Fury, Scyla may perform two Block Actions instead. The first Block Action must be fully resolved, including the use of the Frenzy Skill, before the second one is performed.'
WHERE "name" = 'Scyla Anfingrimm';--> statement-breakpoint

-- Skrorg Snowpelt
UPDATE "star_player"
SET "hiring_fee" = 240000,
    "pa" = 6,
    "special_ability" = 'Pump Up the Crowd: Once per game, when Skrorg causes an opposition player to be removed as a Casualty as the result of a Block Action, Skrorg''s controlling coach gains one Team Re-roll until the end of the current Drive. If the Re-roll has not been used by the end of the Drive, it is lost.'
WHERE "name" = 'Skrorg Snowpelt';--> statement-breakpoint

-- Skrull Halfheight
UPDATE "star_player"
SET "pa" = 3,
    "special_ability" = 'Strong Passing Game: Once per game, when Skrull performs a Pass Action he may modify the result of the Passing Ability Test by the value of his ST characteristic, to a maximum of 6.'
WHERE "name" = 'Skrull Halfheight';--> statement-breakpoint

-- Swiftvine Glimmershard
UPDATE "star_player"
SET "special_ability" = 'Furious Outburst: Once per half, so long as she is Standing at the start of her activation, Swiftvine can place herself adjacent to a Standing opposition player within 3 squares of her and immediately make a Stab Special Action against them. She may then place herself in an unoccupied square within 3 squares of her new position. Her activation then immediately ends. This counts as the team''s Blitz Action for the turn.'
WHERE "name" = 'Swiftvine Glimmershard';--> statement-breakpoint

-- The Black Gobbo
UPDATE "star_player"
SET "hiring_fee" = 210000,
    "av" = 8,
    "special_ability" = 'Sneakiest of the Lot: If your team includes the Black Gobbo, then you may declare two Foul Actions per Turn rather than the usual one. However, one of these Foul Actions must be declared by the Black Gobbo himself.'
WHERE "name" = 'The Black Gobbo';--> statement-breakpoint

-- The Mighty Zug
UPDATE "star_player"
SET "ma" = 5,
    "special_ability" = 'Crushing Blow: Once per game, when an opposition player is Knocked Down as the result of a Block Action performed by Zug, you may apply an additional +1 modifier to the Armour Roll. This modifier may be applied after the Armour Roll has been made.'
WHERE "name" = 'The Mighty Zug';--> statement-breakpoint

-- Lucien Swift
UPDATE "star_player"
SET "hiring_fee" = 150000,
    "pa" = 3,
    "special_ability" = 'Working In Tandem: The Swift Twins must be hired as a pair. Additionally, if Lucien performs a Block Action against an opposition player who is also Marked by Valen, Lucien may re-roll a single Block Dice.'
WHERE "name" = 'Lucien Swift';--> statement-breakpoint

-- Valen Swift
UPDATE "star_player"
SET "hiring_fee" = 150000,
    "av" = 9,
    "special_ability" = 'Working In Tandem: The Swift Twins must be hired as a pair. Additionally, if Valen performs a Pass Action that targets a square containing Lucien, then Valen suffers no modifiers to the PA test for the range of the Pass Action.'
WHERE "name" = 'Valen Swift';--> statement-breakpoint

-- Thorsson Stoutmead
UPDATE "star_player"
SET "special_ability" = 'Beer Barrel Bash: Once per Drive, at the start of his activation, Thorsson may select an opposition player within three squares and roll a D6. On a 3+, the selected player is immediately Knocked Down. On a 2, nothing happens. On a 1, Thorsson Falls Over. After using this special rule, Thorsson''s activation immediately ends.'
WHERE "name" = 'Thorsson Stoutmead';--> statement-breakpoint

-- Varag Ghoul-Chewer
UPDATE "star_player"
SET "hiring_fee" = 260000,
    "special_ability" = 'Krump and Smash: Once per game, when an opposition player is Knocked Down as a result of a Block Action performed by Varag, he may re-roll the Armour Roll.'
WHERE "name" = 'Varag Ghoul-Chewer';--> statement-breakpoint

-- Wilhelm Chaney
UPDATE "star_player"
SET "special_ability" = 'Savage Mauling: Once per game, when Wilhelm makes an Injury Roll against an opposition player, he may choose to re-roll the result.'
WHERE "name" = 'Wilhelm Chaney';--> statement-breakpoint

-- Willow Rosebark
UPDATE "star_player"
SET "hiring_fee" = 160000,
    "ma" = 6,
    "pa" = 5,
    "special_ability" = 'Woodland Fury: Once per game, when Willow performs a Block Action that would result in her being Knocked Down, she can choose to re-roll a single Block Dice.'
WHERE "name" = 'Willow Rosebark';--> statement-breakpoint

-- Withergrasp Doubledrool
UPDATE "star_player"
SET "ag" = 3,
    "special_ability" = 'Watch Out!: The first time each Drive that Withergrasp is the target of a Block Action performed by an opposition player, he counts as having the Dodge Skill.'
WHERE "name" = 'Withergrasp Doubledrool';--> statement-breakpoint

-- Zolcath the Zoat
UPDATE "star_player"
SET "hiring_fee" = 220000,
    "special_ability" = '"Excuse me, are you a Zoat?": Once per game, when Zolcath is activated he may select an opposition player within 3 squares. The selected player immediately becomes Distracted.'
WHERE "name" = 'Zolcath the Zoat';--> statement-breakpoint

-- Zzharg Madeye
UPDATE "star_player"
SET "special_ability" = '"Blastin'' Solves Everything": Once per half, at the start of his activation, Zzharg may select a Standing opposition player within 3 squares and roll a D6. On a 3+, the selected player is hit. On a 2, the opposing coach selects a player (from either team, but not Zzharg) within 3 squares of the originally selected player to be hit instead. On a 1, Zzharg is hit instead. Make an Armour Roll for whichever player is hit. Zzharg''s activation then immediately ends.'
WHERE "name" = 'Zzharg Madeye';--> statement-breakpoint

-- ===== Skills =====

-- Bomber Dribblesnot
DELETE FROM "skill_to_star_player"
WHERE "star_player_name" = 'Bomber Dribblesnot'
  AND "skill_name" IN ('Sneaky Git');--> statement-breakpoint
INSERT INTO "skill_to_star_player" ("skill_name", "star_player_name") VALUES
  ('Secret Weapon', 'Bomber Dribblesnot')
ON CONFLICT DO NOTHING;--> statement-breakpoint

-- Crumbleberry
DELETE FROM "skill_to_star_player"
WHERE "star_player_name" = 'Crumbleberry'
  AND "skill_name" IN ('Bone Head', 'Kick Team-mate', 'Mighty Blow', 'Thick Skull');--> statement-breakpoint
INSERT INTO "skill_to_star_player" ("skill_name", "star_player_name") VALUES
  ('Dodge', 'Crumbleberry'),
  ('Lethal Flight', 'Crumbleberry'),
  ('Right Stuff', 'Crumbleberry'),
  ('Stunty', 'Crumbleberry'),
  ('Sure Hands', 'Crumbleberry')
ON CONFLICT DO NOTHING;--> statement-breakpoint

-- ===== League eligibility =====

-- Morg 'n' Thorg: plays for any team except Sylvanian Spotlight
DELETE FROM "sr_to_sp"
WHERE "star_player_name" = 'Morg ''n'' Thorg'
  AND "special_rule_name" = 'Sylvanian Spotlight';--> statement-breakpoint

-- ===== Pairs =====

-- Star players that must be hired together reference each other.
UPDATE "star_player" AS sp
SET "partner_name" = pairs."partner_name"
FROM (VALUES
  ('Dribl',        'Drull'),
  ('Drull',        'Dribl'),
  ('Grak',         'Crumbleberry'),
  ('Crumbleberry', 'Grak'),
  ('Lucien Swift', 'Valen Swift'),
  ('Valen Swift',  'Lucien Swift')
) AS pairs("name", "partner_name")
WHERE sp."name" = pairs."name";--> statement-breakpoint

-- ===== Skill text =====

-- Mighty Blow has a stray leading "E" (drop-cap artifact from the original import).
UPDATE "skill"
SET "rules" = substr("rules", 2)
WHERE "name" = 'Mighty Blow'
  AND "rules" LIKE 'EWhenever%';
