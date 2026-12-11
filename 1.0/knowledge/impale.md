# Impale

Patch 1.0.0. Sources: https://poe2db.tw/us/Impale, GGG 1.0.0 notes https://pathofexile2.com/community/post/683 (cached in `../cache/`).

- Debuff from Hits. Stores 30% of the Impaling Hit's pre-mitigation Physical damage.
- Attack Hits on an Impaled target Extract one Impale (strongest first) and add its stored damage to the Hit as unscalable Physical damage.
- Default limit 20 Impales per target (60 before 1.0.0).
- Hits that can inflict Impale can't Extract. So one skill applies and a different one extracts.
- Extracting from a Poisoned target: explosion for unscalable Physical damage equal to 20% of stored damage, to the target and others within 1.5 metres, plus Festering Wounds (+2% Poison effect for 4 seconds, up to 20 stacks).
- 1.0.0 removed Impale from the passive tree and added new tree options to invest in it (GGG).

## Dagger skills

- Apply: Ethereal Knives (10—12 projectiles, 100% more Impale Magnitude; from Stealth throws spectral knives that deal no damage but inflict "powerful Spectral Impales" and don't break Stealth). Whirling Blades (20 projectiles, 200% more Impale Magnitude).
- Extract: Blade Vortex (channel; extracts Impales in 6 metres to make orbiting blades; "Cannot Impale").
- Source: https://poe2db.tw/us/Ethereal_Knives, https://poe2db.tw/us/Whirling_Blades, https://poe2db.tw/us/Blade_Vortex

## Infiltrator

- Two small nodes give 15% increased Impale Magnitude each.
- Target: Maligaro's Workshop: "Impales inflicted are Spectral" and Chaos area damage from Extracting inflicts Neurotoxin. Defined below.

## Spectral Impale

"Spectral Impales behave identically to Impale, except that when Extracted they add unscalable Chaos damage instead of Physical damage, and cause an explosion that deals unscalable Chaos damage equal to 60% of the stored damage to the target and all other targets within 1.5 metres." https://poe2db.tw/us/Spectral_Impale

## Neurotoxin

- Chaos damage from Hits can inflict it through certain effects. It builds to 100%, then Immobilises the target for 5 seconds, and the target takes 20% increased Chaos damage meanwhile.
- Base Magnitude: 1% per 5% of the target's Ailment Threshold dealt as Chaos damage. Stacks across Hits; all is lost after 8 seconds without gaining more.
- Targets are immune for 12 seconds after it ends.
- Source: https://poe2db.tw/us/Neurotoxin

Inference: with Maligaro's Workshop, Spectral Impale explosions deal Chaos area damage, so extracting them builds Neurotoxin and can lock enemies down. Not tested.

## Jagged Edge

Spirit gem tier 4. While active, extracting Impales coats your melee weapons in shards; each shard adds (1—3) to (2—4) Physical damage to Melee Hits, up to (5—21) shards, 8 seconds each. https://poe2db.tw/us/Jagged_Edge
