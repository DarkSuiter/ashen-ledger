// enemies.js — 12 regular foes, 3 elites and 3 phased bosses, each with named readable intents.
function enemyIntentPatterns() {
  // Intent kinds: attack, multi, defend, buff, debuff, summon, charge.
  return {
    heckler: [
      { kind: 'attack', dmg: 8, label: 'Boos your act' },
      { kind: 'defend', block: 8, label: 'Hides in the crowd' },
      { kind: 'attack', dmg: 11, label: 'Throws a bottle' },
      { kind: 'debuff', weak: 1, label: 'Starts a chant' }
    ],
    monkey: [
      { kind: 'multi', dmg: 3, hits: 2, label: 'Steals your pins' },
      { kind: 'attack', dmg: 7, label: 'Bites the curtain' },
      { kind: 'buff', str: 1, label: 'Beats its chest' },
      { kind: 'multi', dmg: 3, hits: 3, label: 'Cymbal frenzy' }
    ],
    rival_clown: [
      { kind: 'attack', dmg: 9, label: 'Pie to the face' },
      { kind: 'debuff', vuln: 1, label: 'Mocks your timing' },
      { kind: 'attack', dmg: 13, label: 'Steals your spotlight' },
      { kind: 'defend', block: 10, label: 'Hides in a tiny car' }
    ],
    ghost_act: [
      { kind: 'debuff', weak: 2, label: 'Old applause fades' },
      { kind: 'attack', dmg: 8, label: 'Cold hands applaud' },
      { kind: 'attack', dmg: 10, label: 'Encore of the dead' },
      { kind: 'defend', block: 7, label: 'Mist thickens' }
    ],
    ticket_booth: [
      { kind: 'defend', block: 12, label: 'Shutter slams shut' },
      { kind: 'attack', dmg: 12, label: 'Turnstile crush' },
      { kind: 'charge', label: 'Register rattles' },
      { kind: 'attack', dmg: 18, label: 'Avalanche of tickets' }
    ],
    theatre_critic: [
      { kind: 'attack', dmg: 6, label: 'Sharp review' },
      { kind: 'buff', str: 2, label: 'Feeds on praise' },
      { kind: 'multi', dmg: 4, hits: 2, label: 'Two-star frenzy' },
      { kind: 'attack', dmg: 9, label: 'Walks out loudly' }
    ],
    python: [
      { kind: 'attack', dmg: 8, label: 'Coil strike' },
      { kind: 'debuff', vuln: 2, label: 'Squeeze tightens' },
      { kind: 'multi', dmg: 5, hits: 2, label: 'Twin bites' },
      { kind: 'defend', block: 9, label: 'Slips into the basket' }
    ],
    moth_swarm: [
      { kind: 'debuff', weak: 1, label: 'Dust blinds you' },
      { kind: 'attack', dmg: 9, label: 'Wings over the lights' },
      { kind: 'buff', str: 1, label: 'Eats the costumes' },
      { kind: 'attack', dmg: 12, label: 'Dives for the bulbs' }
    ],
    armored_turtle: [
      { kind: 'defend', block: 14, label: 'Shell clamps shut' },
      { kind: 'attack', dmg: 10, label: 'Jaw snaps' },
      { kind: 'attack', dmg: 10, label: 'Slow charge' },
      { kind: 'debuff', weak: 1, label: 'Mud spray' }
    ],
    mime: [
      { kind: 'debuff', weak: 2, label: 'Invisible wall' },
      { kind: 'attack', dmg: 9, label: 'Silent slap' },
      { kind: 'defend', block: 11, label: 'Trapped in a box' },
      { kind: 'multi', dmg: 4, hits: 3, label: 'Rope-pull combo' }
    ],
    strongman: [
      { kind: 'attack', dmg: 12, label: 'Bends an iron bar' },
      { kind: 'buff', str: 2, label: 'Flexes for the crowd' },
      { kind: 'attack', dmg: 15, label: 'Lifts the platform' },
      { kind: 'defend', block: 10, label: 'Braces his stance' }
    ],
    fortune_foe: [
      { kind: 'debuff', vuln: 2, label: 'Reads your doom' },
      { kind: 'attack', dmg: 10, label: 'Crystal ball throw' },
      { kind: 'buff', str: 1, label: 'Shuffles the fates' },
      { kind: 'multi', dmg: 5, hits: 2, label: 'Tarot flurry' }
    ],
    human_cannonball: [
      { kind: 'attack', dmg: 14, label: 'Lights the fuse' },
      { kind: 'defend', block: 14, label: 'Pads the helmet' },
      { kind: 'multi', dmg: 6, hits: 2, label: 'Ricochet strikes' },
      { kind: 'buff', str: 2, label: 'Crowd counts down' },
      { kind: 'attack', dmg: 17, label: 'Full cannon launch' }
    ],
    madame_guillotine: [
      { kind: 'summon', label: 'Calls her assistants' },
      { kind: 'attack', dmg: 12, label: 'Blade drops early' },
      { kind: 'debuff', vuln: 2, label: 'Names your number' },
      { kind: 'multi', dmg: 5, hits: 3, label: 'Many hands wave' },
      { kind: 'defend', block: 16, label: 'Veil of mystery' }
    ],
    elephant: [
      { kind: 'defend', block: 18, label: 'Ears fan wide' },
      { kind: 'charge', label: 'Ground starts shaking' },
      { kind: 'attack', dmg: 20, label: 'The tent stampede' },
      { kind: 'attack', dmg: 11, label: 'Trunk sweep' },
      { kind: 'buff', str: 2, label: 'Trumpets louder' }
    ],
    tent_inspector: [
      { kind: 'attack', dmg: 12, label: 'Condemns your rigging' },
      { kind: 'debuff', weak: 2, label: 'Finds a loose rope' },
      { kind: 'multi', dmg: 5, hits: 2, label: 'Itemised violations' },
      { kind: 'defend', block: 14, label: 'Hides behind permits' }
    ],
    tent_inspector2: [
      { kind: 'attack', dmg: 16, label: 'The fine must sting' },
      { kind: 'multi', dmg: 6, hits: 3, label: 'Every violation at once' },
      { kind: 'buff', str: 2, label: 'Inspectors multiply' },
      { kind: 'attack', dmg: 19, label: 'Tent condemned' }
    ],
    rival_ringmaster: [
      { kind: 'attack', dmg: 15, label: 'Cracks his whip' },
      { kind: 'defend', block: 16, label: 'Cape flourish' },
      { kind: 'debuff', vuln: 2, label: 'Steals your billing' },
      { kind: 'multi', dmg: 7, hits: 2, label: 'Two whips, then entry' }
    ],
    rival_ringmaster2: [
      { kind: 'attack', dmg: 20, label: 'Shuts your show down' },
      { kind: 'summon', label: 'Summons his troupe' },
      { kind: 'multi', dmg: 8, hits: 2, label: 'No encore remains' },
      { kind: 'buff', str: 3, label: 'His crowd chants' }
    ],
    grand_impresario: [
      { kind: 'attack', dmg: 16, label: 'The Impresario judges' },
      { kind: 'debuff', weak: 2, label: 'Your name, crossed out' },
      { kind: 'defend', block: 20, label: 'Throne of reviews' },
      { kind: 'multi', dmg: 7, hits: 3, label: 'Three rings, one verdict' }
    ],
    grand_impresario2: [
      { kind: 'attack', dmg: 24, label: 'PHASE 2 — sends it all back' },
      { kind: 'multi', dmg: 9, hits: 3, label: 'The review goes live' },
      { kind: 'buff', str: 3, label: 'The crowd chants' },
      { kind: 'attack', dmg: 28, label: 'Final verdict: cancelled' }
    ]
  };
}
window.AL = window.AL || {};
AL.intentPatterns = enemyIntentPatterns();
// shape drives the silhouette renderer; act is the earliest act the foe appears in.
AL.enemies = [
  { id: 'heckler', name: 'Heckler', hp: 42, shape: 'humanoid', act: 1, hue: '#1F7A72', scale: 1.0 },
  { id: 'monkey', name: 'Trained Monkey', hp: 34, shape: 'monkey', act: 1, hue: '#8A6D4B', scale: 0.85 },
  { id: 'rival_clown', name: 'Rival Clown', hp: 48, shape: 'knight', act: 1, hue: '#C4502E', scale: 1.05 },
  { id: 'ghost_act', name: 'Ghost of Acts Past', hp: 38, shape: 'ghost', act: 1, hue: '#7FB3C8', scale: 1.0 },
  { id: 'ticket_booth', name: 'Ticket Booth Golem', hp: 62, shape: 'booth', act: 2, hue: '#4E8C8A', scale: 1.2 },
  { id: 'theatre_critic', name: 'Theatre Critic', hp: 44, shape: 'critic', act: 2, hue: '#7C4DBD', scale: 0.95 },
  { id: 'python', name: 'Charmer\'s Python', hp: 52, shape: 'python', act: 2, hue: '#3E7A4E', scale: 1.1 },
  { id: 'moth_swarm', name: 'Moth Swarm', hp: 40, shape: 'moths', act: 3, hue: '#B03A5B', scale: 0.95 },
  { id: 'armored_turtle', name: 'Armored Turtle', hp: 68, shape: 'turtle', act: 3, hue: '#D94F30', scale: 1.15 },
  { id: 'mime', name: 'The Mime', hp: 46, shape: 'critic', act: 2, hue: '#3A3A44', scale: 1.0 },
  { id: 'strongman', name: 'Strongman', hp: 66, shape: 'knight', act: 2, hue: '#8C2E1E', scale: 1.18 },
  { id: 'fortune_foe', name: 'Fortune Teller', hp: 50, shape: 'ghost', act: 3, hue: '#5B3A8C', scale: 1.05 }
];
AL.elites = [
  { id: 'human_cannonball', name: 'ELITE — Human Cannonball', hp: 82, shape: 'knight', act: 1, hue: '#B02A1E', scale: 1.22 },
  { id: 'madame_guillotine', name: 'ELITE — Madame Guillotine', hp: 78, shape: 'ghost', act: 2, hue: '#14665E', scale: 1.22 },
  { id: 'elephant', name: 'ELITE — The Elephant', hp: 102, shape: 'booth', act: 3, hue: '#5E7A8A', scale: 1.35 }
];
AL.bosses = [
  { id: 'tent_inspector', name: 'The Tent Inspector', hp: 105, shape: 'humanoid', act: 1, hue: '#5B3A8C', scale: 1.4, phase2: 'tent_inspector2' },
  { id: 'rival_ringmaster', name: 'The Rival Ringmaster', hp: 140, shape: 'knight', act: 2, hue: '#8C2E1E', scale: 1.45, phase2: 'rival_ringmaster2' },
  { id: 'grand_impresario', name: 'THE GRAND IMPRESARIO', hp: 180, shape: 'king', act: 3, hue: '#8C5A00', scale: 1.55, phase2: 'grand_impresario2' }
];
AL.enemyById = {};
AL.enemies.concat(AL.elites).concat(AL.bosses).forEach(function (e) { AL.enemyById[e.id] = e; });
