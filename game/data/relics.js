// relics.js — 14 passive relics and 6 single-use potions.
function relicPool() {
  return [
    { id: 'brass_key', name: 'Brass Toll Key', icon: 'key', text: 'First card each turn costs 0.' },
    { id: 'ember_lantern', name: 'Ember Lantern', icon: 'flame', text: '+1 Energy on turn 1 of each combat.' },
    { id: 'drowned_coin', name: 'Drowned Coin', icon: 'coin', text: 'Gain 25 gold after each elite.' },
    { id: 'tar_boots', name: 'Tar Boots', icon: 'boot', text: 'Block does not expire every 3rd turn.' },
    { id: 'ashen_heart', name: 'Ashen Heart', icon: 'heart', text: 'Heal 4 HP after each combat.' },
    { id: 'ledger_clasp', name: 'Ledger Clasp', icon: 'book', text: 'Draw +1 card on turn 1.' },
    { id: 'signal_lamp', name: 'Signal Lamp', icon: 'bell', text: 'Enemies start combat with 1 Vulnerable.' },
    { id: 'rust_charm', name: 'Rust Charm', icon: 'sword', text: '+1 Strength in every combat.' },
    { id: 'flood_pearl', name: 'Flood Pearl', icon: 'shield', text: 'Gain 6 Block at combat start.' },
    { id: 'kindle_stone', name: 'Kindle Stone', icon: 'flame', text: 'Kindle starts each combat at 2.' },
    { id: 'overheat_vent', name: 'Overheat Vent', icon: 'wind', text: 'Overheat burns for 3 instead of 8.' },
    { id: 'toll_receipt', name: 'Golden Receipt', icon: 'stamp', text: 'Shop prices are 25% cheaper.' },
    { id: 'moth_wing', name: 'Cinder Moth Wing', icon: 'wind', text: 'At Kindle 4+, draw 1 extra card.' },
    { id: 'kings_stamp', name: "King's Stamp", icon: 'crown', text: 'Bosses start with 2 Weak.' }
  ];
}
window.AL = window.AL || {};
AL.relics = relicPool();
AL.relicById = {};
AL.relics.forEach(function (r) { AL.relicById[r.id] = r; });
AL.potions = [
  { id: 'ember_flask', name: 'Ember Flask', icon: 'flask', text: 'Deal 12 damage to an enemy.', dmg: 12 },
  { id: 'block_brew', name: 'Barrier Brew', icon: 'flask', text: 'Gain 12 Block.', block: 12 },
  { id: 'energy_tonic', name: 'Overdraft Tonic', icon: 'flask', text: 'Gain 2 Energy.', energy: 2 },
  { id: 'kindle_oil', name: 'Kindle Oil', icon: 'flask', text: 'Set Kindle to 4.', kindle: 4 },
  { id: 'healing_ash', name: 'Healing Ash', icon: 'flask', text: 'Heal 15 HP.', heal: 15 },
  { id: 'weak_vial', name: 'Tar Vial', icon: 'flask', text: 'Apply 3 Weak to ALL enemies.', weak: 3 }
];
AL.potionById = {};
AL.potions.forEach(function (p) { AL.potionById[p.id] = p; });
