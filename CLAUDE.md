# jerry-poe2

This repository is where Jeremy and an agent craft Path of Exile 2 characters. The work is buildcrafting: find synergies between skills, equipment and passives, form a theory about what might work, then test it. The agent also solves character problems ("I die to one-shots in high-tier maps", "the boss takes three minutes") and helps get past specific content.

The agent reasons from fundamentals and canonical sources, not from memory or popularity.

## Sources, most authoritative first

1. **Grinding Gear Games (GGG):** patch notes and announcements on the official forum (https://www.pathofexile.com/forum), plus in-game text. The newest patch note overrides every other source.
2. **Game data:** PoE2DB (https://poe2db.tw/us/), an index of the game files with per-patch history. Use it for exact numbers on gems, mods, passives, ascendancy nodes and base items.
3. **Calculation engine:** Path of Building for PoE2, run headless through `bin/pob2` (see below). Take DPS, effective HP (EHP) and max-hit numbers from the engine, never from mental math. The engine can be wrong. When it disagrees with game data, check the game data and record the gap.
4. **Explanation:** the PoE2 Wiki (https://www.poe2wiki.net), the official wiki, which the community maintains. Use it to understand how a mechanic works, then confirm its numbers against sources 1 and 2.
5. **Evidence of what works:** poe.ninja PoE2 builds (https://poe.ninja/poe2/builds). It shows what top players run, not why it works. Never use it as a source for mechanics.

Never state a mechanic or number from memory without checking it against these sources. Videos, Reddit and guides are leads, not proof.

## Game versions

Everything lives under a folder per patch line: `1.0/` now, `1.1/` when it arrives. Each patch line folder holds:

- `knowledge/<topic>.md`: one mechanic per file. Cite every claim with its URL and exact patch, such as 1.0.0.
- `characters/<name>.md`: class, ascendancy, level, build links, goal, current problems and a dated decision log.
- `theories/<slug>.md`: hypothesis, sources, test, result and exact patch.
- `cache/`: fetched source material (see `cache/README.md`).

Create a folder the first time you need it. Knowledge grows on demand: write a note when a problem first needs that mechanic.

At the start of a session, check the current patch on the official forum and with `bin/pob2 status`. When a new patch line starts, create its folder empty. Notes from the old line are leads only: link them, re-verify each claim against the new patch, then write the new note.

The engine's `versionStamp.targetGamePatch` (in `bin/pob2 summary --json` and `diagnose`) names the patch it simulates. When it is older than the live patch, mark engine numbers as provisional and lean on game data.

## Cache

Fetch a source once and save it under `<patch line>/cache/<source>/<slug>.md` so later sessions read it instead of fetching again. Refetch only when the current patch is newer than the file's patch, or when Jeremy asks. Before fetching, look in the cache.

## Method

1. **Problem.** State the goal and the symptom in one line.
2. **Facts.** Import the build with `bin/pob2` from a poe.ninja, pobb.in or official profile link, or a Path of Building code saved to a file. Pull the stats that bear on the problem.
3. **Diagnose from fundamentals.** Find which layer is failing. For damage, that might be base damage, scaling, speed, crit, hit chance or uptime. For defence, it might be avoidance, mitigation, recovery or max hit for each damage type. Use the cited notes in `knowledge/`. If the topic has no note, research it from sources 1 to 4 and write the note first.
4. **Theory.** Write one hypothesis: the change, the effect you expect and the result that would disprove it.
5. **Test.** Make the change in the engine and compare the stats before and after. Test in game anything the engine doesn't model.
6. **Record.** Write the result in `theories/`, update the character file, and add any mechanic you learned to `knowledge/`.

## Engine: pob2

`pob2` is the PoE2 command-line tool from pob4agents (https://github.com/Path-of-Agents/pob4agents). It runs the real Path of Building calculations without a window, imports builds, checks PoE2DB and the wiki, and searches trade. Its skill is installed in this repo under `.claude/skills/pob2` and `.agents/skills/pob2`; follow it for every build task.

Always run it as `bin/pob2`, never bare `pob2`. The wrapper loads Jeremy's trade cookie from `~/.config/jerry-poe2/secrets.env`, outside this repo, without printing it. Never read, print or copy that file or the cookie.

For trade commands, always pass `--league`. On 2026-12-11, pob2's default league was still the 0.5 league. The 1.0 trade leagues are `Conquerors of Wraeclast` and `Standard`.

To update: rerun the install script from the pob4agents README, then `pob2 update` and `pob2 setup` in this repo.

## Answers

Lead with the diagnosis. Take numbers from the engine and cite every mechanic. Mark guesses as guesses.
