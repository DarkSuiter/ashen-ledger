// tools.js — 20 passive circus props and 6 single-use elixirs.
function propPool() {
  return [
    { id: 'cue_sheet', name: 'Cue Sheet', icon: 'key', text: 'First card each turn costs 0.' },
    { id: 'opening_fanfare', name: 'Opening Fanfare', icon: 'bell', text: '+1 Energy on turn 1 of each combat.' },
    { id: 'tip_hat', name: 'Tip Hat', icon: 'coin', text: 'Gain 25 tickets after each elite.' },
    { id: 'rosin_grip', name: 'Rosin Grip', icon: 'boot', text: 'Block does not expire every 3rd turn.' },
    { id: 'popcorn_stand', name: 'Popcorn Stand', icon: 'heart', text: 'Heal 4 HP after each combat.' },
    { id: 'prompt_book', name: 'Prompt Book', icon: 'book', text: 'Draw +1 card on turn 1.' },
    { id: 'spotlight_rig', name: 'Spotlight Rig', icon: 'bolt', text: 'Foes start combat with 1 Vulnerable.' },
    { id: 'sharpened_pins', name: 'Sharpened Pins', icon: 'sword', text: '+1 Strength in every combat.' },
    { id: 'safety_harness', name: 'Safety Harness', icon: 'shield', text: 'Gain 6 Block at combat start.' },
    { id: 'first_ball', name: 'First Ball', icon: 'bolt', text: 'Juggle starts each combat at 2.' },
    { id: 'soft_landing', name: 'Soft Landing', icon: 'wind', text: 'Dropped Ball hurts for 3 instead of 8.' },
    { id: 'season_pass', name: 'Season Pass', icon: 'stamp', text: 'Shop prices are 25% cheaper.' },
    { id: 'extra_hands', name: 'Extra Hands', icon: 'wind', text: 'At Juggle 4+, draw 1 extra card.' },
    { id: 'critics_star', name: "Critic's Star", icon: 'crown', text: 'Bosses start with 2 Weak.' },
    { id: 'encore_bell', name: 'Encore Bell', icon: 'bell', text: 'Audience starts each combat at 4.' },
    { id: 'spotlight_lens', name: 'Spotlight Lens', icon: 'bolt', text: 'Spotlight bonus is +1 stronger.' },
    { id: 'trapeze_net', name: 'Trapeze Net', icon: 'shield', text: 'First Drop each combat is negated.' },
    { id: 'ticket_stub', name: 'Ticket Stub', icon: 'coin', text: 'Gain 8 tickets after each combat.' },
    { id: 'metronome', name: 'Metronome', icon: 'key', text: 'Audience +1 at each turn start.' },
    { id: 'golden_whistle', name: 'Golden Whistle', icon: 'crown', text: 'Elites start with 2 Weak.' }
  ];
}
window.AL = window.AL || {};
AL.relics = propPool();
AL.relicById = {};
AL.relics.forEach(function (r) { AL.relicById[r.id] = r; });
AL.potions = [
  { id: 'fire_breath', name: 'Fire Breath', icon: 'flask', text: 'Deal 12 damage to a foe.', dmg: 12 },
  { id: 'chalk_dust', name: 'Chalk Dust', icon: 'flask', text: 'Gain 12 Block.', block: 12 },
  { id: 'adrenaline', name: 'Adrenaline', icon: 'flask', text: 'Gain 2 Energy.', energy: 2 },
  { id: 'extra_ball', name: 'Extra Ball', icon: 'flask', text: 'Set Juggle to 4.', juggle: 4 },
  { id: 'tonic_water', name: 'Tonic Water', icon: 'flask', text: 'Heal 15 HP.', heal: 15 },
  { id: 'sneezing_powder', name: 'Sneezing Powder', icon: 'flask', text: 'Apply 3 Weak to ALL foes.', weak: 3 }
];
AL.potionById = {};
AL.potions.forEach(function (p) { AL.potionById[p.id] = p; });
