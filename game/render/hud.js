// hud.js — persistent run HUD: game title, HP, coins, course, tools, tonics, energy, piles.
function hudBar(ctx, run, opts) {
  opts = opts || {};
  ctx.fillStyle = '#A8321F';
  ctx.fillRect(0, 0, 1280, 56);
  ctx.fillStyle = '#E9A13B';
  ctx.fillRect(0, 56, 1280, 3);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  // Game title, big, top-left on every screen
  ctx.fillStyle = '#FFF9EC';
  ctx.font = '900 31px Arial, sans-serif';
  ctx.fillText('SIMMER & SERVE', 18, 29);
  // HP
  AL.drawIcon(ctx, 'heart', 342, 28, 28, '#FFD98A');
  ctx.fillStyle = '#FFF9EC';
  ctx.font = '900 26px Arial, sans-serif';
  ctx.fillText(run.hp + '/' + run.maxHp, 362, 29);
  if (opts.block) {
    AL.drawIcon(ctx, 'shield', 472, 28, 28, '#BFE0F2');
    ctx.fillStyle = '#BFE0F2';
    ctx.fillText(String(opts.block), 492, 29);
  }
  // Coins
  AL.drawIcon(ctx, 'coin', 548, 28, 28, '#FFD98A');
  ctx.fillStyle = '#FFD98A';
  ctx.fillText(String(run.gold), 568, 29);
  // Course / room
  ctx.fillStyle = '#FFF9EC';
  ctx.font = '900 21px Arial, sans-serif';
  var courseNames = ['STARTER', 'MAIN', 'DESSERT'];
  ctx.fillText(courseNames[run.act - 1] + ' · ROOM ' + run.floor, 640, 29);
  // Tools: icon chips (tooltip names them)
  var rx = 846;
  run.relics.slice(0, 4).forEach(function (id) {
    var tool = AL.relicById[id];
    ctx.fillStyle = 'rgba(255,249,236,0.16)';
    AL.roundRect(ctx, rx, 9, 36, 38, 9); ctx.fill();
    ctx.strokeStyle = 'rgba(255,217,138,0.8)'; ctx.lineWidth = 2;
    AL.roundRect(ctx, rx, 9, 36, 38, 9); ctx.stroke();
    AL.drawIcon(ctx, tool.icon, rx + 18, 28, 25, '#FFD98A');
    AL.ui.relicTips.push({ x: rx, y: 9, w: 36, h: 38, text: tool.name + ' — ' + tool.text });
    rx += 40;
  });
  if (run.relics.length > 4) {
    ctx.fillStyle = '#FFD98A';
    ctx.font = '900 19px Arial, sans-serif';
    ctx.fillText('+' + (run.relics.length - 4), rx + 2, 29);
  }
  // Tonics
  var px = 1048;
  for (var i = 0; i < 3; i++) {
    ctx.fillStyle = 'rgba(255,249,236,0.12)';
    AL.roundRect(ctx, px, 9, 36, 38, 9); ctx.fill();
    ctx.strokeStyle = 'rgba(255,249,236,0.45)'; ctx.lineWidth = 2;
    AL.roundRect(ctx, px, 9, 36, 38, 9); ctx.stroke();
    if (run.potions[i]) {
      AL.drawIcon(ctx, 'flask', px + 18, 28, 25, '#8FE3C0');
      AL.ui.buttons.push({ x: px, y: 9, w: 36, h: 38, action: 'potion', index: i });
      AL.ui.relicTips.push({ x: px, y: 9, w: 36, h: 38, text: AL.potionById[run.potions[i]].name + ' — ' + AL.potionById[run.potions[i]].text + ' (click to use)' });
    }
    px += 40;
  }
  // Deck count
  AL.drawIcon(ctx, 'book', 1198, 28, 28, '#FFF9EC');
  ctx.fillStyle = '#FFF9EC';
  ctx.font = '900 25px Arial, sans-serif';
  ctx.fillText(String(run.deck.length), 1218, 29);
  ctx.textBaseline = 'alphabetic';
}
window.AL = window.AL || {};
AL.drawHud = hudBar;
// Big energy orb with lit pips, bottom-left of combat.
AL.drawEnergy = function (ctx, combat) {
  var x = 84, y = 596;
  var grad = ctx.createRadialGradient(x - 12, y - 14, 8, x, y, 58);
  grad.addColorStop(0, '#FFD98A');
  grad.addColorStop(0.55, '#E9A13B');
  grad.addColorStop(1, '#D94F30');
  ctx.fillStyle = grad;
  ctx.beginPath(); ctx.arc(x, y, 54, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#A8321F';
  ctx.stroke();
  ctx.fillStyle = '#2B2118';
  ctx.font = '900 44px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(combat.energy + '/' + combat.maxEnergy, x, y + 8);
  ctx.font = '900 15px Arial, sans-serif';
  ctx.fillText('ENERGY', x, y + 32);
  for (var i = 0; i < combat.maxEnergy; i++) {
    ctx.beginPath();
    ctx.arc(x - (combat.maxEnergy - 1) * 16 + i * 32, y + 72, 10, 0, Math.PI * 2);
    ctx.fillStyle = i < combat.energy ? '#D94F30' : 'rgba(43,33,24,0.18)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(43,33,24,0.7)';
    ctx.stroke();
  }
};
// Draw / discard / exhaust pile counters with mini card stacks.
AL.drawPiles = function (ctx, combat) {
  function pile(x, y, count, label, color) {
    for (var i = 2; i >= 0; i--) {
      ctx.fillStyle = i === 0 ? color : 'rgba(255,249,236,0.9)';
      ctx.strokeStyle = 'rgba(43,33,24,0.55)';
      ctx.lineWidth = 1.5;
      AL.roundRect(ctx, x - i * 3, y - i * 3, 54, 74, 7);
      ctx.fill(); ctx.stroke();
    }
    AL.drawIcon(ctx, 'book', x + 27, y + 26, 30, '#FFF9EC');
    ctx.fillStyle = '#FFF9EC';
    ctx.font = '900 32px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(String(count), x + 27, y + 64);
    ctx.font = '900 16px Arial, sans-serif';
    ctx.fillStyle = '#2B2118';
    ctx.fillText(label, x + 27, y + 94);
  }
  pile(168, 560, combat.drawPile.length, 'DRAW', '#14665E');
  pile(1064, 560, combat.discardPile.length, 'DISCARD', '#A8321F');
  if (combat.exhaustPile.length) {
    ctx.fillStyle = 'rgba(43,33,24,0.75)';
    ctx.font = '700 16px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('exhausted ' + combat.exhaustPile.length, 1091, 682);
  }
};
// The content strip: only counts the game actually ships.
AL.drawContentStrip = function (ctx) {
  ctx.fillStyle = '#2B2118';
  ctx.fillRect(0, 692, 1280, 28);
  ctx.fillStyle = '#FFD98A';
  ctx.font = '900 19px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(AL.contentStrip(), 640, 713);
};
// Tooltip for hovered tool/tonic.
AL.drawTooltip = function (ctx) {
  var m = AL.ui.mouse;
  for (var i = 0; i < AL.ui.relicTips.length; i++) {
    var t = AL.ui.relicTips[i];
    if (m.x >= t.x && m.x <= t.x + t.w && m.y >= t.y && m.y <= t.y + t.h) {
      ctx.font = '700 16px Arial, sans-serif';
      var w = Math.min(460, ctx.measureText(t.text).width + 24);
      var x = Math.max(8, Math.min(1280 - w - 8, t.x - w / 2));
      ctx.fillStyle = 'rgba(43,33,24,0.97)';
      AL.roundRect(ctx, x, t.y + t.h + 8, w, 34, 8); ctx.fill();
      ctx.strokeStyle = '#E9A13B'; ctx.lineWidth = 1.5;
      AL.roundRect(ctx, x, t.y + t.h + 8, w, 34, 8); ctx.stroke();
      ctx.fillStyle = '#FFF9EC';
      ctx.textAlign = 'left';
      ctx.fillText(t.text, x + 12, t.y + t.h + 30, w - 24);
      return;
    }
  }
};
AL.drawButton = function (ctx, x, y, w, h, label, opts) {
  opts = opts || {};
  var hover = AL.ui.mouse.x >= x && AL.ui.mouse.x <= x + w && AL.ui.mouse.y >= y && AL.ui.mouse.y <= y + h;
  ctx.fillStyle = opts.primary ? (hover ? '#E4572E' : '#D94F30') : (hover ? '#1F7A72' : '#14665E');
  AL.roundRect(ctx, x, y, w, h, 12); ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = opts.primary ? '#A8321F' : '#0E4A44';
  AL.roundRect(ctx, x, y, w, h, 12); ctx.stroke();
  ctx.fillStyle = '#FFF9EC';
  ctx.font = '900 ' + (opts.fontSize || 24) + 'px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + w / 2, y + h / 2 + 1);
  ctx.textBaseline = 'alphabetic';
  AL.ui.buttons.push({ x: x, y: y, w: w, h: h, action: opts.action, data: opts.data });
  return hover;
};
