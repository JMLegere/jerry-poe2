# Dual wielding

Patch 1.0.0. Sources: https://poe2db.tw/us/Dual_Wielding, GGG 1.0.0 notes https://pathofexile2.com/community/post/683, skill pages on PoE2DB (cached in `../cache/poe2db/shadow-dagger-skills.md`), the engine's 1.0 passive tree.

## Rules

- Two Martial Weapons, one in each hand. Dual wielding gives no bonus by itself. Attacks that don't say otherwise alternate weapons each use.
- 1.0.0: attacks that hit with both weapons in one use use the average attack speed of both.
- Triggered attacks from a weapon Hit use that weapon's damage; other triggered attacks alternate.

## Dagger skills that say how they dual wield

- **Viper Strike:** both weapons Hit separately with 30% less damage; targets can hold +1 Poison from this skill.
- **Viper's Bite:** both weapons Hit separately with 35% less damage. Its Poison is Necrotic.
- Blade of Night, Cobra Lash, Blade Vortex: both weapons hit with 30% more attack speed.
- Ethereal Knives, Whirling Blades: 35% more projectiles, split between weapons.
- Shadow Assault: first and third strikes hit separately with both weapons.

## Passive tree support

One cluster supports it, about 15 points from a Shadow start that heads for the poison notables (engine's 1.0 tree): four small nodes of 10% increased Attack Damage while dual wielding, three of 3% increased Attack Speed, Blade Flurry (8% increased Attack Speed) and Cross Strike (20% increased Accuracy, 3% Movement Speed). Dagger nodes (12% increased Damage, 3% Attack Speed, 20% Critical Damage Bonus with Daggers) work with one dagger too.

## With Poison

See [poison](poison.md) for the Poison limit. Whether two daggers beat one depends on how many regular Poisons the target can hold, because each Viper Strike Hit is 30% weaker but brings its own Poison. Worked through for an Assassin in [viper-strike-vipers-bite-loop](../theories/viper-strike-vipers-bite-loop.md).
