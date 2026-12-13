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
- **Dual wielding cuts both ways (derived, untested).** For Viper Strike, the second weapon's Hit lands on a target that already has the first Hit's regular Poison, so Lethal Venom blocks its Poison and the first Hit is 30% weaker. For Viper's Bite, both Hits inflict Necrotic Poison, which has no limit, so two Hits at 35% less each beat one. Before Lethal Venom, dual wielding helps both.

## Test

1. In SolvedExile: compare Viper Strike and Viper's Bite Poison numbers with one dagger against two, with and without Lethal Venom. Check whether it models Lethal Venom at all.
2. In game, after the Act 3 gem: on a boss, alternate Viper Strike and Viper's Bite and watch the Necrotic Poison stack count on the target, against Viper Strike alone.
3. Disproved if: Viper's Bite doesn't free the regular Poison slot for Viper Strike, or the Necrotic stacks fall off faster than one cycle adds them.

## Result

Not tested yet.
