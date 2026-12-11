# Assassin (Shadow ascendancy)

Patch 1.0.0. Source: https://poe2db.tw/us/Assassin (cached in `../cache/poe2db/assassin.md`).

## Notables

- Lethal Venom: Poisons deal damage 30% faster. Can't add non-Necrotic Poison to a target that has one. Expiring non-Necrotic Poison has 50% chance to return as Necrotic Poison, unscalable 16 seconds. See [poison](poison.md).
- Reaper's Touch: 15% more Damage against Rare and Unique enemies; 1 Reaper's Touch per Power of slain Rares and Uniques.
- Soul Collector: 1 Killstreak per Power of slain enemies.
- Dark Fortune: regenerate 3 Darkness per second; Darkness Remnants grant 5 Shadowcloak. See [darkness](darkness.md).
- Prospero's Blade: unlocks Soul Contracts; Unique Bosses drop Prospero's Coins; equip up to 2.
- Marked for Death: grants Assassin's Mark. First Blood: grants Bloodstalker.
- Into the Shadows: grants Into The Shadows. Choose Veil of Night ("Deflected Hits do not break Stealth") or Elusive Shade ("Deflect all Hits while in Stealth").

## Small nodes

20% Critical Damage Bonus vs Uniques; 1% Life and Mana on kill; 12% Poison Magnitude; 12% Mark effect; 20% Ambush damage; 20% Hit damage vs Uniques; Darkness consumed counts as 8% more; 15% less enemy detection range within 10 metres; 4% movement in Stealth.

## Read

Offence and bossing heavy (more damage vs Rare and Unique, crit vs Unique, poison). Defence is Stealth-based: Shadowcloak and Deflect in Stealth.

pob2 doesn't model these nodes (pob2 `ground`, 2026-12-11).

## Mechanics behind the notables (PoE2DB)

- Reaper's Touch: up to 100. When you Hit a Normal or Magic target you spend 1 to give that Hit Culling Strike with infinite threshold, so it kills outright (derived). All is lost after 10 seconds without gaining any. https://poe2db.tw/us/Reapers_Touch
- Killstreak: grows with kills in an area; milestones are permanent for that area; after 8 seconds without a kill it falls back to the highest milestone. Milestones: 25 = 15% more Evasion and Energy Shield; 60 = 20 Reaper's Touch (once per area); 100 = 5 Life on Opening Blow; 150 = enemies in your Presence are Haunted; 250 = 8% increased Skill Speed; 400 = Intimidate enemies in Presence on kill; 600 = 5% increased crit chance per second up to 40%, reset on crit; 800 = 50% increased Opening Blow threshold; 1000 = Culling Strike against Uniques with 100% increased threshold. https://poe2db.tw/us/Killstreak
- Prospero's Coins: socket into the Assassin's ascendancy tree for bonuses; only obtainable or equippable with Prospero's Blade. PoE2DB lists 242 coin modifiers. https://poe2db.tw/us/Prosperos_Coin
- Soul Contracts: PoE2DB has no page for them (checked /us/Soul_Contracts and /us/Soul_Contract, 404). Open question.
- Assassin's Mark: marks 1 target for 4 seconds; Hits on it cause (25—35)% increased Immobilisation buildup; Immobilising it consumes the Mark and inflicts 10 Critical Weakness with (25—44)% increased Magnitude. https://poe2db.tw/us/Assassins_Mark
- Bloodstalker: enter Stealth and create a Shade; a random nearby enemy becomes your Prey for 8 seconds and others are Deathtouched (less detection range, 10 metres). Killing the Prey recovers 15% of max Life and triggers a dagger that Chains between Deathtouched enemies. Kills reset its cooldown when it has no uses and you aren't in Stealth. Usable mid-skill. https://poe2db.tw/us/Bloodstalker
- Into The Shadows: triggered when you are Hit; enter Stealth, create a Shade, dull enemies' senses within 10 metres for 4 seconds as if Blinded; can't be detected for 2 seconds. https://poe2db.tw/us/Into_The_Shadows
