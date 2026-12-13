# What a good build needs at each act and map tier

Patch 1.0.0. Researched 2026-12-13. Class-neutral: it describes what the game asks of any character at each stage. Sources are ranked as in the repo's CLAUDE.md; Maxroll is a guide, so its advice is a lead that the game data either supports or doesn't.

## The four things that change from act to act

1. **Monster Life grows much faster than anything else.** Your damage has to multiply to keep the same kill time.
2. **Monster damage grows steadily**, and the resistance penalty adds to it.
3. **Monster Accuracy grows**, so a fixed Evasion Rating evades less every act.
4. **Monster Evasion grows**, so a fixed Accuracy Rating hits less often.

### Monster stats by level (PoE2DB)

Base values for a normal monster of that level, from PoE2DB's Monster page (cached in `../cache/poe2db/monster-stats-by-level.md`). Magic and Rare monsters and bosses sit above these, so read the columns as ratios between stages, not as hit sizes.

| Stage | Area level | Monster Life | Life vs previous stage | Monster damage | Monster Accuracy | Monster Evasion |
| --- | --- | --- | --- | --- | --- | --- |
| Act 1 end | 15 | 134 | | 28.23 | 103 | 120 |
| Act 2 end | 32 | 683 | 5.1x | 65.31 | 267 | 266 |
| Act 3 end | 44 | 1705 | 2.5x | 104.57 | 468 | 391 |
| Act 4 end | 53 | 3102 | 1.8x | 143.64 | 688 | 499 |
| Act 5 end | 60 | 4834 | 1.6x | 181.12 | 914 | 591 |
| Act 6 end | 64 | 6203 | 1.3x | 205.79 | 1071 | 648 |
| Map tier 1 | 65 | 6555 | 1.1x | 212.36 | 1114 | 663 |
| Map tier 5 | 69 | 8918 | 1.4x | 240.4 | 1300 | 723 |
| Map tier 10 | 74 | 14887 | 1.7x | 279.68 | 1572 | 803 |
| Map tier 15 | 79 | 24852 | 1.7x | 324.19 | 1893 | 887 |
| Map tier 16 | 80 | 31065 | 1.25x | 333.78 | 1964 | 905 |

What the table says:

- **Damage.** Between the end of Act 1 and the end of Act 3, monster Life rises about 13 times. Acts 2 and 3 are where a character falls behind if the weapon and main skill don't keep moving. From map tier 1 to tier 16 it rises 4.7 times again, while monster damage rises only 1.6 times: the endgame tests damage more than the late campaign does.
- **Defence.** Monster damage at the end of Act 6 is 7.3 times the Act 1 value and 3.2 times the Act 2 value. Life from levels doesn't keep up (about 12 Life per level in the engine), so a good build adds layers each act instead of only Life: capped resistances, then avoidance or mitigation, then recovery.

### Hitting and being hit (PoE2 Wiki formula, PoE2DB numbers)

Chance to hit = 125 × Accuracy ÷ (Accuracy + 0.3 × Evasion), between 5% and 100% (https://www.poe2wiki.net/wiki/Accuracy).

- **To never miss**, your Accuracy must be at least 1.2 times the monster's Evasion (derived: set the formula to 100%). That is 320 at the end of Act 2, 470 at Act 3, 599 at Act 4, 710 at Act 5, 778 at Act 6, 868 at tier 5, 964 at tier 10 and 1086 at tier 16. Higher-level Rares and bosses need more.
- **Evasion Rating needed** for a 25% or 50% chance to evade a normal monster of that level (derived from the same formula):

  | Area level | 21 | 32 | 44 | 53 | 60 | 64 | 69 | 74 | 79 | 80 |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | 25% evade | 332 | 594 | 1041 | 1529 | 2032 | 2381 | 2889 | 3494 | 4207 | 4365 |
  | 50% evade | 745 | 1335 | 2340 | 3440 | 4570 | 5355 | 6500 | 7860 | 9465 | 9820 |

  Evasion has to grow about 7 times from the end of Act 2 to tier 16 to hold the same chance. An Evasion build that doesn't replace its armour pieces every act loses its defence without any stat going down.

### Resistances (PoE2DB penalty, Maxroll advice)

- Penalty by area level: 16: -10, 33: -20, 45: -30, 54: -40, 60: -50, 65: -60 (PoE2DB, Waystones page). Cap is 75%.
- 75% instead of 50% halves elemental damage taken (derived: 25 taken instead of 50 per 100).
- Maxroll (1.0 guides): aim for at least 40% in each element during the campaign, with the cap as the goal. Act 1's last boss, Count Ogham, deals Cold: many players struggle below 30 to 40% Cold Resistance. Act 2 is mostly Fire and Lightning (Fire for Rudja in the Mawdun Mines). Act 3 is Fire and Lightning again. From Act 4, cap all three.

## What good looks like, stage by stage

"Good" here means the build keeps its kill time and its survival margin from the stage before. Gear breakpoints are Maxroll's "Leveling Gear Quick Reference" for 1.0.

| Stage | Damage | Defence | Gear breakpoints | Permanent rewards to collect |
| --- | --- | --- | --- | --- |
| Act 1 (levels 1 to 15) | New weapon base at level 5; a weapon swap is worth 30 to 40% there. One main skill with two supports. | 30 to 40% Cold Resistance for Count Ogham. | 10% Movement Speed boots from level 1. Flasks at 4 and 10. Ruby Ring 8, Sapphire Ring 12. | +10% Cold Resistance (Beira), +2 passives (Crowbell), +30 Spirit (Freythorn), +2 passives (Una's Lute), +20 Life (Candlemass) |
| Act 2 (16 to 32) | Monster Life rises 5 times. Replace the weapon at least twice. First ascendancy from the Trial of the Sekhemas. | Fire and Lightning Resistance first; Cold above 0%. Penalty -10. | 15% boots and Topaz Ring at 16. Flasks 16, 23, 30. +1 Charm slot belt 23. Flask charge modifier 26. Spirit amulet 30. | +2 passives (Kabala), +10% Lightning Resistance (Sisters of Garukhan), Relic Altar choice, Final Letter |
| Act 3 (33 to 44) | Monster Life rises 2.5 times. Second ascendancy from the Trial of Chaos (points 3 and 4). Skill gems to the level 11 Uncut tier. | Fire and Lightning high; 40% in each as the floor. Penalty -20. Evasion needs about 1000 for a 25% evade chance. | 20% boots at 33. Prismatic Ring (all resistances) at 35. Flask 40. | +10% Fire Resistance (Blackjaw), +30 Spirit (Ignagduk), +2 passives (Sacrificial Heart), Venom Crypts choice (permanent) |
| Act 4 (45 to 53) | Monster Life rises 1.8 times. | Cap all three. Penalty -30. A second defence layer working, not only Life. | 25% boots at 46. Flask 50. | Defence choice from Kaimana (30% Armour, Evasion and Energy Shield, or Deflection Rating equal to 12% of Evasion, among others), flask recovery choice, +5 attribute or +5% resistance tests, Weapon Set passive points |
| Act 5 (54 to 60) | Monster Life rises 1.6 times. | Keep the cap through penalty -40 then -50. | Flask 60. | Not documented yet in the guides read |
| Act 6 (61 to 64) | Monster Life rises 1.3 times. | Cap at penalty -50, ready for -60 in maps. | Fine Belt 62. | Not documented yet |
| Maps tier 1 to 5 (65 to 69) | Life 1.4 times across the band. | 75% in all three at penalty -60. Chaos Resistance positive. | | |
| Maps tier 6 to 10 (70 to 74) | Life 1.7 times. Weapon replaced for maps. | Extra waystone modifiers from level 70. | | |
| Maps tier 11 to 15 (75 to 79) | Life 1.7 times. | More modifiers from level 75. Resistances over the cap, since Exposure applies -30% (GGG 1.0.0 notes). | | |
| Maps tier 16 (80) | Life 1.25 times in one tier. | | | |

Maxroll's other campaign points, each consistent with the tables above:

- For attacks, the weapon comes first: attack skill damage is based almost entirely on weapon damage, then flat added damage on rings, amulet and gloves, then increased and more damage from passives and supports, then attack speed.
- The three usual causes of death in the campaign are engaging badly, poor flasks, and low Life and resistances. Flask tiers come at levels 4, 10, 16, 23, 30, 40, 50 and 60.
- Movement Speed boots at every tier (10% at 1, 15% at 16, 20% at 33, 25% at 46).
- Magic items with the right modifiers beat Rare or Unique items with the wrong ones.
- Maxroll's Survival Guide counts 24 quest passive points and 100 Spirit across the campaign's permanent rewards. Acts 1 to 3 give 4 passive points each in the two guides read; the split for Acts 4 to 6 was not found.

## Open questions

- Permanent rewards and boss damage types in Acts 5 and 6. Maxroll's guide says these acts are not documented yet.
- When ascendancy points 5 to 8 become available in 1.0.
- Life or effective-health thresholds per map tier. No source read gives one. The monster damage column gives the ratio to hold, not a threshold.

## Sources

- PoE2DB Monster (stats by level): https://poe2db.tw/us/Monster
- PoE2DB Waystones (penalty, tiers): https://poe2db.tw/us/Waystones
- PoE2 Wiki, Accuracy and Evasion (hit formula): https://www.poe2wiki.net/wiki/Accuracy, https://www.poe2wiki.net/wiki/Evasion
- Maxroll, The Comprehensive League Start Leveling Guide (1.0): https://maxroll.gg/poe2/getting-started/comprehensive-league-start-leveling-guide
- Maxroll, Survival Guide and Defence Guide (1.0): https://maxroll.gg/poe2/resources/path-of-exile-2-survival-guide, https://maxroll.gg/poe2/getting-started/defence-guide
- Grindout leveling guide (older patch, used only to cross-check the Act 2 and Act 3 passive rewards): https://grindout.com/poe-2/guides/leveling
- GGG 1.0.0 patch notes: https://pathofexile2.com/community/post/683
