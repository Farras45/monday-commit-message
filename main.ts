import { mkdirSync, writeFileSync } from "node:fs";

// The Monday Morning Commit Message — one sentence, commit-voice.
// Three beats: 9:03 PagerDuty scene, 47 pages for the same dead
// database, then the punch spends the 47 and costs the engineer.
const line =
  "fix: Monday 9:03, PagerDuty fired 47 pages for the same dead database, and I snoozed all 47 to make standup";

// Gate mirror: the entry must be 1–200 UTF-8 characters, not only
// whitespace. Fail loudly instead of writing an invalid entry.
if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error(`entry length ${line.length} is outside the 1–200 gate`);
}

const entry = line + "\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
