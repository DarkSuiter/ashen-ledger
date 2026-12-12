// shots.js — deterministic ?shot= staging: real, reachable run states, frozen for capture.
function stageShotState(name, seed) {
  var game = AL.game;
  AL.rng = seededRng(seed);
  var run = AL.newRun(seed);
  game.run = run;
  AL.fx = fxState();
  AL.fx.frozen = true;
  AL.fx.time = 2.35;
  function midRunDeck() {
    return [
      { id: 'toll_strike', up: true }, { id: 'toll_strike', up: false },
      { id: 'toll_strike', up: false }, { id: 'toll_guard', up: true },
      { id: 'toll_guard', up: false }, { id: 'toll_guard', up: false },
      { id: 'stoke', up: true }, { id: 'overheat', up: false },
      { id: 'ember_jab', up: false }, { id: 'ash_shield', up: false },
      { id: 'rust_nail', up: false }, { id: 'spark_chain', up: true },
      { id: 'chain_reaction', up: false }, { id: 'burning_toll', up: false },
      { id: 'deep_ledger', up: false }, { id: 'iron_gate', up: false },
      { id: 'toll_bell', up: false }, { id: 'furnace_heart', up: false }
    ];
  }
  if (name === 'combat') {
    // Cover: Act 2 elite combat mid-run, Kindle x3, damage landing.
    run.act = 2;
    run.floor = 9;
    run.hp = 47;
    run.maxHp = 80;
    run.gold = 186;
    run.deck = midRunDeck();
    run.relics = ['ember_lantern', 'brass_key', 'ashen_heart', 'kindle_stone'];
    run.potions = ['ember_flask', 'block_brew'];
    var combat = AL.startCombat(run, 'elite');
    combat.enemies = [AL.makeEnemy('captain', 2), AL.makeEnemy('ghoul', 2)];
    combat.enemies[0].hp = 58;
    combat.enemies[0].intentIndex = 0; // attack 14
    combat.enemies[1].hp = 31;
    combat.enemies[1].intentIndex = 1; // buff +2 STR (shield/buff badge)
    combat.enemies[1].vuln = 2;
    combat.enemies[1].ember = 3;
    combat.turn = 4;
    combat.firstCardFree = false;
    combat.energy = 2;
    combat.kindle = 3;
    combat.player.hp = 47;
    combat.player.block = 11;
    combat.player.str = 1;
    combat.hand = [
      { id: 'ash_shield', up: false },
      { id: 'chain_reaction', up: false },
      { id: 'toll_strike', up: true },
      { id: 'overheat', up: false },
      { id: 'ember_jab', up: false }
    ];
    combat.drawPile = run.deck.slice(0, 6);
    combat.discardPile = run.deck.slice(7, 13);
    combat.exhaustPile = [{ id: 'deep_ledger', up: false }];
    game.combat = combat;
    game.targetIndex = 0;
    game.screen = 'combat';
    game.message = '';
    AL.enemyPositions(combat);
    // Frozen feel: damage number mid-pop, card mid-tween with trail, ember burst.
    AL.fx.numbers.push({ x: combat.enemies[0].x + 86, y: 238, text: '−23', color: '#FFE3B0', size: 58, age: 0.1, life: 1.1 });
    AL.fx.numbers.push({ x: 396, y: 206, text: '+11 BLOCK', color: '#7FB3D5', size: 30, age: 0.35, life: 1.1 });
    var tween = { entry: { id: 'spark_chain', up: true }, x: 622, y: 356, tx: combat.enemies[0].x, ty: 340, age: 0.2, life: 0.45, trail: [] };
    for (var i = 0; i < 10; i++) {
      tween.trail.push({ x: 512 + i * 12, y: 436 - i * 8 });
    }
    AL.fx.tweens.push(tween);
    for (var p = 0; p < 26; p++) {
      var a = p / 26 * Math.PI * 2;
      AL.fx.particles.push({
        x: combat.enemies[0].x + Math.cos(a) * (26 + (p % 5) * 9),
        y: 308 + Math.sin(a) * (20 + (p % 4) * 8),
        vx: 0, vy: 0, life: 1, age: 0.25,
        color: p % 3 ? '#FFB347' : '#FF7A33', size: 2.5 + (p % 4)
      });
    }
    run.stats.turns = 21;
    run.stats.cardsPlayed = 64;
    run.stats.damageDealt = 412;
    run.stats.maxKindle = 5;
  } else if (name === 'map') {
    run.act = 2;
    run.floor = 9;
    run.hp = 47;
    run.maxHp = 80;
    run.gold = 186;
    run.deck = midRunDeck();
    run.relics = ['ember_lantern', 'brass_key', 'ashen_heart', 'kindle_stone'];
    run.potions = ['ember_flask', 'block_brew'];
    // Mark a travelled path through Act 1 and into Act 2.
    [run.maps[0], run.maps[1]].forEach(function (map, mi) {
      var node = map.rows[0][0];
      var lastRow = mi === 0 ? 7 : 1;
      for (var r = 0; r <= lastRow; r++) {
        run.visited[node.id] = true;
        if (mi === 1 && r === lastRow) run.nodeId = node.id;
        var nextId = node.next[0];
        var next = null;
        map.nodes.forEach(function (n) { if (n.id === nextId) next = n; });
        if (!next) break;
        node = next;
      }
    });
    game.showAllActs = true;
    game.screen = 'map';
  } else if (name === 'reward') {
    run.act = 2;
    run.floor = 10;
    run.hp = 52;
    run.maxHp = 80;
    run.gold = 214;
    run.deck = midRunDeck();
    run.relics = ['ember_lantern', 'brass_key', 'ashen_heart', 'kindle_stone', 'signal_lamp'];
    run.potions = ['ember_flask'];
    game.reward = {
      gold: 42,
      cards: [
        { id: 'inferno_toll', up: false },
        { id: 'ember_ward', up: true },
        { id: 'grand_ledger', up: false }
      ],
      relicName: 'Signal Lamp',
      potionName: null
    };
    game.screen = 'reward';
  } else if (name === 'boss') {
    // Act 3 boss, phase 2, Kindle x4 — the payoff frame.
    run.act = 3;
    run.floor = 24;
    run.hp = 38;
    run.maxHp = 80;
    run.gold = 263;
    run.deck = midRunDeck().concat([
      { id: 'inferno_toll', up: false }, { id: 'ashen_crown', up: false },
      { id: 'kings_toll', up: true }, { id: 'phoenix_receipt', up: false }
    ]);
    run.relics = ['ember_lantern', 'brass_key', 'ashen_heart', 'kindle_stone', 'signal_lamp', 'kings_stamp'];
    run.potions = ['kindle_oil', 'healing_ash'];
    var bossCombat = AL.startCombat(run, 'boss');
    var king = bossCombat.enemies[0];
    king.hp = 96;
    king.phase2 = true;
    king.patternId = 'ledgerking2';
    king.intentIndex = 0; // PHASE 2 attack 24 (+STR)
    king.str = 2;
    king.vuln = 2;
    king.ember = 4;
    bossCombat.turn = 6;
    bossCombat.firstCardFree = false;
    king.weak = 0;
    bossCombat.energy = 3;
    bossCombat.kindle = 4;
    bossCombat.player.hp = 38;
    bossCombat.player.block = 14;
    bossCombat.player.str = 2;
    bossCombat.powers = { furnace: 1, crown: 1 };
    bossCombat.hand = [
      { id: 'inferno_toll', up: false },
      { id: 'iron_gate', up: false },
      { id: 'kings_toll', up: true },
      { id: 'stoke', up: true },
      { id: 'ember_jab', up: true }
    ];
    bossCombat.drawPile = run.deck.slice(0, 8);
    bossCombat.discardPile = run.deck.slice(9, 16);
    bossCombat.exhaustPile = [{ id: 'deep_ledger', up: false }, { id: 'overheat', up: false }];
    game.combat = bossCombat;
    game.targetIndex = 0;
    game.screen = 'combat';
    AL.enemyPositions(bossCombat);
    AL.fx.numbers.push({ x: king.x + 104, y: 206, text: '−31', color: '#FFE3B0', size: 60, age: 0.1, life: 1.1 });
    var btween = { entry: { id: 'final_stamp', up: false }, x: 700, y: 378, tx: king.x, ty: 320, age: 0.2, life: 0.45, trail: [] };
    for (var bi = 0; bi < 10; bi++) btween.trail.push({ x: 588 + bi * 13, y: 462 - bi * 7 });
    AL.fx.tweens.push(btween);
    for (var bp = 0; bp < 30; bp++) {
      var ba = bp / 30 * Math.PI * 2;
      AL.fx.particles.push({
        x: king.x + Math.cos(ba) * (34 + (bp % 5) * 11),
        y: 300 + Math.sin(ba) * (26 + (bp % 4) * 10),
        vx: 0, vy: 0, life: 1, age: 0.25,
        color: bp % 3 ? '#FFB347' : '#FF5A2E', size: 3 + (bp % 4)
      });
    }
  } else {
    game.screen = 'title';
    AL.fx.frozen = false;
  }
}
window.AL = window.AL || {};
AL.stageShot = stageShotState;
