#!/usr/bin/env node
// Checks one character's engine stats against challenge-requirements.csv.
// Usage: node 1.0/data/check-character.js 1.0/characters/<name>.stats.json
const fs = require("fs");
const path = require("path");
const statsPath = process.argv[2];
if (!statsPath) { console.error("usage: check-character.js <stats.json>"); process.exit(1); }
const st = JSON.parse(fs.readFileSync(statsPath, "utf8"));
const parseLine = l => { const o = []; let c = "", q = false; for (let i = 0; i < l.length; i++) { const ch = l[i]; if (q) { if (ch === '"' && l[i + 1] === '"') { c += '"'; i++; } else if (ch === '"') q = false; else c += ch; } else if (ch === '"') q = true; else if (ch === ",") { o.push(c); c = ""; } else c += ch; } o.push(c); return o; };
const lines = fs.readFileSync(path.join(__dirname, "challenge-requirements.csv"), "utf8").trim().split("\n");
const H = parseLine(lines[0]);
const rows = lines.slice(1).map(l => Object.fromEntries(parseLine(l).map((v, i) => [H[i], v])));

// A hit split across types: largest survivable size is 1 / sum(share / max hit of that type).
const typesOf = s => Object.fromEntries((s || "").split(" + ").map(p => /^(\w+) (\d+)%$/.exec(p.trim())).filter(Boolean).map(m => [m[1], +m[2] / 100]));
const maxHitFor = (types, mh) => { const e = Object.entries(types); if (!e.length || e.some(([k]) => !mh[k])) return null; return 1 / e.reduce((s, [k, share]) => s + share / mh[k], 0); };
const hitChance = (acc, eva) => Math.max(5, Math.min(100, 125 * acc / (acc + 0.3 * eva))) / 100;
const mark = ok => (ok === null ? "unknown" : ok ? "pass" : "FAIL");

function assertSelf() {
  const mh = { Physical: 500, Cold: 1000 };
  const x = maxHitFor({ Cold: 0.6, Physical: 0.4 }, mh);
  if (Math.round(x) !== 714) throw new Error("self-check: mixed max hit " + x);
  if (Math.round(hitChance(149, 316) * 1000) !== 764) throw new Error("self-check: hit chance");
}
assertSelf();

let md = `# ${st.name}: check against the challenge requirements\n\nStats taken ${st.taken} at level ${st.level} from the engine (${st.source}). Requirements: [challenge-requirements](../data/challenge-requirements.md). Built by \`1.0/data/check-character.js\`; do not edit by hand.\n\n- **One-shot:** the largest hit of that type mix the character survives, against the challenge's biggest hit. Evasion not counted.\n- **Repeated hits:** raw damage in 4 seconds × the monster's chance to hit this Evasion, against the same survivable size. Recovery not counted.\n- **Damage:** unknown wherever the engine can't simulate the character's main skill.\n- Only stages with a recorded resistance penalty are checked: ${Object.keys(st.maxHitByPenalty).join(", ")}.\n`;
const tally = { pass: 0, FAIL: 0, unknown: 0 };
for (const stage of [...new Set(rows.map(r => r.stage))]) {
  const sr = rows.filter(r => r.stage === stage && r.life);
  if (!sr.length) continue;
  const mh = st.maxHitByPenalty[sr[0].resist_penalty];
  if (!mh) continue;
  md += `\n## ${stage} (penalty ${sr[0].resist_penalty})\n\n| Challenge | Biggest hit | You survive | One-shot | Repeated hits | DPS needed | Accuracy needed |\n| --- | --- | --- | --- | --- | --- | --- |\n`;
  for (const r of sr) {
    const generic = /monster/.test(r.kind);
    const types = generic ? { Physical: 1 } : typesOf(r.biggest_hit_types);
    const cap = r.biggest_hit ? maxHitFor(types, mh) : null;
    const scripted = /scripted/.test(r.notes);
    const big = scripted ? +r.second_biggest_hit : +r.biggest_hit;
    const one = r.biggest_hit && cap ? cap >= big : null;
    const ordTypes = generic ? { Physical: 1 } : typesOf(r.ordinary_hit_types);
    const ordCap = r.sustained_raw ? maxHitFor(ordTypes, mh) : null;
    const taken = r.sustained_raw ? +r.sustained_raw * hitChance(+r.monster_accuracy, st.evasion) : null;
    const rep = ordCap && taken !== null ? ordCap >= taken : null;
    tally[mark(one)]++; tally[mark(rep)]++;
    const name = generic ? `${r.kind[0].toUpperCase()}${r.kind.slice(1)}, level ${r.level}` : r.name;
    md += `| ${name} | ${r.biggest_hit ? `${big} ${generic ? "(Physical assumed)" : r.biggest_hit_types}${scripted ? " (next biggest; top skill looks scripted)" : ""}` : "?"} | ${cap ? Math.round(cap) : "?"} | ${mark(one)} | ${rep === null ? "unknown" : `${mark(rep)} (${Math.round(taken)} taken vs ${Math.round(ordCap)})`} | ${r.dps_required} (yours: ${st.dps ?? "unknown"}) | ${r.accuracy_to_never_miss} (yours: ${st.accuracy ?? "unknown"}) |\n`;
  }
}
md = md.replace("\n## ", `\nOne-shot and repeated-hit checks: ${tally.pass} pass, ${tally.FAIL} fail, ${tally.unknown} unknown. Damage and Accuracy: ${st.dps === null ? "unknown for every row" : "see rows"}.\n\n## `);
const out = statsPath.replace(/\.stats\.json$/, "-challenge-check.md");
fs.writeFileSync(out, md);
console.log(`wrote ${out}: ${tally.pass} pass, ${tally.FAIL} fail, ${tally.unknown} unknown`);
