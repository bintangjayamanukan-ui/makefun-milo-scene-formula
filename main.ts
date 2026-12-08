// Scene-Locked: The Milo Animation Formula
// Writes the animation formula for "Milo the Orange Cat and the Rain Lantern"
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `MILO FORMULA — Scene-Locked AI Animation

CHARACTER LOCK (paste verbatim every scene): Milo, orange tabby, short fur, dark amber stripes, large green eyes, pink nose, white chest patch; stocky kitten proportions; same design every shot.

PROMPT: [Milo lock] + [scene action] + [rain-lantern look] + camera 35mm, eye-level, slow push-in; warm lantern glow vs cool blue rain; 3D Pixar-like render, 24fps.

SOUND LOCK: rain -18dB; lantern hum 220Hz sine at -24dB; piano 72 BPM, one motif every scene; no dialogue, only soft meows.

WORKFLOW: 1) Midjourney v7 stills --seed 42 --ar 16:9; 2) Kling 2.1 image-to-video, 5s, cfg 0.7, motion 0.5; 3) Topaz upscale 1080p; 4) DaVinci Resolve: teal-blue shadows, amber highlights, -16 LUFS.

SCENES: 1 Rainy street: Milo under an awning, rain streaks, lantern dark. 2 First glow: lantern flickers on, amber on wet cobbles, eyes widen. 3 Lantern lit: Milo carries it home, glow steady, rain softens, piano swells.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
// Gate: entry must be 1-1000 UTF-8 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`Entry length ${ENTRY.length} is outside the 1-1000 character gate.`);
}
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
