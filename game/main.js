// main.js — boot, screen flow (title → tour route → combat → reward → boss → end) and combat screen.
function bootGame() {
  var canvas = document.getElementById('game');
  var ctx = canvas.getContext('2d');
  AL.canvas = canvas;
  AL.ctx = ctx;
  AL.ui = { mouse: { x: -99, y: -99 }, buttons: [], relicTips: [] };
  var params = new URLSearchParams(window.location.search);
  var seed = parseInt(params.get('seed') || '7', 10);
  if (!isFinite(seed)) seed = 7;
  AL.game = {
    screen: 'title',
    run: AL.newRun(seed),
    combat: null,
    reward: null,
    shop: null,
    event: null,
    eventResult: null,
    targetIndex: 0,
    message: '',
    messageUntil: 0,
    showAllActs: false,
    shotMode: params.get('shot') || null
  };
  if (AL.game.shotMode) AL.stageShot(AL.game.shotMode, seed);
  AL.attachInput(canvas);
  var last = performance.now();
  function frame(now) {
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    AL.updateFx(dt);
    if (AL.game.combat) {
      AL.game.combat.enemies.forEach(function (e) {
        e.shake = Math.max(0, e.shake - dt * 2.4);
        e.flash = Math.max(0, e.flash - dt * 2.4);
      });
    }
    AL.render(ctx);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
window.AL = window.AL || {};
AL.say = function (text) {
  AL.game.message = text;
  AL.game.messageUntil = AL.fx.time + 3.2;
};
AL.render = function (ctx) {
  var game = AL.game;
  AL.ui.buttons = [];
  AL.ui.relicTips = [];
  ctx.save();
  if (AL.fx.shake > 0 && !AL.fx.frozen) {
    ctx.translate((Math.random() - 0.5) * 12 * AL.fx.shake, (Math.random() - 0.5) * 9 * AL.fx.shake);
  }
  if (game.screen === 'title') AL.drawTitle(ctx, game);
  else if (game.screen === 'map') AL.drawMapScreen(ctx, game);
  else if (game.screen === 'combat') AL.drawCombatScreen(ctx, game);
  else if (game.screen === 'reward') AL.drawReward(ctx, game);
  else if (game.screen === 'rest') AL.drawRest(ctx, game);
  else if (game.screen === 'upgrade') AL.drawUpgradePicker(ctx, game);
  else if (game.screen === 'shop') AL.drawShop(ctx, game);
  else if (game.screen === 'remove') AL.drawRemovePicker(ctx, game);
  else if (game.screen === 'event') AL.drawEvent(ctx, game);
  else if (game.screen === 'victory' || game.screen === 'defeat') AL.drawEnd(ctx, game);
  AL.drawFx(ctx);
  if (game.message && AL.fx.time < game.messageUntil && game.screen === 'combat') {
    ctx.font = '900 24px Arial, sans-serif';
    var w = ctx.measureText(game.message).width + 44;
    ctx.fillStyle = 'rgba(43,33,24,0.94)';
    AL.roundRect(ctx, 640 - w / 2, 128, w, 44, 12); ctx.fill();
    ctx.strokeStyle = '#E9A13B'; ctx.lineWidth = 2;
    AL.roundRect(ctx, 640 - w / 2, 128, w, 44, 12); ctx.stroke();
    ctx.fillStyle = '#FFD98A';
    ctx.textAlign = 'center';
    ctx.fillText(game.message, 640, 158);
  }
  AL.drawTooltip(ctx);
  ctx.restore();
};
AL.drawTitle = function (ctx, game) {
  AL.drawBackground(ctx, 1);
  ctx.fillStyle = 'rgba(255,243,220,0.35)';
  ctx.fillRect(0, 0, 1280, 720);
  AL.drawIcon(ctx, 'bolt', 640, 138, 110, '#D94F30');
  AL.drawIcon(ctx, 'bolt', 640, 150, 70, '#E9A13B');
  ctx.fillStyle = '#A8321F';
  ctx.font = '900 96px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('BIG TOP JUGGLE', 640, 292);
  ctx.fillStyle = '#14665E';
  ctx.font = '900 30px Arial, sans-serif';
  ctx.fillText('EVERY CARD TOSSES ANOTHER BALL — DON\'T DROP THE ACT', 640, 340);
  ctx.fillStyle = 'rgba(43,33,24,0.9)';
  ctx.font = '700 21px Arial, sans-serif';
  AL.wrapText(ctx, 'A roguelike deckbuilder under the big top. Build your deck, read foe intents, ride the ' +
    'Spotlight, fill the Audience meter — but at Juggle ×5, the fifth ball drops. Three acts. One Grand Impresario.',
    640, 386, 860, 29, 3);
  AL.drawButton(ctx, 490, 478, 300, 66, 'START THE SHOW', { action: 'begin', primary: true, fontSize: 27 });
  ctx.fillStyle = 'rgba(43,33,24,0.75)';
  ctx.font = '700 17px Arial, sans-serif';
  ctx.fillText('Mouse or keys 1-9 to play cards · E to end turn · seed ' + game.run.seed + ' (add ?seed=N for a new tour)', 640, 584);
  // Content inventory chips
  var c = AL.contentCounts();
  var chips = [c.cards + ' cards', c.relics + ' props', c.enemies + ' foes', c.elites + ' elites',
    c.bosses + ' bosses', c.acts + ' acts', c.nodes + ' stops', c.potions + ' elixirs', c.events + ' events'];
  ctx.font = '900 18px Arial, sans-serif';
  var totalW = chips.reduce(function (sum, t) { return sum + ctx.measureText(t).width + 44; }, 0);
  var cx = 640 - totalW / 2;
  chips.forEach(function (t) {
    var w = ctx.measureText(t).width + 28;
    ctx.fillStyle = 'rgba(43,33,24,0.92)';
    AL.roundRect(ctx, cx, 612, w, 36, 18); ctx.fill();
    ctx.strokeStyle = 'rgba(233,161,59,0.8)'; ctx.lineWidth = 1.5;
    AL.roundRect(ctx, cx, 612, w, 36, 18); ctx.stroke();
    ctx.fillStyle = '#FFD98A';
    ctx.fillText(t, cx + w / 2, 636);
    cx += w + 16;
  });
  AL.drawContentStrip(ctx);
};
AL.drawMapScreen = function (ctx, game) {
  var run = game.run;
  AL.drawBackground(ctx, run.act);
  ctx.fillStyle = 'rgba(255,243,220,0.45)';
  ctx.fillRect(0, 56, 1280, 664);
  AL.drawHud(ctx, run, {});
  if (game.showAllActs) {
    ctx.fillStyle = '#A8321F';
    ctx.font = '900 36px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('THE TOUR — MATINEE · EVENING · FINALE', 640, 108);
    run.maps.forEach(function (map, i) {
      AL.drawMapPanel(ctx, run, map, { x: 70 + i * 410, y: 232, w: 330, h: 308 }, map.act === run.act);
    });
    AL.drawMapLegend(ctx, 30, 656);
    AL.drawButton(ctx, 1006, 618, 240, 50, 'CURRENT ACT', { action: 'toggleActs', fontSize: 19 });
  } else {
    ctx.fillStyle = '#A8321F';
    ctx.font = '900 38px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('CHOOSE YOUR NEXT STOP', 640, 108);
    ctx.fillStyle = 'rgba(43,33,24,0.85)';
    ctx.font = '700 20px Arial, sans-serif';
    ctx.fillText('Glowing stops are open. Every act ends at its boss.', 640, 136);
    AL.drawMapPanel(ctx, run, run.maps[run.act - 1], { x: 390, y: 238, w: 500, h: 340 }, true);
    AL.drawButton(ctx, 1006, 618, 240, 50, 'VIEW ALL 3 ACTS', { action: 'toggleActs', fontSize: 18 });
    AL.drawMapLegend(ctx, 60, 656);
  }
  AL.drawContentStrip(ctx);
};
AL.enemyPositions = function (combat) {
  var living = combat.enemies;
  var xs = living.length === 1 ? [880] : living.length === 2 ? [782, 1032] : [700, 900, 1100];
  living.forEach(function (e, i) { e.x = xs[Math.min(i, xs.length - 1)]; e.y = 420; });
};
AL.drawCombatScreen = function (ctx, game) {
  var run = game.run;
  var combat = game.combat;
  AL.drawBackground(ctx, run.act);
  AL.drawHud(ctx, run, { block: combat.player.block });
  AL.enemyPositions(combat);
  AL.drawPlayer(ctx, run, combat);
  combat.enemies.forEach(function (enemy, i) {
    if (enemy.hp <= 0) {
      ctx.globalAlpha = 0.35;
      AL.drawEnemySilhouette(ctx, enemy, enemy.x, enemy.y);
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#B02A1E';
      ctx.font = '900 26px Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('FELLED', enemy.x, enemy.y - 90);
      return;
    }
    if (i === game.targetIndex) {
      ctx.strokeStyle = 'rgba(217,79,48,0.95)';
      ctx.lineWidth = 3.5;
      ctx.setLineDash([10, 8]);
      ctx.beginPath();
      ctx.ellipse(enemy.x, enemy.y - 80 * enemy.scale, 80 * enemy.scale, 96 * enemy.scale, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    AL.drawEnemySilhouette(ctx, enemy, enemy.x, enemy.y);
    AL.drawIntentBadge(ctx, enemy, combat, enemy.scale >= 1.4 ? enemy.x - 275 : enemy.x,
      Math.max(172, enemy.y - 196 * enemy.scale - 42));
    AL.drawEnemyPlate(ctx, enemy, enemy.x, enemy.y);
    if (i === game.targetIndex) {
      ctx.fillStyle = 'rgba(43,33,24,0.92)';
      AL.roundRect(ctx, enemy.x - 38, enemy.y - 88, 76, 22, 11);
      ctx.fill();
      ctx.fillStyle = '#FFD98A';
      ctx.font = '900 14px Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('TARGET', enemy.x, enemy.y - 73);
    }
    AL.ui.buttons.push({ x: enemy.x - 90, y: enemy.y - 210 * enemy.scale, w: 180, h: 230 * enemy.scale, action: 'enemy', index: i });
  });
  AL.drawJuggleStrip(ctx, combat);
  AL.drawShowbillPanel(ctx, run, combat);
  AL.drawPlanStrip(ctx, run, combat);
  AL.drawEnergy(ctx, combat);
  AL.drawPiles(ctx, combat);
  AL.drawHand(ctx, run, combat);
  var anyPlayable = combat.hand.some(function (_, i) { return AL.canPlay(combat, i); });
  AL.drawButton(ctx, 1104, 306, 164, 56, 'END TURN ▸', {
    action: 'endTurn', primary: !anyPlayable || combat.energy === 0, fontSize: 23
  });
  ctx.fillStyle = 'rgba(43,33,24,0.85)';
  ctx.font = '900 18px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('TURN ' + combat.turn, 1186, 678);
  AL.drawContentStrip(ctx);
};
// ---- flow ----
AL.beginRun = function (seed) {
  AL.game.run = AL.newRun(seed);
  AL.game.combat = null;
  AL.game.screen = 'map';
  AL.game.showAllActs = false;
  AL.fx = fxState();
};
AL.travelTo = function (node) {
  var game = AL.game;
  var run = game.run;
  run.nodeId = node.id;
  run.visited[node.id] = true;
  run.floor = (run.act - 1) * 8 + node.row + 1;
  if (node.type === 'combat' || node.type === 'elite' || node.type === 'boss') {
    game.combat = AL.startCombat(run, node.type);
    game.targetIndex = 0;
    game.screen = 'combat';
    AL.say(node.type === 'boss' ? AL.bosses[run.act - 1].name + ' takes the ring!'
      : node.type === 'elite' ? 'Elite! A prop waits behind it.' : 'Places, everyone — defend the ring!');
  } else if (node.type === 'rest') {
    game.screen = 'rest';
  } else if (node.type === 'shop') {
    game.shop = AL.makeShop(run);
    game.screen = 'shop';
  } else if (node.type === 'event') {
    game.event = AL.pick(AL.events);
    game.eventResult = null;
    game.screen = 'event';
  }
};
AL.makeShop = function (run) {
  var discount = AL.hasRelic(run, 'season_pass') ? 0.75 : 1;
  function price(base) { return Math.round(base * discount); }
  var relicPool = AL.relics.filter(function (r) { return run.relics.indexOf(r.id) < 0; });
  return {
    cards: AL.rollRewardCards(run, 3).map(function (entry) {
      var rarity = AL.cardById[entry.id].rarity;
      return { entry: entry, price: price(rarity === 'rare' ? 150 : rarity === 'uncommon' ? 95 : 55), sold: false };
    }),
    relic: relicPool.length ? { id: AL.pick(relicPool).id, price: price(160), sold: false } : null,
    potion: { id: AL.pick(AL.potions).id, price: price(45), sold: false },
    removePrice: price(75),
    removed: false
  };
};
AL.afterNode = function () {
  var game = AL.game;
  var run = game.run;
  var node = AL.mapNode(run, run.nodeId);
  if (node && node.type === 'boss') {
    run.stats.bosses++;
    if (run.act >= 3) {
      game.screen = 'victory';
      AL.audio.victory();
      return;
    }
    run.act++;
    run.nodeId = null;
    AL.heal(run, Math.round(run.maxHp * 0.25));
    AL.say('Act ' + run.act + ' — the crowd gets harder.');
  }
  game.screen = 'map';
};
AL.onCombatWon = function () {
  var game = AL.game;
  var run = game.run;
  var nodeType = game.combat.nodeType;
  if (nodeType === 'elite') run.stats.elites++;
  var reward = AL.combatRewards(run, nodeType);
  AL.gainGold(run, reward.gold);
  if (reward.relic === 'random') {
    var relic = AL.randomRelic(run);
    reward.relicName = relic ? relic.name : null;
    if (AL.hasRelic(run, 'tip_hat') && nodeType === 'elite') AL.gainGold(run, 25);
  }
  if (reward.potion === 'random') {
    var potion = AL.randomPotion(run);
    reward.potionName = potion ? potion.name : null;
  }
  if (AL.hasRelic(run, 'popcorn_stand')) AL.heal(run, 4);
  if (AL.hasRelic(run, 'ticket_stub')) AL.gainGold(run, 8);
  game.reward = reward;
  game.screen = 'reward';
  AL.audio.coin();
};
AL.applyFxEvents = function (events) {
  var game = AL.game;
  events.forEach(function (ev) {
    if (ev.kind === 'enemyHit' && ev.enemy) {
      AL.spawnNumber(ev.enemy.x, ev.enemy.y - 170 * ev.enemy.scale, '−' + ev.amount, '#B02A1E', 50);
      AL.spawnParticles(ev.enemy.x, ev.enemy.y - 90 * ev.enemy.scale, '#E9A13B', 14, 170);
      AL.fx.shake = Math.min(1, AL.fx.shake + 0.35);
      AL.audio.hit();
    } else if (ev.kind === 'playerHit') {
      AL.spawnNumber(330, 268, '−' + ev.amount, '#B02A1E', 46);
      AL.audio.hurt();
    } else if (ev.kind === 'playerBlock') {
      AL.spawnNumber(330, 268, '+' + ev.amount + ' BLOCK', '#14665E', 32);
      AL.audio.block();
    } else if (ev.kind === 'enemyDead') {
      AL.spawnParticles(ev.enemy.x, ev.enemy.y - 80, '#FFF9EC', 34, 220);
      AL.spawnNumber(ev.enemy.x, ev.enemy.y - 190, 'FELLED!', '#A8321F', 40);
    } else if (ev.kind === 'dropped') {
      AL.spawnNumber(640, 330, 'DROPPED! −' + ev.amount, '#B02A1E', 48);
      AL.spawnParticles(640, 430, '#D94F30', 30, 240);
      AL.audio.hurt();
    } else if (ev.kind === 'perfect') {
      AL.spawnNumber(ev.enemy.x, ev.enemy.y - 180, '−' + ev.amount, '#D94F30', 44);
    } else if (ev.kind === 'phase2') {
      AL.say(ev.enemy.name + ' — PHASE 2!');
      AL.spawnParticles(ev.enemy.x, ev.enemy.y - 110, '#D94F30', 40, 260);
      AL.fx.shake = 1;
    } else if (ev.kind === 'power') {
      AL.say(ev.name + ' takes hold.');
      AL.audio.calliope();
    } else if (ev.kind === 'intent') {
      // Enemy acting: brief label near the enemy.
      if (ev.enemy) AL.spawnNumber(ev.enemy.x, ev.enemy.y - 230 * ev.enemy.scale, ev.label, '#2B2118', 22);
    }
  });
  if (game.combat && game.combat.over) {
    if (game.combat.won) {
      setTimeout(function () { if (AL.game.screen === 'combat') AL.onCombatWon(); }, 650);
    } else {
      game.screen = 'defeat';
      AL.audio.defeat();
    }
  }
};
AL.playHandCard = function (index) {
  var game = AL.game;
  var combat = game.combat;
  if (!combat || combat.over) return;
  var entry = combat.hand[index];
  if (!entry) return;
  if (!AL.canPlay(combat, index)) {
    AL.say('Not enough energy.');
    return;
  }
  var target = combat.enemies[game.targetIndex];
  if (!target || target.hp <= 0) {
    target = combat.enemies.filter(function (e) { return e.hp > 0; })[0];
  }
  var stats = AL.cardStats(entry);
  AL.audio.card();
  if (stats.dmg && target) {
    AL.spawnCardTween(entry, 640, 560, target.x, target.y - 90 * target.scale);
  }
  var events = AL.playCard(game.run, combat, index, target);
  if (combat.juggle > 0) AL.audio.calliope();
  AL.applyFxEvents(events);
  // Retarget if the target died.
  if (combat.enemies[game.targetIndex] && combat.enemies[game.targetIndex].hp <= 0) {
    var next = combat.enemies.findIndex(function (e) { return e.hp > 0; });
    if (next >= 0) game.targetIndex = next;
  }
};
AL.handleAction = function (btn) {
  var game = AL.game;
  var run = game.run;
  AL.audio.unlock();
  switch (btn.action) {
    case 'begin':
      AL.beginRun(run.seed);
      break;
    case 'playAgain':
      AL.beginRun(run.seed + 1);
      break;
    case 'toggleActs':
      game.showAllActs = !game.showAllActs;
      break;
    case 'node':
      AL.audio.card();
      AL.travelTo(btn.data);
      break;
    case 'card':
      AL.playHandCard(btn.index);
      break;
    case 'enemy':
      game.targetIndex = btn.index;
      break;
    case 'potion':
      if (game.screen === 'combat' && game.combat) {
        var target = game.combat.enemies[game.targetIndex];
        AL.applyFxEvents(AL.usePotion(run, game.combat, btn.index, target));
        AL.audio.heal();
      }
      break;
    case 'endTurn':
      if (game.combat && !game.combat.over) {
        AL.audio.card();
        AL.applyFxEvents(AL.endTurn(run, game.combat));
      }
      break;
    case 'rewardCard':
      run.deck.push(game.reward.cards[btn.index]);
      AL.audio.coin();
      AL.afterNode();
      break;
    case 'rewardSkip':
      AL.afterNode();
      break;
    case 'restHeal':
      AL.heal(run, Math.round(run.maxHp * 0.3));
      AL.audio.heal();
      game.screen = 'map';
      break;
    case 'restUpgrade':
      game.screen = 'upgrade';
      break;
    case 'upgradeCard':
      if (run.deck[btn.index] && !run.deck[btn.index].up) {
        run.deck[btn.index].up = true;
        AL.audio.calliope();
      }
      game.screen = 'map';
      break;
    case 'shopCard': {
      var item = game.shop.cards[btn.data];
      if (item && !item.sold && run.gold >= item.price) {
        run.gold -= item.price;
        item.sold = true;
        run.deck.push(item.entry);
        AL.audio.coin();
      }
      break;
    }
    case 'shopRelic':
      if (game.shop.relic && !game.shop.relic.sold && run.gold >= game.shop.relic.price) {
        run.gold -= game.shop.relic.price;
        game.shop.relic.sold = true;
        run.relics.push(game.shop.relic.id);
        AL.audio.coin();
      }
      break;
    case 'shopPotion':
      if (game.shop.potion && !game.shop.potion.sold && run.potions.length < 3 && run.gold >= game.shop.potion.price) {
        run.gold -= game.shop.potion.price;
        game.shop.potion.sold = true;
        run.potions.push(game.shop.potion.id);
        AL.audio.coin();
      }
      break;
    case 'shopRemove':
      if (!game.shop.removed && run.gold >= game.shop.removePrice) game.screen = 'remove';
      break;
    case 'removeCard':
      run.gold -= game.shop.removePrice;
      game.shop.removed = true;
      run.deck.splice(btn.index, 1);
      AL.audio.card();
      game.screen = 'shop';
      break;
    case 'shopLeave':
      game.screen = 'map';
      break;
    case 'eventChoice':
      game.eventResult = AL.applyEventChoice(run, game.event.choices[btn.index]);
      AL.audio.coin();
      if (run.hp <= 0) { game.screen = 'defeat'; AL.audio.defeat(); }
      break;
    case 'eventLeave':
      game.screen = 'map';
      break;
  }
};
AL.applyEventChoice = function (run, choice) {
  switch (choice.effect) {
    case 'relic_hurt': {
      var r1 = AL.randomRelic(run);
      run.hp -= 8;
      return r1 ? 'You gain the ' + r1.name + '. The skewer costs 8 HP.' : 'The skewer costs 8 HP. Nothing else remains.';
    }
    case 'gold60': AL.gainGold(run, 60); return 'A shift at the booth pays 60 tickets.';
    case 'upgrade_random': {
      var pool = run.deck.filter(function (e) { return !e.up; });
      if (!pool.length) return 'Every card is already perfected.';
      var entry = AL.pick(pool);
      entry.up = true;
      return AL.cardById[entry.id].name + ' is upgraded, her way.';
    }
    case 'heal12': AL.heal(run, 12); return 'You heal 12 HP, family style.';
    case 'potion': {
      var p = AL.randomPotion(run);
      return p ? 'You bottle a ' + p.name + '.' : 'Your elixir belt is full.';
    }
    case 'pay_rare':
      if (run.gold < 40) return 'You cannot pay. He keeps sharpening.';
      run.gold -= 40;
      var rare = AL.pick(AL.cards.filter(function (c) { return c.rarity === 'rare'; }));
      run.deck.push({ id: rare.id, up: false });
      return 'He smiles. The pin case holds ' + rare.name + '.';
    case 'steal':
      AL.gainGold(run, 45);
      run.pendingWeak = 1;
      return '45 tickets — and his glare follows you into the next fight (Weak).';
    case 'dive':
      if (AL.rng() < 0.5) { AL.gainGold(run, 90); return 'You grab 90 tickets and slam the door.'; }
      run.hp -= 10;
      return 'Something in the cold takes 10 HP instead.';
    case 'gold30': AL.gainGold(run, 30); return 'The labeled crates sell for 30 tickets.';
    case 'maxhp8':
      run.maxHp += 8; AL.heal(run, 8);
      return 'A properly sealed door steadies you: +8 max HP.';
    case 'sell_card': {
      var idx = run.deck.findIndex(function (e) { return AL.cardById[e.id].rarity === 'starter' && e.id !== 'dropped_ball'; });
      if (idx < 0) return 'She finds no story worth buying.';
      var sold = run.deck.splice(idx, 1)[0];
      AL.gainGold(run, 35);
      return 'She buys your ' + AL.cardById[sold.id].name + ' story for 35 tickets.';
    }
    case 'buy_card':
      if (run.gold < 50) return 'Her blends cost more than you carry.';
      run.gold -= 50;
      var unc = AL.pick(AL.cards.filter(function (c) { return c.rarity === 'uncommon'; }));
      run.deck.push({ id: unc.id, up: false });
      return 'The blend becomes ' + unc.name + ' in your deck.';
    case 'heal5': AL.heal(run, 5); return 'A traded glance heals 5 HP.';
    case 'relic_maxhp': {
      var r2 = AL.randomRelic(run);
      run.maxHp = Math.max(1, run.maxHp - 6);
      run.hp = Math.min(run.hp, run.maxHp);
      return r2 ? 'You gain the ' + r2.name + '. The raid costs 6 max HP.' : 'The raid costs 6 max HP.';
    }
    case 'upgrade_heal': {
      var pool2 = run.deck.filter(function (e) { return !e.up; });
      AL.heal(run, 6);
      if (!pool2.length) return 'Their showbill heals 6 HP.';
      var e2 = AL.pick(pool2);
      e2.up = true;
      return 'Their showbill upgrades ' + AL.cardById[e2.id].name + ' and heals 6 HP.';
    }
    case 'gold25': AL.gainGold(run, 25); return 'Their queue moves to you: 25 tickets.';
    default: return 'Service goes on. You walk back.';
  }
};
window.addEventListener('load', bootGame);
