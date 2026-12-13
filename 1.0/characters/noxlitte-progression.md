# noxlitte: build at each act and map tier

Patch 1.0.0. Written 2026-12-13, revised the same day after researching what a good build needs at each act: [campaign-benchmarks](../knowledge/campaign-benchmarks.md). Character: [noxlitte](noxlitte.md), Shadow going Assassin, poison daggers. It replaces the passive order in [noxious-edgelord-campaign.md](noxious-edgelord-campaign.md); the gem and ascendancy reasoning there still holds.

**Status: draft. Poison damage is not simulated.** The engine has no skill templates for Viper Strike, Cobra Lash or Viper's Bite, so no stage carries a damage number. Passive point counts, node text and Life floors come from the engine and its 1.0 tree data. Monster numbers come from PoE2DB. Anything marked **test** needs checking in game.

## Bosses and challenges of each act

What the build has to beat, from [act-bosses-and-challenges](../knowledge/act-bosses-and-challenges.md) (full boss tables there). Damage types are read from each boss's skills on PoE2DB: they show which types a boss has, not how much of each.

| Act | Bosses to beat (what they hit with) | Other challenges | What noxlitte needs for it |
| --- | --- | --- | --- |
| 1 (done) | Count Geonor, act boss: Cold, Freeze. Before him: Draven, The Executioner, Candlemass (Fire); The Devourer, The King in the Mists (Chaos); Lachlann (Cold) | First weapon swap; learning to dodge | Done |
| 2 (now) | **Jamanra, the Abomination**, act boss: Lightning, Shock. Rudja, Balbala, Azarian, Zalmarath, Tor Gul: Fire. Kabala: Physical, Bleed. Rathbreaker, Ekbab: Physical | **Trial of the Sekhemas** (first ascendancy): Honour drops when you take damage, and a melee character takes more hits. Monster Life rises 5 times. Penalty -10 | Fire Resistance now, Lightning before the Dreadnought. A current dagger. For the trial: kill from range with Cobra Lash or Ethereal Knives where you can, and keep Shroud for escapes |
| 3 | **Doryani** with Doryani's Triumph, act boss: Lightning and Fire, the Triumph adds Cold. Blackjaw, Ignagduk, Mektul, Ketzuli, The Queen of Filth: Fire. Zicoatl: Lightning. Xyclucian, the Chimera: every type. Viper Napuatzi: mostly Physical | **Trial of Chaos** (ascendancy points 3 and 4): several encounters and a random boss. Monster Life rises 2.5 times. Penalty -20 | Fire at 40% or more before Blackjaw and Ignagduk (Maxroll flags Ignagduk below 30 to 40%). Lightning and some Cold for Doryani. Viper's Bite for long boss fights |
| 4 | **Tavakai, the Chieftain**, act boss: Physical, Maim. The Blind Beast, Krutog, Benedictus: Lightning. Captain Hartlin: Fire. The Prisoner, Diamora: Cold, Freeze. **Yama the White: Chaos only.** Great White One, Scourge of the Skies: Physical, Bleed | Islands in any order. Penalty -30. Every element appears | All three resistances capped. Chaos Resistance before Yama. Evasion and Deflection for Tavakai and the Bleed bosses: resistances don't help there |
| 5 | **Lumerius, the Saviour**, act boss: Lightning, Physical, Fire. Odyg, Thrax, Phanos, Armando, Caelus: Fire. Magnus: Cold. Ursea, Siro: Physical, Bleed. The Vermin Lord, The Profane Colossus, Paulius: Physical. Nero: Physical, Lightning, Fire | Penalty drops twice (-40, then -50 at area level 60). No guide covers this act yet | Resistances re-capped twice. More Evasion and Life for seven Physical bosses |
| 6 | **The Beast**, final boss: Physical first, then Fire, Cold, Lightning; Corrupted Blood. Asala: Cold. Doryani, the Prodigium: Lightning, Fire. Tavakai, the Ngakuramakoi and Oriana: Physical | Four dream bosses, then the final boss. Maps follow at penalty -60. No guide covers this act yet | All three capped with spare. The strongest Physical defence the build has: Deflection set, current Evasion bases, Life on every slot |

### Clearing: blue and gold monsters and packs

From the same note. Rarity adds Life, not damage: a blue (Magic) monster has 2.48 times a normal monster's Life, a gold (Rare) one 8 times plus modifiers (PoE2DB). Pack sizes are not in the data.

| Act | Blue / gold Life at act end | Packs (elements; heavy monsters) | What noxlitte needs for it |
| --- | --- | --- | --- |
| 1 (done) | 332 / 1072 | Chaos cultists in Freythorn; Lightning Wraiths; Gargoyle Demon at 405% damage | Done |
| 2 (now) | 1694 / 5464 | Lightning: Lost Men Zealots. Fire: Risen Magi, Tale-women, Mar Acolytes. Archers and Impalers behind melee; Plaguebringers explode. Heavy: Drudge Osseodon 275%, Rotting Hulk 250% | A way to kill at range and through a pack: Cobra Lash chaining, Bursting Plague on kills. Shroud to drop pack aggro. A gold monster here has 5464 Life or more, so Viper Strike's Poison must be worth using on one target |
| 3 | 4228 / 13640 | Fire casters and archers (Azak Shaman, Vaal archers) with Physical bruisers at 200 to 250% | Fire Resistance for the back line, Evasion for the front. Poison spread on kill for large packs; Viper's Bite for gold monsters |
| 4 | 7693 / 24816 | Cold packs appear (Ancestral Channeler, Searot Sniper, Brine Maiden); Lightning (Shaman Kin); each island a different element | All three resistances capped. A Thawing Charm (you have one) for Cold packs |
| 5 | 11988 / 38672 | Lightning: Twilight Order and Zealous packs. The Forgotten family: up to 438% Life | Lightning capped through both penalty drops. Enough single-target for a 169,000 Life gold Forgotten Mauler |
| 6 | 15383 / 49624 | Almost every named monster above 250% damage; Tangible Impulse at 619% Life | Deflection and Evasion current, since most of it is Physical. Boss-level single target for gold monsters |

Gold-monster modifiers that hurt this build most (PoE2DB text): **Chaos Resistant** (+50%; Poison is Chaos damage), **Regenerates Life** (2% per second), **Periodic Invulnerability Aura**, **Damage Taken From Minions First**, and **Accurate** (200% increased Accuracy, which cuts the evade chance). On a Chaos Resistant gold monster, Withered and more Poison stacks are the answer; skipping it is also fine.

Three patterns across the acts:

- **Fire then Lightning.** Fire is the commonest boss element in Acts 2, 3 and 5; the act boss is Lightning in all three.
- **Physical bosses take over late.** From Act 4 the act bosses are mainly Physical (Tavakai, then The Beast). That is the case for the Deflection passives arriving in Acts 3 to 6.
- **Bosses are single targets with a lot of Life.** A Poison build wins those with stacked Necrotic Poison, so the boss loop (Viper's Bite, then Withered) matters more each act.

## What a good build does at every stage

From the research note. Each act asks for the same four things, at a higher number:

1. **Damage multiplies with monster Life.** Monster Life rises 5 times across Act 2, 2.5 times across Act 3, then 1.8, 1.6 and 1.3 times, then 4.7 times again from map tier 1 to tier 16 (PoE2DB). For an attack build the weapon is the first lever (Maxroll), and for Poison it is the only base: Poison deals 20% of the Hit's Physical and Chaos damage per second ([poison](../knowledge/poison.md)).
2. **Resistances track the penalty.** -10 from area level 16, -20 from 33, -30 from 45, -40 from 54, -50 from 60, -60 from 65 (PoE2DB). Maxroll: at least 40% each in the campaign, capped from Act 4.
3. **Avoidance is rebuilt every act.** Monster Accuracy rises about 7 times from the end of Act 2 to tier 16, so the same Evasion Rating evades less each act (PoE2 Wiki formula).
4. **Life can't carry the defence alone.** Monster damage at the end of Act 6 is 3.2 times its Act 2 value; Life from levels grows about 12 per level in the engine.

### Targets per stage

"Life to keep pace" is the Life that holds today's ratio of Life to monster damage (361 Life against level 21 monsters). It is a pacing reference, not a sourced threshold. "Life floor" is the engine's Life at that level and tree while still wearing today's level 21 gear. The gap between the two has to come from gear Life and from the other layers.

| Stage | Area level | Monster Life vs now | Evasion for 25% evade | Accuracy to never miss | Life to keep pace | Life floor |
| --- | --- | --- | --- | --- | --- | --- |
| Now | 21 | 1x | 332 (you have 316, 23.6%) | 202 | 361 | 361 |
| Act 2 end | 32 | 2.5x | 594 | 320 | 600 | 493 |
| Act 3 end | 44 | 6.2x | 1041 | 470 | 961 | 657 |
| Act 4 end | 53 | 11.2x | 1529 | 599 | 1320 | 765 |
| Act 5 end | 60 | 17.5x | 2032 | 710 | 1665 | 849 |
| Act 6 end | 64 | 22.5x | 2381 | 778 | 1892 | 909 |
| Map tier 5 | 69 | 32x | 2889 | 868 | 2210 | 993 |
| Map tier 10 | 74 | 54x | 3494 | 964 | 2571 | 1089 |
| Map tier 15 | 79 | 90x | 4207 | 1065 | 2980 | 1185 |
| Map tier 16 | 80 | 113x | 4365 | 1086 | 3068 | 1233 |

Read the Life columns together: by the end of Act 3 the pace asks for 300 more Life than the floor, and by maps over 1000 more. Gear Life closes part of that. The rest is why this plan buys Deflection, keeps Evasion bases current and caps resistances early.

## Do now (level 21, Act 2)

1. Refund 13 points: the Essence of the Storm branch, Shimmering and Mystic Stance. Keep Step Like Mist, Flow Like Water, Mindful Awareness and Flow State.
2. Spend 10 of them to reach **Low Tolerance** (60% increased Poison Magnitude against targets that are not Poisoned). Put the other 3 toward Crippling Toxins.
3. Replace the item level 8 main-hand dagger. Monster Life is already 2 times its Act 1 value and reaches 5 times by the end of this act.
4. Fire and Lightning Resistance first (Act 2's main elements, Maxroll): runes in the open sockets on body, gloves and boots, and a Topaz or Ruby Ring.
5. Check Spirit. The campaign gives +30 in Act 1 and the next +30 in Act 3 (Maxroll), so with 30 Spirit only one of Ghost Dance and Plague Bearer can be on. A Spirit amulet is sold from level 30.

## Campaign

Area levels are from PoE2DB's act pages. Quest passive points: 4 per act in Acts 1 to 3 (Maxroll, cross-checked); Acts 4 to 6 assumed 4 each, since the engine's cap is 99 from levels plus 24 from quests. **Test** the later acts.

| Stage | Area levels | Passive points | Notables to own by the end | Ascendancy | Collect |
| --- | --- | --- | --- | --- | --- |
| Act 1 | 1 to 15 | about 18 | (done) | | +10% Cold Resistance, +4 passives, +30 Spirit, +20 Life |
| Act 2 | 16 to 32 | about 39 | Low Tolerance, Crippling Toxins, Leeching Toxins, First Teachings of the Keeper | Trial of the Sekhemas: Poison Damage, **Lethal Venom** | +2 passives (Kabala), +10% Lightning Resistance (Sisters of Garukhan), Relic Altar choice, Final Letter |
| Act 3 | 33 to 44 | about 55 | Infused Flesh, Vile Wounds, Enhanced Reflexes | Trial of Chaos: Reduced Enemy Detection Range, **Into the Shadows** | +10% Fire Resistance (Blackjaw), +30 Spirit (Ignagduk), +2 passives (Sacrificial Heart), Venom Crypts choice |
| Act 4 | 45 to 53 | about 68 | The Soul Meridian | | Kaimana's defence choice: either 30% increased Armour, Evasion and Energy Shield, or a set that includes Deflection Rating equal to 12% of Evasion. **Test** both in the engine when you get there. Resistance tests in the Halls of the Dead. |
| Act 5 | 54 to 60 | about 79 | Fast Acting Toxins | | Not documented yet |
| Act 6 | 61 to 64 | about 88 | Staunch Deflection | Critical Hits against Unique Targets, **Reaper's Touch** (when points 5 and 6 open; timing unconfirmed) | Not documented yet |

### Skills and supports by act

Gem availability follows the Uncut Skill Gem levels PoE2DB lists as quest rewards (level 5 by the end of Act 1, 7 in Act 2, 11 in Act 3, 12 and 13 in Act 4, 14 in Act 5) and the gem tiers in [shadow-dagger-skills](../knowledge/shadow-dagger-skills.md).

| Act | Add | Change |
| --- | --- | --- |
| 2 | Cobra Lash (tier 5) for ranged clear and to turn Poison into Necrotic Poison | After Lethal Venom, take Escalating Poison off Viper Strike: a target then holds one regular Poison, so extra-Poison effects do nothing for it (derived from the node text, untested). Put Deadly Poison I there. |
| 3 | Viper's Bite (tier 9) for bosses. Second Spirit gem after Ignagduk's +30 | Deadly Poison II replaces Deadly Poison I. Chaos Attunement on the main poison skill. |
| 4 | Eclipse (tier 13): all Attacks count as from Stealth while Darkness lasts | Dark Torture on a melee skill if Darkness is spare. |
| 5 | Cloak of Darkness (Spirit tier 14): Darkness to Guard | Herald of Plague as a third Spirit gem only if Spirit reaches 90. |
| 6 | Nothing new | Raise the main gems with the highest Uncut gems you find. |

Skills to stop levelling: Dagger Stab once Viper Strike carries single target, and Contagion, Shrapnel Trap and Thorns unless you use them every fight.

### Gear by act

Breakpoint levels are Maxroll's for 1.0. The Evasion and Accuracy numbers repeat the targets table.

| Act | Dagger | Resistances shown in game | Defence | Breakpoints |
| --- | --- | --- | --- | --- |
| 2 | Replace at least twice. Highest flat Physical; flat Physical on rings and gloves too. | Fire and Lightning toward 40%; Cold above 0% | Evasion near 600. Life on body and belt. | 15% Movement Speed boots (you have them), Topaz Ring 16, flasks 23 and 30, +1 Charm slot belt 23, Spirit amulet 30 |
| 3 | Replace for the 2.5 times Life step. Add flat Chaos if offered. | 40% or more each; Fire high for the act's Fire boss | Evasion near 1000. Accuracy 470. | 20% boots 33, Prismatic Ring 35, flask 40 |
| 4 | Replace again | 75% in all three | Evasion near 1500. Deflection from the tree working. | 25% boots 46, flask 50 |
| 5 | Replace again | 75% through penalty -40 and -50 | Evasion near 2000. Chaos Resistance above 0%. | Flask 60 |
| 6 | Best Physical dagger you can afford before maps | 75% with spare for -60 | Evasion near 2400. Life on every slot that can roll it. | Fine Belt 62 |

## Maps

Waystone tier sets area level: tier 1 is 65, each tier adds one, tier 16 is 80 (PoE2DB). Citadels need tier 15 or higher. The penalty stays at -60.

| Tiers | Area level | Passive points | Passives to add | Ascendancy | Gear check before moving up |
| --- | --- | --- | --- | --- | --- |
| 1 to 5 | 65 to 69 | about 95 | The Wild Cat | | 75% in all three elements. Chaos Resistance above 0%. A dagger bought for maps. Evasion near 2900. |
| 6 to 10 | 70 to 74 | about 103 | Jewel socket near Conservative Casting, Wasting | Movement Speed while Stealthed, **Dark Fortune** (timing unconfirmed) | Monster Life is 1.7 times tier 5: new dagger. Life on every slot. A jewel in the socket. Evasion near 3500. Extra waystone modifiers start at level 70. |
| 11 to 15 | 75 to 79 | about 111 | Intense Dose, start toward Blighted Blade | | Monster Life 1.7 times again. Resistances toward 105%, because Exposure applies -30% (GGG 1.0.0 notes). Chaos Resistance well above 0%: Poison and Chaos damage skip Energy Shield. Evasion near 4200. |
| 16 | 80 | about 115 | Blighted Blade, then Trained Deflection | | Top-tier flat Physical dagger. Reliable Ambush so Blighted Blade applies Withered. |

Passive points per band assume levels of about 72, 80, 88 and 92; that pacing is a guess.

**Blighted Blade** gives a 50% chance to Wither on Hit with Ambushing dagger skills. PoE2DB: Withered applies 5% increased Damage over Time taken, up to 10 times. Maps are where monster Life outruns everything else, so this is the plan's main late damage step. **Test** Ambush uptime in Act 4 with Eclipse; if it holds, take Blighted Blade right after Staunch Deflection instead of at tier 16.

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

The tree turns 41% of Evasion Rating into Deflection Rating by the first maps (8 + 5 + 8 + 8 + 12 from the notables), or 53% if Kaimana's Deflection option wins the test. [deflection](../knowledge/deflection.md)

Left out on purpose:

- **Poison Duration** (Lasting Toxins, Infused Edge). Under Lethal Venom a target holds one regular Poison, so a longer Poison doesn't add damage per second and delays the 50% chance to return as Necrotic Poison. Derived from the node text. **Test** with Viper's Bite, which refreshes duration.
- **Stacking Toxins and Building Toxins** (+1 Poison). Wasted under Lethal Venom.
- **Madness in the Bones.** 10 points for 8% of Physical as extra Chaos.

The full level 92 tree with today's gear: [noxlitte-plan-level-92.pob.txt](noxlitte-plan-level-92.pob.txt) (paste into Path of Building) or `bin/pob2 load --file 1.0/characters/noxlitte-plan-level-92.xml`. The engine labels it "Shadow / None" but counts the 8 Assassin points.

## What the research changed

- The passive tree has few early damage steps to match Act 2's and Act 3's Life growth, so the dagger carries those acts. The plan now says how often to replace it.
- Evasion and Accuracy have numbers per act, from the hit formula and monster stats.
- Spirit timing: two 30-Spirit gems only after Act 3 or with a Spirit amulet.
- Kaimana's Act 4 choice may add a sixth Deflection source.
- Trial timing for ascendancy points 1 to 4 is now sourced (Act 2 and Act 3).

## Limits

- No damage numbers at any stage. Whether the poison loop keeps pace with monster Life in maps is untested.
- "Life to keep pace" and the Evasion targets are derived from normal-monster base stats. Bosses and Rares sit higher.
- Not confirmed for 1.0: permanent rewards and boss damage types in Acts 5 and 6, quest passive points in Acts 4 to 6, when ascendancy points 5 to 8 open.
- No sourced Life or effective-health threshold per map tier.

## Sources

Listed in [campaign-benchmarks](../knowledge/campaign-benchmarks.md): PoE2DB Monster, Waystones, act and Quest pages, PoE2 Wiki Accuracy and Evasion, Maxroll's 1.0 leveling, survival and defence guides, GGG 1.0.0 notes. PoE2DB Withered: https://poe2db.tw/us/Withered. Engine: pob2 with PoB2 0.25.0 plus upstream dev data d6633d6; tree from `TreeData/1_0/tree.lua`. Fetched 2026-12-13.
