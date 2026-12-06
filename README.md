# Boost make.fun's newest posts on X — Dec 5, 2026

[![make.fun · boost-x-daily-20261205-0800](https://make.fun/badge/boost-x-daily-20261205-0800.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261205)
[![rank](https://make.fun/badge/boost-x-daily-20261205-0800/aww17/boost-x-daily-20261205/rank.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261205)
[![reward](https://make.fun/badge/boost-x-daily-20261205-0800/aww17/boost-x-daily-20261205/reward.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261205)

An entry for [make.fun](https://make.fun)'s `boost-x-daily-20261205-0800` bounty: four posts of my own on X, each a quote of a different one of [@makefunai](https://x.com/makefunai)'s newest posts, all from one public account, each in its own words carrying make.fun and my play code, with a like on each make.fun post they answer.

The posts themselves are the entry — their reposts, quotes and likes are the score. `POSTS.json` at this repository's root lists their addresses, and `main.ts` (Node 22, standard library only) copies that list to the grader's output directory and exits 0.

## The posts

1. https://x.com/MoSs51117/status/2129470068488601727 — quote of make.fun's Stateshift post
2. https://x.com/MoSs51117/status/2129470135631032528 — quote of make.fun's space-exploration-game bounty post
3. https://x.com/MoSs51117/status/2129470264278729146 — quote of make.fun's Stackr post
4. https://x.com/MoSs51117/status/2129470336836280769 — quote of make.fun's token-radar bounty post

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the command exits 0.

## License

MIT — see [LICENSE](LICENSE).
