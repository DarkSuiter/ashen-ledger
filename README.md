# simmer-and-serve

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/DarkSuiter/ashen-ledger/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/DarkSuiter/ashen-ledger/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

A roguelike deckbuilder in a night-market kitchen. Every card you play heats the pot:
each card played raises **Heat** (+1, max 5), Heat cards scale their damage/block
per Heat, and at Heat ×5 the Boil Over card in your hand scalds you.

- 42 cards (starter/common/uncommon/rare, Attack/Skill/Power, "+" upgrades)
- 14 kitchen tools, 6 tonics, 6 events
- 9 foes, 3 elites, 3 phased bosses, 3 courses (Starter/Main/Dessert), 57-room menu
- Turn-based combat: energy 3, draw 5, named enemy intents with next move shown,
  incoming-vs-Block planning strip, Block/Vulnerable/Weak/Strength/Sear
- Reward picks, staff meals (heal/upgrade), pantry shops (buy/remove), seeded runs

Play locally: `node serve.ts` then open the printed localhost address.
Mouse or keyboard (1-9 play cards, E end turn, arrows switch target).
Add `?seed=N` for a different menu. No network, no assets — canvas + WebAudio synth.
