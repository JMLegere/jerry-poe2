# Poison and Necrotic Poison

Patch 1.0.0. Sources: https://poe2db.tw/us/Poison, https://poe2db.tw/us/Necrotic_Poison, GGG 1.0.0 notes https://pathofexile2.com/community/post/683 (cached in `../cache/`).

## Poison

- Chaos damage over time, 4 seconds by default (2 before 1.0.0). Bypasses Energy Shield.
- Base Magnitude: Chaos damage per second equal to 20% of the pre-mitigation Physical and Chaos damage of the Hit. So one default Poison deals 80% of that Hit's Physical and Chaos damage over 4 seconds (20% × 4, derived).
- Damage modifiers don't change Magnitude after it's set. Enemy-side changes to mitigation (such as Shock) do apply; Hit-only modifiers (such as Penetration) don't.
- Needs an explicit Poison chance; damage alone never poisons.
- A target can hold a limited number of your Poisons at once. Items and skills add "+1 of your Poisons at the same time". The default number is not in the help text (open question).
- 1.0.0 removed Poison sources from the passive tree, Poison chance from jewels and corruptions, and Poison I-III supports. GGG: "harder to inflict but more powerful."

## Necrotic Poison

- Same as Poison but doesn't count toward the limit, so any number can stack on a target. Can't be Spread.
- Gas Clouds apply only one Necrotic Poison per target at a time.

## Dagger interactions

- Viper Strike: Hits inflict Poison, 120% more Poison Magnitude; dual wielding allows +1 Poison from this skill. https://poe2db.tw/us/Viper_Strike
- Cobra Lash: first Hit on a target with non-Necrotic Poison "removes that Poison to inflict that many Necrotic Poisons"; can't otherwise poison. https://poe2db.tw/us/Cobra_Lash
- Assassin Lethal Venom: Poisons deal damage 30% faster; can't add a non-Necrotic Poison to a target that already has one; expiring non-Necrotic Poison has 50% chance to come back as Necrotic Poison lasting an unscalable 16 seconds. https://poe2db.tw/us/Assassin
- Extracting Impale from a Poisoned target explodes and stacks Festering Wounds (+2% Poison effect each, up to 20). See [impale](impale.md).

## Theory lead (not tested)

Under Lethal Venom, a target holds one regular Poison at a time. Cobra Lash turns that Poison into Necrotic Poison, which frees the slot for Viper Strike to poison again. That loop may be how Assassin poison scales. Test before relying on it.
