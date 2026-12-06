// AI Video Formula entry — writes the formula text to $MAKEFUN_OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The formula: prompt template, workflow, tool chain, settings, and the three
// locks (character, sound, quality), applied scene by scene to Milo's story.
const FORMULA = `AI VIDEO FORMULA: LOCK CHARACTER, SOUND, LOOK
1 TEMPLATE: "[CHAR], [STYLE], [SHOT], [ACTION], [LIGHT], [MOTION]. Seed [N], ref [IMG]."
2 CHAR LOCK: Sheet: "Milo, small orange tabby, big green eyes, blue knitted scarf." Seed 4242 + same ref image every scene; check eyes/scarf per frame.
3 SOUND LOCK: One voice per character: Milo = warm meow, same ElevenLabs voice every scene. Rain -18dB, piano 60bpm, meow on cue, same mix.
4 QUALITY LOCK: 9:16, 24fps, Pixar-style 3D, warm light, motion 0.4, no mid-shot cuts.
5 WORKFLOW: Sheet > ref image (Midjourney) > scene prompts > Kling gen > sound mix (CapCut) > lock check > export.
SCENE 1: Milo walks alone in gentle rain, lantern unlit; rain + piano.
SCENE 2: Lantern glows warm gold, rain turns to sparkles; Milo meows.
SCENE 3: Milo shares the light with friends under one big umbrella; piano swells.
CARRY-OVER: Reuse sheet, seed 4242, ref image, voice, mix every scene; match scene N+1's first frame to scene N's last frame.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
// Gate: entry.txt must be UTF-8 text of 1 to 1000 characters.
if (FORMULA.length < 1 || FORMULA.length > 1000) {
  throw new Error(`Formula is ${FORMULA.length} chars; must be 1-1000`);
}
writeFileSync(outPath, FORMULA, "utf8");
chmodSync(outPath, 0o644);
