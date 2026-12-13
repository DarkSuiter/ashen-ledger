// tools.js — 14 passive kitchen tools and 6 single-use tonics.
function toolPool() {
  return [
    { id: 'prep_list', name: 'Prep List', icon: 'key', text: 'First card each turn costs 0.' },
    { id: 'early_burner', name: 'Early Burner', icon: 'flame', text: '+1 Energy on turn 1 of each combat.' },
    { id: 'tip_envelope', name: 'Tip Envelope', icon: 'coin', text: 'Gain 25 coins after each elite.' },
    { id: 'nonstick_pan', name: 'Nonstick Pan', icon: 'boot', text: 'Block does not expire every 3rd turn.' },
    { id: 'soup_spoon', name: 'Soup Spoon', icon: 'heart', text: 'Heal 4 HP after each combat.' },
    { id: 'recipe_cards', name: 'Recipe Cards', icon: 'book', text: 'Draw +1 card on turn 1.' },
    { id: 'heat_lamp', name: 'Heat Lamp', icon: 'bell', text: 'Enemies start combat with 1 Vulnerable.' },
    { id: 'sharp_knife', name: 'Sharp Knife', icon: 'sword', text: '+1 Strength in every combat.' },
    { id: 'serving_tray', name: 'Serving Tray', icon: 'shield', text: 'Gain 6 Block at combat start.' },
    { id: 'pilot_light', name: 'Pilot Light', icon: 'flame', text: 'Heat starts each combat at 2.' },
    { id: 'steam_vent', name: 'Steam Vent', icon: 'wind', text: 'Boil Over scalds for 3 instead of 8.' },
    { id: 'supplier_card', name: 'Supplier Card', icon: 'stamp', text: 'Shop prices are 25% cheaper.' },
    { id: 'extra_burner', name: 'Extra Burner', icon: 'wind', text: 'At Heat 4+, draw 1 extra card.' },
    { id: 'critics_star', name: "Critic's Star", icon: 'crown', text: 'Bosses start with 2 Weak.' }
  ];
}
window.AL = window.AL || {};
AL.relics = toolPool();
AL.relicById = {};
AL.relics.forEach(function (r) { AL.relicById[r.id] = r; });
AL.potions = [
  { id: 'chili_oil', name: 'Chili Oil', icon: 'flask', text: 'Deal 12 damage to an enemy.', dmg: 12 },
  { id: 'broth_cup', name: 'Broth Cup', icon: 'flask', text: 'Gain 12 Block.', block: 12 },
  { id: 'espresso', name: 'Espresso Shot', icon: 'flask', text: 'Gain 2 Energy.', energy: 2 },
  { id: 'hot_oil', name: 'Hot Oil', icon: 'flask', text: 'Set Heat to 4.', heat: 4 },
  { id: 'chicken_soup', name: 'Chicken Soup', icon: 'flask', text: 'Heal 15 HP.', heal: 15 },
  { id: 'vinegar_splash', name: 'Vinegar Splash', icon: 'flask', text: 'Apply 3 Weak to ALL enemies.', weak: 3 }
];
AL.potionById = {};
AL.potions.forEach(function (p) { AL.potionById[p.id] = p; });
