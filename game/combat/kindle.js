// kindle.js — the hook: every card played stokes Kindle; Kindle cards scale; Overheat burns at 5.
function kindleMeter(combat) {
  return {
    value: combat.kindle,
    max: 5,
    callout: 'KINDLE ×' + combat.kindle + ' — EVERY CARD STOKES THE NEXT'
  };
}
window.AL = window.AL || {};
AL.KINDLE_MAX = 5;
// Effective numbers a Kindle card will produce right now (shown on the card face).
AL.kindleScaled = function (stats, combat) {
  var furnace = combat.powers.furnace || 0;
  var out = { dmg: null, block: null };
  if (stats.dmg) out.dmg = stats.dmg + (stats.kindleDmg ? (stats.kindleDmg + furnace) * combat.kindle : 0);
  if (stats.block || stats.kindleBlock) {
    out.block = (stats.block || 0) + (stats.kindleBlock ? stats.kindleBlock * combat.kindle : 0);
  }
  return out;
};
// Called after each card resolves. Reaching 5 ignites Overheat in hand,
// unless Eternal Flame converts the burn into an explosion.
AL.stokeKindle = function (run, combat) {
  combat.kindle = Math.min(AL.KINDLE_MAX, combat.kindle + 1);
  run.stats.maxKindle = Math.max(run.stats.maxKindle, combat.kindle);
  var events = [];
  if (combat.kindle >= AL.KINDLE_MAX) {
    if (combat.powers.eternal) {
      combat.enemies.forEach(function (e) {
        if (e.hp > 0) {
          var hit = AL.dealDamage(e, combat.powers.eternal);
          run.stats.damageDealt += hit.lost;
          events.push({ kind: 'eternal', enemy: e, amount: combat.powers.eternal });
        }
      });
      combat.kindle = 0;
    } else {
      for (var i = combat.hand.length - 1; i >= 0; i--) {
        if (combat.hand[i].id === 'overheat') {
          combat.hand.splice(i, 1);
          combat.exhaustPile.push({ id: 'overheat', up: false });
          var burn = AL.hasRelic(run, 'overheat_vent') ? 3 : 8;
          run.hp -= burn;
          run.stats.damageTaken += burn;
          events.push({ kind: 'overheat', amount: burn });
        }
      }
    }
  }
  return events;
};
