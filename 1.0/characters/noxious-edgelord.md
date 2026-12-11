# noxious-edgelord

- **Class:** Shadow
- **Ascendancy:** Assassin ([notes](../knowledge/assassin.md))
- **Damage:** poison with daggers
- **League:** Conquerors of Wraeclast (assumed; trade uses `--league "Conquerors of Wraeclast"`)
- **Patch:** 1.0.0
- **Level:** not started
- **Campaign route:** [noxious-edgelord-campaign.md](noxious-edgelord-campaign.md) (draft, damage not simulated).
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

## Engine status (2026-12-11, 19:00 UTC)

- The installed pob2 engine is PoB2 0.25.0 data with upstream dev's "1.0 Export" (PathOfBuilding-PoE2 commit d6633d6) laid over it. That adds the 1.0 gems, bases and uniques. Backup of the plain 0.25.0 engine: `~/.local/share/pob4agents2/engine.bak-0.25.0-data28`.
- The 1.0 skills still compute 0 damage: upstream hasn't written their skill templates yet. Viper Strike, Cobra Lash, Viper's Bite and Ethereal Knives have empty `baseFlags` (114 of 283 skills in `act_int.lua`). Skills from before 1.0 still compute (a Lightning Arrow test build gave non-zero DPS).
- Until upstream adds those templates, take poison skill numbers from PoE2DB and mark engine damage `[PoB2未模拟]`. The passive tree, defences and attributes still come from the engine.

## Decision log

- 2026-12-11: Class Shadow, daggers (Jeremy).
- 2026-12-11: Ascendancy Assassin, "i want assassin for sure" (Jeremy).
- 2026-12-11: Damage type poison (Jeremy). Name noxious-edgelord (Jeremy).
- 2026-12-11: Campaign route drafted from PoE2DB and engine tree data, damage not simulated (Jeremy chose this over waiting).
