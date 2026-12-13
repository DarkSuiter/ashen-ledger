// intents.js — enemy intent choice and execution; the icon + number you plan around.
function enemyIntent(enemy, combat) {
  var pattern = AL.intentPatterns[enemy.patternId];
  return pattern[enemy.intentIndex % pattern.length];
}
window.AL = window.AL || {};
AL.intentDisplay = function (enemy, combat) {
  var intent = enemyIntent(enemy, combat);
  var icon = { attack: 'sword', multi: 'swords', defend: 'shield', buff: 'arrowup',
    debuff: 'arrowdown', summon: 'bell', charge: 'bolt' }[intent.kind];
  var number = '';
  if (intent.kind === 'attack') number = String(statusDamage(intent.dmg, enemy, combat.player));
  if (intent.kind === 'multi') number = statusDamage(intent.dmg, enemy, combat.player) + '×' + intent.hits;
  if (intent.kind === 'defend') number = String(intent.block);
  if (intent.kind === 'buff') number = '+' + intent.str + ' STR';
  if (intent.kind === 'debuff') number = intent.weak ? intent.weak + ' WEAK' : intent.vuln + ' VULN';
  if (intent.kind === 'summon') number = 'SUMMON';
  if (intent.kind === 'charge') number = 'CHARGING';
  var pattern = AL.intentPatterns[enemy.patternId];
  var next = pattern[(enemy.intentIndex + 1) % pattern.length];
  return { icon: icon, number: number, label: intent.label, kind: intent.kind, nextLabel: next.label };
};
// Execute one enemy's intent against the player. Returns event list for FX/log.
AL.executeIntent = function (run, combat, enemy) {
  var intent = enemyIntent(enemy, combat);
  enemy.intentIndex++;
  var events = [{ kind: 'intent', enemy: enemy, label: intent.label }];
  var i, hit;
  if (intent.kind === 'attack' || intent.kind === 'multi') {
    var hits = intent.hits || 1;
    for (i = 0; i < hits; i++) {
      var dmg = statusDamage(intent.dmg, enemy, combat.player);
      hit = AL.dealDamage(combat.player, dmg);
      run.hp = combat.player.hp;
      run.stats.damageTaken += hit.lost;
      events.push({ kind: 'playerHit', amount: dmg, lost: hit.lost, blocked: hit.blocked });
    }
  } else if (intent.kind === 'defend') {
    enemy.block += intent.block;
    events.push({ kind: 'enemyBlock', enemy: enemy, amount: intent.block });
  } else if (intent.kind === 'buff') {
    enemy.str += intent.str;
    events.push({ kind: 'enemyBuff', enemy: enemy, amount: intent.str });
  } else if (intent.kind === 'debuff') {
    if (intent.weak) combat.player.weak += intent.weak;
    if (intent.vuln) combat.player.vuln += intent.vuln;
    events.push({ kind: 'playerDebuff', enemy: enemy });
  } else if (intent.kind === 'summon') {
    enemy.summons = (enemy.summons || 0) + 1;
    if (enemy.summons <= 2 && combat.enemies.filter(function (e) { return e.hp > 0; }).length < 3) {
      var minion = AL.makeEnemy(AL.pick(['inspector', 'pantry_rat', 'freezer_ghost']), run.act);
      minion.x = enemy.x + 190;
      combat.enemies.push(minion);
      events.push({ kind: 'summon', enemy: minion });
    }
  }
  return events;
};
// Bosses swap to their phase-2 pattern below half HP, once, loudly.
AL.checkBossPhase = function (enemy) {
  var def = AL.enemyById[enemy.defId];
  if (def.phase2 && !enemy.phase2 && enemy.hp > 0 && enemy.hp <= enemy.maxHp / 2) {
    enemy.phase2 = true;
    enemy.patternId = def.phase2;
    enemy.intentIndex = 0;
    enemy.str += 2;
    return true;
  }
  return false;
};

// Total damage the living enemies will deal next turn (the planning strip).
AL.incomingDamage = function (combat) {
  var total = 0;
  combat.enemies.forEach(function (e) {
    if (e.hp <= 0) return;
    var intent = enemyIntent(e, combat);
    if (intent.kind === 'attack' || intent.kind === 'multi') {
      total += statusDamage(intent.dmg, e, combat.player) * (intent.hits || 1);
    }
  });
  return total;
};
