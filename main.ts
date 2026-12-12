// Restart Required to Update: The Honest One-Line Popup (make.fun entry).
// Finalisasi: kalimat terakhir "will not be restored" adalah
// kebalikan persis janji popup sungguhan ("your session will be
// restored"), jadi kejujuran brutalnya mendarat di kata terakhir.
//
// The popup speaks for itself and picks the one loss a reboot cannot
// undo: not a tab, which restores, but a place in a ticket queue.
// Beats: the exact minute and countdown (4:58 p.m., 41 seconds, the
// last 2 tickets, queue position 1), the snooze that expired one
// minute earlier, then the closer that re-reads "restart" as losing
// the line for good. Three beats, stop after the twist.
//
// Run: node main.ts   (Node 22.18+, TypeScript stripped natively)
// Writes the single line to /output/entry.txt, or $OUTPUT_DIR/entry.txt
// when OUTPUT_DIR is set for local runs. Same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POPUP =
  "Restart required to install updates. Yes, now: 4:58 p.m., " +
  "41 seconds left to buy the last 2 tickets, queue position 1. " +
  "Snooze expired at 4:57. Your place in line will not be restored.";

// Gate from the competition rules: UTF-8 text, 1 to 199 characters,
// not only white space, written to /output/entry.txt.
const LIMIT = 199;

function checkLine(line: string): void {
  const count = Array.from(line).length;
  if (count === 0 || count > LIMIT) {
    throw new Error(`popup line is ${count} characters; gate is 1-${LIMIT}`);
  }
  if (line.includes("\n") || line.trim() !== line) {
    throw new Error("popup line must be one unpadded line");
  }
}

checkLine(POPUP);

const targetDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), POPUP, "utf8");
