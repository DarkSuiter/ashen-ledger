# big-top-juggle

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/DarkSuiter/ashen-ledger/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/DarkSuiter/ashen-ledger/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

A roguelike deckbuilder under the big top. Every card you play tosses another ball:
each card raises **Juggle** (+1, max 5), Juggle cards scale their damage/block per
ball, and at Juggle ×5 the Dropped Ball in your hand hurts you. The **Spotlight**
rotates CRIMSON/GOLD/TEAL every turn (forecast three turns ahead), and the
**Audience** meter pays an Encore (+1 Energy, draw 1) when it fills.

- 60 cards (starter/common/uncommon/rare, Attack/Skill/Power, "+" upgrades, 120 forms)
- 20 circus props, 6 elixirs, 6 events
- 12 foes, 3 elites, 3 phased bosses, 3 acts (Matinee/Evening/Finale), 57-stop tour
- Turn-based combat: energy 3, draw 5, named enemy intents with next move shown,
  Juggle strip with incoming-vs-Block, showbill panel (Spotlight forecast, Audience
  meter, ring log, deck composition, road ahead), plan-equation strip,
  Block/Vulnerable/Weak/Strength/Dizzy
- Reward picks, intermissions (heal/upgrade), prop shops (buy/remove), seeded runs

Play locally: `node serve.ts` then open the printed localhost address.
Mouse or keyboard (1-9 play cards, E end turn, arrows switch target).
Add `?seed=N` for a different tour. No network, no assets — canvas + WebAudio synth.
