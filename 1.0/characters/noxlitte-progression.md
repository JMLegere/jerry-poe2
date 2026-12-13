# noxlitte: build at each act and map tier

Patch 1.0.0. Written 2026-12-13. Character: [noxlitte](noxlitte.md), Shadow going Assassin, poison daggers. It replaces the passive order in [noxious-edgelord-campaign.md](noxious-edgelord-campaign.md); the gem and ascendancy reasoning there still holds.

**Status: draft. Poison damage is not simulated.** The engine has no skill templates for Viper Strike, Cobra Lash or Viper's Bite, so nothing here carries a damage number. Passive point counts, node text and the Life figures come from the engine and its 1.0 tree data. Anything marked **test** needs checking in game.

## What decides each stage

- **Poison damage comes from the dagger hit.** Poison deals 20% of the Hit's Physical and Chaos damage per second ([poison](../knowledge/poison.md)). Flat Physical or Chaos damage on the dagger moves it most. Fire, Cold and Lightning damage add nothing to Poison.
- **Resistance penalty grows with area level** (PoE2DB, Waystones page, "Level Resist Penalty"):

  | Area level | 1 | 16 | 33 | 45 | 54 | 60 | 65 |
  | --- | --- | --- | --- | --- | --- | --- | --- |
  | Penalty | 0 | -10 | -20 | -30 | -40 | -50 | -60 |

  To sit at the 75% cap you need 75 plus the penalty from gear, quests and passives: 85 in Act 2, 95 in Act 3, 105 in Act 4, 115 in Act 5, 125 in Act 6 and 135 in maps, for each element.
- **Life comes from level and gear.** The plan's passives give little Life. The "Life floor" column below is the engine's Life at that level and tree while still wearing today's level 21 gear, so real Life is that plus whatever newer gear adds.
- **Deflection is the planned defence.** By the first maps the tree turns 41% of Evasion Rating into Deflection Rating (8 + 5 + 8 + 8 + 12 from the five notables below), so Evasion on body, helmet, gloves and boots feeds two layers. [deflection](../knowledge/deflection.md)

## Do now (level 21, Act 2)

1. Refund 13 points: the Essence of the Storm branch, Shimmering and Mystic Stance. Keep Step Like Mist, Flow Like Water, Mindful Awareness and Flow State.
2. Spend 10 of them to reach **Low Tolerance** (60% increased Poison Magnitude against targets that are not Poisoned). Put the other 3 toward Crippling Toxins.
3. Put resistance runes in the open sockets on body, gloves and boots, and swap the item level 8 main-hand dagger.

## Campaign

Act level ranges are the lowest and highest area levels on PoE2DB's act pages. Passive points per stage assume 4 quest points per act (the engine's cap of 123 points is 99 from levels plus 24 from quests; noxlitte had 4 at level 21). **Test:** the real split per act.

| Stage | Area levels | Your level | Passive points | Notables to own by the end | Ascendancy | Life floor |
| --- | --- | --- | --- | --- | --- | --- |
| Act 1 | 1 to 15 | 15 | about 18 | (done) | none | |
| Act 2 | 16 to 32 | 32 | about 39 | Low Tolerance, Crippling Toxins, Leeching Toxins, First Teachings of the Keeper | Poison Damage, **Lethal Venom** | 493 |
| Act 3 | 33 to 44 | 44 | about 55 | Infused Flesh, Vile Wounds, Enhanced Reflexes | Reduced Enemy Detection Range, **Into the Shadows** | 657 |
| Act 4 | 45 to 53 | 53 | about 68 | The Soul Meridian | | 765 |
| Act 5 | 54 to 60 | 60 | about 79 | Fast Acting Toxins | | 849 |
| Act 6 | 61 to 64 | 65 | about 88 | Staunch Deflection | Critical Hits against Unique Targets, **Reaper's Touch** | 909 |

When each trial opens in 1.0 was not confirmed from PoE2DB; the table assumes the first in Act 2, the second in Act 3 and the third near the end of the campaign. **Test.**

### Skills and supports by act

Gem availability follows the Uncut Skill Gem levels that PoE2DB lists as quest rewards (level 5 by the end of Act 1, 7 in Act 2, 11 in Act 3, 12 and 13 in Act 4, 14 in Act 5) and the gem tiers in [shadow-dagger-skills](../knowledge/shadow-dagger-skills.md).

| Act | Add | Change |
| --- | --- | --- |
| 2 | Cobra Lash (tier 5) for ranged clear and to turn Poison into Necrotic Poison | After Lethal Venom, take Escalating Poison off Viper Strike: a target then holds one regular Poison, so extra-Poison effects do nothing for it (derived from the node text, untested). Put Deadly Poison I there. |
| 3 | Viper's Bite (tier 9) for bosses. Herald of Plague (Spirit tier 8) once Spirit allows three reservations | Deadly Poison II replaces Deadly Poison I. Chaos Attunement on the main poison skill. |
| 4 | Eclipse (tier 13): all Attacks count as from Stealth while Darkness lasts | Dark Torture on a melee skill if Darkness is spare. |
| 5 | Cloak of Darkness (Spirit tier 14): Darkness to Guard | Drop the Spirit gem that does least. |
| 6 | Nothing new | Raise the main gems with the highest Uncut gems you find. |

Skills to stop levelling: Dagger Stab once Viper Strike carries single target, and Contagion, Shrapnel Trap and Thorns unless you use them every fight. Fewer skills leaves support gems and attention for the poison loop.

### Gear by act

| Act | Resistance shown in game, each element | Dagger | Other |
| --- | --- | --- | --- |
| 2 | above 0% (needs 10 from gear and quests) | Highest flat Physical you can find; item level near your level | Runes in every open socket. Check Spirit covers Ghost Dance and Plague Bearer (30 each). |
| 3 | 30% or more | Add flat Chaos if offered | Life on body, helmet and belt. Evasion bases. |
| 4 | 50% or more | Replace again | Start looking for "Gain Deflection Rating equal to X% of Evasion Rating" on gear. |
| 5 | 60% or more | Replace again | Chaos Resistance above 0%. |
| 6 | 75% | Best Physical dagger you can afford before maps | Life on every armour and jewellery slot that can roll it. |

The resistance steps for Acts 2 to 5 are my pacing, not a sourced threshold. The cap and the penalties are sourced.

## Maps

Waystone tier sets area level: tier 1 is 65, each tier adds one, tier 16 is 80 (PoE2DB, Waystones page). Citadels need tier 15 or higher. The penalty stays at -60 from level 65.

| Tiers | Area level | Your level | Passive points | Passives to add | Ascendancy | Life floor |
| --- | --- | --- | --- | --- | --- | --- |
| 1 to 5 | 65 to 69 | about 72 | about 95 | The Wild Cat | | 993 |
| 6 to 10 | 70 to 74 | about 80 | about 103 | Jewel socket near Conservative Casting, Wasting | Movement Speed while Stealthed, **Dark Fortune** | 1089 |
| 11 to 15 | 75 to 79 | about 88 | about 111 | Intense Dose, start toward Blighted Blade | | 1185 |
| 16 | 80 | about 92 | about 115 | Blighted Blade, then Trained Deflection | | 1233 |

"Your level" per tier band is a pacing guess. The fourth trial's timing in 1.0 is also unconfirmed.

### Gear by tier band

| Tiers | Gear check before moving up |
| --- | --- |
| 1 to 5 | All three elemental resistances at 75%. Chaos Resistance above 0%. A dagger bought for maps, not the campaign one. |
| 6 to 10 | Some waystone modifiers only appear in level 70+ areas (PoE2DB). Life on every slot. A jewel in the new socket. Deflection Rating from gear. |
| 11 to 15 | More modifiers appear in level 75+ areas. Overcap elemental resistances toward 105%, because Exposure now applies -30% (GGG 1.0.0 notes). Chaos Resistance well above 0%, since Poison and Chaos damage skip Energy Shield. |
| 16 | Dagger with top-tier flat Physical. Reliable Ambush (Eclipse, Shroud or Into the Shadows) so Blighted Blade applies Withered. |

**Blighted Blade** gives a 50% chance to Wither on Hit with Ambushing dagger skills. PoE2DB: Withered applies 5% increased Damage over Time taken, up to 10 times. That is up to 50% more Poison damage taken on a boss if Ambush stays up. **Test** Ambush uptime in Act 4 with Eclipse; if it holds, take Blighted Blade right after Staunch Deflection instead of at tier 16.

## Passive order

Cumulative points after the refund, from a shortest-path plan on the engine's 1.0 tree. Every stage build loaded in the engine with the expected point count.

| Points | Notable | Stats |
| --- | --- | --- |
| 11 | (kept) Step Like Mist, Flow Like Water, Mindful Awareness, Flow State | Skill speed, Evasion and Energy Shield |
| 21 | Low Tolerance | 60% increased Poison Magnitude against targets that are not Poisoned |
| 27 | Crippling Toxins | 25% increased Poison Magnitude; 25% chance to Maim Poisoned enemies |
| 35 | Leeching Toxins | 30% increased Poison Magnitude; recover 3% Life on killing a Poisoned enemy |
| 38 | First Teachings of the Keeper | +5% Fire and Chaos Resistance; Deflection Rating equal to 8% of Evasion |
| 44 | Infused Flesh | +20 Life; 10% of damage taken Recouped as Life |
| 47 | Vile Wounds | 33% increased Damage with Hits against enemies with Ailments |
| 53 | Enhanced Reflexes | 20% Evasion; Deflection Rating equal to 5% of Evasion; 8% Dexterity |
| 64 | The Soul Meridian | Deflection Rating equal to 8% of Evasion; 10% Reservation Efficiency |
| 77 | Fast Acting Toxins | Damaging Ailments deal damage 12% faster |
| 86 | Staunch Deflection | Deflection Rating equal to 8% of Evasion; Deflected Hits can't Maim or Bleed you |
| 91 | The Wild Cat | Deflection Rating equal to 12% of Evasion; 40% Evasion while moving |
| 99 | Jewel socket | |
| 102 | Wasting | 30% increased Damage with Hits against enemies with Ailments; 15% Ailment duration |
| 105 | Intense Dose | 20% increased chance to inflict Ailments; 15% Ailment duration |
| 113 | Blighted Blade | 50% chance to Wither on Hit with Ambushing dagger skills |
| 120 | Trained Deflection | Prevent +6% of damage from Deflected Hits |

Left out on purpose:

- **Poison Duration** (Lasting Toxins, Infused Edge). Under Lethal Venom a target holds one regular Poison, so a longer Poison doesn't add damage per second and delays the 50% chance to return as Necrotic Poison. Derived from the node text. **Test** with Viper's Bite, which refreshes duration.
- **Stacking Toxins and Building Toxins** (+1 Poison). Wasted under Lethal Venom.
- **Madness in the Bones.** 10 points for 8% of Physical as extra Chaos.

The full level 92 tree with today's gear: [noxlitte-plan-level-92.pob.txt](noxlitte-plan-level-92.pob.txt) (paste into Path of Building) or `bin/pob2 load --file 1.0/characters/noxlitte-plan-level-92.xml`. The engine labels it "Shadow / None" but counts the 8 Assassin points.

## Limits

- No damage numbers at any stage; the order rests on node text and the poison mechanics note.
- Life floors assume level 21 gear and move with every gear change.
- Not confirmed for 1.0: when each trial opens, how many quest passive points each act gives, Spirit and resistance quest rewards in Acts 5 and 6.
- No sourced Life or Evasion thresholds per map tier. A survey of level-matched Assassins on poe.ninja could supply evidence.

## Sources

- PoE2DB Waystones (tier to area level, resistance penalty, level 70+ and 75+ modifiers): https://poe2db.tw/us/Waystones
- PoE2DB act pages (area levels): https://poe2db.tw/us/Act_1 to https://poe2db.tw/us/Act_6
- PoE2DB Quest (Uncut Skill Gem rewards per act): https://poe2db.tw/us/Quest
- PoE2DB Withered: https://poe2db.tw/us/Withered
- GGG 1.0.0 patch notes (Exposure -30%): https://pathofexile2.com/community/post/683
- Engine: pob2 with PoB2 0.25.0 plus upstream dev data d6633d6; tree from `TreeData/1_0/tree.lua`. Fetched 2026-12-13.
