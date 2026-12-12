# ashen-ledger

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/DarkSuiter/ashen-ledger/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/DarkSuiter/ashen-ledger/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

A roguelike deckbuilder on a drowned toll road. Every card you play stokes the next:
each card played raises **Kindle** (+1, max 5), Kindle cards scale their damage/block
per Kindle, and at Kindle ×5 the Overheat card in your hand burns you.

- 42 cards (starter/common/uncommon/rare, Attack/Skill/Power, "+" upgrades)
- 14 relics, 6 potions, 6 events
- 9 enemies, 3 elites, 3 phased bosses, 3 acts, 57 branching map nodes
- Turn-based combat: energy 3, draw 5, enemy intents, Block/Vulnerable/Weak/Strength/Ember
- Reward picks, rest sites (heal/upgrade), shops (buy/remove), seeded runs

Play locally: `node serve.ts` then open the printed localhost address.
Mouse or keyboard (1-9 play cards, E end turn, arrows switch target).
Add `?seed=N` for a different road. No network, no assets — canvas + WebAudio synth.
