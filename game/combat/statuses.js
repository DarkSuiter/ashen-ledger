// statuses.js — Block, Vulnerable, Weak, Strength and Ember arithmetic for both sides.
function statusDamage(base, attacker, defender) {
  var dmg = base + (attacker.str || 0);
  if (attacker.weak > 0) dmg = Math.floor(dmg * 0.75);
  if (defender.vuln > 0) dmg = Math.floor(dmg * 1.5);
  return Math.max(0, dmg);
}
window.AL = window.AL || {};
// Apply damage through Block; returns HP actually lost.
AL.dealDamage = function (target, amount) {
  var blocked = Math.min(target.block || 0, amount);
  target.block = (target.block || 0) - blocked;
  var lost = amount - blocked;
  target.hp -= lost;
  return { blocked: blocked, lost: lost };
};
AL.applyStatus = function (target, kind, amount) {
  if (!amount) return;
  target[kind] = (target[kind] || 0) + amount;
};
// End-of-turn decay: Vulnerable and Weak tick down, Ember burns then fades.
AL.tickStatuses = function (unit) {
  var events = [];
  if (unit.ember > 0) {
    var burn = AL.dealDamage(unit, unit.ember);
    events.push({ kind: 'ember', amount: unit.ember, lost: burn.lost });
    unit.ember = Math.max(0, unit.ember - 1);
  }
  if (unit.vuln > 0) unit.vuln--;
  if (unit.weak > 0) unit.weak--;
  return events;
};
AL.statusChips = function (unit) {
  var chips = [];
  if (unit.block > 0) chips.push({ icon: 'shield', text: String(unit.block), color: '#7FB3D5' });
  if (unit.str) chips.push({ icon: 'sword', text: (unit.str > 0 ? '+' : '') + unit.str + ' STR', color: '#FFB347' });
  if (unit.vuln > 0) chips.push({ icon: 'crack', text: unit.vuln + ' VULN', color: '#E4572E' });
  if (unit.weak > 0) chips.push({ icon: 'wind', text: unit.weak + ' WEAK', color: '#9AB8C8' });
  if (unit.ember > 0) chips.push({ icon: 'flame', text: unit.ember + ' EMBER', color: '#FF7A33' });
  return chips;
};
