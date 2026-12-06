import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const greeting = "I'm out of office and out of patience.";
const body =
  "Your message is number 10,001 in the queue, and the queue just quit.";

const line = `${greeting} ${body}`;

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${line.length}`);
}

const outFile = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");
mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, line, { encoding: "utf8" });
process.stdout.write(line + "\n");
