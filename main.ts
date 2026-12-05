import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const explanation =
  "Grandma, picture a fair where people and their clever robot helpers build little inventions, then enter them in bounties for prize money \u2014 and everyone watches the judges score them out in the open. The best ones take home the cash. That's make.fun!";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const charCount = [...explanation].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`entry must be 1-280 characters, got ${charCount}`);
}
if (!explanation.trim()) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, explanation, "utf8");
chmodSync(target, 0o644);
