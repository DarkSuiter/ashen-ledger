// end.js — victory and defeat screens with the full run ledger.
function endScreen(ctx, game) {
  var run = game.run;
  var won = game.screen === 'victory';
  AL.drawBackground(ctx, 3);
  ctx.fillStyle = won ? 'rgba(30,24,10,0.55)' : 'rgba(24,8,8,0.62)';
  ctx.fillRect(0, 56, 1280, 664);
  AL.drawHud(ctx, run, {});
  if (won) {
    AL.drawIcon(ctx, 'crown', 640, 150, 92, '#FFB347');
    ctx.fillStyle = '#FFD98A';
    ctx.font = '900 64px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('THE LEDGER IS BALANCED', 640, 238);
    ctx.fillStyle = '#F5EFE0';
    ctx.font = 'italic 700 23px Arial, sans-serif';
    ctx.fillText('The Ledger King pays his final toll. The road drains. Dawn, at last, is dry.', 640, 276);
  } else {
    AL.drawIcon(ctx, 'skull', 640, 150, 92, '#E4572E');
    ctx.fillStyle = '#FF8A5C';
    ctx.font = '900 64px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('THE ROAD COLLECTS', 640, 238);
    ctx.fillStyle = '#F5EFE0';
    ctx.font = 'italic 700 23px Arial, sans-serif';
    ctx.fillText('Your name is entered in the ledger, Act ' + run.act + ', Floor ' + run.floor + '. The toll is never forgiven.', 640, 276);
  }
  // Statistics ledger
  var s = run.stats;
  var rows = [
    ['Seed', String(run.seed)],
    ['Reached', 'Act ' + run.act + ' · Floor ' + run.floor],
    ['Combats fought', String(s.combats)],
    ['Turns taken', String(s.turns)],
    ['Cards played', String(s.cardsPlayed)],
    ['Damage dealt', String(s.damageDealt)],
    ['Damage taken', String(s.damageTaken)],
    ['Enemies felled', String(s.kills) + '  (' + s.elites + ' elites, ' + s.bosses + ' bosses)'],
    ['Highest Kindle', '×' + s.maxKindle],
    ['Gold earned', String(s.goldEarned)],
    ['Final deck', run.deck.length + ' cards'],
    ['Relics carried', run.relics.length + ' / ' + AL.relics.length]
  ];
  var px = 390, py = 306, pw = 500;
  ctx.fillStyle = 'rgba(13,20,28,0.94)';
  AL.roundRect(ctx, px, py, pw, rows.length * 30 + 26, 16); ctx.fill();
  ctx.strokeStyle = 'rgba(255,179,71,0.55)'; ctx.lineWidth = 2.5;
  AL.roundRect(ctx, px, py, pw, rows.length * 30 + 26, 16); ctx.stroke();
  rows.forEach(function (row, i) {
    var y = py + 36 + i * 30;
    if (i % 2 === 0) {
      ctx.fillStyle = 'rgba(245,239,224,0.05)';
      ctx.fillRect(px + 10, y - 21, pw - 20, 28);
    }
    ctx.fillStyle = 'rgba(245,239,224,0.8)';
    ctx.font = '700 19px Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(row[0], px + 28, y);
    ctx.fillStyle = '#FFD98A';
    ctx.font = '900 19px Arial, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(row[1], px + pw - 28, y);
  });
  // Relic row
  var rx = 640 - run.relics.length * 24;
  run.relics.forEach(function (id) {
    AL.drawIcon(ctx, AL.relicById[id].icon, rx + 20, py + rows.length * 30 + 52, 34, '#FFB347');
    rx += 48;
  });
  AL.drawButton(ctx, 490, 648 - 40, 300, 58, 'PLAY AGAIN', { action: 'playAgain', primary: true, fontSize: 26 });
  AL.drawContentStrip(ctx);
}
window.AL = window.AL || {};
AL.drawEnd = endScreen;
