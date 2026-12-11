# Runic Ward

Patch 1.0.0. Source: https://poe2db.tw/us/Runic_Ward (cached in `../cache/poe2db/runic-ward.md`).

- "A last line of protection, absorbing fatal damage instead of your Life." If damage would take Life to 0, you drop to 1 Life and Runic Ward takes the rest. If it can't absorb the rest, you die.
- It doesn't absorb ordinary damage, and doesn't stop Life loss not caused by taking damage.
- Regenerates 5% per second by default.
- Monsters with Runic Ward can't be Culled.

## So for a tanky build

Runic Ward raises the biggest hit you survive by its amount, once per refill (derived). It doesn't reduce chip damage. Pair it with real mitigation.

## Infiltrator source

Target: Cadigan's Forge: "+1 to maximum Runic Ward per 5 Armour and Evasion on Equipped Body Armour" and "+2 ... per 5 Energy Shield on Equipped Body Armour". The chosen Runeforging skill (Leylines, Remnants of Kalguur, Conductive Runes or Fragments Of The Past) gets 100% increased Runic Ward Cost Efficiency and no Reservation. Two small nodes: 5% increased maximum Runic Ward each. https://poe2db.tw/us/Infiltrator

Engine: pob2 doesn't model Cadigan's Forge yet (pob2 `ground`, 2026-12-11). Do the Runic Ward sum by hand from the body armour's numbers.
