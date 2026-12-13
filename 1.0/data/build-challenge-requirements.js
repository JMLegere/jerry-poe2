#!/usr/bin/env node
// Builds 1.0/data/challenge-requirements.csv and .md from PoE2DB.
// Usage: node 1.0/data/build-challenge-requirements.js [--refetch]
// Boss facts are cached in 1.0/cache/poe2db/boss-facts.json; pass --refetch after a patch.
const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");
const cacheFile = path.join(root, "cache/poe2db/boss-facts.json");
const levelFile = path.join(root, "cache/poe2db/monster-stats-by-level.md");

// ---- Standards (Jeremy, 2026-12-13) ----
const KILL_TIME = { boss: 30, rare: 4, magic: 1.5, normal: 0.5 }; // seconds
const SUSTAIN_SECONDS = 4; // repeated-hit check window; not a sourced number
// ---- Game constants (PoE2DB Monster page, patch 1.0.0) ----
const LIFE_MULT = { normal: 1, magic: 2.48, rare: 8, boss: 29 }; // +148%, +700%, +2800%
const UNIQUE_DAMAGE_MULT = 0.65; // monster_rarity_damage_+%_final = -35 for Unique
const PENALTY = [[65, 60], [60, 50], [54, 40], [45, 30], [33, 20], [16, 10], [1, 0]]; // PoE2DB Waystones

const BOSSES = {
  1: ["The Bloated Miller", "Beira of the Rotten Pack", "The Devourer", "The Rust King", "The Rotten Druid", "Lachlann of Endless Lament", "Draven, the Eternal Praetor", "Asinia, the Praetor's Consort", "The Crowbell", "The King in the Mists", "The Executioner", "Candlemass, the Living Rite", "Count Geonor"],
  2: ["Rathbreaker", "Rudja, the Dread Engineer", "Balbala, the Traitor", "Jamanra, the Risen King", "Kabala, Constrictor Queen", "Ekbab, Ancient Steed", "Zalmarath, the Colossus", "Azarian, the Forsaken Son", "Tor Gul, the Defiler", "Jamanra, the Abomination"],
  3: ["Rootdredge", "Mighty Silverfist", "Xyclucian, the Chimera", "Blackjaw, the Remnant", "Zicoatl, Warden of the Core", "Ignagduk, the Bog Witch", "Mektul, the Forgemaster", "The Queen of Filth", "Ketzuli, High Priest of the Sun", "Viper Napuatzi", "Doryani, Royal Thaumaturge", "Doryani's Triumph"],
  4: ["The Blind Beast", "Krutog, Lord of Kin", "Great White One", "Diamora, the Song of Death", "Captain Hartlin", "Scourge of the Skies", "The Prisoner", "Yama The White", "Benedictus, First Herald of Utopia", "Tavakai, the Chieftain"],
  5: ["Odyg, the Watch Sergeant", "Ursea, Matron of the Slumborn", "The Vermin Lord", "The Profane Colossus", "Thrax, Cyclops of Trarthus", "Phanos, Last Disciple of Auria", "Caelus, Blighted Knight", "Heart of the Blight", "Siro, the Tortured Beast", "Armando, the Showman", "Paulius, Protector of the Nine", "Nero, Pontifex of Utopia", "Magnus, Gavel of the Saviour", "Lumerius, the Saviour"],
  6: ["Asala, the Divine Sekhema", "Doryani, the Prodigium", "Tavakai, the Ngakuramakoi", "Oriana, the Fractured", "The Beast"],
};
const ACT_BOSS = new Set(["Count Geonor", "Jamanra, the Abomination", "Doryani, Royal Thaumaturge", "Tavakai, the Chieftain", "Lumerius, the Saviour", "The Beast"]);
const ACT_END_LEVEL = { 1: 15, 2: 32, 3: 44, 4: 53, 5: 60, 6: 64 };
// Highest Damage% and Life% among monsters PoE2DB names on each act page (see knowledge/act-bosses-and-challenges.md).
const ACT_HEAVY = { 1: ["Gargoyle Demon", 405, 300], 2: ["Drudge Osseodon", 275, 250], 3: ["Filthy First-born", 250, 250], 4: ["Bloated Anchorman", 250, 250], 5: ["Forgotten Mauler", 250, 438], 6: ["Tangible Impulse", 275, 619] };
const ACT_ELEMENTS = { 1: "Chaos, Lightning, Fire", 2: "Lightning, Fire, Cold", 3: "Fire, Lightning", 4: "Cold, Lightning, Fire", 5: "Lightning, Fire, Chaos", 6: "Fire, Lightning, Cold, Chaos" };
const MAP_BANDS = [["Maps tier 1-5", 69], ["Maps tier 6-10", 74], ["Maps tier 11-15", 79], ["Maps tier 16", 80]];

const sleep = ms => new Promise(r => setTimeout(r, ms));
const clean = s => s.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "");
const ent = s => s.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#39;|&#x27;/g, "'");
const toLines = h => ent(clean(h).replace(/<\/(tr|p|div|li|h\d|table|ul|td|th)>/g, "\n").replace(/<br\s*\/?>/g, "\n").replace(/<[^>]+>/g, "")).replace(/[ \t]+/g, " ").split("\n").map(s => s.trim()).filter(Boolean);
const toRows = h => ent(clean(h).replace(/<\/tr>/g, "\n").replace(/<\/t[dh]>/g, " | ").replace(/<[^>]+>/g, "")).replace(/[ \t]+/g, " ").split("\n").map(s => s.trim()).filter(Boolean);
async function get(url) {
  const r = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
  return r.text();
}

function loadLevels() {
  const by = {};
  for (const l of fs.readFileSync(levelFile, "utf8").split("\n")) {
    const c = l.split("|").map(s => s.trim());
    if (/^\d+$/.test(c[1])) by[+c[1]] = { dmg: +c[2], eva: +c[3], acc: +c[4], life: +c[5] };
  }
  if (Object.keys(by).length < 80) throw new Error("monster level table missing; run the benchmark cache step first");
  return by;
}
const penaltyAt = lv => PENALTY.find(([min]) => lv >= min)[1];

const TAG_LINE = /^[A-Z][A-Za-z0-9]*(?:, [A-Z][A-Za-z0-9]*)*$/;
const isTagLine = l => TAG_LINE.test(l) && /(^|, )(Attack|Spell)(,|$)/.test(l);

// Parse every variant on a PoE2DB monster page (campaign and map versions share one page).
function parseBossPage(html) {
  const L = toLines(html);
  const lifeIdx = L.map((l, i) => (l === "Life" && /^\d+%$/.test(L[i + 1] || "") ? i : -1)).filter(i => i >= 0);
  if (!lifeIdx.length) return { error: "no stat block" };
  const pctNum = v => (v === undefined ? null : parseFloat(v.replace(/[+%]/g, "")));
  const variants = lifeIdx.map((start, k) => {
    const S = L.slice(start, lifeIdx[k + 1] || L.length);
    const after = label => { const i = S.indexOf(label); return i >= 0 ? S[i + 1] : undefined; };
    const ri = S.indexOf("Resistance");
    const res = ri >= 0 ? S.slice(ri + 1, ri + 5).map(pctNum) : [null, null, null, null];
    const v = { metadata: after("Metadata") || "", lifePct: pctNum(after("Life")), damagePct: pctNum(after("Damage")), res: { fire: res[0], cold: res[1], lightning: res[2], chaos: res[3] } };
    const blocks = [];
    let cur = null;
    for (let i = 0; i < S.length; i++) {
      const l = S[i];
      if (isTagLine(l)) { cur = { id: S[i - 1], mult: 100, conv: {}, deals: {}, basic: false }; blocks.push(cur); continue; }
      if (!cur) continue;
      let m;
      if (l === "Basic Attack") cur.basic = true;
      else if ((m = /^Base Damage: ([\d.]+)[—-]([\d.]+)/.exec(l))) cur.base = [+m[1], +m[2]];
      else if ((m = /^Attack Damage: ([\d.]+)%/.exec(l))) cur.mult = +m[1];
      else if ((m = /^(?:Attack|Cast) Time: ([\d.]+) sec/.exec(l))) cur.time = +m[1];
      else if ((m = /^Converts (\d+)% of Physical damage to (\w+) damage/i.exec(l))) cur.conv[cap(m[2])] = +m[1];
      else if ((m = /^Deals ([\d.]+) to ([\d.]+) (\w+) Damage/.exec(l))) { const k2 = cap(m[3]); cur.deals[k2] = cur.deals[k2] || [0, 0]; cur.deals[k2][0] += +m[1]; cur.deals[k2][1] += +m[2]; }
    }
    v.skills = blocks.map(skillOf).filter(Boolean);
    const baseBlock = blocks.find(x => x.base);
    v.baseAvg = baseBlock ? (baseBlock.base[0] + baseBlock.base[1]) / 2 : null;
    const text = S.join("\n").replace(/bleeding_moving_damage[^\n]*/g, "");
    v.ailments = ["Freeze", "Chill", "Ignite", "Shock", "Electrocute", "Bleed", "Poison", "Curse", "Maim", "Corrupted Blood", "Blind"].filter(k => new RegExp(`\\b${k}`, "i").test(text));
    return v;
  });
  return { variants };
}
const cap = s => s[0].toUpperCase() + s.slice(1).toLowerCase();
// Attacks keep their multiplier (hit size is computed later at the area's level); spells keep the page's stated damage.
function skillOf(b) {
  if (b.base) {
    const types = {}; let rest = 100;
    for (const [k, v] of Object.entries(b.conv)) { const p = Math.min(v, rest); types[k] = p; rest -= p; }
    if (rest > 0) types.Physical = rest;
    return { id: b.id, kind: "attack", basic: b.basic, mult: b.mult, time: b.time || null, types };
  }
  const els = Object.keys(b.deals);
  if (!els.length) return null;
  const max = els.reduce((s, k) => s + b.deals[k][1], 0), avg = els.reduce((s, k) => s + (b.deals[k][0] + b.deals[k][1]) / 2, 0);
  const types = {}; for (const k of els) types[k] = Math.round(100 * b.deals[k][1] / max);
  return { id: b.id, kind: "spell", basic: false, max, avg, time: b.time || null, types };
}

async function fetchFacts(refetch) {
  if (!refetch && fs.existsSync(cacheFile)) return JSON.parse(fs.readFileSync(cacheFile, "utf8"));
  const out = { fetched: new Date().toISOString().slice(0, 10), bosses: {} };
  for (const act of Object.keys(BOSSES)) {
    const h = await get(`https://poe2db.tw/us/Act_${act}`);
    const links = {};
    for (const m of clean(h).matchAll(/<a[^>]*href="([^"#?]+)"[^>]*>([^<]{3,60})<\/a>/g)) { const t = ent(m[2]).trim(); links[t] ??= m[1]; }
    const rows = toRows(h).filter(l => /^[^|]{3,40} \| \d{1,2} \|/.test(l)).map(l => l.split("|").map(s => s.trim()));
    for (const name of BOSSES[act]) {
      const row = rows.find(c => (c[2] || "").includes(name));
      const rec = { act: +act, name, area: row ? row[0] : null, areaLevel: row ? +row[1] : null };
      const href = links[name];
      if (!href) { rec.error = "no link on act page"; out.bosses[name] = rec; continue; }
      rec.url = href.startsWith("http") ? href : "https://poe2db.tw" + (href.startsWith("/") ? href : "/us/" + href);
      await sleep(400);
      try { Object.assign(rec, parseBossPage(await get(rec.url))); } catch (e) { rec.error = e.message; }
      out.bosses[name] = rec;
      process.stderr.write(`fetched ${name}\n`);
    }
  }
  fs.writeFileSync(cacheFile, JSON.stringify(out, null, 1));
  return out;
}

const r0 = n => (n === null || n === undefined || Number.isNaN(n) ? "" : String(Math.round(n)));
const typeStr = t => Object.entries(t).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}%`).join(" + ");

function buildRows(facts, levels) {
  const rows = [];
  const nearestLevel = dmg => +Object.keys(levels).reduce((best, lv) => (Math.abs(levels[lv].dmg - dmg) < Math.abs(levels[best].dmg - dmg) ? lv : best));
  const common = lv => ({ monster_accuracy: levels[lv].acc, accuracy_to_never_miss: Math.ceil(1.2 * levels[lv].eva), resist_penalty: -penaltyAt(lv), resist_needed_for_cap: 75 + penaltyAt(lv) });
  for (const b of Object.values(facts.bosses)) {
    const row = { kind: ACT_BOSS.has(b.name) ? "act boss" : "boss", stage: `Act ${b.act}`, name: b.name, area: b.area || "", area_level: b.areaLevel ?? "", notes: [], source: b.url || "" };
    const all = (b.variants || []).filter(v => v.lifePct);
    if (b.error || !all.length || !b.areaLevel) { row.notes.push(`unknown: ${b.error || "no stats on PoE2DB page"}`); rows.push(row); continue; }
    const lv = b.areaLevel;
    // Pick the campaign variant: not a map, cruel or minion version; data level closest to the area level; first listed wins ties.
    for (const x of all) x.level = x.baseAvg && x.damagePct ? nearestLevel(x.baseAvg / (x.damagePct / 100)) : null;
    const usable = all.filter(x => !/Map|CRUEL|Minion/i.test(x.metadata));
    const pool = usable.length ? usable : all;
    const dist = x => (x.level === null ? 0 : Math.abs(x.level - lv));
    const pick = list => list.reduce((a, c) => (dist(c) < dist(a) ? c : a));
    const v = pick(pool);
    const withSkills = pool.filter(x => (x.skills || []).length);
    const hv = (v.skills || []).length ? v : withSkills.length ? pick(withSkills) : v; // variant used for hit data
    row.level = lv; row.data_level = hv.level ?? ""; row.life_pct = v.lifePct; row.damage_pct = v.damagePct;
    row.life = levels[lv].life * v.lifePct / 100 * LIFE_MULT.boss;
    row.kill_time_s = KILL_TIME.boss; row.dps_required = row.life / KILL_TIME.boss;
    Object.assign(row, { res_fire: v.res.fire, res_cold: v.res.cold, res_lightning: v.res.lightning, res_chaos: v.res.chaos });
    // Hits at the area's level: attacks from the level table, spells scaled from the page's level when it differs.
    const base = levels[lv].dmg * (hv.damagePct || 100) / 100;
    const spellScale = hv.level && hv.level !== lv ? levels[lv].dmg / levels[hv.level].dmg : 1;
    if (hv.level !== null && Math.abs(hv.level - lv) > 2) row.notes.push(`PoE2DB hit data is for level ${hv.level}; scaled to level ${lv}`);
    if (hv !== v) row.notes.push(`hit data from another form (${hv.metadata})`);
    const hits = (hv.skills || []).map(s => (s.kind === "attack" ? { ...s, max: base * 1.2 * s.mult / 100, avg: base * s.mult / 100 } : { ...s, max: s.max * spellScale, avg: s.avg * spellScale }));
    if (hits.length) {
      const sorted = [...hits].sort((x, y) => y.max - x.max);
      const big = sorted[0];
      row.biggest_hit = big.max * UNIQUE_DAMAGE_MULT; row.biggest_hit_types = typeStr(big.types); row.biggest_hit_skill = big.id;
      if (sorted[1]) { row.second_biggest_hit = sorted[1].max * UNIQUE_DAMAGE_MULT; row.second_biggest_hit_types = typeStr(sorted[1].types); }
      const attacks = hits.filter(s => s.kind === "attack");
      const ordPool = attacks.filter(s => s.basic).length ? attacks.filter(s => s.basic) : attacks.length ? attacks : hits;
      const ord = ordPool.reduce((x, s) => (s.avg < x.avg ? s : x));
      row.ordinary_hit = ord.avg * UNIQUE_DAMAGE_MULT; row.ordinary_hit_types = typeStr(ord.types); row.attack_time_s = ord.time;
      if (ord.time) row.sustained_raw = row.ordinary_hit * SUSTAIN_SECONDS / ord.time;
      if (sorted[1] && big.max > 5 * sorted[1].max) row.notes.push("biggest hit is over 5 times the next skill: likely a scripted or must-dodge attack; see second_biggest_hit");
    } else row.notes.push("unknown hits: no damaging skills parsed");
    Object.assign(row, common(lv));
    row.ailments = (hv.ailments || []).join(", ");
    if (pool.length > 1) row.notes.push(`${pool.length} campaign forms on PoE2DB; Life is one form (${v.metadata})`);
    rows.push(row);
  }
  // Trials: no numeric data on PoE2DB act pages.
  rows.push({ kind: "trial", stage: "Act 2", name: "Trial of the Sekhemas", area: "Trial of the Sekhemas", area_level: 22, notes: ["unknown numbers; Honour is lost when you take damage; first ascendancy points"], source: "https://poe2db.tw/us/Trial_of_the_Sekhemas", ...common(22) });
  rows.push({ kind: "trial", stage: "Act 3", name: "Trial of Chaos", area: "Temple of Chaos", area_level: "", notes: ["unknown numbers; several encounters and a random boss; ascendancy points 3 and 4"], source: "https://maxroll.gg/poe2/getting-started/comprehensive-league-start-leveling-guide" });
  // Monsters by rarity at the end of each act and at the top of each map band.
  const stages = [...Object.entries(ACT_END_LEVEL).map(([a, lv]) => [`Act ${a}`, lv, ACT_HEAVY[a], ACT_ELEMENTS[a]]), ...MAP_BANDS.map(([n, lv]) => [n, lv, null, ""])];
  for (const [stage, lv, heavy, elements] of stages) {
    for (const rarity of ["normal", "magic", "rare"]) {
      const L = levels[lv];
      const row = { kind: `${rarity} monster`, stage, name: `${cap(rarity)} monster, baseline type`, area: "", area_level: lv, level: lv, life_pct: 100, damage_pct: 100, life: L.life * LIFE_MULT[rarity], kill_time_s: KILL_TIME[rarity], notes: [], source: "https://poe2db.tw/us/Monster" };
      row.dps_required = row.life / KILL_TIME[rarity];
      row.biggest_hit = L.dmg * 1.2; row.biggest_hit_types = elements ? `Physical or ${elements}` : "varies"; row.biggest_hit_skill = "basic attack, top roll";
      row.ordinary_hit = L.dmg; row.ordinary_hit_types = row.biggest_hit_types; row.attack_time_s = 1.5; row.sustained_raw = L.dmg * SUSTAIN_SECONDS / 1.5;
      row.notes.push("per monster; pack size not in PoE2DB; attack time 1.5 s assumed; skill multipliers not included");
      if (heavy) row.notes.push(`heaviest named: ${heavy[0]} at ${heavy[1]}% damage, ${heavy[2]}% Life (Life ${r0(L.life * LIFE_MULT[rarity] * heavy[2] / 100)}, hit ${r0(L.dmg * 1.2 * heavy[1] / 100)})`);
      if (rarity === "rare") row.notes.push("rare modifiers not included (for example 40% extra damage, +50% Chaos Resistance, 2% Life regeneration)");
      Object.assign(row, common(lv));
      rows.push(row);
    }
  }
  return rows;
}

const COLS = ["kind", "stage", "name", "area", "area_level", "level", "data_level", "life_pct", "damage_pct", "life", "kill_time_s", "dps_required", "res_fire", "res_cold", "res_lightning", "res_chaos", "biggest_hit", "biggest_hit_types", "biggest_hit_skill", "second_biggest_hit", "second_biggest_hit_types", "ordinary_hit", "ordinary_hit_types", "attack_time_s", "sustained_raw", "monster_accuracy", "accuracy_to_never_miss", "resist_penalty", "resist_needed_for_cap", "ailments", "notes", "source"];
const NUM = new Set(["life", "dps_required", "biggest_hit", "second_biggest_hit", "ordinary_hit", "sustained_raw"]);
const cell = (row, c) => { const v = c === "notes" ? (row.notes || []).join("; ") : row[c]; return NUM.has(c) ? r0(v) : v === null || v === undefined ? "" : String(v); };
const csvEsc = v => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);

function selfCheck(levels, rows) {
  const assert = (c, m) => { if (!c) throw new Error("self-check failed: " + m); };
  assert(penaltyAt(15) === 0 && penaltyAt(16) === 10 && penaltyAt(64) === 50 && penaltyAt(80) === 60, "penalty steps");
  assert(Math.round(levels[32].life * LIFE_MULT.rare) === 5464, "rare Life at level 32");
  const t = parseBossPage("<td>Life</td><td>200%</td><td>Damage</td><td>300%</td><td>Resistance</td><td>0%</td><td>45%</td><td>0%</td><td>10%</td><td>Slam</td><td>Attack, Hit</td><td>Base Damage: 80—120</td><td>Attack Damage: 400%</td><td>Attack Time: 2 sec</td><td>Converts 60% of Physical damage to Cold damage</td>");
  const tv = t.variants[0];
  assert(tv.lifePct === 200 && tv.res.cold === 45 && tv.res.chaos === 10, "stat block parse");
  assert(tv.skills.length === 1 && tv.skills[0].mult === 400 && tv.skills[0].types.Cold === 60 && tv.skills[0].types.Physical === 40, "skill parse");
  const g = rows.find(r => r.name === "Count Geonor");
  assert(g && g.data_level === 15, "Count Geonor data level should infer to 15, got " + (g && g.data_level));
  const m = rows.find(r => r.name === "The Bloated Miller");
  assert(m && m.level === 1 && m.life < 2000, "The Bloated Miller must be computed at level 1");
}

(async () => {
  const levels = loadLevels();
  const facts = await fetchFacts(process.argv.includes("--refetch"));
  const rows = buildRows(facts, levels);
  selfCheck(levels, rows);
  fs.writeFileSync(path.join(__dirname, "challenge-requirements.csv"), [COLS.join(","), ...rows.map(r => COLS.map(c => csvEsc(cell(r, c))).join(","))].join("\n") + "\n");
  // Readable view
  const view = ["kind", "name", "area_level", "life", "dps_required", "res_chaos", "biggest_hit", "biggest_hit_types", "second_biggest_hit", "sustained_raw", "accuracy_to_never_miss", "resist_needed_for_cap", "ailments"];
  const head = ["Kind", "Challenge", "Level", "Life", "DPS needed", "Its Chaos Res", "Biggest hit", "Hit types", "Next biggest", `Raw damage in ${SUSTAIN_SECONDS}s`, "Accuracy needed", "Resist needed", "Ailments"];
  let md = fs.readFileSync(path.join(__dirname, "challenge-requirements.head.md"), "utf8").replace("{{FETCHED}}", facts.fetched).replace("{{ROWS}}", String(rows.length));
  for (const stage of [...new Set(rows.map(r => r.stage))]) {
    md += `\n## ${stage}\n\n| ${head.join(" | ")} |\n| ${head.map(() => "---").join(" | ")} |\n`;
    for (const r of rows.filter(x => x.stage === stage)) md += `| ${view.map(c => cell(r, c) || (c === "name" ? "" : "?")).join(" | ")} |\n`;
    const notes = rows.filter(x => x.stage === stage && (x.notes || []).length).map(x => `- ${x.name}${x.kind.includes("monster") ? ` (${x.kind})` : ""}: ${x.notes.join("; ")}`);
    if (notes.length) md += `\nNotes:\n\n${[...new Set(notes)].join("\n")}\n`;
  }
  fs.writeFileSync(path.join(__dirname, "challenge-requirements.md"), md);
  const unknown = rows.filter(r => !r.life).length;
  console.log(`rows ${rows.length}; with numbers ${rows.length - unknown}; unknown ${unknown}`);
})().catch(e => { console.error(e.message); process.exit(1); });
