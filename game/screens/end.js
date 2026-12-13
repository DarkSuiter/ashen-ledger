// end.js — victory and defeat screens with the full service record.
function endScreen(ctx, game) {
  var run = game.run;
  var won = game.screen === 'victory';
  AL.drawBackground(ctx, 3);
  ctx.fillStyle = won ? 'rgba(255,243,220,0.4)' : 'rgba(90,30,20,0.45)';
  ctx.fillRect(0, 56, 1280, 664);
  AL.drawHud(ctx, run, {});
  if (won) {
    AL.drawIcon(ctx, 'crown', 640, 150, 92, '#E9A13B');
    ctx.fillStyle = '#A8321F';
    ctx.font = '900 64px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('FIVE STARS. SERVICE COMPLETE.', 640, 238);
    ctx.fillStyle = '#2B2118';
    ctx.font = 'italic 700 23px Arial, sans-serif';
    ctx.fillText('The Final Critic asks for the recipe. The kitchen cheers. Dessert, at last, is served.', 640, 276);
  } else {
    AL.drawIcon(ctx, 'skull', 640, 150, 92, '#E4572E');
    ctx.fillStyle = '#B02A1E';
    ctx.font = '900 64px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SHUT DOWN BY THE CRITICS', 640, 238);
    ctx.fillStyle = '#2B2118';
    ctx.font = 'italic 700 23px Arial, sans-serif';
    ctx.fillText('The review is merciless, Course ' + run.act + ', Room ' + run.floor + '. The pot boiled over.', 640, 276);
  }
  // Service record
  var s = run.stats;
  var rows = [
    ['Seed', String(run.seed)],
    ['Reached', 'Course ' + run.act + ' · Room ' + run.floor],
    ['Combats fought', String(s.combats)],
    ['Turns taken', String(s.turns)],
    ['Cards played', String(s.cardsPlayed)],
    ['Damage dealt', String(s.damageDealt)],
    ['Damage taken', String(s.damageTaken)],
    ['Foes 86\'d', String(s.kills) + '  (' + s.elites + ' elites, ' + s.bosses + ' bosses)'],
    ['Highest Heat', '×' + s.maxHeat],
    ['Coins earned', String(s.goldEarned)],
    ['Final deck', run.deck.length + ' cards'],
    ['Tools carried', run.relics.length + ' / ' + AL.relics.length]
  ];
  var px = 390, py = 306, pw = 500;
  ctx.fillStyle = 'rgba(255,249,236,0.96)';
  AL.roundRect(ctx, px, py, pw, rows.length * 30 + 26, 16); ctx.fill();
  ctx.strokeStyle = 'rgba(217,79,48,0.65)'; ctx.lineWidth = 2.5;
  AL.roundRect(ctx, px, py, pw, rows.length * 30 + 26, 16); ctx.stroke();
  rows.forEach(function (row, i) {
    var y = py + 36 + i * 30;
    if (i % 2 === 0) {
      ctx.fillStyle = 'rgba(217,79,48,0.07)';
      ctx.fillRect(px + 10, y - 21, pw - 20, 28);
    }
    ctx.fillStyle = 'rgba(43,33,24,0.8)';
    ctx.font = '700 19px Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(row[0], px + 28, y);
    ctx.fillStyle = '#A8321F';
    ctx.font = '900 19px Arial, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(row[1], px + pw - 28, y);
  });
  // Tool row
  var rx = 640 - run.relics.length * 24;
  run.relics.forEach(function (id) {
    AL.drawIcon(ctx, AL.relicById[id].icon, rx + 20, py + rows.length * 30 + 52, 34, '#D94F30');
    rx += 48;
  });
  AL.drawButton(ctx, 490, 648 - 40, 300, 58, 'PLAY AGAIN', { action: 'playAgain', primary: true, fontSize: 26 });
  AL.drawContentStrip(ctx);
}
window.AL = window.AL || {};
AL.drawEnd = endScreen;
