// The Worst Pizza Topping.
// One funny line pitching a terrible pizza topping: pickled herring
// meets gummy bears, and the crust is the first to call a lawyer.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a sales pitch for the pickled-herring-and-gummy-bear pizza.
const ENTRY =
  "Try our pickled-herring-and-gummy-bear pizza: the herring stares back, the gummy bears melt into glue, and the crust files a restraining order.";

// The gate: 1 to 200 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the entry text.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
