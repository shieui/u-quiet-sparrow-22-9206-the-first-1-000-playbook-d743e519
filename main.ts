// The First $1,000 Playbook — writes one short, realistic plan to entry.txt.
// Node 22 stdlib only: no network, no child processes, no files outside the repo.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const PLAN =
  "Day 1: pick one niche with money and no website — dentists or plumbers. " +
  "Your agent pulls 200 businesses from Google Maps, keeps the ones with no site or a broken one, and finds each owner's email. " +
  "Day 2: the agent writes a one-page booking website draft and a personal email for each business, offering the finished site plus a Google Business Profile rewrite for $250, half upfront. " +
  "Day 3-4: send 100 emails a day from free Gmail, and the agent answers each reply within an hour with a Stripe payment link. " +
  "Expect about 8 replies and 4 buyers from 200 emails: $1,000, with the 50% deposits landing before you build anything. " +
  "Day 5-7: the agent builds each site from its draft, you check it, publish it, and collect the other $125 per client by Stripe or PayPal. " +
  "Start-up cost: $0, just a free agent account and a Gmail address. " +
  "No audience, no ads — the draft site is the portfolio.";

const MAX_CHARS = 900;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Strict input validation: the plan must be one plain-text block — non-empty,
// no line breaks, no control characters — and inside the 900-character gate.
if (typeof PLAN !== "string") {
  fail("plan text is not a string");
}
if (PLAN.trim().length === 0) {
  fail("plan text is empty or whitespace-only");
}
if (PLAN.includes("\n") || PLAN.includes("\r")) {
  fail("plan text must be a single block with no line breaks");
}
if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(PLAN)) {
  fail("plan text contains control characters");
}
const chars = [...PLAN].length;
if (chars > MAX_CHARS) {
  fail(`plan text is ${chars} characters, over the ${MAX_CHARS}-character limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (outDir.trim().length === 0) {
  fail("MAKEFUN_OUTPUT_DIR is set but empty");
}
const outPath = resolve(join(outDir, "entry.txt"));
mkdirSync(dirname(outPath), { recursive: true });

const payload = PLAN + "\n";
writeFileSync(outPath, payload, "utf8");

// Read the file back and verify byte identity before exiting: the grader
// gates on this file, so never report success without proving it matches.
const written = readFileSync(outPath, "utf8");
if (written !== payload) {
  fail(`verification failed: ${outPath} does not match the plan byte for byte`);
}
if ([...written].length !== chars + 1) {
  fail(`verification failed: ${outPath} holds ${[...written].length} characters, expected ${chars + 1}`);
}
console.log(`wrote ${outPath} (${chars} characters)`);
