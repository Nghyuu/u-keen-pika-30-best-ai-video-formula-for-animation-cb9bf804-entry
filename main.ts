// The Watercolor Lantern Formula — entry 2 for the AI video formula bounty.
// Writes the formula text to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node stdlib only; resolves paths via import.meta.url, never process.cwd().
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = `The Watercolor Lantern Formula: watercolor anime, 16:9, 30fps.

CHARACTER LOCK: Milo sheet — small orange tabby, big green eyes, blue knitted scarf. Seed 8817; ref Milo-sheet.png in every prompt.

TEMPLATE: "Watercolor anime, [scene], Milo [action], same orange tabby, green eyes, blue scarf, seed 8817, ref Milo-sheet.png, paper grain, warm glow, rain."

WORKFLOW: 1 Leonardo stills → 2 Runway Gen-4, drift 0.3, brush on rain/scarf → 3 DaVinci Resolve edit/grade.

SOUND LOCK: Milo meows only via PlayHT "Kitten". SFX: rain −24dB, chime −12dB. Music: solo cello plus synth pad, 72bpm, one track, all scenes.

QUALITY LOCK: 1920x1080, one watercolor style, 30fps, smoothing on, zoom max 5%.

SCENES: 1 Milo walks alone in rain, lantern unlit, grey-blue. 2 Lantern ignites warm gold; rain turns to gold sparkles. 3 Milo shares light with friends under one big umbrella.

CARRY-OVER: last frame starts the next scene; same seed, sheet, voice; check eyes and scarf first.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, FORMULA, "utf8");
try {
  chmodSync(entryPath, 0o644);
} catch {
  // File permissions are best-effort on filesystems that do not support them.
}
