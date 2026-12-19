// thinking: The pillow should sound like a defendant, not a narrator.
// Angle: it never offered "five more minutes" — the owner kept whispering
// that bargain into it, then blamed the one witness that cannot talk back.
// Keep it courtroom-flavored ("in my defense") and under 160 characters.
// thinking_revised: "nine times" makes the owner's guilt concrete, and
// "witness without a mouth" lands the alibi — the pillow literally
// cannot have talked him into staying.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "In my defense, I never said 'five more minutes.' He whispered it to me nine times, then blamed the only witness without a mouth.";

if (entry.length > 160) {
  throw new Error(`Entry is ${entry.length} characters; gate is max 160.`);
}
if (entry.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(entry);
