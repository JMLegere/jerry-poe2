# Darkness and Shadowcloak

Patch 1.0.0. Sources: https://poe2db.tw/us/Darkness, https://poe2db.tw/us/Shadowcloak, https://poe2db.tw/us/Cloak_of_Darkness (cached in `../cache/poe2db/`).

## Darkness

- Resource. Ambushing Attacks expend all of it and deal 2% more damage per Darkness expended.
- Default maximum 30, so a full expend is 60% more damage (2% × 30, derived).
- Decays only if you gain none for 30 seconds.
- Darkness and Rage compete: gaining one makes you lose the other if both don't fit.
- Ways to gain Darkness (PoE2DB skill and node text):
  - Grasp of Darkness: inflicts Engulfed in Darkness (6 seconds). The target explodes if killed, Immobilised or the debuff is Consumed, leaving a Remnant that grants 3 Darkness when collected (Remnants last 12 seconds). Triggered by Blade of Night, Null Trap and Duplicity. https://poe2db.tw/us/Grasp_of_Darkness
  - Assassin Dark Fortune: regenerate 3 Darkness per second.
  - Grim Bargain (spirit gem tier 8): regenerate 3 Darkness per second if you've dealt a Critical Hit recently; Darkness consumed counts as (10—22)% more. https://poe2db.tw/us/Grim_Bargain
  - Modifier seen on PoE2DB's Darkness page: "Gain 1 Darkness on Hit with Chaos Skills". Its source item or node is not checked.

## Shadowcloak

- Stacking buff, infinite duration. Each stack: you take -1 pre-mitigation Physical damage from Hits. You lose stacks equal to the damage mitigated.
- Source on the Assassin: Dark Fortune, "Darkness Remnants you create also grant 5 Shadowcloak" plus "Regenerate 3 Darkness per second".

## Skills that use it

- Cloak of Darkness (spirit gem tier 14): while active, Darkness you consume becomes Guard, (10—22) Guard per Darkness, 4-second duration. See [guard](guard.md).
- Whirling Blades fires 1 extra projectile per Darkness expended when Ambushing.
- Eclipse builds Glory from Darkness gained. At 100 Glory every Attack counts as used from Stealth, but Darkness drains faster and faster until the skill ends.
