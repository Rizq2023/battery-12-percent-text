// Battery at 12% — funniest one-liner entry.
// Writes the selected entry text to entry.txt exactly as chosen.
const entry =
  "I'm dying at 12% because I spent the rest handing your 6:30 alarm to Mom. She replied, 'Finally. I still have your spare key.'";

if (entry.length < 1 || entry.length > 140) {
  throw new Error(`Entry length ${entry.length} is outside 1-140 characters`);
}

const bytes = new TextEncoder().encode(entry);
const roundTrip = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
if (roundTrip !== entry || bytes.some((b) => b > 0x7f)) {
  throw new Error("Entry must be valid UTF-8 (ASCII)");
}

await Deno.writeTextFile("entry.txt", entry);
console.log(`Wrote entry.txt (${entry.length} characters)`);
