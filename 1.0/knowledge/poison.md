# Poison and Necrotic Poison

Patch 1.0.0. Sources: https://poe2db.tw/us/Poison, https://poe2db.tw/us/Necrotic_Poison, GGG 1.0.0 notes https://pathofexile2.com/community/post/683 (cached in `../cache/`).

## Poison

- Chaos damage over time, 4 seconds by default (2 before 1.0.0). Bypasses Energy Shield.
- Base Magnitude: Chaos damage per second equal to 20% of the pre-mitigation Physical and Chaos damage of the Hit. So one default Poison deals 80% of that Hit's Physical and Chaos damage over 4 seconds (20% × 4, derived).
- Damage modifiers don't change Magnitude after it's set. Enemy-side changes to mitigation (such as Shock) do apply; Hit-only modifiers (such as Penetration) don't.
- Needs an explicit Poison chance; damage alone never poisons.
- A target can hold a limited number of your regular Poisons at once. The default appears to be **one**: a 1.0 guide states "a limit of one poison per target (two from Viper Strike while dual wielding)" (https://guides-factory.com/guides/poe2-assassin-dagger-build, December 2026), and every source of more is worded "+1 of your Poisons at the same time". PoE2DB's Poison, Necrotic Poison and Ailments pages don't state the default. Confidence: medium; check in game by watching the Poison count on a target.
- Sources of more: Escalating Poison support (+1 for the supported skill, 20% less Poison duration), Viper Strike while dual wielding (+1 for that skill), Stacking Toxins and Building Toxins notables, a Martial Weapon modifier (+1, Poisons deal damage 10% slower).
- 1.0.0 removed Poison sources from the passive tree, Poison chance from jewels and corruptions, and Poison I-III supports. GGG: "harder to inflict but more powerful."

## Necrotic Poison

- Same as Poison but doesn't count toward the limit, so any number can stack on a target. Can't be Spread.
- Gas Clouds apply only one Necrotic Poison per target at a time.

## Dagger interactions

- Viper Strike: Hits inflict Poison, 120% more Poison Magnitude; dual wielding allows +1 Poison from this skill. https://poe2db.tw/us/Viper_Strike
- Cobra Lash: first Hit on a target with non-Necrotic Poison "removes that Poison to inflict that many Necrotic Poisons"; can't otherwise poison. https://poe2db.tw/us/Cobra_Lash
- Assassin Lethal Venom: Poisons deal damage 30% faster; can't add a non-Necrotic Poison to a target that already has one; expiring non-Necrotic Poison has 50% chance to come back as Necrotic Poison lasting an unscalable 16 seconds. https://poe2db.tw/us/Assassin
- Viper Strike's Virulent Burst: explosion, 1.5 metres, Hits inflict Poison with 200% more Magnitude. https://poe2db.tw/us/Virulent_Burst
- Viper's Bite (tier 9): if the target is Poisoned, all its regular Poison becomes Necrotic and the duration refreshes. Its own Poison is Necrotic with 50% more Magnitude. Necrotic Poison worth at least 10% of the target's Ailment Threshold lures a serpent that hits and adds more Necrotic Poison. https://poe2db.tw/us/Vipers_Bite
- Pestilent Volley (tier 3): knives lodged in a Poisoned enemy create a Gas Cloud (8 seconds) that spreads that enemy's strongest Poison to others in the cloud as Necrotic Poison; a Detonator makes the cloud explode. Converts 100% of Physical damage to Fire. https://poe2db.tw/us/Pestilent_Volley
- Extracting Impale from a Poisoned target explodes and inflicts Festering Wounds: Poison has 2% more Effect per Wound, up to 20, 4 seconds each (PoE2DB says "more"; GGG's notes say "increases"). https://poe2db.tw/us/Festering_Wounds. See [impale](impale.md).

## Theory lead (not tested)

Under Lethal Venom, a target holds one regular Poison at a time. Cobra Lash or Viper's Bite turns that Poison into Necrotic Poison, which frees the slot for Viper Strike to poison again. That loop may be how Assassin poison scales. Test before relying on it.
