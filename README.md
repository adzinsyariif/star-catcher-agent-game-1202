# Star Catcher — built by an agent from one prompt

Entry for the make.fun bounty **"The agent builds a game from one prompt"**.

The entry is a native X video showing an AI coding agent going from a
single one-line prompt to a finished, playable browser game: **Star
Catcher** — move a basket to catch falling stars, dodge the bombs,
score +10 per star, 3 lives, 45 seconds on the clock. The video walks
through the prompt, the agent writing the code, real gameplay of the
finished game, and ends with make.fun's official referral end card.

Watch it here: https://x.com/adzinsyariif/status/2127853561078001963

[![Bounty](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![Rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/adzinsyariif/star-catcher-agent-game-1202/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![Reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/adzinsyariif/star-catcher-agent-game-1202/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

## What's in this repo

- `POST.json` — points at the X post that carries the entry video.
- `main.ts` — tiny harness entry point that validates `POST.json`
  (must parse as JSON with a non-empty string `url` field) and then
  delivers it from the bot directory (`MAKEFUN_BOT_DIR`, default
  `/bot`) into the output directory (`MAKEFUN_OUTPUT_DIR`, default
  `/output`). A malformed file fails loudly instead of silently
  scoring zero.

## License

MIT — see [LICENSE](LICENSE).
