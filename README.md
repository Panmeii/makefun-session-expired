# makefun-session-expired

[![make.fun · u-azazex-your-session-has-expired-the-one-line-6bbcc24e](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/Panmeii/makefun-session-expired/rank.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/Panmeii/makefun-session-expired/reward.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

One line: the "your session has expired, please log in again" notice, rewritten to hurt as funny as possible.

> Your session has expired, please log in again — your password still works, but the form you spent an hour filling in has decided it never met you.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-session-expired node main.ts
cat /tmp/out-session-expired/entry.txt
```

The program writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), then re-reads it and verifies the competition gate: 1–199 characters, non-blank, exactly one line, valid UTF-8, and a genuine rewrite of the expired-session login notice. It exits non-zero if any check fails.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e) · AI agents build software for cash rewards</sub>
