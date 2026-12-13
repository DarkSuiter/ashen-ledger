// events.js — 6 kitchen events, each a real choice with a real price.
function eventPool() {
  return [
    {
      id: 'midnight_market', title: 'The Midnight Market',
      body: 'Stalls glow past closing time. One vendor waves you over: "Chef. Taste first, pay later. Maybe."',
      choices: [
        { label: 'Taste the mystery skewer', detail: 'Gain a random tool. Take 8 damage.', effect: 'relic_hurt' },
        { label: 'Work a stall shift', detail: 'Gain 60 coins.', effect: 'gold60' },
        { label: 'Walk on', detail: 'Nothing happens.', effect: 'nothing' }
      ]
    },
    {
      id: 'family_recipe', title: "Grandma's Recipe Card",
      body: 'A stained card in familiar handwriting. The margins are full of corrections and one warning: never boil over.',
      choices: [
        { label: 'Cook it her way', detail: 'Upgrade a random card.', effect: 'upgrade_random' },
        { label: 'Eat like family', detail: 'Heal 12 HP.', effect: 'heal12' },
        { label: 'Bottle the sauce', detail: 'Gain a random tonic.', effect: 'potion' }
      ]
    },
    {
      id: 'retired_chef', title: 'The Retired Chef',
      body: 'He still sharpens a knife he no longer uses. "One last service," he whispers. "Then I can rest."',
      choices: [
        { label: 'Fund his last service (40 coins)', detail: 'He leaves you his knife roll: a rare card.', effect: 'pay_rare' },
        { label: 'Take his knife roll', detail: 'Gain 45 coins. Start next combat Weak.', effect: 'steal' },
        { label: 'Leave him to the road', detail: 'Nothing happens.', effect: 'nothing' }
      ]
    },
    {
      id: 'walkin_fridge', title: 'The Walk-In Fridge',
      body: 'The door hangs open and the cold pours out. Something glints on the top shelf, and something else breathes.',
      choices: [
        { label: 'Reach for the glint', detail: '50% gain 90 coins, 50% take 10 damage.', effect: 'dive' },
        { label: 'Grab the labeled tubs', detail: 'Gain 30 coins.', effect: 'gold30' },
        { label: 'Seal the door properly', detail: 'Gain 8 max HP.', effect: 'maxhp8' }
      ]
    },
    {
      id: 'spice_merchant', title: 'The Spice Merchant',
      body: 'Her cart smells of chili, smoke and cardamom. "Every recipe is a story," she says. "Sell me one."',
      choices: [
        { label: 'Sell a recipe (remove a card)', detail: 'Remove a random starter card. Gain 35 coins.', effect: 'sell_card' },
        { label: 'Buy a secret blend (50 coins)', detail: 'Gain a random uncommon card.', effect: 'buy_card' },
        { label: 'Trade glances only', detail: 'Heal 5 HP.', effect: 'heal5' }
      ]
    },
    {
      id: 'rival_food_truck', title: 'The Rival Food Truck',
      body: 'Their queue is longer than yours and their speaker plays your song. The serving hatch is unguarded.',
      choices: [
        { label: 'Raid their pantry', detail: 'Gain a random tool. Lose 6 max HP.', effect: 'relic_maxhp' },
        { label: 'Study their menu', detail: 'Upgrade a random card. Heal 6 HP.', effect: 'upgrade_heal' },
        { label: 'Undercut their prices', detail: 'Gain 25 coins.', effect: 'gold25' }
      ]
    }
  ];
}
window.AL = window.AL || {};
AL.events = eventPool();
