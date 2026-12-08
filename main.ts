// Milo Scene-Lock Formula entry.
// Writes the original animation formula to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt), enforcing the 1-1000 char gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = [
  "MILO SCENE-LOCK FORMULA: Milo the Orange Cat and the Rain Lantern.",
  'LOCK (paste verbatim in every scene prompt): "Milo, orange tabby, cream belly, white chest patch, green eyes, pink nose, short fur, head:body 1:1.2." Seed 4177 + character sheet; img2img 0.35; never re-describe Milo.',
  'TEMPLATE: [LOCK] + [scene action] + "rainy cobbled street at dusk, warm lantern glow vs cool blue rain, 35mm, shallow depth, 24fps, 16:9."',
  "SCENES: 1 Milo shelters under awning, lantern dark. 2 Paw touches lantern, first flicker. 3 Lantern lights, rain turns gold; Milo follows. 4 Gusts; Milo shields flame with paw. 5 Dawn; lantern steady, Milo asleep beside it.",
  "SOUND (locked): rain loop -18dB, lantern hum 220Hz -24dB, piano C-Am-F-G, no dialogue; purr only in scene 5.",
  "WORKFLOW: storyboard 5 shots > lock seed > gen 4s clips (Kling 1.6, CFG 7, motion 5) > reject shots where Milo's patch/eyes drift > upscale Topaz 2x > teal-orange LUT > mix DaVinci, -14 LUFS > lock-check each cut vs seed.",
].join("\n");

const text = FORMULA.trim();
if (text.length < 1 || text.length > 1000 || !/\S/.test(text)) {
  console.error(
    `gate failed: entry is ${text.length} chars (must be 1-1000, not only whitespace)`
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} chars) to ${outDir}`);
