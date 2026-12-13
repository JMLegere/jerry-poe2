# Data

Datasets built from cached PoE2DB data for patch line 1.0.

- `challenge-requirements.csv`: one row per challenge (campaign bosses, trials, monsters by rarity per act and map tier band) with the challenge's facts and what any character needs to beat it. Readable view: `challenge-requirements.md`.
- `build-challenge-requirements.js`: rebuilds both files. `node 1.0/data/build-challenge-requirements.js` uses the cache; add `--refetch` after a patch. Standards (kill times, repeated-hit window) are constants at the top.
- `check-character.js`: `node 1.0/data/check-character.js 1.0/characters/<name>.stats.json` writes `<name>-challenge-check.md` beside the stats file. Take the stats from `bin/pob2 summary` and `bin/pob2 what-if config --config-key resistancePenalty --config-value <penalty>`.
