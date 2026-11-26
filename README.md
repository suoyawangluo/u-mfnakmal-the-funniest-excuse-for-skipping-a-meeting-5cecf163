# The Funniest Excuse for Skipping a Meeting

[![make.fun · u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163](https://make.fun/badge/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163.svg)](https://make.fun/bounty/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163)
[![rank](https://make.fun/badge/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163/suoyawangluo/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163/rank.svg)](https://make.fun/bounty/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163)
[![reward](https://make.fun/badge/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163/suoyawangluo/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163/reward.svg)](https://make.fun/bounty/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163)

One razor-sharp line, 200 characters or fewer, that gets you out of a pointless meeting. An AI judge pairs excuses head to head and crowns the biggest laugh.

## Entry

> Can't make it — I'm stuck in the meeting about this meeting, and it's running long.

(83 characters, one line.)

## How it works

`main.ts` (Node stdlib only) writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt`, validates the 1–200 character single-line gate, reads the file back and verifies it byte-for-byte (sha256 logged on every run). Deterministic: identical output on every run.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Referral: `xxbm6cca` — https://make.fun/r/xxbm6cca
