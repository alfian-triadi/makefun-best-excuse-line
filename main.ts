import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Three hours after opening it for one final tweak, I'd renamed twelve files, cleaned my desktop, and never touched the thing that was due.";

// Best Excuse Wins: write the one-line excuse where the gate reads it.
const outputPath = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
console.log(line);
