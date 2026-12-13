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
      { id: 'knife_work', up: true }, { id: 'knife_work', up: false },
      { id: 'knife_work', up: false }, { id: 'apron_guard', up: true },
      { id: 'apron_guard', up: false }, { id: 'apron_guard', up: false },
      { id: 'simmer', up: true }, { id: 'boil_over', up: false },
      { id: 'chili_jab', up: false }, { id: 'pot_lid', up: false },
      { id: 'skewer', up: false }, { id: 'sizzle_chain', up: true },
      { id: 'flambe_pan', up: false }, { id: 'hot_sauce', up: false },
      { id: 'recipe_book', up: false }, { id: 'walkin_door', up: false },
      { id: 'service_bell', up: false }, { id: 'burner_heart', up: false }
    ];
  }
  if (name === 'combat') {
    // Cover: Main-course elite fight, 3 foes, Heat x3, incoming 22 vs Block 11.
    run.act = 2;
    run.floor = 9;
    run.hp = 47;
    run.maxHp = 80;
    run.gold = 186;
    run.deck = midRunDeck();
    run.relics = ['early_burner', 'prep_list', 'soup_spoon', 'pilot_light'];
    run.potions = ['chili_oil', 'broth_cup'];
    var combat = AL.startCombat(run, 'elite');
    combat.enemies = [AL.makeEnemy('rival_chef', 2), AL.makeEnemy('critic', 2), AL.makeEnemy('inspector', 2)];
    combat.enemies[0].hp = 58;
    combat.enemies[0].intentIndex = 0; // attack 14
    combat.enemies[1].hp = 31;
    combat.enemies[1].intentIndex = 1; // buff +2 STR (shield/buff badge)
    combat.enemies[1].vuln = 2;
    combat.enemies[1].sear = 3;
    combat.enemies[2].hp = 38;
    combat.enemies[2].intentIndex = 0; // attack 8, next: clipboard block
    combat.turn = 4;
    combat.firstCardFree = false;
    combat.energy = 2;
    combat.heat = 3;
    combat.player.hp = 47;
    combat.player.block = 11;
    combat.player.str = 1;
    combat.hand = [
      { id: 'pot_lid', up: false },
      { id: 'flambe_pan', up: false },
      { id: 'knife_work', up: true },
      { id: 'boil_over', up: false },
      { id: 'chili_jab', up: false }
    ];
    combat.drawPile = run.deck.slice(0, 6);
    combat.discardPile = run.deck.slice(7, 13);
    combat.exhaustPile = [{ id: 'recipe_book', up: false }];
    game.combat = combat;
    game.targetIndex = 0;
    game.screen = 'combat';
    game.message = '';
    AL.enemyPositions(combat);
    // Frozen feel: damage number mid-pop, card mid-tween with trail, sear burst.
    AL.fx.numbers.push({ x: combat.enemies[0].x + 118, y: 262, text: '−23', color: '#B02A1E', size: 62, age: 0.1, life: 1.1 });
    AL.fx.numbers.push({ x: 392, y: 176, text: '+11 BLOCK', color: '#14665E', size: 34, age: 0.35, life: 1.1 });
    var tween = { entry: { id: 'sizzle_chain', up: true }, x: 548, y: 302, tx: combat.enemies[0].x, ty: 330, age: 0.2, life: 0.45, trail: [] };
    for (var i = 0; i < 10; i++) {
      tween.trail.push({ x: 448 + i * 11, y: 382 - i * 8 });
    }
    AL.fx.tweens.push(tween);
    for (var p = 0; p < 26; p++) {
      var a = p / 26 * Math.PI * 2;
      AL.fx.particles.push({
        x: combat.enemies[0].x + Math.cos(a) * (26 + (p % 5) * 9),
        y: 308 + Math.sin(a) * (20 + (p % 4) * 8),
        vx: 0, vy: 0, life: 1, age: 0.25,
        color: p % 3 ? '#E9A13B' : '#D94F30', size: 2.5 + (p % 4)
      });
    }
    run.stats.turns = 21;
    run.stats.cardsPlayed = 64;
    run.stats.damageDealt = 412;
    run.stats.maxHeat = 5;
  } else if (name === 'map') {
    run.act = 2;
    run.floor = 9;
    run.hp = 47;
    run.maxHp = 80;
    run.gold = 186;
    run.deck = midRunDeck();
    run.relics = ['early_burner', 'prep_list', 'soup_spoon', 'pilot_light'];
    run.potions = ['chili_oil', 'broth_cup'];
    // Mark a travelled path through Starter and into Main.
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
  } else if (name === 'shop') {
    // Pantry shop: priced cards, a tool, a tonic and card removal.
    run.act = 2;
    run.floor = 11;
    run.hp = 52;
    run.maxHp = 80;
    run.gold = 214;
    run.deck = midRunDeck();
    run.relics = ['early_burner', 'prep_list', 'soup_spoon', 'pilot_light'];
    run.potions = ['chili_oil'];
    game.shop = {
      cards: [
        { entry: { id: 'blazing_wok', up: false }, price: 150, sold: false },
        { entry: { id: 'steam_ward', up: true }, price: 95, sold: false },
        { entry: { id: 'grand_menu', up: false }, price: 150, sold: false }
      ],
      relic: { id: 'heat_lamp', price: 160, sold: false },
      potion: { id: 'espresso', price: 45, sold: false },
      removePrice: 75,
      removed: false
    };
    game.screen = 'shop';
  } else if (name === 'reward') {
    run.act = 2;
    run.floor = 10;
    run.hp = 52;
    run.maxHp = 80;
    run.gold = 214;
    run.deck = midRunDeck();
    run.relics = ['early_burner', 'prep_list', 'soup_spoon', 'pilot_light', 'heat_lamp'];
    run.potions = ['chili_oil'];
    game.reward = {
      gold: 42,
      cards: [
        { id: 'blazing_wok', up: false },
        { id: 'steam_ward', up: true },
        { id: 'grand_menu', up: false }
      ],
      relicName: 'Heat Lamp',
      potionName: null
    };
    game.screen = 'reward';
  } else if (name === 'boss') {
    // Dessert boss, phase 2, Heat x4 — the payoff frame.
    run.act = 3;
    run.floor = 24;
    run.hp = 38;
    run.maxHp = 80;
    run.gold = 263;
    run.deck = midRunDeck().concat([
      { id: 'blazing_wok', up: false }, { id: 'golden_toque', up: false },
      { id: 'final_plating', up: true }, { id: 'tasting_spoon', up: false }
    ]);
    run.relics = ['early_burner', 'prep_list', 'soup_spoon', 'pilot_light', 'heat_lamp', 'critics_star'];
    run.potions = ['hot_oil', 'chicken_soup'];
    var bossCombat = AL.startCombat(run, 'boss');
    var king = bossCombat.enemies[0];
    king.hp = 96;
    king.phase2 = true;
    king.patternId = 'final_critic2';
    king.intentIndex = 0; // PHASE 2 attack 24 (+STR)
    king.str = 2;
    king.vuln = 2;
    king.sear = 4;
    bossCombat.turn = 6;
    bossCombat.firstCardFree = false;
    king.weak = 0;
    bossCombat.energy = 3;
    bossCombat.heat = 4;
    bossCombat.player.hp = 38;
    bossCombat.player.block = 14;
    bossCombat.player.str = 2;
    bossCombat.powers = { burner: 1, crown: 1 };
    bossCombat.hand = [
      { id: 'blazing_wok', up: false },
      { id: 'walkin_door', up: false },
      { id: 'final_plating', up: true },
      { id: 'simmer', up: true },
      { id: 'chili_jab', up: true }
    ];
    bossCombat.drawPile = run.deck.slice(0, 8);
    bossCombat.discardPile = run.deck.slice(9, 16);
    bossCombat.exhaustPile = [{ id: 'recipe_book', up: false }, { id: 'boil_over', up: false }];
    game.combat = bossCombat;
    game.targetIndex = 0;
    game.screen = 'combat';
    AL.enemyPositions(bossCombat);
    AL.fx.numbers.push({ x: king.x + 152, y: 286, text: '−31', color: '#B02A1E', size: 64, age: 0.1, life: 1.1 });
    var btween = { entry: { id: 'signature_dish', up: false }, x: 700, y: 378, tx: king.x, ty: 320, age: 0.2, life: 0.45, trail: [] };
    for (var bi = 0; bi < 10; bi++) btween.trail.push({ x: 588 + bi * 13, y: 462 - bi * 7 });
    AL.fx.tweens.push(btween);
    for (var bp = 0; bp < 30; bp++) {
      var ba = bp / 30 * Math.PI * 2;
      AL.fx.particles.push({
        x: king.x + Math.cos(ba) * (34 + (bp % 5) * 11),
        y: 300 + Math.sin(ba) * (26 + (bp % 4) * 10),
        vx: 0, vy: 0, life: 1, age: 0.25,
        color: bp % 3 ? '#E9A13B' : '#D94F30', size: 3 + (bp % 4)
      });
    }
  } else {
    game.screen = 'title';
    AL.fx.frozen = false;
  }
}
window.AL = window.AL || {};
AL.stageShot = stageShotState;
