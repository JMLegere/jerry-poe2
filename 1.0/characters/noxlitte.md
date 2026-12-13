# noxlitte

- **Class:** Shadow, no ascendancy yet
- **Level:** 21 (imported 2026-12-13)
- **League:** Conquerors of Wraeclast
- **Patch:** 1.0.0
- **Plan it follows:** [noxious-edgelord](noxious-edgelord.md) (Assassin, poison daggers) and its [campaign route](noxious-edgelord-campaign.md).
- **Progression plan:** [noxlitte-progression.md](noxlitte-progression.md): build at each act and map tier.
- **Check against challenge requirements:** [noxlitte-challenge-check.md](noxlitte-challenge-check.md) (stats in [noxlitte.stats.json](noxlitte.stats.json)).
- **Build code:** [noxlitte.pob.txt](noxlitte.pob.txt), exported from the character's poe.ninja profile page. Load with `bin/pob2 load --file 1.0/characters/noxlitte.pob.txt`.

## How to re-import

The character is too low level for poe.ninja's public builds snapshot, so `bin/pob2 import <poe.ninja profile URL>` fails with "not indexed". The working route on 2026-12-13: sign in to poe.ninja with the Path of Exile account, open the PoE2 profile, press "Refresh character list" and "Refresh character", then save the code behind "Import code for Path of Building" to `noxlitte.pob.txt`.

## Snapshot (engine, 2026-12-13)

From `bin/pob2 diagnose` on the imported code. The engine applies the full end-of-campaign resistance penalty, so in-game resistances at level 21 read higher than these.

| Stat | Value |
| --- | --- |
| Life / Energy Shield / Mana | 361 / 149 / 243 |
| Evasion / Armour | 316 / 21 |
| Fire / Cold / Lightning / Chaos resistance | -60% / -44% / -60% / 0% |
| Max hit: Physical / Elemental / Chaos | 512 / 319 / 436 |
| Passive points | 24 allocated, ascendancy 0/8 |
| Dagger Stab DPS | 8.6 (the only attack the engine can simulate) |

Gear gives +16% Cold Resistance in total and no Fire or Lightning Resistance (derived from the engine's -60/-44/-60 with one shared penalty).

### Skills in game (from the poe.ninja character page)

Dagger Stab (Brutality I, Rapid Attacks I), Blade of Night (Brutality I, Find Weakness), Ethereal Knives (Chain I, Brutality I), Viper Strike (Escalating Poison, Bursting Plague), Shroud (Conceal, Magnified Area I), Plague Bearer (Brutality I, Bursting Plague), Contagion (Profanity), Whispers of the Damned (Magnified Area I), Shrapnel Trap, Ghost Dance.

The engine import kept only Dagger Stab, Ghost Dance, Contagion, Plague Bearer and Thorns. It dropped Viper Strike, Blade of Night, Ethereal Knives, Shroud, Whispers of the Damned and Shrapnel Trap, because upstream has no skill templates for them yet (see [noxious-edgelord](noxious-edgelord.md), Engine status).

### Gear

| Slot | Item | Mods that matter |
| --- | --- | --- |
| Weapon 1 | Eagle Skewer, Crone Knife, item level 8 | Adds 7 to 12 Physical, 1 to 4 Fire, 1 to 16 Lightning; Lesser Iron Rune; 1 open socket |
| Weapon 2 | Polished Moon Dagger of Menace, item level 25 | Adds 9 to 13 Physical; 11% Critical Hit Chance; 1 open socket |
| Helmet | Damnation Cowl, Wicker Tiara | 25% Energy Shield, +95 Accuracy, +6% Cold Resistance, 10% Rarity |
| Body | Torment Veil, Pathfinder Coat | 13% Evasion, +9 Life, Thorns, +12 Dexterity; 1 open socket |
| Gloves | Northpaw (unique) | Adds 4 to 10 Physical to Attacks; base Critical Hit Chance 7%; Lesser Glacial Rune; 1 open socket |
| Boots | Ghoul Trail, Lattice Sandals | 15% Movement Speed, +33 Mana; 1 open socket |
| Amulet | Storm Charm, Amber Amulet | +24 Life, 10% Energy Shield, 8% Rarity, +1 Minion Skills (unused) |
| Rings | two Iron Rings | Physical damage to Attacks, +7 Intelligence, Life Regeneration |
| Belt | Linen Belt | +21 Armour, +8 Strength |

### Damage (SolvedExile, 2026-12-13)

pob2 can't simulate the 1.0 Shadow skills, so damage came from SolvedExile's planner. The poe.ninja code leaves out Viper Strike, so it was added by hand at level 5 with Escalating Poison (as on the poe.ninja page).

| Stat | Value |
| --- | --- |
| Viper Strike skill DPS | 69 |
| Poison DPS (one poison) | 42.2 |
| Damage per poison | 148.7 |
| Hit chance | 72% |
| Mana cost per second / Mana regeneration | 17.75 / 11.2 |

SolvedExile's Life and maximum-hit figures for this build match pob2's exactly.

#### Main-hand dagger test (SolvedExile, 2026-12-13)

Viper Strike level 5 with Escalating Poison, everything else as imported. Each test dagger has no quality and no rune; Eagle Skewer keeps its Lesser Iron Rune.

| Main hand | Off hand | Skill DPS | Poison DPS | Damage per poison | Hit chance |
| --- | --- | --- | --- | --- | --- |
| Eagle Skewer (Crone Knife: adds 7-12 Physical, Fire, Lightning) | Polished Moon Dagger | 69 | 42.2 | 148.7 | 72% |
| Moon Dagger: 99% increased Physical Damage, +61 Accuracy, 26% Critical Hit Chance | Polished Moon Dagger | 74 | 49.7 | 175.2 | 74% |
| Skinning Knife: 16% increased Physical Damage, adds 7-11 Physical, +93 Accuracy | Polished Moon Dagger | 74 | 49.8 | 175.9 | 76% |
| Same Skinning Knife | none | 81 | 63.0 | 221.9 | 79% |
| Same Skinning Knife | the Moon Dagger above | 80 | 53.9 | 189.8 | 78% |

SolvedExile's breakdown doesn't show whether it counts Viper Strike's +1 Poison while dual wielding.

Control: removing Eagle Skewer's Fire and Lightning mods left its Poison unchanged (148.7), so SolvedExile counts only Physical and Chaos toward Poison, as PoE2DB says.

## Current problems

1. **No Fire or Lightning Resistance.** Rings, amulet and belt carry no resistance at all, and four rune sockets are empty (weapon 1, weapon 2 aside: body, gloves, boots).
2. **Weak daggers.** The main hand is an item level 8 base at character level 21. Poison deals 20% of the Hit's Physical and Chaos damage per second ([poison](../knowledge/poison.md)), so the dagger's Physical damage sets Poison damage. The Fire and Lightning rolls on Eagle Skewer add nothing to Poison.
3. **Spirit.** Ghost Dance and Plague Bearer cost 30 Spirit each in the engine's gem data. The import shows 1 Spirit because it doesn't carry campaign Spirit rewards. Check in game that both are actually on.
4. **13 of 24 passive points sit off the poison plan.** The engine's prune check: the Essence of the Storm and Shimmering branch (11 points) gives 0% Dagger Stab DPS and 1% EHP; Mystic Stance (2 points) gives nothing and is a dead end. Low Tolerance and Crippling Toxins from the campaign route aren't allocated. Limit: the engine ranks by Dagger Stab hit damage and can't score Poison Magnitude, so this is a lead, not a measured gain.
5. **Damage is far below the Act 2 bar.** Viper Strike does 69 DPS (SolvedExile). Act 2 asks for 435 (Rudja) to 3,695 (Jamanra) at a 30-second boss kill, and 1,366 to clear level 32 monsters at your speed targets ([challenge-requirements](../data/challenge-requirements.md)).
6. **Mana runs out.** Viper Strike costs 17.75 Mana per second against 11.2 regeneration.
7. **Hit chance is 72%.** Accuracy on gear or passives raises every damage number.
8. **Life is low** at 361, with 149 Energy Shield that Poison bypasses.

## Decision log

- 2026-12-13: Imported at level 21 from the poe.ninja profile page. First diagnosis written above. No changes applied yet.
- 2026-12-13: Wrote the act and map tier progression plan. Passive order changed from the campaign draft: refund 13 points, deflection notables added, Poison Duration left out.
- 2026-12-13: Researched what a good build needs at each act ([campaign-benchmarks](../knowledge/campaign-benchmarks.md)) and revised the progression plan with per-stage Evasion, Accuracy, Life and gear targets.
- 2026-12-13: Built the challenge-requirements dataset (`1.0/data/`) and checked noxlitte's level 21 stats against Acts 2 and 3. Kill-time and survival standards set by Jeremy.
- 2026-12-13: Damage from SolvedExile (Jeremy chose to paste noxlitte's code there): Viper Strike 69 DPS.
- 2026-12-13: Tested two main-hand daggers and one-dagger play in SolvedExile (table above).
- 2026-12-13: Tested dual wielding both new daggers in SolvedExile: 80 DPS against 81 with one dagger.
