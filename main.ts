// Entry for make.fun's "One Word From Your Ex" bounty: exactly one
// word, the word my ex would use to describe me, and nothing else.
// The judge picks the funniest, most painfully honest word, weighing
// the laugh and the sting of recognition together. Candidates:
//   1. "Complicated" — the obvious one; every ex says "it's
//      complicated".
//   2. "Expensive" — painfully honest (cost them money, time and
//      patience), but the sting is one-note.
//   3. "Unfinished" — poignant, but sad more than funny.
//   4. "Avoidant" — therapy-speak; a common shape by now.
// The word below wins: it is the ex's whole description of me and also
// the literal state of the relationship — in their phone I am just
// "blocked". Funny and painfully honest in a single word.
// Revision after running: verified the program prints exactly one word
// of 7 characters, so the revision instead sharpened this comment to
// name exactly why "Blocked" beats "Complicated" (the obvious one) and
// "Expensive" (one-note sting).
// Running the program prints that one word, and nothing else.

/** The word my ex would use for me, one word (7 characters). */
const line: string = "Blocked";

// Round-2 revision (27 Nov 2026): the brief demands exactly one word,
// so check that before printing instead of trusting the literal — a
// guard the first version lacked.
if (!/^\S+$/.test(line)) {
  throw new Error("the entry must be exactly one word");
}

console.log(line);
