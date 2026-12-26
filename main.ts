// One Line You Say to Your Alarm Clock: half-asleep bargaining, losing.
// The speaker begs for 5 minutes, then pays for them four times over:
// a 90-second shower, no breakfast, a sprint for the 8:03, and a
// bedtime promise for 10 tonight — then accepts their own deal.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LIMIT = 160;
const concessions = [
  "shower in 90 seconds",
  "skip breakfast",
  "sprint for the 8:03",
  "be in bed by 10 tonight",
];
const line =
  `Please, shh—5 more minutes: I'll ${concessions[0]}, ${concessions[1]}, ` +
  `${concessions[2]}, and ${concessions[3]}. Deal? Deal.`;

if (line.length < 1 || line.length > LIMIT) {
  throw new Error(`line is ${line.length} chars, outside 1-${LIMIT}`);
}
if (line.includes("\n")) throw new Error("entry must be one line");
// Revision 1: the bargain must stay countable — the 5 begged minutes
// plus at least three numbered concessions (90 seconds, 8:03, 10),
// all distinct so the losing trade reads at a glance.
const counted = line.match(/\d+/g) ?? [];
if (counted.length < 4) throw new Error(`need 4+ numbers, got ${counted.join(",")}`);
if (new Set(counted).size !== counted.length) throw new Error("counts must differ");
if (concessions.length !== 4) throw new Error("exactly four concessions pay for 5 minutes");
// Revision 2: the losing negotiation must bookend the line — begging
// the clock to shush at the start, then answering its silence by
// accepting the deal on its behalf at the end.
if (!line.startsWith("Please, shh—")) throw new Error("must open begging the alarm");
if (!line.endsWith("Deal? Deal.")) throw new Error("must close by accepting its own deal");
if (!line.includes("5 more minutes")) throw new Error("the begged minutes must be named");

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(`${line.length}/${LIMIT} chars`);
console.log(line);
