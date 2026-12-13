# Viper Strike and Viper's Bite loop

Patch 1.0.0. Written 2026-12-13 for [noxlitte](../characters/noxlitte.md). Status: **untested**. Derived from skill and node text on PoE2DB; no engine models the interaction.

## Hypothesis

Under Lethal Venom, Viper Strike lays one large regular Poison and Viper's Bite turns it into Necrotic Poison, which frees the slot for the next Viper Strike. Alternating the two stacks Necrotic Poison on a boss without limit, so boss damage grows with fight length instead of staying at one Poison.

## Sources (PoE2DB, cached in `../cache/poe2db/`)

- **Viper Strike** (tier 1): Hits inflict Poison; 120% more Magnitude of Poison. While dual wielding both weapons Hit separately with 30% less damage, and targets can hold +1 Poison from this skill.
- **Viper's Bite** (tier 9): if the target is Poisoned, all its regular Poison becomes Necrotic and its duration is refreshed. Its own Poison is Necrotic with 50% more Magnitude. While dual wielding both weapons Hit separately with 35% less damage. Necrotic Poison worth at least 10% of the target's Ailment Threshold lures a serpent.
- **Lethal Venom** (Assassin): Poisons deal damage 30% faster; can't inflict a regular Poison on a target that already has one; an expiring regular Poison has a 50% chance to return as Necrotic Poison for 16 seconds.
- **Necrotic Poison**: behaves as Poison but doesn't count toward the Poison limit, so any number can stack.
- **Poison**: Chaos damage per second equal to 20% of the Hit's Physical and Chaos damage, before mitigation ([poison](../knowledge/poison.md)).

## The loop

1. Viper Strike Hits: one regular Poison at 120% more Magnitude.
2. Viper's Bite Hits: that Poison becomes Necrotic with its duration refreshed, and Bite adds its own Necrotic Poison at 50% more Magnitude.
3. The target now has no regular Poison, so the next Viper Strike Poisons again.
4. Repeat. Each cycle leaves two more Necrotic Poisons stacked.
5. Any regular Poison that expires before Bite reaches it has a 50% chance to come back as Necrotic for 16 seconds.

Viper's Bite needs an Uncut Skill Gem of level 9 or more. The campaign's quest rewards give level 7 in Act 2 and level 11 in Act 3 (PoE2DB Quest page), so the loop starts in Act 3 unless one is bought.

## What it means for the weapon

- Both skills scale off the Hit's Physical (and Chaos) damage, so the weapon's flat and local % Physical damage set every Poison. Elemental damage adds nothing.
- Under Lethal Venom one big Viper Strike Hit is worth more than several small ones, so damage per Hit matters more than attack speed for that skill.
- Dual wielding: see the next section.

## One dagger or two (added 2026-12-13)

Derived from skill text, the Poison limit ([poison](../knowledge/poison.md)) and Lethal Venom; untested. Units: one dagger's Viper Strike Poison = 1. Two identical daggers assumed. With Viper Strike's attack rate and a 4-second Poison (3.2 with Escalating Poison), a target fills its Poison slots within about a second, so damage per second scales with filled slots × Poison size.

| Stage | One dagger | Two daggers | Better |
| --- | --- | --- | --- |
| No Lethal Venom, no Escalating Poison | 1 slot × 1 = 1 | 2 slots × 0.7 = 1.4 | Two, +40% |
| No Lethal Venom, Escalating Poison (noxlitte now) | 2 slots × 1 = 2 | 3 slots × 0.7 = 2.1 | Two, +5% |
| Lethal Venom, Viper Strike only | 1 × 1 = 1 | 1 × 0.7 = 0.7 (second Poison blocked) | One, +43% |
| Lethal Venom, Viper Strike + Viper's Bite per cycle | 2.2 + 1.5 = 3.7 | 1.54 + 1.95 = 3.49 | One, +6% |

The last row counts Poison added per Viper Strike and Viper's Bite pair, using Viper Strike's 120% more and Viper's Bite's 50% more Magnitude, with 30% and 35% less damage while dual wielding. Viper's Bite's two Hits both add Necrotic Poison, which has no limit, so it gains from two daggers while Viper Strike loses.

Other effects:

- **Hit damage** (not Poison): two daggers deal 1.4 times as much per Viper Strike use.
- **Low Tolerance** (60% increased Magnitude against targets that are not Poisoned) helps only the first Hit of a use; the second dagger's Hit lands on a Poisoned target.
- **Off hand:** one dagger frees the off hand for a defensive item.
- **The dual-wield cluster** (40% increased Attack Damage, 17% Attack Speed, 20% Accuracy while dual wielding) costs about 15 points; Attack Damage raises the Hit, so it raises Poison too.

SolvedExile, 2026-12-13: Horror Needle alone 81 DPS and 63.0 Poison DPS; with Rapture Impaler in the off hand 80 and 53.9. Its "Poison DPS" is one Poison, so it doesn't show extra slots; treat its two-dagger numbers as a floor before Lethal Venom.

## Test

1. In game before the first trial: on a training target, count the Poisons on it with one dagger and with two (with Escalating Poison on). Expect 2 and 3.
2. After Lethal Venom: same check; expect 1 regular Poison either way.
3. In game, after the Act 3 gem: on a boss, alternate Viper Strike and Viper's Bite and watch the Necrotic Poison stack count on the target, against Viper Strike alone.
4. Disproved if: Viper's Bite doesn't free the regular Poison slot for Viper Strike, or the Necrotic stacks fall off faster than one cycle adds them.

## Result

Not tested yet.
