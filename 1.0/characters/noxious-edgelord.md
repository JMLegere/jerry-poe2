# noxious-edgelord

- **Class:** Shadow
- **Ascendancy:** Assassin ([notes](../knowledge/assassin.md))
- **Damage:** poison with daggers
- **League:** Conquerors of Wraeclast (assumed; trade uses `--league "Conquerors of Wraeclast"`)
- **Patch:** 1.0.0
- **Level:** not started
- **Build links:** none yet. Engine starting point: [noxious-edgelord.xml](noxious-edgelord.xml), a blank level 1 Shadow Assassin on the 1.0 tree (`bin/pob2 load --file`).

## Goal

First 1.0 character, focused on daggers. Jeremy's priorities, all checked: tanky, smooth campaign, cheap mapping, bossing, cheap.

## Open choices

- **Main poison skills:** Viper Strike, then Cobra Lash or Viper's Bite to turn Poison into Necrotic Poison under Lethal Venom. Not settled. See [poison](../knowledge/poison.md), [shadow-dagger-skills](../knowledge/shadow-dagger-skills.md).
- **Ascendancy node order:** not chosen.

## Current problems

None yet.

## Known limits

- pob2 doesn't model Assassin nodes (Lethal Venom, Reaper's Touch, Killstreak, Dark Fortune, Prospero's Coins) as of 2026-12-11. Treat engine numbers with these nodes as provisional.
- Default poison limit per target is unknown (see [poison](../knowledge/poison.md)).

## Engine status (2026-12-11)

- pob2 0.25.0 loads a Shadow Assassin on the 1.0 passive tree. It flags about 15.8% of new 1.0 passive lines as not parsed yet.
- pob2 has no data for 1.0 skill gems yet: no skill data for Viper Strike or Cobra Lash in the engine's `Data/Skills`. It says 1.0 gems and items wait on a post-launch data unpack (poe2-v0.2.0).
- Until then, a campaign plan can't have engine numbers for the poison skills. Run `bin/pob2 update`, then plan.

## Decision log

- 2026-12-11: Class Shadow, daggers (Jeremy).
- 2026-12-11: Ascendancy Assassin, "i want assassin for sure" (Jeremy).
- 2026-12-11: Damage type poison (Jeremy). Name noxious-edgelord (Jeremy).
