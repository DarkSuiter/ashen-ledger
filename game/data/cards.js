// cards.js — the 42-card pool: starter, common, uncommon and rare, each with its "+" upgrade.
function cardPool() {
  return [
    // ---- starter (the head chef's opening hand) ----
    { id: 'knife_work', name: 'Knife Work', type: 'Attack', rarity: 'starter', cost: 1, icon: 'sword',
      text: 'Deal 6.', upText: 'Deal 9.', dmg: 6, up: { dmg: 9 } },
    { id: 'apron_guard', name: 'Apron Guard', type: 'Skill', rarity: 'starter', cost: 1, icon: 'shield',
      text: 'Gain 5 Block.', upText: 'Gain 8 Block.', block: 5, up: { block: 8 } },
    { id: 'simmer', name: 'Simmer', type: 'Skill', rarity: 'starter', cost: 0, icon: 'flame',
      text: 'Heat: +2 Block per Heat. Draw 1.', upText: 'Heat: +3 Block per Heat. Draw 1.',
      heatBlock: 2, draw: 1, up: { heatBlock: 3 } },
    { id: 'boil_over', name: 'Boil Over', type: 'Skill', rarity: 'starter', cost: 0, icon: 'flame',
      text: 'Exhaust. Take 3. +1 Energy. Boils over: 8 dmg at Heat 5.',
      upText: 'Exhaust. Take 2. +1 Energy. Boils over: 8 dmg at Heat 5.',
      selfDmg: 3, energy: 1, exhaust: true, up: { selfDmg: 2 } },

    // ---- common ----
    { id: 'chili_jab', name: 'Chili Jab', type: 'Attack', rarity: 'common', cost: 1, icon: 'flame',
      text: 'Heat: Deal 9, +2 per Heat.', upText: 'Heat: Deal 11, +3 per Heat.',
      dmg: 9, heatDmg: 2, up: { dmg: 11, heatDmg: 3 } },
    { id: 'pot_lid', name: 'Pot Lid', type: 'Skill', rarity: 'common', cost: 1, icon: 'shield',
      text: 'Heat: +6 Block, +2 per Heat.', upText: 'Heat: +8 Block, +3 per Heat.',
      block: 6, heatBlock: 2, up: { block: 8, heatBlock: 3 } },
    { id: 'tip_jar', name: 'Tip Jar', type: 'Attack', rarity: 'common', cost: 1, icon: 'sword',
      text: 'Deal 7. Gain 6 coins on kill.', upText: 'Deal 10. Gain 9 coins on kill.',
      dmg: 7, goldOnKill: 6, up: { dmg: 10, goldOnKill: 9 } },
    { id: 'service_bell', name: 'Service Bell', type: 'Skill', rarity: 'common', cost: 1, icon: 'bell',
      text: 'Apply 1 Weak to ALL enemies.', upText: 'Apply 2 Weak to ALL enemies.',
      weak: 1, aoe: true, up: { weak: 2 } },
    { id: 'grease_patch', name: 'Grease Patch', type: 'Skill', rarity: 'common', cost: 1, icon: 'tar',
      text: 'Apply 2 Weak. Gain 4 Block.', upText: 'Apply 3 Weak. Gain 6 Block.',
      weak: 2, block: 4, up: { weak: 3, block: 6 } },
    { id: 'skewer', name: 'Skewer', type: 'Attack', rarity: 'common', cost: 1, icon: 'sword',
      text: 'Deal 5. Apply 2 Vulnerable.', upText: 'Deal 7. Apply 3 Vulnerable.',
      dmg: 5, vuln: 2, up: { dmg: 7, vuln: 3 } },
    { id: 'quick_taste', name: 'Quick Taste', type: 'Skill', rarity: 'common', cost: 0, icon: 'coin',
      text: 'Draw 2. Discard a random card.', upText: 'Draw 3. Discard a random card.',
      draw: 2, discardRandom: 1, up: { draw: 3 } },
    { id: 'second_helping', name: 'Second Helping', type: 'Skill', rarity: 'common', cost: 1, icon: 'wind',
      text: '+7 Block. Draw 1.', upText: '+10 Block. Draw 1.',
      block: 7, draw: 1, up: { block: 10 } },
    { id: 'sizzle_chain', name: 'Sizzle Chain', type: 'Attack', rarity: 'common', cost: 1, icon: 'bolt',
      text: 'Deal 4 twice.', upText: 'Deal 5 twice.',
      dmg: 4, hits: 2, up: { dmg: 5 } },
    { id: 'stockpot', name: 'Stockpot', type: 'Skill', rarity: 'common', cost: 2, icon: 'shield',
      text: 'Gain 12 Block.', upText: 'Gain 16 Block.',
      block: 12, up: { block: 16 } },
    { id: 'tip_toss', name: 'Tip Toss', type: 'Attack', rarity: 'common', cost: 0, icon: 'coin',
      text: 'Deal 4. Gain 3 coins.', upText: 'Deal 6. Gain 5 coins.',
      dmg: 4, gold: 3, up: { dmg: 6, gold: 5 } },
    { id: 'warm_up', name: 'Warm-Up', type: 'Skill', rarity: 'common', cost: 0, icon: 'flame',
      text: 'Heat: Draw 1, +1 at Heat 3+.', upText: 'Heat: Draw 2, +1 at Heat 3+.',
      draw: 1, heatDrawAt: 3, up: { draw: 2 } },
    { id: 'steam_veil', name: 'Steam Veil', type: 'Skill', rarity: 'common', cost: 1, icon: 'wind',
      text: '+5 Block. Retain.', upText: '+8 Block. Retain.',
      block: 5, retain: true, up: { block: 8 } },
    { id: 'dropped_pan', name: 'Dropped Pan', type: 'Attack', rarity: 'common', cost: 2, icon: 'tar',
      text: 'Deal 11. Apply 1 Weak.', upText: 'Deal 15. Apply 1 Weak.',
      dmg: 11, weak: 1, up: { dmg: 15 } },
    { id: 'ladle_throw', name: 'Ladle Throw', type: 'Attack', rarity: 'common', cost: 1, icon: 'sword',
      text: 'Deal 8.', upText: 'Deal 12.',
      dmg: 8, up: { dmg: 12 } },
    { id: 'pass_counter', name: 'Pass Counter', type: 'Skill', rarity: 'common', cost: 1, icon: 'shield',
      text: '+6 Block. Enemy loses 4 Block.', upText: '+9 Block. Enemy loses 8 Block.',
      block: 6, stripBlock: 4, up: { block: 9, stripBlock: 8 } },

    // ---- uncommon ----
    { id: 'burner_heart', name: 'Burner Heart', type: 'Power', rarity: 'uncommon', cost: 1, icon: 'flame',
      text: 'Power: Heat cards deal +1 more per Heat.', upText: 'Power: Heat cards deal +2 more per Heat.',
      power: 'burner', powerAmt: 1, up: { powerAmt: 2 } },
    { id: 'flambe_pan', name: 'Flambe Pan', type: 'Attack', rarity: 'uncommon', cost: 2, icon: 'bolt',
      text: 'Heat: Deal 6 to ALL, +2 per Heat.', upText: 'Heat: Deal 8 to ALL, +3 per Heat.',
      dmg: 6, heatDmg: 2, aoe: true, up: { dmg: 8, heatDmg: 3 } },
    { id: 'chefs_oath', name: "Chef's Oath", type: 'Power', rarity: 'uncommon', cost: 1, icon: 'bell',
      text: 'Power: +2 Block each turn start.', upText: 'Power: +3 Block each turn start.',
      power: 'oath', powerAmt: 2, up: { powerAmt: 3 } },
    { id: 'soup_wave', name: 'Soup Wave', type: 'Attack', rarity: 'uncommon', cost: 2, icon: 'wind',
      text: 'Deal 9 to ALL enemies.', upText: 'Deal 13 to ALL enemies.',
      dmg: 9, aoe: true, up: { dmg: 13 } },
    { id: 'recipe_book', name: 'Recipe Book', type: 'Skill', rarity: 'uncommon', cost: 1, icon: 'book',
      text: 'Draw 3. Exhaust.', upText: 'Draw 4. Exhaust.',
      draw: 3, exhaust: true, up: { draw: 4 } },
    { id: 'walkin_door', name: 'Walk-In Door', type: 'Skill', rarity: 'uncommon', cost: 2, icon: 'shield',
      text: '+14 Block. Retain.', upText: '+19 Block. Retain.',
      block: 14, retain: true, up: { block: 19 } },
    { id: 'hot_sauce', name: 'Hot Sauce', type: 'Attack', rarity: 'uncommon', cost: 1, icon: 'flame',
      text: 'Deal 6. Apply 3 Sear.', upText: 'Deal 8. Apply 5 Sear.',
      dmg: 6, sear: 3, up: { dmg: 8, sear: 5 } },
    { id: 'double_plating', name: 'Double Plating', type: 'Attack', rarity: 'uncommon', cost: 2, icon: 'stamp',
      text: 'Deal 7 twice. Apply 1 Vulnerable.', upText: 'Deal 9 twice. Apply 2 Vulnerable.',
      dmg: 7, hits: 2, vuln: 1, up: { dmg: 9, vuln: 2 } },
    { id: 'big_tip', name: 'Big Tip', type: 'Attack', rarity: 'uncommon', cost: 2, icon: 'coin',
      text: 'Deal 12. Gain coins equal to damage.', upText: 'Deal 16. Gain coins equal to damage.',
      dmg: 12, goldFromDmg: true, up: { dmg: 16 } },
    { id: 'stock_flood', name: 'Stock Flood', type: 'Skill', rarity: 'uncommon', cost: 2, icon: 'wind',
      text: '+10 Block. 2 Weak to ALL.', upText: '+14 Block. 3 Weak to ALL.',
      block: 10, weak: 2, aoe: true, up: { block: 14, weak: 3 } },
    { id: 'order_up', name: 'Order Up!', type: 'Skill', rarity: 'uncommon', cost: 1, icon: 'bolt',
      text: 'Apply 2 Vulnerable to ALL. Draw 1.', upText: 'Apply 3 Vulnerable to ALL. Draw 1.',
      vuln: 2, aoe: true, draw: 1, up: { vuln: 3 } },
    { id: 'double_shift', name: 'Double Shift', type: 'Skill', rarity: 'uncommon', cost: 0, icon: 'coin',
      text: '+2 Energy. Take 4. Exhaust.', upText: '+2 Energy. Take 2. Exhaust.',
      energy: 2, selfDmg: 4, exhaust: true, up: { selfDmg: 2 } },
    { id: 'cast_iron', name: 'Cast Iron', type: 'Power', rarity: 'uncommon', cost: 2, icon: 'shield',
      text: 'Power: +2 Strength.', upText: 'Power: +3 Strength.',
      power: 'strength', powerAmt: 2, up: { powerAmt: 3 } },
    { id: 'steam_ward', name: 'Steam Ward', type: 'Skill', rarity: 'uncommon', cost: 1, icon: 'flame',
      text: 'Heat: +4 Block, +3 per Heat. Exhaust.', upText: 'Heat: +6 Block, +4 per Heat. Exhaust.',
      block: 4, heatBlock: 3, exhaust: true, up: { block: 6, heatBlock: 4 } },

    // ---- rare ----
    { id: 'grand_menu', name: 'Grand Menu', type: 'Power', rarity: 'rare', cost: 2, icon: 'book',
      text: 'Power: Draw +1 card each turn.', upText: 'Power: Draw +1 card and gain 1 Energy each turn.',
      power: 'menu', powerAmt: 1, up: { powerAmt: 1, powerEnergy: 1 } },
    { id: 'blazing_wok', name: 'Blazing Wok', type: 'Attack', rarity: 'rare', cost: 3, icon: 'flame',
      text: 'Heat: Deal 14 to ALL, +3 per Heat.', upText: 'Heat: Deal 18 to ALL, +4 per Heat.',
      dmg: 14, heatDmg: 3, aoe: true, up: { dmg: 18, heatDmg: 4 } },
    { id: 'tasting_spoon', name: 'Tasting Spoon', type: 'Skill', rarity: 'rare', cost: 1, icon: 'flame',
      text: 'Heal 10. Exhaust.', upText: 'Heal 15. Exhaust.',
      heal: 10, exhaust: true, up: { heal: 15 } },
    { id: 'final_plating', name: 'Final Plating', type: 'Attack', rarity: 'rare', cost: 2, icon: 'stamp',
      text: 'Deal 18. Apply 2 Vulnerable.', upText: 'Deal 24. Apply 3 Vulnerable.',
      dmg: 18, vuln: 2, up: { dmg: 24, vuln: 3 } },
    { id: 'golden_toque', name: 'Golden Toque', type: 'Power', rarity: 'rare', cost: 2, icon: 'crown',
      text: 'Power: Heat starts each turn at 1.', upText: 'Power: Heat starts each turn at 2.',
      power: 'crown', powerAmt: 1, up: { powerAmt: 2 } },
    { id: 'signature_dish', name: 'Signature Dish', type: 'Attack', rarity: 'rare', cost: 3, icon: 'stamp',
      text: 'Deal 26. Exhaust.', upText: 'Deal 34. Exhaust.',
      dmg: 26, exhaust: true, up: { dmg: 34 } },
    { id: 'family_style', name: 'Family Style', type: 'Attack', rarity: 'rare', cost: 2, icon: 'bell',
      text: 'Deal 10 to ALL. Heal 2 per enemy hit.', upText: 'Deal 14 to ALL. Heal 3 per enemy hit.',
      dmg: 10, aoe: true, healPerHit: 2, up: { dmg: 14, healPerHit: 3 } },
    { id: 'perfect_simmer', name: 'Perfect Simmer', type: 'Power', rarity: 'rare', cost: 1, icon: 'flame',
      text: 'Power: At Heat 5, deal 8 to ALL instead of boiling over.', upText: 'Power: At Heat 5, deal 12 to ALL instead of boiling over.',
      power: 'perfect', powerAmt: 8, up: { powerAmt: 12 } }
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
  for (i = 0; i < 4; i++) deck.push({ id: 'knife_work', up: false });
  for (i = 0; i < 4; i++) deck.push({ id: 'apron_guard', up: false });
  deck.push({ id: 'simmer', up: false });
  deck.push({ id: 'boil_over', up: false });
  return deck;
};
