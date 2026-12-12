// events.js — 6 roadside events, each a real choice with a real price.
function eventPool() {
  return [
    {
      id: 'sunken_booth', title: 'The Sunken Booth',
      body: 'A toll booth stands half-drowned, its ledger still open. The last page is blank, waiting for a name.',
      choices: [
        { label: 'Write your name', detail: 'Gain a random relic. Take 8 damage.', effect: 'relic_hurt' },
        { label: 'Take the coin drawer', detail: 'Gain 60 gold.', effect: 'gold60' },
        { label: 'Walk on', detail: 'Nothing happens.', effect: 'nothing' }
      ]
    },
    {
      id: 'ember_shrine', title: 'Shrine of Embers',
      body: 'Candles burn under floodwater, impossibly. The flame leans toward your deck like it is reading.',
      choices: [
        { label: 'Offer a card to the flame', detail: 'Upgrade a random card.', effect: 'upgrade_random' },
        { label: 'Warm your hands', detail: 'Heal 12 HP.', effect: 'heal12' },
        { label: 'Bottle the flame', detail: 'Gain a random potion.', effect: 'potion' }
      ]
    },
    {
      id: 'drowned_driver', title: 'The Drowned Driver',
      body: 'He still grips the wheel of a car that will never move. "One more toll," he whispers. "Then I can go."',
      choices: [
        { label: 'Pay his toll (40 gold)', detail: 'He leaves you his strongbox: a rare card.', effect: 'pay_rare' },
        { label: 'Take his strongbox', detail: 'Gain 45 gold. Start next combat Weak.', effect: 'steal' },
        { label: 'Leave him to the road', detail: 'Nothing happens.', effect: 'nothing' }
      ]
    },
    {
      id: 'flooded_vault', title: 'The Flooded Vault',
      body: 'A bank vault door hangs open under black water. Something glints below, and something else breathes.',
      choices: [
        { label: 'Dive for the glint', detail: '50% gain 90 gold, 50% take 10 damage.', effect: 'dive' },
        { label: 'Fish with your ledger chain', detail: 'Gain 30 gold.', effect: 'gold30' },
        { label: 'Seal the door', detail: 'Gain 8 max HP.', effect: 'maxhp8' }
      ]
    },
    {
      id: 'ash_merchant', title: 'The Ash Merchant',
      body: 'Her cart is piled with receipts from roads that no longer exist. "Every debt is a story," she says. "Sell me one."',
      choices: [
        { label: 'Sell a memory (remove a card)', detail: 'Remove a random starter card. Gain 35 gold.', effect: 'sell_card' },
        { label: 'Buy a story (50 gold)', detail: 'Gain a random uncommon card.', effect: 'buy_card' },
        { label: 'Trade glances only', detail: 'Heal 5 HP.', effect: 'heal5' }
      ]
    },
    {
      id: 'signal_tower', title: 'The Signal Tower',
      body: 'The gantry lights blink a pattern: green, green, red. Someone, or something, is still running the road.',
      choices: [
        { label: 'Climb and rewire it', detail: 'Gain a random relic. Lose 6 max HP.', effect: 'relic_maxhp' },
        { label: 'Read the pattern', detail: 'Upgrade a random card. Heal 6 HP.', effect: 'upgrade_heal' },
        { label: 'Wait for green', detail: 'Gain 25 gold.', effect: 'gold25' }
      ]
    }
  ];
}
window.AL = window.AL || {};
AL.events = eventPool();
