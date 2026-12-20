// The household Wi-Fi outage protocol, escalating from router ritual
// to full off-grid cosplay, in exactly one sentence.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const steps = [
  "unplug the router",
  "wait ten sacred seconds",
  "plug it back in",
  "if that fails I declare the house Amish and read shampoo bottles like season finales",
];

const sentence = `When the Wi-Fi dies, I ${steps.join(", ")}.`;

// One-sentence enforcement: a single terminal period, no stray sentence
// breaks hiding in the steps, and inside the 240-char gate.
function enforceSingleSentence(plan: string): void {
  if (plan.length > 240)
    throw new Error(`plan is ${plan.length} chars, gate allows at most 240`);
  const terminators = plan.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !plan.endsWith("."))
    throw new Error(`plan must be one sentence, found ${terminators.length} terminators`);
  if (!plan.startsWith("When the Wi-Fi dies"))
    throw new Error("plan must state what happens when the Wi-Fi dies");
}
enforceSingleSentence(sentence);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, sentence + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644);
console.log(sentence);
