// heat.js — the hook: every card played heats the pot; Heat cards scale; Boil Over scalds at Heat 5.
function heatMeter(combat) {
  return {
    value: combat.heat,
    max: 5,
    callout: 'HEAT ×' + combat.heat + ' — EVERY CARD HEATS THE POT'
  };
}
window.AL = window.AL || {};
AL.HEAT_MAX = 5;
// Effective numbers a Heat card will produce right now (shown live on the card face).
AL.heatScaled = function (stats, combat) {
  var furnace = combat.powers.burner || 0;
  var out = { dmg: null, block: null };
  if (stats.dmg) out.dmg = stats.dmg + (stats.heatDmg ? (stats.heatDmg + furnace) * combat.heat : 0);
  if (stats.block || stats.heatBlock) {
    out.block = (stats.block || 0) + (stats.heatBlock ? stats.heatBlock * combat.heat : 0);
  }
  return out;
};
// Called after each card resolves. Reaching Heat 5 boils over in hand,
// unless Perfect Simmer converts the scald into a splash on every foe.
AL.raiseHeat = function (run, combat) {
  combat.heat = Math.min(AL.HEAT_MAX, combat.heat + 1);
  run.stats.maxHeat = Math.max(run.stats.maxHeat, combat.heat);
  var events = [];
  if (combat.heat >= AL.HEAT_MAX) {
    if (combat.powers.perfect) {
      combat.enemies.forEach(function (e) {
        if (e.hp > 0) {
          var hit = AL.dealDamage(e, combat.powers.perfect);
          run.stats.damageDealt += hit.lost;
          events.push({ kind: 'perfect', enemy: e, amount: combat.powers.perfect });
        }
      });
      combat.heat = 0;
    } else {
      for (var i = combat.hand.length - 1; i >= 0; i--) {
        if (combat.hand[i].id === 'boil_over') {
          combat.hand.splice(i, 1);
          combat.exhaustPile.push({ id: 'boil_over', up: false });
          var burn = AL.hasRelic(run, 'steam_vent') ? 3 : 8;
          run.hp -= burn;
          run.stats.damageTaken += burn;
          events.push({ kind: 'boil_over', amount: burn });
        }
      }
    }
  }
  return events;
};
