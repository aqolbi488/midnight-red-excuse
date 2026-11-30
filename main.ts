import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My last commit at 11:58pm was 99% confidence and 100% the reason the badge is red.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
