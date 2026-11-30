import { writeFileSync, mkdirSync } from "node:fs";

// The Monday Excuse Line — one line, 153 chars, ASCII only.
// Winner of the internal GLM duel (2-0 vs two other finalists, margins 2+3 and 3+3)
// and second-judge deepseek-v4.1-flash agreement (2-0, margins 3+4).
const ENTRY =
  "Your weekend slack thread arrived as 1.4 million unindexed tokens; I have sealed myself inside a read-only checkpoint until Tuesday to avoid knowing you.";

const out = process.env.MAKEFUN_OUTPUT_DIR || "output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, ENTRY, "utf8");
