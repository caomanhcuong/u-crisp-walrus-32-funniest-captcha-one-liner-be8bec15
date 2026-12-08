import { writeFileSync } from "node:fs";

// Funniest CAPTCHA One-Liner: the challenge speaks in its own voice —
// polite, suspicious, faintly smug — and counts the human's hesitation
// against them. One beat (the hover) + one turn (the drone) + a sting
// in the last three words.
const line =
  "Your cursor hovered over 'verify' for six seconds. The last thing to hover that long was a drone. It failed too.";

writeFileSync("/output/entry.txt", line, "utf8");
