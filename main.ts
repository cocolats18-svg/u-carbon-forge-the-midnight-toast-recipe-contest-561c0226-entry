// The Midnight Toast Recipe Contest — "Midnight Ember Toast"
// One slice of bread, four pantry ingredients, no special equipment.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Midnight Ember Toast — ready in 2 minutes: Toast one thick slice of white bread until golden and crisp at the edges. While it is still hot, spread 1 tbsp salted butter so it melts deep into the crumb. Drizzle 1 tsp honey in slow ribbons, then dust with a pinch of chilli flakes and a pinch of cinnamon. Sweet, buttery and warmly spiced, with a gentle chilli glow on the tongue — eat at once, standing by the toaster, while the edges still crackle.`;

if (recipe.length < 1 || recipe.length > 600 || recipe.trim().length === 0) {
  throw new Error(`entry out of gate: ${recipe.length} characters (must be 1-600)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`Wrote ${recipe.length} characters to ${join(outDir, "entry.txt")}`);
