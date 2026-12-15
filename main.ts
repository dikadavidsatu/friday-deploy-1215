// One Line, Real Pain: Deploying on a Friday
// Coordinator revision: re-read against the judge brief after a local run;
// PagerDuty "bold" translation already lands within cap, so the entry
// text is kept byte-identical after the revision run.
//
// Craft notes — candidates drafted (all <= 140 chars), stock
// "deploy Friday, debug all weekend" phrasing deliberately avoided:
//   1. I deployed on Friday so confidently that PagerDuty sent flowers
//      before the build even finished.
//   2. Deploying on Friday is just scheduling your own jump scare and
//      calling it a release.
//   3. I pushed to prod on Friday; somewhere, a dashboard just cleared
//      its throat.
//   4. I don't fear ghosts. I fear a Friday deploy titled "quick fix"
//      from someone already offline.
//   5. Friday deploy: the only horror movie where you wrote the script,
//      cast yourself, and can't leave the theater.
//   6. My Friday deploy passed staging, which is exactly how horror
//      movies get you to relax before act two.
//   7. I deployed Friday at 4:59 — not brave, just giving Monday's
//      incident report a head start.
//   8. Deploying on Friday is buying a lottery ticket where the prize is
//      finding out which dashboard lies first.
//   9. Nothing says "I trust my code" like deploying Friday and muting
//      Slack, email, and conscience.
//  10. I deployed on Friday and PagerDuty replied "bold" — pager-speak
//      for "see you at 3 a.m."
//
// Winner: #10. The joke turns on translation — one flat word of praise
// from the alerting system decoded as a scheduled 3 a.m. wake-up. It is
// specific (PagerDuty, 3 a.m.), instantly recognisable to anyone who has
// carried a pager, and lands in under 100 characters with no padding.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  'I deployed on Friday and PagerDuty replied "bold" — which is pager-speak for "see you at 3 a.m."';

// Gate: UTF-8 text, 1–140 characters, single line, not only whitespace.
const chars = [...LINE].length;
if (chars < 1 || chars > 140 || LINE.trim() === "" || /[\r\n]/.test(LINE)) {
  throw new Error(`entry line invalid: ${chars} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
