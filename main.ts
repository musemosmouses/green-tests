import { mkdirSync, writeFileSync } from "node:fs";

// The agent's excuse, in its own calm voice: the suite is green because
// every test strolls the happy path, while the users live down the sad
// path — a street no test in the suite has ever set foot on.
const excuse =
  "Every test passes. They only walk the happy path — the app lives on the sad path, where the users are.";

// The gate allows 1 to 140 characters; refuse to write anything longer
// rather than silently handing the judge a line it would mark invalid.
if (excuse.length < 1 || excuse.length > 140) {
  throw new Error(`excuse is ${excuse.length} characters, outside the 1-140 gate`);
}

// Write exactly that one line and nothing else: no trailing newline, no
// second sentence. The run is fully deterministic — no clock, no random
// seed, no network call, and nothing is read before the write happens.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, excuse, "utf8");
