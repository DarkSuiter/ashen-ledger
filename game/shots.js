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
      { id: 'pin_throw', up: true }, { id: 'pin_throw', up: false },
      { id: 'pin_throw', up: false }, { id: 'canvas_guard', up: true },
      { id: 'canvas_guard', up: false }, { id: 'canvas_guard', up: false },
      { id: 'toss', up: true }, { id: 'dropped_ball', up: false },
      { id: 'flaming_pin', up: false }, { id: 'hoop_shield', up: false },
      { id: 'knife_fan', up: false }, { id: 'double_toss', up: true },
      { id: 'fire_hoop', up: false }, { id: 'torch_oil', up: false },
      { id: 'showbill', up: false }, { id: 'iron_cage', up: false },
      { id: 'calliope_blast', up: false }, { id: 'showmans_heart', up: false },
      { id: 'encore_bow', up: false }, { id: 'trapeze_swing', up: false }
    ];
  }
  if (name === 'combat') {
    // Cover: Evening elite fight, 3 foes, Juggle x3, CRIMSON spotlight,
    // Audience 7/10, incoming 22 vs Block 11, lethal plan in hand.
    run.act = 2;
    run.floor = 9;
    run.hp = 47;
    run.maxHp = 80;
    run.gold = 186;
    run.deck = midRunDeck();
    run.relics = ['opening_fanfare', 'cue_sheet', 'popcorn_stand', 'first_ball'];
    run.potions = ['fire_breath', 'chalk_dust'];
    var combat = AL.startCombat(run, 'elite');
    combat.enemies = [AL.makeEnemy('human_cannonball', 2), AL.makeEnemy('theatre_critic', 2), AL.makeEnemy('heckler', 2)];
    combat.enemies[0].hp = 58;
    combat.enemies[0].intentIndex = 0; // attack 14
    combat.enemies[1].hp = 27;
    combat.enemies[1].intentIndex = 1; // buff +2 STR
    combat.enemies[1].vuln = 2;
    combat.enemies[1].dizzy = 3;
    combat.enemies[2].hp = 38;
    combat.enemies[2].intentIndex = 0; // attack 8, next: hides in crowd
    combat.turn = 4;
    combat.firstCardFree = false;
    combat.energy = 2;
    combat.juggle = 3;
    combat.audience = 7;
    combat.spotlightIndex = 0; // CRIMSON: Attacks +2
    combat.log = ['Flaming Pin hits 15 · Juggle ×2', 'Audience +2 — crowd gasps', 'Hoop Shield +11 Block'];
    combat.player.hp = 47;
    combat.player.block = 11;
    combat.player.str = 1;
    combat.hand = [
      { id: 'hoop_shield', up: false },
      { id: 'fire_hoop', up: false },
      { id: 'pin_throw', up: true },
      { id: 'dropped_ball', up: false },
      { id: 'flaming_pin', up: false }
    ];
    combat.drawPile = run.deck.slice(0, 6);
    combat.discardPile = run.deck.slice(7, 13);
    combat.exhaustPile = [{ id: 'showbill', up: false }];
    game.combat = combat;
    game.targetIndex = 0;
    game.screen = 'combat';
    game.message = '';
    AL.enemyPositions(combat);
    // Frozen feel: payoff number mid-pop, card mid-tween with trail, confetti burst.
    AL.fx.numbers.push({ x: combat.enemies[0].x + 64, y: 272, text: '−23', color: '#B02A1E', size: 68, age: 0.1, life: 1.1 });
    AL.fx.numbers.push({ x: combat.enemies[0].x + 64, y: 314, text: 'CHAIN ×3!', color: '#A8321F', size: 34, age: 0.1, life: 1.1 });
    AL.fx.numbers.push({ x: 512, y: 206, text: '+11 BLOCK', color: '#14665E', size: 34, age: 0.35, life: 1.1 });
    var tween = { entry: { id: 'double_toss', up: true }, x: 560, y: 320, tx: combat.enemies[0].x, ty: 330, age: 0.2, life: 0.45, trail: [] };
    for (var i = 0; i < 10; i++) {
      tween.trail.push({ x: 460 + i * 11, y: 392 - i * 8 });
    }
    AL.fx.tweens.push(tween);
    for (var p = 0; p < 26; p++) {
      var a = p / 26 * Math.PI * 2;
      AL.fx.particles.push({
        x: combat.enemies[0].x + Math.cos(a) * (26 + (p % 5) * 9),
        y: 308 + Math.sin(a) * (20 + (p % 4) * 8),
        vx: 0, vy: 0, life: 1, age: 0.25,
        color: ['#D94F30', '#E9A13B', '#1F7A72', '#B03A5B'][p % 4], size: 2.5 + (p % 4)
      });
    }
    run.stats.turns = 21;
    run.stats.cardsPlayed = 64;
    run.stats.damageDealt = 412;
    run.stats.maxJuggle = 5;
  } else if (name === 'map') {
    run.act = 2;
    run.floor = 9;
    run.hp = 47;
    run.maxHp = 80;
    run.gold = 186;
    run.deck = midRunDeck();
    run.relics = ['opening_fanfare', 'cue_sheet', 'popcorn_stand', 'first_ball'];
    run.potions = ['fire_breath', 'chalk_dust'];
    // Mark a travelled path through Matinee and into Evening.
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
    // Prop shop: priced cards, a prop, an elixir and card removal.
    run.act = 2;
    run.floor = 11;
    run.hp = 52;
    run.maxHp = 80;
    run.gold = 214;
    run.deck = midRunDeck();
    run.relics = ['opening_fanfare', 'cue_sheet', 'popcorn_stand', 'first_ball'];
    run.potions = ['fire_breath'];
    game.shop = {
      cards: [
        { entry: { id: 'burning_hoop_finale', up: false }, price: 150, sold: false },
        { entry: { id: 'velvet_ward', up: true }, price: 95, sold: false },
        { entry: { id: 'grand_showbill', up: false }, price: 150, sold: false }
      ],
      relic: { id: 'spotlight_rig', price: 160, sold: false },
      potion: { id: 'adrenaline', price: 45, sold: false },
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
    run.relics = ['opening_fanfare', 'cue_sheet', 'popcorn_stand', 'first_ball', 'spotlight_rig'];
    run.potions = ['fire_breath'];
    game.reward = {
      gold: 42,
      cards: [
        { id: 'burning_hoop_finale', up: false },
        { id: 'velvet_ward', up: true },
        { id: 'grand_showbill', up: false }
      ],
      relicName: 'Spotlight Rig',
      potionName: null
    };
    game.screen = 'reward';
  } else if (name === 'boss') {
    // Finale boss, phase 2, Juggle x4, Audience 8/10 — the payoff frame.
    run.act = 3;
    run.floor = 24;
    run.hp = 38;
    run.maxHp = 80;
    run.gold = 263;
    run.deck = midRunDeck().concat([
      { id: 'burning_hoop_finale', up: false }, { id: 'golden_top_hat', up: false },
      { id: 'final_bow', up: true }, { id: 'smelling_salts', up: false }
    ]);
    run.relics = ['opening_fanfare', 'cue_sheet', 'popcorn_stand', 'first_ball', 'spotlight_rig', 'critics_star'];
    run.potions = ['extra_ball', 'tonic_water'];
    var bossCombat = AL.startCombat(run, 'boss');
    var king = bossCombat.enemies[0];
    king.hp = 96;
    king.phase2 = true;
    king.patternId = 'grand_impresario2';
    king.intentIndex = 0; // PHASE 2 attack 24 (+STR)
    king.str = 2;
    king.vuln = 2;
    king.dizzy = 4;
    bossCombat.turn = 6;
    bossCombat.firstCardFree = false;
    king.weak = 0;
    bossCombat.energy = 3;
    bossCombat.juggle = 4;
    bossCombat.audience = 8;
    bossCombat.spotlightIndex = 1; // GOLD: Skills +3 Block
    bossCombat.log = ['Final Bow hits 21 · Juggle ×3', 'Audience +3 — standing!', 'Velvet Ward +16 Block'];
    bossCombat.player.hp = 38;
    bossCombat.player.block = 14;
    bossCombat.player.str = 2;
    bossCombat.powers = { burner: 1, crown: 1 };
    bossCombat.hand = [
      { id: 'burning_hoop_finale', up: false },
      { id: 'iron_cage', up: false },
      { id: 'final_bow', up: true },
      { id: 'toss', up: true },
      { id: 'flaming_pin', up: true }
    ];
    bossCombat.drawPile = run.deck.slice(0, 8);
    bossCombat.discardPile = run.deck.slice(9, 16);
    bossCombat.exhaustPile = [{ id: 'showbill', up: false }, { id: 'dropped_ball', up: false }];
    game.combat = bossCombat;
    game.targetIndex = 0;
    game.screen = 'combat';
    AL.enemyPositions(bossCombat);
    AL.fx.numbers.push({ x: king.x + 138, y: 276, text: '−31', color: '#B02A1E', size: 70, age: 0.1, life: 1.1 });
    AL.fx.numbers.push({ x: king.x + 138, y: 326, text: 'PHASE 2!', color: '#A8321F', size: 34, age: 0.1, life: 1.1 });
    var btween = { entry: { id: 'cannon_finale', up: false }, x: 700, y: 378, tx: king.x, ty: 320, age: 0.2, life: 0.45, trail: [] };
    for (var bi = 0; bi < 10; bi++) btween.trail.push({ x: 588 + bi * 13, y: 462 - bi * 7 });
    AL.fx.tweens.push(btween);
    for (var bp = 0; bp < 30; bp++) {
      var ba = bp / 30 * Math.PI * 2;
      AL.fx.particles.push({
        x: king.x + Math.cos(ba) * (34 + (bp % 5) * 11),
        y: 300 + Math.sin(ba) * (26 + (bp % 4) * 10),
        vx: 0, vy: 0, life: 1, age: 0.25,
        color: ['#D94F30', '#E9A13B', '#1F7A72', '#B03A5B'][bp % 4], size: 3 + (bp % 4)
      });
    }
  } else {
    game.screen = 'title';
    AL.fx.frozen = false;
  }
}
window.AL = window.AL || {};
AL.stageShot = stageShotState;
