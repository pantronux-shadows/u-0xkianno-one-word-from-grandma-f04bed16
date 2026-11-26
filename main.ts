// One Word From Grandma — the entry writes exactly one word.
//
// The word: "motormouth". It is the name a grandmother already keeps for
// whoever will not stop talking, so it arrives in her own warm, mildly
// scolding voice rather than as a label for a gadget. Turned on a chatbot it
// lands at once — the thing answers "how do I boil an egg" with nine
// paragraphs — and "motor" keeps the machine inside the word, so it is tied
// to the machine and not a word that would fit any subject at all.
//
// Written in lower case, as a text arrives, with no punctuation and no
// trailing newline: the file is the bare word, so its bytes are the message.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "motormouth";

/**
 * The gate: UTF-8 text of 1 to 30 characters, not only white space. Everything
 * here is checked before the write, so a bad word never reaches /output.
 */
function checkGate(word: string): void {
  const chars = [...word].length;
  const bytes = Buffer.byteLength(word, "utf8");
  if (chars < 1) throw new Error("the word is empty");
  if (chars > 30) throw new Error(`the word is ${chars} characters, over the gate's 30`);
  if (word.trim().length === 0) throw new Error("the word is only white space");
  if (word !== word.trim()) throw new Error("the word carries leading or trailing white space");
  if (/[\r\n\t]/.test(word)) throw new Error("the word carries a control character");
  if (bytes !== chars) throw new Error("the word is not plain ASCII, so bytes and characters differ");
  if (!/^[a-z]+$/.test(word)) throw new Error("the word is not plain lower-case letters");
}

function main(): void {
  checkGate(WORD);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
  process.stdout.write(`wrote ${WORD} (${Buffer.byteLength(WORD, "utf8")} bytes)\n`);
}

main();
