# noxious-edgelord: campaign route (draft)

Patch 1.0.0. Written 2026-12-11. Character: [noxious-edgelord](noxious-edgelord.md), Shadow Assassin, poison daggers.

**Status: draft, damage not simulated.** The engine (PoB2 0.25.0 with upstream dev's 1.0 data) knows the 1.0 gems but computes 0 damage for every new Shadow skill: their skill definitions are empty upstream. So this route has no damage numbers. Point counts and node stats come from the engine's 1.0 passive tree data. Gem facts come from PoE2DB and the engine's gem data. Anything marked **test** needs checking in game.

Engine build: [noxious-edgelord.xml](noxious-edgelord.xml) (load with `bin/pob2 load --file`). Share code: [noxious-edgelord.pob.txt](noxious-edgelord.pob.txt).

## How the build kills

1. Viper Strike stabs and Poisons. It has 120% more Poison Magnitude, and at range it dashes in and triggers Virulent Burst (200% more Poison Magnitude, 1.5 metre explosion). [poison](../knowledge/poison.md)
2. Poison deals 20% of the hit's Physical and Chaos damage per second for 4 seconds. So hit damage from the dagger is what scales it.
3. Lethal Venom (first trial) makes Poison deal its damage 30% faster. But it stops a second normal Poison landing on a target that already has one, and gives expiring Poisons a 50% chance to come back as Necrotic Poison for 16 seconds.
4. Cobra Lash (tier 5) and Viper's Bite (tier 9) turn a target's normal Poison into Necrotic Poison, which has no stack limit. That frees the slot for a fresh Viper Strike Poison. **Test:** this loop is a reading of the skill text, not simulated.

### What Lethal Venom changes (derived from the node text, not tested)

- **Low Tolerance fits.** It gives 60% increased Poison Magnitude against targets that are not Poisoned. Under Lethal Venom, a normal Poison only lands on a target with no normal Poison.
- **Extra-Poison effects are wasted for normal Poison.** That covers Escalating Poison, Stacking Toxins, Building Toxins, and Viper Strike's "+1 Poison while dual wielding". Skip them.
- **Dual wielding may not pay.** Viper Strike while dual wielding hits with both weapons separately at 30% less damage. Under Lethal Venom the second hit can't add a normal Poison. **Test** one dagger against two after the first trial.

## Skill gems

Tiers are PoE2DB's Gemcutting tiers ([shadow-dagger-skills](../knowledge/shadow-dagger-skills.md)).

| When | Gem | Role |
| --- | --- | --- |
| Start | Viper Strike (tier 1) | Main skill: Poison, dash, Virulent Burst |
| Start | Shroud (tier 1) | Dash into Stealth, leave a Shade decoy, Blind nearby enemies. Kills reset its cooldown. Escape button and Ambush setup. |
| Tier 5 | Cobra Lash | Ranged clear (chains 4 to 6 more times when Ambushing); turns Poison into Necrotic Poison |
| Tier 9 | Viper's Bite | Single target: turns all normal Poison into Necrotic and refreshes it; heavily Poisoned targets lure a serpent |
| Spirit tier 8 | Herald of Plague | 30 Spirit. Spreads Poison when Poisoned enemies die. Note: Necrotic Poison can't be Spread. |
| Spirit tier 4 | Plague Bearer | 30 Spirit. Stores Poison over time and releases it. |

The 30 Spirit costs come from the engine's 1.0 gem data.

## Support gems

Tier 0 means PoE2DB lists no uncut-gem tier. Poison I, II and III are tier 0, and GGG's notes say they can no longer be obtained.

| Tier | Support | Use |
| --- | --- | --- |
| 1 | Corrosion | Poison also Breaks Armour |
| 1 | Conceal | Stealth skills (Shroud) grant Darkness |
| 2 | Deadly Poison I | Less hit damage, more potent Poison |
| 2 | Bursting Plague | Poisoned enemies explode on death (clear) |
| 3 | Chaos Attunement | Gain Chaos damage; Chaos from hits adds to Poison |
| 4 | Deadly Poison II | Upgrade of Deadly Poison I |
| 5 | Dark Torture | Melee attacks spend Darkness to count as from Stealth |

Avoid Escalating Poison (tier 1) under Lethal Venom; see above.

Source: support descriptions in the engine's 1.0 gem data (upstream PoB2 dev export d6633d6).

## Ascendancy order

8 points in total (the engine reports Ascendancy 8/8). The table assumes 2 points per trial; **test** how 1.0 hands them out. Path costs come from the engine's 1.0 tree.

| Trial | Nodes | Why |
| --- | --- | --- |
| 1 | Poison Damage (12% Poison Magnitude) → **Lethal Venom** | The core of the poison plan |
| 2 | Reduced Enemy Detection Range → **Into the Shadows** | Tanky: when hit, enter Stealth with a Shade; choose Elusive Shade ("Deflect all Hits while in Stealth") |
| 3 | Critical Hits against Unique Targets → **Reaper's Touch** | Bossing: 15% more damage against Rare and Unique enemies |
| 4 | Movement Speed while Stealthed → **Dark Fortune** | Tanky: 3 Darkness per second, and Darkness Remnants grant 5 Shadowcloak |

**Alternative for trial 4:** Damage against Unique Targets → Prospero's Blade (Prospero's Coins). Coin values are unknown, so Dark Fortune is the safer choice.

Engine limit: none of these Assassin nodes is simulated yet.

## Passive tree order

From the Shadow/Monk start. Point counts come from a shortest-path plan on the engine's 1.0 tree. The engine loads the whole plan (46 nodes including ascendancy). One passive point per level, plus quest points. 1.0 quest point totals aren't in the engine yet.

| Total points | Notable | Stats |
| --- | --- | --- |
| 13 | Low Tolerance | 60% increased Poison Magnitude against targets that are not Poisoned |
| 19 | Crippling Toxins | 25% increased Poison Magnitude; 25% chance to Maim Poisoned enemies (Maim not simulated) |
| 22 | Mindful Awareness (passes Step Like Mist) | 24% increased Evasion and Energy Shield |
| 25 | Vile Wounds | 33% increased Damage with Hits against enemies with Ailments. **Test:** it doesn't help the first hit on a clean target. |
| 33 | Leeching Toxins | 30% increased Poison Magnitude; recover 3% Life on killing a Poisoned enemy (not simulated) |
| 36 | First Teachings of the Keeper | +5% Fire and Chaos Resistance; Deflection Rating equal to 8% of Evasion |

Next targets: Madness in the Bones (+14 points: 8% of Physical as extra Chaos, which counts toward Poison) and Lasting Toxins (40% Poison Duration).

**Engine check (level 40, no gear, 36 points):** Life 557, Evasion 22, ES 7, resistances uncapped. That's the tree alone; gear sets the real defence.

## Gear

- **Dagger:** high Physical and added Chaos damage first, because Poison scales off the hit's Physical and Chaos damage. Attack speed next.
- **Defence:** Evasion and Energy Shield bases fit Shadow's attributes. Note that Poison bypasses Energy Shield (PoE2DB). Cap Fire, Cold and Lightning resistance through the campaign; Chaos resistance matters against poison enemies.
- **Deflection:** gear with "Gain Deflection Rating equal to X% of Evasion Rating" turns Evasion into Deflects (40% less damage per Deflect). [deflection](../knowledge/deflection.md)

## Test in game

- One dagger or two after Lethal Venom.
- Whether the Cobra Lash or Viper's Bite conversion loop beats spamming Viper Strike.
- The default number of normal Poisons per target before Lethal Venom.
- Whether Into the Shadows' Stealth on hit keeps you alive in Act 4 and later bosses.

## Sources

- GGG 1.0.0 patch notes: https://pathofexile2.com/community/post/683 (summary in `../cache/ggg/1.0.0-patch-notes.md`)
- PoE2DB pages cited in `../knowledge/` and cached in `../cache/poe2db/`
- Engine: pob2 0.1.18 with PoB2 0.25.0 plus upstream dev data d6633d6; tree from `TreeData/1_0/tree.lua`
