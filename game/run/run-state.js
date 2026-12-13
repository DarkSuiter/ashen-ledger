// run-state.js — seeded RNG and the whole run: HP, deck, tickets, props, elixirs, statistics.
function seededRng(seed) {
  var s = (seed >>> 0) || 1;
  return function () {
    s ^= s << 13; s >>>= 0;
    s ^= s >> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}
window.AL = window.AL || {};
AL.rng = seededRng(7);
AL.rand = function (n) { return Math.floor(AL.rng() * n); };
AL.pick = function (arr) { return arr[AL.rand(arr.length)]; };
AL.shuffle = function (arr) {
  for (var i = arr.length - 1; i > 0; i--) {
    var j = AL.rand(i + 1);
    var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
  }
  return arr;
};
AL.newRun = function (seed) {
  AL.rng = seededRng(seed);
  var run = {
    seed: seed,
    act: 1,
    floor: 0,
    hp: 80,
    maxHp: 80,
    gold: 99,
    deck: AL.starterDeck(),
    relics: ['opening_fanfare'],
    potions: ['fire_breath'],
    maps: [],
    nodeId: null,
    visited: {},
    pendingWeak: 0,
    stats: {
      turns: 0, cardsPlayed: 0, damageDealt: 0, damageTaken: 0,
      kills: 0, elites: 0, bosses: 0, goldEarned: 0, maxJuggle: 0, combats: 0
    }
  };
  for (var a = 1; a <= 3; a++) run.maps.push(AL.generateMap(a));
  return run;
};
AL.hasRelic = function (run, id) { return run.relics.indexOf(id) >= 0; };
AL.gainGold = function (run, n) {
  run.gold += n;
  if (n > 0) run.stats.goldEarned += n;
};
AL.heal = function (run, n) {
  run.hp = Math.min(run.maxHp, run.hp + n);
};
AL.randomRelic = function (run) {
  var owned = run.relics;
  var pool = AL.relics.filter(function (r) { return owned.indexOf(r.id) < 0; });
  if (!pool.length) return null;
  var relic = AL.pick(pool);
  run.relics.push(relic.id);
  return relic;
};
AL.randomPotion = function (run) {
  if (run.potions.length >= 3) return null;
  var potion = AL.pick(AL.potions);
  run.potions.push(potion.id);
  return potion;
};
// Weighted reward roll: commons dominate early, rares grow likelier by act.
AL.rollRewardCards = function (run, count) {
  var out = [];
  var guard = 0;
  while (out.length < count && guard++ < 200) {
    var roll = AL.rng() * 100;
    var rareChance = 4 + run.act * 3;
    var uncommonChance = 30 + run.act * 4;
    var rarity = roll < rareChance ? 'rare' : (roll < rareChance + uncommonChance ? 'uncommon' : 'common');
    var pool = AL.cards.filter(function (c) { return c.rarity === rarity; });
    var card = AL.pick(pool);
    if (out.some(function (e) { return e.id === card.id; })) continue;
    out.push({ id: card.id, up: AL.rng() < 0.12 });
  }
  return out;
};
AL.deckCostCurve = function (deck) {
  var curve = [0, 0, 0, 0];
  deck.forEach(function (entry) {
    var cost = AL.cardById[entry.id].cost;
    curve[Math.min(3, cost)]++;
  });
  return curve;
};
AL.contentCounts = function () {
  var nodes = 0;
  // Node count is fixed by the map shape: rows of 2,3,3,2,3,3,2 plus the boss, per act.
  nodes = (2 + 3 + 3 + 2 + 3 + 3 + 2 + 1) * 3;
  return {
    cards: AL.cards.length,
    relics: AL.relics.length,
    enemies: AL.enemies.length,
    elites: AL.elites.length,
    bosses: AL.bosses.length,
    acts: 3,
    nodes: nodes,
    potions: AL.potions.length,
    events: AL.events.length
  };
};
AL.contentStrip = function () {
  var c = AL.contentCounts();
  return c.cards + ' CARDS · ' + c.relics + ' PROPS · ' + c.enemies + ' FOES · ' +
    c.elites + ' ELITES · ' + c.bosses + ' BOSSES · ' + c.acts + ' ACTS · ' +
    c.nodes + ' STOPS · ' + c.potions + ' ELIXIRS';
};
