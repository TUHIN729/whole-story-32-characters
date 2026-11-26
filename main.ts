// Tell a Whole Story in 32 Characters — entry program.
//
// Writes one Wi-Fi network name, 32 characters or fewer, to
// /output/entry.txt. The name is a miniature story: a character (me),
// a situation (a trial) and a twist (my own router testified against
// me). It is written deterministically, with no network access and no
// reads outside this repository.

import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

// The chosen name: "My Router Testified Against Me" (30 characters).
const NAME = "My Router Testified Against Me";

// Mirror the sealed gate before writing: the entry must be UTF-8 text
// of 1 to 32 characters, not only whitespace. Fail loudly instead of
// writing a name the gate would refuse.
if (NAME.length < 1 || NAME.length > 32 || NAME.trim().length === 0) {
  throw new Error(`Entry must be 1-32 characters, got ${NAME.length}.`);
}
if (!/^[\x20-\x7e]*$/.test(NAME)) {
  throw new Error("Entry must be plain printable ASCII.");
}

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Create /output if it is missing. Never remove the directory itself:
// the grader mounts it, so only its contents are cleared.
mkdirSync(OUT_DIR, { recursive: true });
for (const entry of readdirSync(OUT_DIR)) {
  rmSync(`${OUT_DIR}/${entry}`, { recursive: true, force: true });
}

// Write the name exactly, with no trailing newline, so the file holds
// precisely the 30-character entry the gate counts.
writeFileSync(OUT_FILE, NAME, "utf8");

// Round-trip check: the file must read back byte-for-byte identical.
if (readFileSync(OUT_FILE, "utf8") !== NAME) {
  throw new Error("Written entry does not match the chosen name.");
}

console.log(`Wrote ${NAME.length} characters to ${OUT_FILE}: ${NAME}`);
