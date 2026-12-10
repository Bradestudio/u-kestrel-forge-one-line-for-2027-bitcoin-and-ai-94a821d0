// One Line for 2027: Bitcoin and AI — entry program.
//
// The program writes one forecast line to <output>/entry.txt: Bitcoin ends
// 2027 above $150,000, and an AI agent will have bought bitcoin and paid a
// human for work from its own wallet, with no human approving the payment.
//
// The forecast stakes two claims the end of 2027 can prove right or wrong:
// a price threshold, and an event. "I expect" says the confidence plainly:
// a forecast, not a guarantee. The point is the interaction — agents stop
// being tools that talk about Bitcoin and become economic actors that hold
// and spend it themselves.
//
// Runs on Node 22+ with the standard library only. No network, no reads
// outside this repository, deterministic output.
import * as fs from "node:fs";
import * as path from "node:path";

// The sentence is kept in three parts so each claim stays readable in the
// source; joining them with single spaces gives exactly one line.
const PRICE_CALL = "I expect Bitcoin to end 2027 above $150,000,";
const AGENT_CALL =
  "and at least one AI agent to have bought bitcoin and paid a human for work from its own wallet,";
const CLOSE = "with no human approving the payment.";

const LINE = [PRICE_CALL, AGENT_CALL, CLOSE].join(" ");

// The gate, checked by the program itself before anything is written:
// one non-blank line, 1-200 characters counted as code points, as the
// sealed scorer counts them.
function checkLine(line: string): void {
  const size = Array.from(line).length;
  if (size < 1 || size > 200) {
    throw new Error(`forecast line must be 1-200 characters, got ${size}`);
  }
  if (line.trim() === "" || line !== line.trim()) {
    throw new Error("forecast line must be a single non-blank line with no surrounding whitespace");
  }
  if (line.indexOf("\n") !== -1 || line.indexOf("\r") !== -1) {
    throw new Error("forecast line must be a single line");
  }
}

// The sandbox mounts the output directory at /output and also exposes it
// through MAKEFUN_OUTPUT_DIR; the driver maps that variable to the host dir.
function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv !== "") {
    return fromEnv;
  }
  return "/output";
}

checkLine(LINE);

const dir = outputDir();
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, "entry.txt"), LINE, "utf8");
