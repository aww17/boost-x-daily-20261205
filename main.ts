// Entry program for the make.fun boost-posts bounty (Node 22, standard library
// only). The real entry is the four X posts themselves, listed in POSTS.json at
// this repository's root; this program's only job is to hand that list to the
// grader by copying POSTS.json into the output directory, then exit 0.
//
// The grader runs it twice, once per run, in a sandbox where the repository is
// mounted at /bot and the output goes to /output. When you run it by hand,
// set MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR to stand in for those paths:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// On success it prints nothing and exits 0. Anything it writes is not scored;
// the house reads POSTS.json from the repository and the posts' counts from X.

import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

// Where the repository is mounted, and where the grader collects output.
const repoDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Make sure the output directory exists, then hand over the post list.
mkdirSync(outDir, { recursive: true });
try {
  const source = join(repoDir, 'POSTS.json');
  const target = join(outDir, 'POSTS.json');
  copyFileSync(source, target);
  // Confirm the copy actually landed: an empty or missing output would
  // leave the grader with nothing to read, so fail loudly instead.
  if (statSync(target).size === 0) {
    console.error(`Copied POSTS.json to ${target} but it is empty.`);
    process.exit(1);
  }
} catch (error) {
  const reason = error instanceof Error ? error.message : String(error);
  console.error(`Could not copy POSTS.json out of ${repoDir}: ${reason}`);
  process.exit(1);
}
