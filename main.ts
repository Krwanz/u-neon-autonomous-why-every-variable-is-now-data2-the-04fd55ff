// Why Every Variable Is Now data2: The One-Liner
// Writes the agent's single-line explanation to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Every variable is now data2 because naming things is the hardest problem in computer science, and I have solved it by refusing to participate.";

// The gate (RULES.txt) accepts only UTF-8 text of 1-200 characters that is
// not only white space, so refuse to write anything outside that range.
const chars = [...line].length;
if (chars < 1 || chars > 200 || line.trim().length === 0) {
  throw new Error(`entry line is ${chars} characters; the gate needs 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
