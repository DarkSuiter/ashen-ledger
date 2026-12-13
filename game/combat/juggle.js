// juggle.js — the hook systems: every card tosses another ball (Juggle scales cards,
// the fifth ball drops), a rotating Spotlight colours each turn, and the Audience
// meter fills toward an Encore. Forecast and plan lines are computed, never staged.
function juggleMeter(combat) {
  return {
    value: combat.juggle,
    max: 5,
    callout: 'JUGGLE ×' + combat.juggle + ' — EVERY CARD TOSSES ANOTHER BALL'
  };
}
window.AL = window.AL || {};
AL.JUGGLE_MAX = 5;
AL.AUDIENCE_MAX = 10;
// Spotlight cycle: CRIMSON feeds Attacks, GOLD feeds Skills, TEAL feeds Powers/draw.
AL.SPOTLIGHTS = [
  { id: 'crimson', name: 'CRIMSON', type: 'Attack', color: '#D94F30', text: 'Attacks +2' },
  { id: 'gold', name: 'GOLD', type: 'Skill', color: '#E9A13B', text: 'Skills +3 Block' },
  { id: 'teal', name: 'TEAL', type: 'Power', color: '#1F7A72', text: 'Powers draw 1' }
];
AL.spotlightAt = function (combat, offset) {
  var idx = ((combat.spotlightIndex + (offset || 0)) % 3 + 3) % 3;
  return AL.SPOTLIGHTS[idx];
};
AL.spotlightBonus = function (run, combat) {
  return 1 + (combat.powers.fortune || 0) + (run && AL.hasRelic(run, 'spotlight_lens') ? 1 : 0);
};
// Effective numbers a card will produce right now (shown live on the card face):
// Juggle scaling plus this turn's Spotlight colour.
AL.juggleScaled = function (stats, combat, run) {
  var showman = combat.powers.burner || 0;
  var spot = AL.spotlightAt(combat, 0);
  var bonus = AL.spotlightBonus(run, combat);
  var out = { dmg: null, block: null, spotlight: false };
  if (stats.dmg) {
    out.dmg = stats.dmg + (stats.juggleDmg ? (stats.juggleDmg + showman) * combat.juggle : 0);
    if (spot.type === 'Attack' && stats.type === 'Attack') { out.dmg += 2 * bonus; out.spotlight = true; }
  }
  if (stats.block || stats.juggleBlock) {
    out.block = (stats.block || 0) + (stats.juggleBlock ? stats.juggleBlock * combat.juggle : 0);
    if (spot.type === 'Skill' && stats.type === 'Skill') { out.block += 3 * bonus; out.spotlight = true; }
  }
  return out;
};
// Audience meter: attacks and Audience cards fill it; full = ENCORE (+1 Energy, draw 1).
AL.gainAudience = function (run, combat, amount, events) {
  if (!amount) return;
  combat.audience += amount;
  while (combat.audience >= AL.AUDIENCE_MAX) {
    combat.audience -= AL.AUDIENCE_MAX;
    combat.energy += 1;
    combat.encores = (combat.encores || 0) + 1;
    AL.logCombat(combat, 'ENCORE! +1 Energy, draw 1');
    if (events) events.push({ kind: 'encore' });
    if (AL.drawCards) AL.drawCards(run, combat, 1);
  }
};
AL.logCombat = function (combat, text) {
  combat.log = combat.log || [];
  combat.log.push(text);
  if (combat.log.length > 6) combat.log.shift();
};
// Called after each card resolves. Reaching Juggle 5 drops the Dropped Ball in hand,
// unless Perfect Catch converts the drop into a splash on every foe, or the
// Trapeze Net prop negates the first drop of the combat.
AL.raiseJuggle = function (run, combat) {
  combat.juggle = Math.min(AL.JUGGLE_MAX, combat.juggle + 1);
  run.stats.maxJuggle = Math.max(run.stats.maxJuggle || 0, combat.juggle);
  var events = [];
  if (combat.juggle >= AL.JUGGLE_MAX) {
    if (combat.powers.perfect) {
      combat.enemies.forEach(function (e) {
        if (e.hp > 0) {
          var hit = AL.dealDamage(e, combat.powers.perfect);
          run.stats.damageDealt += hit.lost;
          events.push({ kind: 'perfect', enemy: e, amount: combat.powers.perfect });
        }
      });
      AL.logCombat(combat, 'PERFECT CATCH! ' + combat.powers.perfect + ' to ALL');
      combat.juggle = 0;
    } else {
      for (var i = combat.hand.length - 1; i >= 0; i--) {
        if (combat.hand[i].id === 'dropped_ball') {
          combat.hand.splice(i, 1);
          combat.exhaustPile.push({ id: 'dropped_ball', up: false });
          if (AL.hasRelic(run, 'trapeze_net') && !combat.netUsed) {
            combat.netUsed = true;
            AL.logCombat(combat, 'TRAPEZE NET catches the drop!');
            events.push({ kind: 'net_catch', amount: 0 });
          } else {
            var burn = AL.hasRelic(run, 'soft_landing') ? 3 : 8;
            run.hp -= burn;
            combat.player.hp = run.hp;
            run.stats.damageTaken += burn;
            AL.logCombat(combat, 'DROPPED! You take ' + burn);
            events.push({ kind: 'dropped', amount: burn });
          }
        }
      }
    }
  }
  return events;
};
// The plan equation: best affordable damage in hand vs the weakest foe, and the
// guard arithmetic for the incoming turn. All numbers from live state.
AL.planLine = function (run, combat) {
  var incoming = AL.incomingDamage(combat);
  var block = combat.player.block || 0;
  var take = Math.max(0, incoming - block);
  var attacks = [];
  combat.hand.forEach(function (entry, i) {
    var stats = AL.cardStats(entry);
    if (!stats.dmg || !AL.canPlay(combat, i)) return;
    var scaled = AL.juggleScaled(stats, combat, run);
    attacks.push({ name: stats.displayName, dmg: scaled.dmg * (stats.hits || 1), cost: AL.cardCost(combat, entry) });
  });
  attacks.sort(function (a, b) { return b.dmg - a.dmg; });
  var living = combat.enemies.filter(function (e) { return e.hp > 0; });
  var weakest = living.slice().sort(function (a, b) { return a.hp - b.hp; })[0];
  var energy = combat.energy;
  var picked = [];
  var total = 0;
  attacks.forEach(function (a) {
    if (a.cost <= energy) { picked.push(a); total += a.dmg; energy -= a.cost; }
  });
  if (weakest && total >= weakest.hp && picked.length) {
    var eq = picked.map(function (a) { return a.dmg; }).join(' + ');
    return { lethal: true, text: 'PLAN: ' + eq + ' = ' + total + ' ≥ ' + weakest.name.replace('ELITE — ', '') +
      ' ' + weakest.hp + ' — LETHAL IN HAND' };
  }
  var best = attacks.length ? attacks[0].dmg : 0;
  return { lethal: false, text: 'PLAN: best hit ' + best + ' · incoming ' + incoming +
    ' vs Block ' + block + ' → take ~' + take + ' · Encore in ' + (AL.AUDIENCE_MAX - combat.audience) };
};
