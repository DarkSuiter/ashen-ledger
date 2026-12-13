// events.js — 6 big-top events, each a real choice with a real price.
function eventPool() {
  return [
    {
      id: 'midnight_carnival', title: 'The Midnight Carnival',
      body: 'Stalls glow past closing time. One barker waves you over: "Juggler. Try first, pay later. Maybe."',
      choices: [
        { label: 'Try the rigged ring toss', detail: 'Gain a random prop. Take 8 damage.', effect: 'relic_hurt' },
        { label: 'Work a stall shift', detail: 'Gain 60 tickets.', effect: 'gold60' },
        { label: 'Walk on', detail: 'Nothing happens.', effect: 'nothing' }
      ]
    },
    {
      id: 'grandmas_act', title: "Grandma's Old Act",
      body: 'A faded poster in familiar colours. The margins are full of corrections and one warning: never drop the fifth ball.',
      choices: [
        { label: 'Perform it her way', detail: 'Upgrade a random card.', effect: 'upgrade_random' },
        { label: 'Rest like family', detail: 'Heal 12 HP.', effect: 'heal12' },
        { label: 'Bottle the tonic', detail: 'Gain a random elixir.', effect: 'potion' }
      ]
    },
    {
      id: 'retired_juggler', title: 'The Retired Juggler',
      body: 'He still polishes pins he no longer throws. "One last show," he whispers. "Then I can rest."',
      choices: [
        { label: 'Fund his last show (40 tickets)', detail: 'He leaves you his pin case: a rare card.', effect: 'pay_rare' },
        { label: 'Take his pin case', detail: 'Gain 45 tickets. Start next combat Weak.', effect: 'steal' },
        { label: 'Leave him to the road', detail: 'Nothing happens.', effect: 'nothing' }
      ]
    },
    {
      id: 'prop_wagon', title: 'The Prop Wagon',
      body: 'The door hangs open and confetti pours out. Something glints on the top shelf, and something else breathes.',
      choices: [
        { label: 'Reach for the glint', detail: '50% gain 90 tickets, 50% take 10 damage.', effect: 'dive' },
        { label: 'Grab the labeled crates', detail: 'Gain 30 tickets.', effect: 'gold30' },
        { label: 'Seal the door properly', detail: 'Gain 8 max HP.', effect: 'maxhp8' }
      ]
    },
    {
      id: 'fortune_booth', title: 'The Fortune Booth',
      body: 'Her booth smells of incense and sawdust. "Every act is a story," she says. "Sell me one."',
      choices: [
        { label: 'Sell a story (remove a card)', detail: 'Remove a random starter card. Gain 35 tickets.', effect: 'sell_card' },
        { label: 'Buy a secret trick (50 tickets)', detail: 'Gain a random uncommon card.', effect: 'buy_card' },
        { label: 'Trade glances only', detail: 'Heal 5 HP.', effect: 'heal5' }
      ]
    },
    {
      id: 'rival_tent', title: 'The Rival Tent',
      body: 'Their queue is longer than yours and their calliope plays your song. The side flap is unguarded.',
      choices: [
        { label: 'Raid their prop tent', detail: 'Gain a random prop. Lose 6 max HP.', effect: 'relic_maxhp' },
        { label: 'Study their showbill', detail: 'Upgrade a random card. Heal 6 HP.', effect: 'upgrade_heal' },
        { label: 'Undercut their prices', detail: 'Gain 25 tickets.', effect: 'gold25' }
      ]
    }
  ];
}
window.AL = window.AL || {};
AL.events = eventPool();
