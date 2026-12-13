// enemies.js — 9 regular enemies, 3 elites and 3 phased bosses with readable intent patterns.
function enemyIntentPatterns() {
  // Intent kinds: attack, multi, defend, buff, debuff, summon, charge.
  return {
    inspector: [
      { kind: 'attack', dmg: 8, label: 'Checks your temps' },
      { kind: 'defend', block: 8, label: 'Raises clipboard' },
      { kind: 'attack', dmg: 11, label: 'Fails your station' },
      { kind: 'debuff', weak: 1, label: 'Writes a violation' }
    ],
    pantry_rat: [
      { kind: 'multi', dmg: 3, hits: 2, label: 'Pantry lunges' },
      { kind: 'attack', dmg: 7, label: 'Nibbles the mise' },
      { kind: 'buff', str: 1, label: 'Grooms its whiskers' },
      { kind: 'multi', dmg: 3, hits: 3, label: 'Flour-sack frenzy' }
    ],
    rival_sous: [
      { kind: 'attack', dmg: 9, label: 'Knife skills duel' },
      { kind: 'debuff', vuln: 1, label: 'Mocks your plating' },
      { kind: 'attack', dmg: 13, label: 'Steals your station' },
      { kind: 'defend', block: 10, label: 'Hides in the walk-in' }
    ],
    freezer_ghost: [
      { kind: 'debuff', weak: 2, label: 'Freezer chill seeps' },
      { kind: 'attack', dmg: 8, label: 'Cold hands grab' },
      { kind: 'attack', dmg: 10, label: 'Frostbite drag' },
      { kind: 'defend', block: 7, label: 'Cold mist thickens' }
    ],
    fridge_mob: [
      { kind: 'defend', block: 12, label: 'Door seals shut' },
      { kind: 'attack', dmg: 12, label: 'Cold slam' },
      { kind: 'charge', label: 'Compressor rattles' },
      { kind: 'attack', dmg: 18, label: 'Avalanche of stock' }
    ],
    critic: [
      { kind: 'attack', dmg: 6, label: 'Sharp review' },
      { kind: 'buff', str: 2, label: 'Feeds on praise' },
      { kind: 'multi', dmg: 4, hits: 2, label: 'Two-star frenzy' },
      { kind: 'attack', dmg: 9, label: 'Sends it back' }
    ],
    eel: [
      { kind: 'attack', dmg: 8, label: 'Slippery strike' },
      { kind: 'debuff', vuln: 2, label: 'Slime on the board' },
      { kind: 'multi', dmg: 5, hits: 2, label: 'Twin bites' },
      { kind: 'defend', block: 9, label: 'Slips into the sink' }
    ],
    fruit_fly: [
      { kind: 'debuff', weak: 1, label: 'Flour dust blinds' },
      { kind: 'attack', dmg: 9, label: 'Wings over the soup' },
      { kind: 'buff', str: 1, label: 'Tastes everything' },
      { kind: 'attack', dmg: 12, label: 'Dives for the garnish' }
    ],
    lobster: [
      { kind: 'defend', block: 14, label: 'Shell clamps shut' },
      { kind: 'attack', dmg: 10, label: 'Claw snaps' },
      { kind: 'attack', dmg: 10, label: 'Sideways charge' },
      { kind: 'debuff', weak: 1, label: 'Brine spray' }
    ],
    rival_chef: [
      { kind: 'attack', dmg: 14, label: 'Demands your station' },
      { kind: 'defend', block: 14, label: 'Brigade drill' },
      { kind: 'multi', dmg: 6, hits: 2, label: 'Twin knife strikes' },
      { kind: 'buff', str: 2, label: 'Rallies the brigade' },
      { kind: 'attack', dmg: 17, label: '86s your dish' }
    ],
    head_waiter: [
      { kind: 'summon', label: 'Seats another table' },
      { kind: 'attack', dmg: 12, label: 'Menu slap' },
      { kind: 'debuff', vuln: 2, label: 'Names your table' },
      { kind: 'multi', dmg: 5, hits: 3, label: 'Many hands wave' },
      { kind: 'defend', block: 16, label: 'Veil of reservations' }
    ],
    dish_pit: [
      { kind: 'defend', block: 18, label: 'Sinks overflow' },
      { kind: 'charge', label: 'Steam pressure builds' },
      { kind: 'attack', dmg: 20, label: 'The dish pit floods' },
      { kind: 'attack', dmg: 11, label: 'Plates crash down' },
      { kind: 'buff', str: 2, label: 'Grease feeds it' }
    ],
    head_critic: [
      { kind: 'attack', dmg: 12, label: 'Tastes, then frowns' },
      { kind: 'debuff', weak: 2, label: 'Finds a hair' },
      { kind: 'multi', dmg: 5, hits: 2, label: 'Itemised complaints' },
      { kind: 'defend', block: 14, label: 'Hides behind the menu' }
    ],
    head_critic2: [
      { kind: 'attack', dmg: 16, label: 'The review must sting' },
      { kind: 'multi', dmg: 6, hits: 3, label: 'Every complaint at once' },
      { kind: 'buff', str: 2, label: 'Audience grows' },
      { kind: 'attack', dmg: 19, label: 'Zero stars' }
    ],
    chief_inspector: [
      { kind: 'attack', dmg: 15, label: 'Seizes your knives' },
      { kind: 'defend', block: 16, label: 'Clipboard of doom' },
      { kind: 'debuff', vuln: 2, label: 'Writ of violations' },
      { kind: 'multi', dmg: 7, hits: 2, label: 'Two knocks, then entry' }
    ],
    chief_inspector2: [
      { kind: 'attack', dmg: 20, label: 'Shuts you down' },
      { kind: 'summon', label: 'Summons inspectors' },
      { kind: 'multi', dmg: 8, hits: 2, label: 'No appeal remains' },
      { kind: 'buff', str: 3, label: 'The kitchen is condemned' }
    ],
    final_critic: [
      { kind: 'attack', dmg: 16, label: 'The Final Critic tastes' },
      { kind: 'debuff', weak: 2, label: 'Your name, crossed out' },
      { kind: 'defend', block: 20, label: 'Throne of reviews' },
      { kind: 'multi', dmg: 7, hits: 3, label: 'Three courses, one verdict' }
    ],
    final_critic2: [
      { kind: 'attack', dmg: 24, label: 'PHASE 2 — sends it all back' },
      { kind: 'multi', dmg: 9, hits: 3, label: 'The review goes live' },
      { kind: 'buff', str: 3, label: 'The crowd chants' },
      { kind: 'attack', dmg: 28, label: 'Final verdict: inedible' }
    ]
  };
}
window.AL = window.AL || {};
AL.intentPatterns = enemyIntentPatterns();
// shape drives the silhouette renderer; act is the earliest course the foe appears in.
AL.enemies = [
  { id: 'inspector', name: 'Health Inspector', hp: 42, shape: 'humanoid', act: 1, hue: '#1F7A72', scale: 1.0 },
  { id: 'pantry_rat', name: 'Pantry Rat', hp: 34, shape: 'pantry_rat', act: 1, hue: '#8A6D4B', scale: 0.85 },
  { id: 'rival_sous', name: 'Rival Sous-Chef', hp: 48, shape: 'knight', act: 1, hue: '#C4502E', scale: 1.05 },
  { id: 'freezer_ghost', name: 'Freezer Ghost', hp: 38, shape: 'freezer_ghost', act: 1, hue: '#7FB3C8', scale: 1.0 },
  { id: 'fridge_mob', name: 'Walk-In Fridge', hp: 62, shape: 'fridge_mob', act: 2, hue: '#4E8C8A', scale: 1.2 },
  { id: 'critic', name: 'Food Critic', hp: 44, shape: 'critic', act: 2, hue: '#7C4DBD', scale: 0.95 },
  { id: 'eel', name: 'Live Eel', hp: 52, shape: 'eel', act: 2, hue: '#3E7A4E', scale: 1.1 },
  { id: 'fruit_fly', name: 'Fruit Fly Swarm', hp: 40, shape: 'fruit_fly', act: 3, hue: '#B03A5B', scale: 0.95 },
  { id: 'lobster', name: 'Live Lobster', hp: 68, shape: 'lobster', act: 3, hue: '#D94F30', scale: 1.15 }
];
AL.elites = [
  { id: 'rival_chef', name: 'ELITE — Rival Chef', hp: 82, shape: 'knight', act: 1, hue: '#B02A1E', scale: 1.22 },
  { id: 'head_waiter', name: 'ELITE — Head Waiter', hp: 78, shape: 'freezer_ghost', act: 2, hue: '#14665E', scale: 1.22 },
  { id: 'dish_pit', name: 'ELITE — The Dish Pit', hp: 102, shape: 'fridge_mob', act: 3, hue: '#5E7A8A', scale: 1.35 }
];
AL.bosses = [
  { id: 'head_critic', name: 'The Head Critic', hp: 105, shape: 'humanoid', act: 1, hue: '#5B3A8C', scale: 1.4, phase2: 'head_critic2' },
  { id: 'chief_inspector', name: 'The Chief Inspector', hp: 140, shape: 'knight', act: 2, hue: '#8C2E1E', scale: 1.45, phase2: 'chief_inspector2' },
  { id: 'final_critic', name: 'THE FINAL CRITIC', hp: 180, shape: 'king', act: 3, hue: '#8C5A00', scale: 1.55, phase2: 'final_critic2' }
];
AL.enemyById = {};
AL.enemies.concat(AL.elites).concat(AL.bosses).forEach(function (e) { AL.enemyById[e.id] = e; });
