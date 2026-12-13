// combat.js — turn structure: energy, draw/discard piles, playing cards, victory and defeat.
function drawHand(run, combat, count) {
  var drawn = 0;
  while (drawn < count && combat.hand.length < 10) {
    if (!combat.drawPile.length) {
      if (!combat.discardPile.length) break;
      combat.drawPile = AL.shuffle(combat.discardPile);
      combat.discardPile = [];
    }
    combat.hand.push(combat.drawPile.pop());
    drawn++;
  }
  return drawn;
}
window.AL = window.AL || {};
AL.drawCards = drawHand;
AL.makeEnemy = function (defId, act) {
  var def = AL.enemyById[defId];
  var hpScale = 1 + (act - def.act) * 0.18;
  var hp = Math.round(def.hp * hpScale * 0.86);
  return {
    defId: defId, name: def.name, shape: def.shape, hue: def.hue, scale: def.scale,
    hp: hp, maxHp: hp, block: 0, str: 0, vuln: 0, weak: 0, dizzy: 0,
    patternId: defId, intentIndex: AL.rand(2), phase2: false,
    x: 0, y: 0, shake: 0, flash: 0, dead: false
  };
};
AL.encounterFor = function (run, nodeType) {
  var act = run.act;
  if (nodeType === 'boss') return [AL.bosses[act - 1].id];
  if (nodeType === 'elite') return [AL.elites[act - 1].id];
  var pool = AL.enemies.filter(function (e) { return e.act <= act; }).map(function (e) { return e.id; });
  var roll = AL.rng();
  if (roll < 0.45) return [AL.pick(pool)];
  if (roll < 0.85 || act === 1) return [AL.pick(pool), AL.pick(pool)];
  return [AL.pick(pool), AL.pick(pool), AL.pick(pool)];
};
AL.startCombat = function (run, nodeType) {
  var combat = {
    nodeType: nodeType,
    turn: 0,
    energy: 3, maxEnergy: 3,
    juggle: AL.hasRelic(run, 'first_ball') ? 2 : 0,
    audience: AL.hasRelic(run, 'encore_bell') ? 4 : 0,
    encores: 0, netUsed: false,
    spotlightIndex: (run.floor + run.act) % 3,
    hand: [], drawPile: AL.shuffle(run.deck.slice()), discardPile: [], exhaustPile: [],
    enemies: AL.encounterFor(run, nodeType).map(function (id) { return AL.makeEnemy(id, run.act); }),
    player: { hp: run.hp, block: 0, str: 0, vuln: 0, weak: 0, dizzy: 0 },
    powers: {},
    firstCardFree: false,
    log: [],
    over: false, won: false
  };
  if (AL.hasRelic(run, 'sharpened_pins')) combat.player.str += 1;
  if (AL.hasRelic(run, 'safety_harness')) combat.player.block += 6;
  if (AL.hasRelic(run, 'spotlight_rig')) combat.enemies.forEach(function (e) { e.vuln += 1; });
  if (AL.hasRelic(run, 'critics_star') && nodeType === 'boss') combat.enemies.forEach(function (e) { e.weak += 2; });
  if (AL.hasRelic(run, 'golden_whistle') && nodeType === 'elite') combat.enemies.forEach(function (e) { e.weak += 2; });
  if (run.pendingWeak) { combat.player.weak += run.pendingWeak; run.pendingWeak = 0; }
  run.stats.combats++;
  AL.startTurn(run, combat);
  return combat;
};
AL.startTurn = function (run, combat) {
  combat.turn++;
  run.stats.turns++;
  var keepBlock = AL.hasRelic(run, 'rosin_grip') && combat.turn % 3 === 0;
  if (!keepBlock && combat.turn > 1) combat.player.block = 0;
  combat.energy = combat.maxEnergy + (combat.powers.menuEnergy || 0);
  if (combat.turn === 1 && AL.hasRelic(run, 'opening_fanfare')) combat.energy += 1;
  combat.juggle = combat.powers.crown || (combat.turn === 1 ? combat.juggle : 0);
  if (combat.turn > 1) combat.spotlightIndex = (combat.spotlightIndex + 1) % 3;
  if (AL.hasRelic(run, 'metronome')) AL.gainAudience(run, combat, 1, []);
  combat.firstCardFree = AL.hasRelic(run, 'cue_sheet');
  var draw = 5 + (combat.powers.menu || 0);
  if (combat.turn === 1 && AL.hasRelic(run, 'prompt_book')) draw += 1;
  if (AL.hasRelic(run, 'extra_hands') && combat.juggle >= 4) draw += 1;
  drawHand(run, combat, draw);
  combat.enemies.forEach(function (e) { if (e.hp > 0) e.block = 0; });
  if (combat.powers.oath) combat.player.block += combat.powers.oath;
};
AL.cardCost = function (combat, entry) {
  var stats = AL.cardStats(entry);
  if (combat.firstCardFree) return 0;
  return stats.cost;
};
AL.canPlay = function (combat, index) {
  var entry = combat.hand[index];
  if (!entry || combat.over) return false;
  return AL.cardCost(combat, entry) <= combat.energy;
};
// Play hand[index] at target enemy (or first living). Returns events for FX.
AL.playCard = function (run, combat, index, target) {
  var entry = combat.hand[index];
  if (!entry || !AL.canPlay(combat, index)) return [];
  var stats = AL.cardStats(entry);
  combat.energy -= AL.cardCost(combat, entry);
  combat.firstCardFree = false;
  combat.hand.splice(index, 1);
  run.stats.cardsPlayed++;
  var events = [{ kind: 'cardPlayed', entry: entry, stats: stats }];
  var scaled = AL.juggleScaled(stats, combat, run);
  var targets = [];
  if (stats.aoe) targets = combat.enemies.filter(function (e) { return e.hp > 0; });
  else if (target && target.hp > 0) targets = [target];
  else {
    var first = combat.enemies.filter(function (e) { return e.hp > 0; })[0];
    if (first) targets = [first];
  }
  var totalDealt = 0;
  if (stats.dmg) {
    var hits = stats.hits || 1;
    for (var h = 0; h < hits; h++) {
      targets.forEach(function (e) {
        if (e.hp <= 0) return;
        var dmg = statusDamage(scaled.dmg, combat.player, e);
        var hit = AL.dealDamage(e, dmg);
        totalDealt += hit.lost;
        run.stats.damageDealt += hit.lost;
        e.shake = 1; e.flash = 1;
        events.push({ kind: 'enemyHit', enemy: e, amount: dmg, lost: hit.lost, blocked: hit.blocked });
        if (stats.goldOnKill && e.hp <= 0) AL.gainGold(run, stats.goldOnKill);
      });
    }
  }
  targets.forEach(function (e) {
    if (stats.vuln) e.vuln += stats.vuln;
    if (stats.weak) e.weak += stats.weak;
    if (stats.dizzy) e.dizzy += stats.dizzy;
    if (stats.stripBlock) e.block = Math.max(0, e.block - stats.stripBlock);
  });
  if (stats.healPerHit) AL.heal(run, stats.healPerHit * targets.length);
  if (stats.goldFromDmg) AL.gainGold(run, totalDealt);
  if (stats.gold) AL.gainGold(run, stats.gold);
  if (scaled.block) {
    combat.player.block += scaled.block;
    events.push({ kind: 'playerBlock', amount: scaled.block });
  }
  if (stats.energy) combat.energy += stats.energy;
  if (stats.heal) AL.heal(run, stats.heal);
  if (stats.selfDmg) {
    run.hp -= stats.selfDmg;
    combat.player.hp = run.hp;
    run.stats.damageTaken += stats.selfDmg;
    events.push({ kind: 'playerHit', amount: stats.selfDmg, lost: stats.selfDmg, blocked: 0 });
  }
  if (stats.power) {
    if (stats.power === 'strength') combat.player.str += stats.powerAmt;
    else if (stats.power === 'menu') {
      combat.powers.menu = (combat.powers.menu || 0) + stats.powerAmt;
      if (stats.powerEnergy) combat.powers.menuEnergy = (combat.powers.menuEnergy || 0) + stats.powerEnergy;
    } else combat.powers[stats.power] = (combat.powers[stats.power] || 0) + stats.powerAmt;
    events.push({ kind: 'power', name: stats.displayName });
    if (AL.spotlightAt(combat, 0).type === 'Power') drawHand(run, combat, 1);
  }
  if (stats.draw) drawHand(run, combat, stats.draw + (stats.juggleDrawAt && combat.juggle >= stats.juggleDrawAt ? 1 : 0));
  if (stats.discardRandom && combat.hand.length) {
    var di = AL.rand(combat.hand.length);
    combat.discardPile.push(combat.hand.splice(di, 1)[0]);
  }
  if (stats.exhaust || stats.type === 'Power') combat.exhaustPile.push(entry);
  else combat.discardPile.push(entry);
  if (stats.audience) AL.gainAudience(run, combat, stats.audience, events);
  if (stats.type === 'Attack' && totalDealt > 0) AL.gainAudience(run, combat, 1, events);
  AL.logCombat(combat, stats.displayName + (totalDealt ? ' hits ' + totalDealt : '') + ' · Juggle ×' + combat.juggle);
  events = events.concat(AL.raiseJuggle(run, combat));
  combat.player.hp = run.hp;
  AL.afterAction(run, combat, events);
  return events;
};
AL.usePotion = function (run, combat, index, target) {
  var id = run.potions[index];
  if (!id || combat.over) return [];
  var potion = AL.potionById[id];
  run.potions.splice(index, 1);
  var events = [{ kind: 'potion', name: potion.name }];
  if (potion.dmg) {
    var e = (target && target.hp > 0) ? target : combat.enemies.filter(function (x) { return x.hp > 0; })[0];
    if (e) {
      var hit = AL.dealDamage(e, potion.dmg);
      run.stats.damageDealt += hit.lost;
      e.shake = 1; e.flash = 1;
      events.push({ kind: 'enemyHit', enemy: e, amount: potion.dmg, lost: hit.lost, blocked: hit.blocked });
    }
  }
  if (potion.block) combat.player.block += potion.block;
  if (potion.energy) combat.energy += potion.energy;
  if (potion.juggle) combat.juggle = Math.min(AL.JUGGLE_MAX, Math.max(combat.juggle, potion.juggle));
  if (potion.heal) AL.heal(run, potion.heal);
  if (potion.weak) combat.enemies.forEach(function (x) { if (x.hp > 0) x.weak += potion.weak; });
  AL.afterAction(run, combat, events);
  return events;
};
// Deaths, boss phases, win/lose checks after any action.
AL.afterAction = function (run, combat, events) {
  combat.enemies.forEach(function (e) {
    if (e.hp <= 0 && !e.dead) {
      e.dead = true;
      run.stats.kills++;
      events.push({ kind: 'enemyDead', enemy: e });
    }
    if (AL.checkBossPhase(e)) events.push({ kind: 'phase2', enemy: e });
  });
  if (run.hp <= 0) { combat.over = true; combat.won = false; }
  else if (combat.enemies.every(function (e) { return e.hp <= 0; })) {
    combat.over = true; combat.won = true;
  }
};
// End player turn: discard non-Retain, enemies act, statuses tick, new turn.
AL.endTurn = function (run, combat) {
  if (combat.over) return [];
  var events = [];
  combat.hand = combat.hand.filter(function (entry) {
    if (AL.cardStats(entry).retain) return true;
    combat.discardPile.push(entry);
    return false;
  });
  combat.enemies.forEach(function (e) {
    if (e.hp > 0 && run.hp > 0) {
      events = events.concat(AL.executeIntent(run, combat, e));
    }
  });
  combat.enemies.forEach(function (e) {
    if (e.hp > 0) {
      AL.tickStatuses(e).forEach(function (ev) { ev.enemy = e; events.push(ev); });
    }
  });
  AL.tickStatuses(combat.player);
  run.hp = combat.player.hp;
  AL.afterAction(run, combat, events);
  if (!combat.over) AL.startTurn(run, combat);
  return events;
};
// Rewards for a won combat, by node type.
AL.combatRewards = function (run, nodeType) {
  var gold = nodeType === 'boss' ? 80 + run.act * 20
    : nodeType === 'elite' ? 35 + AL.rand(20)
    : 12 + AL.rand(14) + run.act * 4;
  var reward = { gold: gold, cards: AL.rollRewardCards(run, 3), relic: null, potion: null };
  if (nodeType === 'elite' || nodeType === 'boss') reward.relic = 'random';
  else if (AL.rng() < 0.3) reward.potion = 'random';
  return reward;
};
