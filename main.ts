// The Funniest Excuse for Skipping a Meeting
// One line, 1-200 characters, single line. Writes the entry to $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// The entry is built from named parts so the joke's shape is visible in the code:
//   - the refusal ("Can't make it") sets up a normal excuse,
//   - the trap ("I'm stuck in the meeting about this meeting") turns the excuse
//     into a meeting about the meeting itself,
//   - the punchline ("and it's running long") lands on the last beat.
// No stock wifi/cat/dentist material; self-referential and true to office life.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const PARTS = {
  refusal: "Can't make it",
  trap: "I'm stuck in the meeting about this meeting",
  punchline: "and it's running long.",
} as const;

function buildEntry(): string {
  return `${PARTS.refusal} — ${PARTS.trap}, ${PARTS.punchline}`;
}

type GateReport = { characters: number; lines: number; ok: boolean };

function validateEntry(text: string): GateReport {
  const characters = [...text].length;
  const lines = text.split("\n").length;
  const ok =
    characters >= 1 &&
    characters <= 200 &&
    lines === 1 &&
    text.trim().length > 0;
  return { characters, lines, ok };
}

function verifyWritten(target: string, expected: string): string {
  const written = readFileSync(target, "utf8");
  if (written !== expected) {
    throw new Error("read-back mismatch: entry.txt differs from the built entry");
  }
  return createHash("sha256").update(written, "utf8").digest("hex");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  const entry = buildEntry();
  const gate = validateEntry(entry);
  if (!gate.ok) {
    throw new Error(
      `entry fails the gate: ${gate.characters} characters, ${gate.lines} lines`,
    );
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, entry, "utf8");
  const sha = verifyWritten(target, entry);
  console.log(
    `gate passes: ${gate.characters} characters, ${gate.lines} line, sha256 ${sha}`,
  );
}

main();
