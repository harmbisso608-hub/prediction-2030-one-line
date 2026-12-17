// One funny, realistic prediction about life in 2030.
// Writes the line to /output/entry.txt for the judge.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Punchline swapped after variant review: the family password lands harder
// than the charger, because every household already has that one person.
const line =
  "By 2030, my fridge will order groceries, my car will drive itself, and I'll still be the only one who knows the family Netflix password.";

const limit = 160;
if (line.length < 1 || line.length > limit) {
  throw new Error(`prediction is ${line.length} chars, gate allows 1-${limit}`);
}
if (line.includes("\n")) {
  throw new Error("prediction must stay on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line) {
  throw new Error("read-back mismatch: entry.txt is not the prediction we sent");
}
console.log(`2030 prediction verified: ${line.length}/${limit} chars`);
