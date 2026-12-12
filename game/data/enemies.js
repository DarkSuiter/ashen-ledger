// enemies.js — 9 regular enemies, 3 elites and 3 phased bosses with readable intent patterns.
function enemyIntentPatterns() {
  // Intent kinds: attack, multi, defend, buff, debuff, summon, charge.
  return {
    collector: [
      { kind: 'attack', dmg: 8, label: 'Collects the toll' },
      { kind: 'defend', block: 8, label: 'Raises the barrier' },
      { kind: 'attack', dmg: 11, label: 'Stamps your ledger' },
      { kind: 'debuff', weak: 1, label: 'Marks you overdue' }
    ],
    hound: [
      { kind: 'multi', dmg: 3, hits: 2, label: 'Tar-slick lunges' },
      { kind: 'attack', dmg: 7, label: 'Bites through mud' },
      { kind: 'buff', str: 1, label: 'Shakes off the tar' },
      { kind: 'multi', dmg: 3, hits: 3, label: 'Frenzy at the gate' }
    ],
    revenant: [
      { kind: 'attack', dmg: 9, label: 'Rust blade falls' },
      { kind: 'debuff', vuln: 1, label: 'Cracks your guard' },
      { kind: 'attack', dmg: 13, label: 'Old grudge, paid' },
      { kind: 'defend', block: 10, label: 'Folds into rust' }
    ],
    wraith: [
      { kind: 'debuff', weak: 2, label: 'Flood-chill seeps in' },
      { kind: 'attack', dmg: 8, label: 'Drowned hands pull' },
      { kind: 'attack', dmg: 10, label: 'Undertow drag' },
      { kind: 'defend', block: 7, label: 'Mist thickens' }
    ],
    golem: [
      { kind: 'defend', block: 12, label: 'Coins lock together' },
      { kind: 'attack', dmg: 12, label: 'Change, delivered' },
      { kind: 'charge', label: 'Coins rattle louder' },
      { kind: 'attack', dmg: 18, label: 'Full payment due' }
    ],
    ghoul: [
      { kind: 'attack', dmg: 6, label: 'Signal claws' },
      { kind: 'buff', str: 2, label: 'Feeds on the light' },
      { kind: 'multi', dmg: 4, hits: 2, label: 'Static frenzy' },
      { kind: 'attack', dmg: 9, label: 'Red-light lunge' }
    ],
    serpent: [
      { kind: 'attack', dmg: 8, label: 'Mud coils strike' },
      { kind: 'debuff', vuln: 2, label: 'Venom in the ledger' },
      { kind: 'multi', dmg: 5, hits: 2, label: 'Twin fangs' },
      { kind: 'defend', block: 9, label: 'Sinks below the road' }
    ],
    moth: [
      { kind: 'debuff', weak: 1, label: 'Ash dust blinds' },
      { kind: 'attack', dmg: 9, label: 'Wings of cinder' },
      { kind: 'buff', str: 1, label: 'Drinks the emberlight' },
      { kind: 'attack', dmg: 12, label: 'Dives for the flame' }
    ],
    crab: [
      { kind: 'defend', block: 14, label: 'Toll-booth shell' },
      { kind: 'attack', dmg: 10, label: 'Barrier claw snaps' },
      { kind: 'attack', dmg: 10, label: 'Sideways toll charge' },
      { kind: 'debuff', weak: 1, label: 'Mud spray' }
    ],
    captain: [
      { kind: 'attack', dmg: 14, label: 'Captain demands payment' },
      { kind: 'defend', block: 14, label: 'Barrier drill' },
      { kind: 'multi', dmg: 6, hits: 2, label: 'Twin stamp strikes' },
      { kind: 'buff', str: 2, label: 'Rallies the drowned' },
      { kind: 'attack', dmg: 17, label: 'Final notice served' }
    ],
    matriarch: [
      { kind: 'summon', label: 'Calls her drowned' },
      { kind: 'attack', dmg: 12, label: 'Floodwater slap' },
      { kind: 'debuff', vuln: 2, label: 'Names your debt' },
      { kind: 'multi', dmg: 5, hits: 3, label: 'Many hands pull' },
      { kind: 'defend', block: 16, label: 'Veil of floodwater' }
    ],
    floodgate: [
      { kind: 'defend', block: 18, label: 'Gate seals shut' },
      { kind: 'charge', label: 'Water pressure builds' },
      { kind: 'attack', dmg: 20, label: 'The flood is released' },
      { kind: 'attack', dmg: 11, label: 'Iron teeth grind' },
      { kind: 'buff', str: 2, label: 'Rust feeds the machine' }
    ],
    auditor: [
      { kind: 'attack', dmg: 12, label: 'Audits your flesh' },
      { kind: 'debuff', weak: 2, label: 'Finds a discrepancy' },
      { kind: 'multi', dmg: 5, hits: 2, label: 'Itemised pain' },
      { kind: 'defend', block: 14, label: 'Files himself away' }
    ],
    auditor2: [
      { kind: 'attack', dmg: 16, label: 'The books must balance' },
      { kind: 'multi', dmg: 6, hits: 3, label: 'Every debt at once' },
      { kind: 'buff', str: 2, label: 'Interest compounds' },
      { kind: 'attack', dmg: 19, label: 'Closing entry' }
    ],
    bailiff: [
      { kind: 'attack', dmg: 15, label: 'Seizes what is owed' },
      { kind: 'defend', block: 16, label: 'Chains of office' },
      { kind: 'debuff', vuln: 2, label: 'Writ of vulnerability' },
      { kind: 'multi', dmg: 7, hits: 2, label: 'Two knocks, then entry' }
    ],
    bailiff2: [
      { kind: 'attack', dmg: 20, label: 'Eviction by fire' },
      { kind: 'summon', label: 'Summons the collectors' },
      { kind: 'multi', dmg: 8, hits: 2, label: 'No appeal remains' },
      { kind: 'buff', str: 3, label: 'The court is ash' }
    ],
    ledgerking: [
      { kind: 'attack', dmg: 16, label: 'The King collects' },
      { kind: 'debuff', weak: 2, label: 'Your name, crossed out' },
      { kind: 'defend', block: 20, label: 'Throne of receipts' },
      { kind: 'multi', dmg: 7, hits: 3, label: 'Three tolls, one road' }
    ],
    ledgerking2: [
      { kind: 'attack', dmg: 24, label: 'PHASE 2 — every debt due' },
      { kind: 'multi', dmg: 9, hits: 3, label: 'The ledger burns open' },
      { kind: 'buff', str: 3, label: 'Ash crowns him again' },
      { kind: 'attack', dmg: 28, label: 'Final toll of the drowned road' }
    ]
  };
}
window.AL = window.AL || {};
AL.intentPatterns = enemyIntentPatterns();
// shape drives the silhouette renderer; act is the earliest act the enemy appears in.
AL.enemies = [
  { id: 'collector', name: 'Drowned Collector', hp: 42, shape: 'humanoid', act: 1, hue: '#3E6B7A', scale: 1.0 },
  { id: 'hound', name: 'Tar Hound', hp: 34, shape: 'hound', act: 1, hue: '#4A3A2E', scale: 0.85 },
  { id: 'revenant', name: 'Rust Revenant', hp: 48, shape: 'knight', act: 1, hue: '#7A4A30', scale: 1.05 },
  { id: 'wraith', name: 'Flood Wraith', hp: 38, shape: 'wraith', act: 1, hue: '#5A7A8C', scale: 1.0 },
  { id: 'golem', name: 'Coin Golem', hp: 62, shape: 'golem', act: 2, hue: '#8C7434', scale: 1.2 },
  { id: 'ghoul', name: 'Signal Ghoul', hp: 44, shape: 'ghoul', act: 2, hue: '#8A5A74', scale: 0.95 },
  { id: 'serpent', name: 'Mud Serpent', hp: 52, shape: 'serpent', act: 2, hue: '#4E6248', scale: 1.1 },
  { id: 'moth', name: 'Cinder Moth', hp: 40, shape: 'moth', act: 3, hue: '#7A5A3A', scale: 0.95 },
  { id: 'crab', name: 'Toll-Booth Crab', hp: 68, shape: 'crab', act: 3, hue: '#6E4A3E', scale: 1.15 }
];
AL.elites = [
  { id: 'captain', name: 'ELITE — Toll Captain', hp: 82, shape: 'knight', act: 1, hue: '#9A3B2E', scale: 1.22 },
  { id: 'matriarch', name: 'ELITE — Drowned Matriarch', hp: 78, shape: 'wraith', act: 2, hue: '#2E5E6B', scale: 1.22 },
  { id: 'floodgate', name: 'ELITE — Iron Floodgate', hp: 102, shape: 'golem', act: 3, hue: '#4E5A66', scale: 1.35 }
];
AL.bosses = [
  { id: 'auditor', name: 'The Sunken Auditor', hp: 105, shape: 'humanoid', act: 1, hue: '#33565E', scale: 1.4, phase2: 'auditor2' },
  { id: 'bailiff', name: 'The Ashen Bailiff', hp: 140, shape: 'knight', act: 2, hue: '#6E3326', scale: 1.45, phase2: 'bailiff2' },
  { id: 'ledgerking', name: 'THE LEDGER KING', hp: 180, shape: 'king', act: 3, hue: '#7A5A1E', scale: 1.55, phase2: 'ledgerking2' }
];
AL.enemyById = {};
AL.enemies.concat(AL.elites).concat(AL.bosses).forEach(function (e) { AL.enemyById[e.id] = e; });
