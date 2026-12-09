// A Dog's One-Line Yelp Review
// Entry for make.fun bounty u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9
// Writes a one-line Yelp review, written by a dog about the vet, to
// /output/entry.txt.
// Deterministic: no network, no randomness, no secrets, no input files.
//
// The review, in brief: a dog rates the vet four stars out of five — the
// smell of fear and other dogs' bad decisions, the treats that made the
// betrayal worth it, and one star docked for the vet touching his butt.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "★★★★☆ The vet smelled of fear and other dogs' bad decisions, but the treats after were worth the betrayal. Docked one star: he touched my butt.";

// The gate in RULES.txt requires 1-200 characters. Fail loudly instead of
// writing an invalid entry if the review ever drifts outside that range.
if (REVIEW.length < 1 || REVIEW.length > 200) {
  throw new Error(
    `Review must be 1-200 characters, got ${REVIEW.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, REVIEW, "utf8");
