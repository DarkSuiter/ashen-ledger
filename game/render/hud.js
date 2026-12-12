// hud.js — persistent run HUD: HP, gold, act/floor/seed, relics, potions, energy, piles.
function hudBar(ctx, run, opts) {
  opts = opts || {};
  ctx.fillStyle = 'rgba(13,20,28,0.92)';
  ctx.fillRect(0, 0, 1280, 54);
  ctx.fillStyle = '#FFB347';
  ctx.fillRect(0, 54, 1280, 2);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  // HP
  AL.drawIcon(ctx, 'heart', 30, 27, 26, '#E4572E');
  ctx.fillStyle = '#F5EFE0';
  ctx.font = '900 26px Arial, sans-serif';
  ctx.fillText(run.hp + '/' + run.maxHp, 50, 28);
  ctx.fillStyle = 'rgba(245,239,224,0.18)';
  AL.roundRect(ctx, 140, 20, 120, 14, 7); ctx.fill();
  ctx.fillStyle = run.hp / run.maxHp > 0.35 ? '#7BC47F' : '#E4572E';
  AL.roundRect(ctx, 140, 20, Math.max(6, 120 * Math.max(0, run.hp) / run.maxHp), 14, 7); ctx.fill();
  if (opts.block) {
    AL.drawIcon(ctx, 'shield', 292, 27, 26, '#7FB3D5');
    ctx.fillStyle = '#BFE0F2';
    ctx.font = '900 24px Arial, sans-serif';
    ctx.fillText(String(opts.block), 312, 28);
  }
  // Gold
  AL.drawIcon(ctx, 'coin', 380, 27, 26, '#FFB347');
  ctx.fillStyle = '#FFD98A';
  ctx.font = '900 24px Arial, sans-serif';
  ctx.fillText(String(run.gold), 400, 28);
  // Act / floor / seed
  ctx.fillStyle = '#F5EFE0';
  ctx.font = '900 22px Arial, sans-serif';
  var actText = 'ACT ' + run.act + ' · FL ' + run.floor;
  ctx.fillText(actText, 472, 28);
  ctx.fillStyle = 'rgba(245,239,224,0.55)';
  ctx.font = '700 16px Arial, sans-serif';
  ctx.fillText('seed ' + run.seed, 472, 48);
  // Relics: named chips when four or fewer, icons only beyond that.
  var shortNames = { ember_lantern: 'Lantern', brass_key: 'Brass Key', ashen_heart: 'Ash Heart',
    kindle_stone: 'Kindle Stone', signal_lamp: 'Signal Lamp', kings_stamp: "King's Stamp" };
  var rx = 618;
  if (run.relics.length <= 4) {
    run.relics.forEach(function (id) {
      var relic = AL.relicById[id];
      var label = shortNames[id] || relic.name;
      ctx.font = '900 13px Arial, sans-serif';
      var w = ctx.measureText(label).width + 40;
      ctx.fillStyle = 'rgba(255,179,71,0.14)';
      AL.roundRect(ctx, rx, 10, w, 34, 8); ctx.fill();
      ctx.strokeStyle = 'rgba(255,179,71,0.55)';
      ctx.lineWidth = 1.5;
      AL.roundRect(ctx, rx, 10, w, 34, 8); ctx.stroke();
      AL.drawIcon(ctx, relic.icon, rx + 17, 27, 22, '#FFB347');
      ctx.fillStyle = '#FFD98A';
      ctx.fillText(label, rx + 32, 32);
      AL.ui.relicTips.push({ x: rx, y: 10, w: w, h: 34, text: relic.name + ' — ' + relic.text });
      rx += w + 7;
    });
  } else {
    rx = 800;
    run.relics.slice(0, 6).forEach(function (id) {
      var relic = AL.relicById[id];
      ctx.fillStyle = 'rgba(255,179,71,0.14)';
      AL.roundRect(ctx, rx, 9, 36, 36, 8); ctx.fill();
      ctx.strokeStyle = 'rgba(255,179,71,0.55)';
      ctx.lineWidth = 1.5;
      AL.roundRect(ctx, rx, 9, 36, 36, 8); ctx.stroke();
      AL.drawIcon(ctx, relic.icon, rx + 18, 27, 24, '#FFB347');
      AL.ui.relicTips.push({ x: rx, y: 9, w: 36, h: 36, text: relic.name + ' — ' + relic.text });
      rx += 42;
    });
  }
  // Potions
  var px = 1072;
  for (var i = 0; i < 3; i++) {
    ctx.fillStyle = 'rgba(245,239,224,0.08)';
    AL.roundRect(ctx, px, 9, 36, 36, 8); ctx.fill();
    ctx.strokeStyle = 'rgba(245,239,224,0.3)';
    AL.roundRect(ctx, px, 9, 36, 36, 8); ctx.stroke();
    if (run.potions[i]) {
      AL.drawIcon(ctx, 'flask', px + 18, 27, 24, '#8FE3C0');
      AL.ui.buttons.push({ x: px, y: 9, w: 36, h: 36, action: 'potion', index: i });
      AL.ui.relicTips.push({ x: px, y: 9, w: 36, h: 36, text: AL.potionById[run.potions[i]].name + ' — ' + AL.potionById[run.potions[i]].text + ' (click to use)' });
    }
    px += 42;
  }
  // Deck count
  AL.drawIcon(ctx, 'book', 1218, 27, 26, '#F5EFE0');
  ctx.fillStyle = '#F5EFE0';
  ctx.font = '900 24px Arial, sans-serif';
  ctx.fillText(String(run.deck.length), 1236, 28);
  ctx.textBaseline = 'alphabetic';
}
window.AL = window.AL || {};
AL.drawHud = hudBar;
// Big energy orb with lit pips, bottom-left of combat.
AL.drawEnergy = function (ctx, combat) {
  var x = 84, y = 596;
  var grad = ctx.createRadialGradient(x - 12, y - 14, 8, x, y, 58);
  grad.addColorStop(0, '#FFE3B0');
  grad.addColorStop(0.55, '#FFB347');
  grad.addColorStop(1, '#C96A1B');
  ctx.fillStyle = grad;
  ctx.beginPath(); ctx.arc(x, y, 54, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#7A4416';
  ctx.stroke();
  ctx.fillStyle = '#2A1A08';
  ctx.font = '900 44px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(combat.energy + '/' + combat.maxEnergy, x, y + 8);
  ctx.font = '900 15px Arial, sans-serif';
  ctx.fillText('ENERGY', x, y + 32);
  for (var i = 0; i < combat.maxEnergy; i++) {
    ctx.beginPath();
    ctx.arc(x - (combat.maxEnergy - 1) * 16 + i * 32, y + 72, 10, 0, Math.PI * 2);
    ctx.fillStyle = i < combat.energy ? '#FFB347' : 'rgba(245,239,224,0.18)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(10,14,20,0.7)';
    ctx.stroke();
  }
};
// Draw / discard / exhaust pile counters with mini card stacks.
AL.drawPiles = function (ctx, combat) {
  function pile(x, y, count, label, color) {
    for (var i = 2; i >= 0; i--) {
      ctx.fillStyle = i === 0 ? color : 'rgba(20,30,42,0.9)';
      ctx.strokeStyle = 'rgba(245,239,224,0.5)';
      ctx.lineWidth = 1.5;
      AL.roundRect(ctx, x - i * 3, y - i * 3, 54, 74, 7);
      ctx.fill(); ctx.stroke();
    }
    AL.drawIcon(ctx, 'book', x + 27, y + 26, 30, '#F5EFE0');
    ctx.fillStyle = '#F5EFE0';
    ctx.font = '900 30px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(String(count), x + 27, y + 64);
    ctx.font = '900 14px Arial, sans-serif';
    ctx.fillStyle = 'rgba(245,239,224,0.75)';
    ctx.fillText(label, x + 27, y + 94);
  }
  pile(168, 560, combat.drawPile.length, 'DRAW', '#2E4A5E');
  pile(1064, 560, combat.discardPile.length, 'DISCARD', '#4A3A30');
  if (combat.exhaustPile.length) {
    ctx.fillStyle = 'rgba(245,239,224,0.6)';
    ctx.font = '700 15px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('exhausted ' + combat.exhaustPile.length, 1091, 682);
  }
};
// The content strip: only counts the game actually ships.
AL.drawContentStrip = function (ctx) {
  ctx.fillStyle = 'rgba(10,15,21,0.94)';
  ctx.fillRect(0, 694, 1280, 26);
  ctx.fillStyle = '#FFB347';
  ctx.font = '900 17px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(AL.contentStrip(), 640, 713);
};
// Tooltip for hovered relic/potion.
AL.drawTooltip = function (ctx) {
  var m = AL.ui.mouse;
  for (var i = 0; i < AL.ui.relicTips.length; i++) {
    var t = AL.ui.relicTips[i];
    if (m.x >= t.x && m.x <= t.x + t.w && m.y >= t.y && m.y <= t.y + t.h) {
      ctx.font = '700 16px Arial, sans-serif';
      var w = Math.min(460, ctx.measureText(t.text).width + 24);
      var x = Math.max(8, Math.min(1280 - w - 8, t.x - w / 2));
      ctx.fillStyle = 'rgba(10,15,21,0.96)';
      AL.roundRect(ctx, x, t.y + t.h + 8, w, 34, 8); ctx.fill();
      ctx.strokeStyle = '#FFB347'; ctx.lineWidth = 1.5;
      AL.roundRect(ctx, x, t.y + t.h + 8, w, 34, 8); ctx.stroke();
      ctx.fillStyle = '#F5EFE0';
      ctx.textAlign = 'left';
      ctx.fillText(t.text, x + 12, t.y + t.h + 30, w - 24);
      return;
    }
  }
};
AL.drawButton = function (ctx, x, y, w, h, label, opts) {
  opts = opts || {};
  var hover = AL.ui.mouse.x >= x && AL.ui.mouse.x <= x + w && AL.ui.mouse.y >= y && AL.ui.mouse.y <= y + h;
  ctx.fillStyle = opts.primary ? (hover ? '#FFC06B' : '#FFB347') : (hover ? 'rgba(60,80,100,0.95)' : 'rgba(32,46,62,0.95)');
  AL.roundRect(ctx, x, y, w, h, 12); ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = opts.primary ? '#7A4416' : 'rgba(245,239,224,0.45)';
  AL.roundRect(ctx, x, y, w, h, 12); ctx.stroke();
  ctx.fillStyle = opts.primary ? '#2A1A08' : '#F5EFE0';
  ctx.font = '900 ' + (opts.fontSize || 24) + 'px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + w / 2, y + h / 2 + 1);
  ctx.textBaseline = 'alphabetic';
  AL.ui.buttons.push({ x: x, y: y, w: w, h: h, action: opts.action, data: opts.data });
  return hover;
};
