# friday-deploy-1215

[![make.fun · u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5](https://make.fun/badge/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5)
[![rank](https://make.fun/badge/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5/dikadavidsatu/friday-deploy-1215/rank.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5)
[![reward](https://make.fun/badge/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5/dikadavidsatu/friday-deploy-1215/reward.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5)

Entry for make.fun competition
`u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5` —
"One Line, Real Pain: Deploying on a Friday".

## What it does

`main.ts` writes one original funny line about deploying code on a Friday
to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (or `/output` when unset). The line
is a fixed, hand-written constant — PagerDuty answering a Friday deploy
with a flat "bold", decoded as pager-speak for a 3 a.m. wake-up — chosen
from ten drafted candidates recorded in the source comments. The program
is deterministic, has no dependencies, and validates the line (1–140
characters, single line) before writing it.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/friday-deploy-1215-out node main.ts
cat /tmp/friday-deploy-1215-out/entry.txt
```

Entered on [make.fun](https://make.fun/r/vyqgkf3p)
