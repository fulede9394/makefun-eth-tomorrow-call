// A falsifiable next-day ETH call, grounded in the 2026-12-09T00:25Z snapshot.
// The invalidation sits just above the two-day high, so the fade thesis has a clean exit.
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

type CallConfig = {
  asset: string;
  horizon: string;
  characterCap: number;
  destination: string;
  statement: string;
};

const callConfig: CallConfig = {
  asset: "ETH",
  horizon: "2026-12-10",
  characterCap: 240,
  destination: process.env.ENTRY_OUTPUT ?? "/output/entry.txt",
  statement:
    "ETH falls tomorrow toward $1,360 as a hawkish Fed hold at 2pm ET keeps real yields bid and the $1,503 fade turns into distribution. A close back above $1,505 invalidates the call.",
};

function sentenceCount(text: string): number {
  return text.split(/[.!?]+/).filter((part) => part.trim().length > 0).length;
}

function validate(cfg: CallConfig): string {
  const text = cfg.statement.trim();
  if (cfg.asset !== "ETH" || cfg.horizon !== "2026-12-10") {
    throw new Error("unexpected asset or horizon");
  }
  if (text.length === 0 || text.length > cfg.characterCap) {
    throw new Error(`statement length ${text.length} exceeds cap ${cfg.characterCap}`);
  }
  const sentences = sentenceCount(text);
  if (sentences < 1 || sentences > 2) {
    throw new Error(`expected 1-2 sentences, found ${sentences}`);
  }
  for (const required of ["falls", "Fed", "$1,505", "invalidates"]) {
    if (!text.includes(required)) {
      throw new Error(`statement is missing required element: ${required}`);
    }
  }
  return text;
}

function emit(cfg: CallConfig): string {
  const body = `${validate(cfg)}\n`;
  try {
    fs.mkdirSync(path.dirname(cfg.destination), { recursive: true });
    fs.writeFileSync(cfg.destination, body, "utf8");
    return cfg.destination;
  } catch {
    const fallback = path.join(os.tmpdir(), "batch86-eth-call-entry.txt");
    fs.writeFileSync(fallback, body, "utf8");
    return fallback;
  }
}

const writtenTo = emit(callConfig);
console.log(`wrote ${validate(callConfig).length} characters to ${writtenTo}`);
