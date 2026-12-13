# noxlitte: check against the challenge requirements

Stats taken 2026-12-13 at level 21 from the engine (bin/pob2 summary and what-if config resistancePenalty on 1.0/characters/noxlitte.pob.txt; quest reward toggles left off as imported). Requirements: [challenge-requirements](../data/challenge-requirements.md). Built by `1.0/data/check-character.js`; do not edit by hand.

- **One-shot:** the largest hit of that type mix the character survives, against the challenge's biggest hit. Evasion not counted.
- **Repeated hits:** raw damage in 4 seconds × the monster's chance to hit this Evasion, against the same survivable size. Recovery not counted.
- **Damage:** unknown wherever the engine can't simulate the character's main skill.
- Only stages with a recorded resistance penalty are checked: -10, -20.

One-shot and repeated-hit checks: 48 pass, 8 fail, 0 unknown. Damage and Accuracy: unknown for every row.

## Act 2 (penalty -10)

| Challenge | Biggest hit | You survive | One-shot | Repeated hits | DPS needed | Accuracy needed |
| --- | --- | --- | --- | --- | --- | --- |
| Rathbreaker | 220 Physical 100% | 512 | pass | pass (89 taken vs 512) | 310 (yours: unknown) | 154 (yours: unknown) |
| Rudja, the Dread Engineer | 188 Physical 100% | 512 | pass | pass (113 taken vs 512) | 435 (yours: unknown) | 173 (yours: unknown) |
| Balbala, the Traitor | 241 Physical 60% + Fire 40% | 492 | pass | pass (78 taken vs 512) | 407 (yours: unknown) | 183 (yours: unknown) |
| Jamanra, the Risen King | 273 Lightning 70% + Physical 30% | 477 | pass | pass (164 taken vs 512) | 802 (yours: unknown) | 192 (yours: unknown) |
| Kabala, Constrictor Queen | 232 Physical 100% | 512 | pass | pass (186 taken vs 512) | 710 (yours: unknown) | 202 (yours: unknown) |
| Ekbab, Ancient Steed | 148 Physical 100% | 512 | pass | pass (105 taken vs 512) | 590 (yours: unknown) | 212 (yours: unknown) |
| Zalmarath, the Colossus | 227 Physical 100% | 512 | pass | pass (44 taken vs 512) | 885 (yours: unknown) | 212 (yours: unknown) |
| Azarian, the Forsaken Son | 229 Physical 100% | 512 | pass | pass (124 taken vs 492) | 810 (yours: unknown) | 222 (yours: unknown) |
| Tor Gul, the Defiler | 409 Fire 50% + Physical 50% | 487 | pass | pass (436 taken vs 487) | 1720 (yours: unknown) | 297 (yours: unknown) |
| Jamanra, the Abomination | 439 Physical 65% + Lightning 35% | 494 | pass | pass (148 taken vs 512) | 3695 (yours: unknown) | 309 (yours: unknown) |
| Normal monster, level 32 | 78 (Physical assumed) | 512 | pass | pass (161 taken vs 512) | 1366 (yours: unknown) | 320 (yours: unknown) |
| Magic monster, level 32 | 78 (Physical assumed) | 512 | pass | pass (161 taken vs 512) | 1129 (yours: unknown) | 320 (yours: unknown) |
| Rare monster, level 32 | 78 (Physical assumed) | 512 | pass | pass (161 taken vs 512) | 1366 (yours: unknown) | 320 (yours: unknown) |

## Act 3 (penalty -20)

| Challenge | Biggest hit | You survive | One-shot | Repeated hits | DPS needed | Accuracy needed |
| --- | --- | --- | --- | --- | --- | --- |
| Rootdredge | 177 Physical 100% | 512 | pass | pass (221 taken vs 512) | 1696 (yours: unknown) | 332 (yours: unknown) |
| Mighty Silverfist | 769 Physical 100% | 512 | FAIL | pass (81 taken vs 512) | 1909 (yours: unknown) | 344 (yours: unknown) |
| Xyclucian, the Chimera | 375 Physical 100% | 512 | pass | pass (323 taken vs 512) | 2564 (yours: unknown) | 368 (yours: unknown) |
| Blackjaw, the Remnant | 483 Physical 100% | 512 | pass | pass (381 taken vs 473) | 2530 (yours: unknown) | 380 (yours: unknown) |
| Zicoatl, Warden of the Core | 541 Lightning 100% | 425 | FAIL | pass (296 taken vs 512) | 2990 (yours: unknown) | 392 (yours: unknown) |
| Ignagduk, the Bog Witch | 263 Physical 100% | 512 | pass | pass (390 taken vs 512) | 3488 (yours: unknown) | 417 (yours: unknown) |
| Mektul, the Forgemaster | 638 Fire 70% + Physical 30% | 448 | FAIL | pass (305 taken vs 512) | 3924 (yours: unknown) | 430 (yours: unknown) |
| The Queen of Filth | 656 Physical 100% | 512 | FAIL | pass (486 taken vs 512) | 3767 (yours: unknown) | 430 (yours: unknown) |
| Ketzuli, High Priest of the Sun | 519 Fire 100% | 425 | FAIL | pass (421 taken vs 512) | 4070 (yours: unknown) | 443 (yours: unknown) |
| Viper Napuatzi | 491 Physical 100% | 512 | pass | pass (332 taken vs 512) | 4393 (yours: unknown) | 456 (yours: unknown) |
| Doryani, Royal Thaumaturge | 702 Lightning 100% | 425 | FAIL | pass (117 taken vs 425) | 5873 (yours: unknown) | 484 (yours: unknown) |
| Doryani's Triumph | 1142 Physical 100% | 512 | FAIL | FAIL (1263 taken vs 512) | 7474 (yours: unknown) | 484 (yours: unknown) |
| Normal monster, level 44 | 125 (Physical assumed) | 512 | pass | pass (279 taken vs 512) | 3410 (yours: unknown) | 470 (yours: unknown) |
| Magic monster, level 44 | 125 (Physical assumed) | 512 | pass | pass (279 taken vs 512) | 2819 (yours: unknown) | 470 (yours: unknown) |
| Rare monster, level 44 | 125 (Physical assumed) | 512 | pass | pass (279 taken vs 512) | 3410 (yours: unknown) | 470 (yours: unknown) |
