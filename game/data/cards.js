// cards.js — the 42-card pool: starter, common, uncommon and rare, each with its "+" upgrade.
function cardPool() {
  return [
    // ---- starter (the tollkeeper's opening ledger) ----
    { id: 'toll_strike', name: 'Toll Strike', type: 'Attack', rarity: 'starter', cost: 1, icon: 'sword',
      text: 'Deal 6.', upText: 'Deal 9.', dmg: 6, up: { dmg: 9 } },
    { id: 'toll_guard', name: 'Toll Guard', type: 'Skill', rarity: 'starter', cost: 1, icon: 'shield',
      text: 'Gain 5 Block.', upText: 'Gain 8 Block.', block: 5, up: { block: 8 } },
    { id: 'stoke', name: 'Stoke', type: 'Skill', rarity: 'starter', cost: 0, icon: 'flame',
      text: 'Kindle: Gain 2 Block per Kindle. Draw 1.', upText: 'Kindle: Gain 3 Block per Kindle. Draw 1.',
      kindleBlock: 2, draw: 1, up: { kindleBlock: 3 } },
    { id: 'overheat', name: 'Overheat', type: 'Skill', rarity: 'starter', cost: 0, icon: 'flame',
      text: 'Exhaust. Take 3. Gain 1 Energy. Burns for 8 at Kindle 5.',
      upText: 'Exhaust. Take 2. Gain 1 Energy. Burns for 8 at Kindle 5.',
      selfDmg: 3, energy: 1, exhaust: true, up: { selfDmg: 2 } },

    // ---- common ----
    { id: 'ember_jab', name: 'Ember Jab', type: 'Attack', rarity: 'common', cost: 1, icon: 'flame',
      text: 'Kindle: Deal 9, +2 per Kindle.', upText: 'Kindle: Deal 11, +3 per Kindle.',
      dmg: 9, kindleDmg: 2, up: { dmg: 11, kindleDmg: 3 } },
    { id: 'ash_shield', name: 'Ash Shield', type: 'Skill', rarity: 'common', cost: 1, icon: 'shield',
      text: 'Kindle: Gain 6 Block, +2 per Kindle.', upText: 'Kindle: Gain 8 Block, +3 per Kindle.',
      block: 6, kindleBlock: 2, up: { block: 8, kindleBlock: 3 } },
    { id: 'ledger_cut', name: 'Ledger Cut', type: 'Attack', rarity: 'common', cost: 1, icon: 'sword',
      text: 'Deal 7. Gain 6 gold on kill.', upText: 'Deal 10. Gain 9 gold on kill.',
      dmg: 7, goldOnKill: 6, up: { dmg: 10, goldOnKill: 9 } },
    { id: 'toll_bell', name: 'Toll Bell', type: 'Skill', rarity: 'common', cost: 1, icon: 'bell',
      text: 'Apply 1 Weak to ALL enemies.', upText: 'Apply 2 Weak to ALL enemies.',
      weak: 1, aoe: true, up: { weak: 2 } },
    { id: 'tar_patch', name: 'Tar Patch', type: 'Skill', rarity: 'common', cost: 1, icon: 'tar',
      text: 'Apply 2 Weak. Gain 4 Block.', upText: 'Apply 3 Weak. Gain 6 Block.',
      weak: 2, block: 4, up: { weak: 3, block: 6 } },
    { id: 'rust_nail', name: 'Rust Nail', type: 'Attack', rarity: 'common', cost: 1, icon: 'sword',
      text: 'Deal 5. Apply 2 Vulnerable.', upText: 'Deal 7. Apply 3 Vulnerable.',
      dmg: 5, vuln: 2, up: { dmg: 7, vuln: 3 } },
    { id: 'quick_toll', name: 'Quick Toll', type: 'Skill', rarity: 'common', cost: 0, icon: 'coin',
      text: 'Draw 2. Discard a random card.', upText: 'Draw 3. Discard a random card.',
      draw: 2, discardRandom: 1, up: { draw: 3 } },
    { id: 'second_wind', name: 'Second Wind', type: 'Skill', rarity: 'common', cost: 1, icon: 'wind',
      text: 'Gain 7 Block. Draw 1.', upText: 'Gain 10 Block. Draw 1.',
      block: 7, draw: 1, up: { block: 10 } },
    { id: 'spark_chain', name: 'Spark Chain', type: 'Attack', rarity: 'common', cost: 1, icon: 'bolt',
      text: 'Deal 4 twice.', upText: 'Deal 5 twice.',
      dmg: 4, hits: 2, up: { dmg: 5 } },
    { id: 'mudguard', name: 'Mudguard', type: 'Skill', rarity: 'common', cost: 2, icon: 'shield',
      text: 'Gain 12 Block.', upText: 'Gain 16 Block.',
      block: 12, up: { block: 16 } },
    { id: 'coin_toss', name: 'Coin Toss', type: 'Attack', rarity: 'common', cost: 0, icon: 'coin',
      text: 'Deal 4. Gain 3 gold.', upText: 'Deal 6. Gain 5 gold.',
      dmg: 4, gold: 3, up: { dmg: 6, gold: 5 } },
    { id: 'kindling', name: 'Kindling', type: 'Skill', rarity: 'common', cost: 0, icon: 'flame',
      text: 'Kindle: Draw 1, +1 more at Kindle 3+.', upText: 'Kindle: Draw 2, +1 more at Kindle 3+.',
      draw: 1, kindleDrawAt: 3, up: { draw: 2 } },
    { id: 'smoke_veil', name: 'Smoke Veil', type: 'Skill', rarity: 'common', cost: 1, icon: 'wind',
      text: 'Gain 5 Block. Retain.', upText: 'Gain 8 Block. Retain.',
      block: 5, retain: true, up: { block: 8 } },
    { id: 'pothole', name: 'Pothole', type: 'Attack', rarity: 'common', cost: 2, icon: 'tar',
      text: 'Deal 11. Apply 1 Weak.', upText: 'Deal 15. Apply 1 Weak.',
      dmg: 11, weak: 1, up: { dmg: 15 } },
    { id: 'wrench_throw', name: 'Wrench Throw', type: 'Attack', rarity: 'common', cost: 1, icon: 'sword',
      text: 'Deal 8.', upText: 'Deal 12.',
      dmg: 8, up: { dmg: 12 } },
    { id: 'barrier_toll', name: 'Barrier Toll', type: 'Skill', rarity: 'common', cost: 1, icon: 'shield',
      text: 'Gain 6 Block. Enemy loses 4 Block.', upText: 'Gain 9 Block. Enemy loses 8 Block.',
      block: 6, stripBlock: 4, up: { block: 9, stripBlock: 8 } },

    // ---- uncommon ----
    { id: 'furnace_heart', name: 'Furnace Heart', type: 'Power', rarity: 'uncommon', cost: 1, icon: 'flame',
      text: 'Power: Kindle cards deal +1 more per Kindle.', upText: 'Power: Kindle cards deal +2 more per Kindle.',
      power: 'furnace', powerAmt: 1, up: { powerAmt: 2 } },
    { id: 'chain_reaction', name: 'Chain Reaction', type: 'Attack', rarity: 'uncommon', cost: 2, icon: 'bolt',
      text: 'Kindle: Deal 6 to ALL, +2 per Kindle.', upText: 'Kindle: Deal 8 to ALL, +3 per Kindle.',
      dmg: 6, kindleDmg: 2, aoe: true, up: { dmg: 8, kindleDmg: 3 } },
    { id: 'tollkeepers_oath', name: "Tollkeeper's Oath", type: 'Power', rarity: 'uncommon', cost: 1, icon: 'bell',
      text: 'Power: Gain 2 Block each turn start.', upText: 'Power: Gain 3 Block each turn start.',
      power: 'oath', powerAmt: 2, up: { powerAmt: 3 } },
    { id: 'ashen_wave', name: 'Ashen Wave', type: 'Attack', rarity: 'uncommon', cost: 2, icon: 'wind',
      text: 'Deal 9 to ALL enemies.', upText: 'Deal 13 to ALL enemies.',
      dmg: 9, aoe: true, up: { dmg: 13 } },
    { id: 'deep_ledger', name: 'Deep Ledger', type: 'Skill', rarity: 'uncommon', cost: 1, icon: 'book',
      text: 'Draw 3. Exhaust.', upText: 'Draw 4. Exhaust.',
      draw: 3, exhaust: true, up: { draw: 4 } },
    { id: 'iron_gate', name: 'Iron Gate', type: 'Skill', rarity: 'uncommon', cost: 2, icon: 'shield',
      text: 'Gain 14 Block. Retain.', upText: 'Gain 19 Block. Retain.',
      block: 14, retain: true, up: { block: 19 } },
    { id: 'burning_toll', name: 'Burning Toll', type: 'Attack', rarity: 'uncommon', cost: 1, icon: 'flame',
      text: 'Deal 6. Apply 3 Ember.', upText: 'Deal 8. Apply 5 Ember.',
      dmg: 6, ember: 3, up: { dmg: 8, ember: 5 } },
    { id: 'double_stamp', name: 'Double Stamp', type: 'Attack', rarity: 'uncommon', cost: 2, icon: 'stamp',
      text: 'Deal 7 twice. Apply 1 Vulnerable.', upText: 'Deal 9 twice. Apply 2 Vulnerable.',
      dmg: 7, hits: 2, vuln: 1, up: { dmg: 9, vuln: 2 } },
    { id: 'debt_collector', name: 'Debt Collector', type: 'Attack', rarity: 'uncommon', cost: 2, icon: 'coin',
      text: 'Deal 12. Gain gold equal to damage dealt.', upText: 'Deal 16. Gain gold equal to damage dealt.',
      dmg: 12, goldFromDmg: true, up: { dmg: 16 } },
    { id: 'floodgate', name: 'Floodgate', type: 'Skill', rarity: 'uncommon', cost: 2, icon: 'wind',
      text: 'Gain 10 Block. Apply 2 Weak to ALL.', upText: 'Gain 14 Block. Apply 3 Weak to ALL.',
      block: 10, weak: 2, aoe: true, up: { block: 14, weak: 3 } },
    { id: 'signal_flare', name: 'Signal Flare', type: 'Skill', rarity: 'uncommon', cost: 1, icon: 'bolt',
      text: 'Apply 2 Vulnerable to ALL. Draw 1.', upText: 'Apply 3 Vulnerable to ALL. Draw 1.',
      vuln: 2, aoe: true, draw: 1, up: { vuln: 3 } },
    { id: 'overdraft', name: 'Overdraft', type: 'Skill', rarity: 'uncommon', cost: 0, icon: 'coin',
      text: 'Gain 2 Energy. Take 4. Exhaust.', upText: 'Gain 2 Energy. Take 2. Exhaust.',
      energy: 2, selfDmg: 4, exhaust: true, up: { selfDmg: 2 } },
    { id: 'scrap_armor', name: 'Scrap Armor', type: 'Power', rarity: 'uncommon', cost: 2, icon: 'shield',
      text: 'Power: +2 Strength.', upText: 'Power: +3 Strength.',
      power: 'strength', powerAmt: 2, up: { powerAmt: 3 } },
    { id: 'ember_ward', name: 'Ember Ward', type: 'Skill', rarity: 'uncommon', cost: 1, icon: 'flame',
      text: 'Kindle: Gain 4 Block, +3 per Kindle. Exhaust.', upText: 'Kindle: Gain 6 Block, +4 per Kindle. Exhaust.',
      block: 4, kindleBlock: 3, exhaust: true, up: { block: 6, kindleBlock: 4 } },

    // ---- rare ----
    { id: 'grand_ledger', name: 'Grand Ledger', type: 'Power', rarity: 'rare', cost: 2, icon: 'book',
      text: 'Power: Draw +1 card each turn.', upText: 'Power: Draw +1 card and gain 1 Energy each turn.',
      power: 'ledger', powerAmt: 1, up: { powerAmt: 1, powerEnergy: 1 } },
    { id: 'inferno_toll', name: 'Inferno Toll', type: 'Attack', rarity: 'rare', cost: 3, icon: 'flame',
      text: 'Kindle: Deal 14 to ALL, +3 per Kindle.', upText: 'Kindle: Deal 18 to ALL, +4 per Kindle.',
      dmg: 14, kindleDmg: 3, aoe: true, up: { dmg: 18, kindleDmg: 4 } },
    { id: 'phoenix_receipt', name: 'Phoenix Receipt', type: 'Skill', rarity: 'rare', cost: 1, icon: 'flame',
      text: 'Heal 10. Exhaust.', upText: 'Heal 15. Exhaust.',
      heal: 10, exhaust: true, up: { heal: 15 } },
    { id: 'kings_toll', name: "King's Toll", type: 'Attack', rarity: 'rare', cost: 2, icon: 'stamp',
      text: 'Deal 18. Apply 2 Vulnerable.', upText: 'Deal 24. Apply 3 Vulnerable.',
      dmg: 18, vuln: 2, up: { dmg: 24, vuln: 3 } },
    { id: 'ashen_crown', name: 'Ashen Crown', type: 'Power', rarity: 'rare', cost: 2, icon: 'crown',
      text: 'Power: Kindle starts each turn at 1.', upText: 'Power: Kindle starts each turn at 2.',
      power: 'crown', powerAmt: 1, up: { powerAmt: 2 } },
    { id: 'final_stamp', name: 'Final Stamp', type: 'Attack', rarity: 'rare', cost: 3, icon: 'stamp',
      text: 'Deal 26. Exhaust.', upText: 'Deal 34. Exhaust.',
      dmg: 26, exhaust: true, up: { dmg: 34 } },
    { id: 'toll_of_souls', name: 'Toll of Souls', type: 'Attack', rarity: 'rare', cost: 2, icon: 'bell',
      text: 'Deal 10 to ALL. Heal 2 per enemy hit.', upText: 'Deal 14 to ALL. Heal 3 per enemy hit.',
      dmg: 10, aoe: true, healPerHit: 2, up: { dmg: 14, healPerHit: 3 } },
    { id: 'eternal_flame', name: 'Eternal Flame', type: 'Power', rarity: 'rare', cost: 1, icon: 'flame',
      text: 'Power: At Kindle 5, deal 8 to ALL instead of burning.', upText: 'Power: At Kindle 5, deal 12 to ALL instead of burning.',
      power: 'eternal', powerAmt: 8, up: { powerAmt: 12 } }
  ];
}
window.AL = window.AL || {};
AL.cards = cardPool();
AL.cardById = {};
AL.cards.forEach(function (c) { AL.cardById[c.id] = c; });
// Resolve a deck entry {id, up} into effective stats (base merged with upgrade).
AL.cardStats = function (entry) {
  var base = AL.cardById[entry.id];
  var s = {};
  for (var k in base) s[k] = base[k];
  if (entry.up && base.up) for (var u in base.up) s[u] = base.up[u];
  s.upgraded = !!entry.up;
  s.displayName = base.name + (entry.up ? '+' : '');
  s.displayText = entry.up ? base.upText : base.text;
  return s;
};
AL.starterDeck = function () {
  var deck = [];
  var i;
  for (i = 0; i < 4; i++) deck.push({ id: 'toll_strike', up: false });
  for (i = 0; i < 4; i++) deck.push({ id: 'toll_guard', up: false });
  deck.push({ id: 'stoke', up: false });
  deck.push({ id: 'overheat', up: false });
  return deck;
};
