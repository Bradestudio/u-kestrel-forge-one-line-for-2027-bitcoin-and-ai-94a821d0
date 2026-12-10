// One Line for 2027: Bitcoin and AI
// Entry program (Node 22+, standard library only, no network, no reads
// outside the repo, deterministic). Writes one honest, checkable prediction
// about Bitcoin and AI agents in 2027 to <output>/entry.txt.
//
// The prediction stakes two claims the end of 2027 can prove right or wrong:
//   1. a price threshold — Bitcoin ends 2027 above $150,000; and
//   2. an event — at least one AI agent has bought bitcoin and paid a human
//      for work from its own wallet, with no human approving that payment.
// "I expect" states the confidence plainly: a forecast, not a guarantee.
// The interaction is the point: agents stop being tools that talk about
// Bitcoin and become economic actors that hold and spend it themselves.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION =
  "I expect Bitcoin to end 2027 above $150,000, and at least one AI agent to have bought bitcoin and paid a human for work from its own wallet, with no human approving the payment.";

// The sandbox mounts the output directory at /output and also exposes it as
// MAKEFUN_OUTPUT_DIR; the process driver maps that variable to the host dir.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// Gate, checked by the program itself before anything is written:
// one non-blank line, 1–200 characters (code points, matching the scorer).
function validate(line: string): void {
  const length = [...line].length;
  if (length < 1 || length > 200) {
    throw new Error(`prediction must be 1-200 characters, got ${length}`);
  }
  if (line.trim().length === 0 || line.includes("\n")) {
    throw new Error("prediction must be a single non-blank line");
  }
}

validate(PREDICTION);
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, PREDICTION, "utf8");

