// SPDX-License-Identifier: MIT
// One line, spoken by the tree itself on Christmas morning.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;

const line =
  "Since December 1st I've held 47 ornaments and 300 lights under one crooked star, " +
  "my water bowl's been dry since Tuesday, and at 6 a.m. you thank Santa for the boxes.";

function main(): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("line must be a single line");
  }
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, line, "utf8");
  chmodSync(target, 0o644);
  console.log(`wrote ${line.length} characters from ${botDir}`);
}

main();
