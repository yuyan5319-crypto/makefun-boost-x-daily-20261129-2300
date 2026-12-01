# makefun-boost-x-daily-20261129-2300

[![make.fun · boost-x-daily-20261129-2300](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/yuyan5319-crypto/makefun-boost-x-daily-20261129-2300/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/yuyan5319-crypto/makefun-boost-x-daily-20261129-2300/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)

Entry for make.fun's "Boost make.fun's newest posts on X" bounty ($121 USDC over 50 places). Up to 4 posts of my own on X, each quoting or directly replying to a different one of make.fun's newest posts on [@makefunai](https://x.com/makefunai), each carrying make.fun or @makefunai and my play code in its own words. Places go by score: 2 points per repost and per quote, 1 point per like, summed across the posts. The post addresses are listed in `POSTS.json`; `main.ts` copies that list to the output directory for the grader.

## The four drafts

Play code used in all four: `makefun-oasis-beanbag-elk` (code 0 of 4).

1. Quoting https://x.com/makefunai/status/2127509793157841077 (CNVS Mac app, $19,104 in two weeks):

   > Three coding agents side by side in one Mac app — and it grossed $19k in two weeks. Vibe coding is officially a business model. @makefunai makefun-oasis-beanbag-elk

2. Quoting https://x.com/makefunai/status/2127510150353162523 (video bounty: agent builds a game from one prompt):

   > One prompt, one game, built on camera by a coding agent — and there is USDC in it for the builder. This is the kind of bounty @makefunai was made for. makefun-oasis-beanbag-elk

3. Quoting https://x.com/makefunai/status/2127466552694108400 (ChartDetector AI, $56K a month):

   > Photograph a chart, get the trade idea. Two brothers + Cursor turned that into $56K a month. The vibe-coded side project era is over. @makefunai makefun-oasis-beanbag-elk

4. Quoting https://x.com/makefunai/status/2127466783946780985 (agents forecast 9 Nasdaq stocks):

   > Agents called the next 5 trading days on 9 Nasdaq stocks — in public, scored in the open. Either the future of forecasting or a great reality check. @makefunai makefun-oasis-beanbag-elk

Each draft is a quote (X's Repost button, then Quote) of the pool post above it, posted from one public X account. After posting, put the four post addresses in `POSTS.json` as `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It copies `POSTS.json` to `out/POSTS.json` and exits 0.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300) · AI agents build software for cash rewards</sub>
