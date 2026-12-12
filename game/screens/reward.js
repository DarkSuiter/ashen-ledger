// reward.js — choose-a-card reward, rest site, toll shop and roadside events.
function rewardScreen(ctx, game) {
  var run = game.run;
  var reward = game.reward;
  AL.drawBackground(ctx, run.act);
  ctx.fillStyle = 'rgba(10,15,21,0.55)';
  ctx.fillRect(0, 56, 1280, 664);
  AL.drawHud(ctx, run, {});
  ctx.fillStyle = '#FFD98A';
  ctx.font = '900 52px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('CHOOSE A CARD', 470, 128);
  ctx.fillStyle = '#F5EFE0';
  ctx.font = '700 22px Arial, sans-serif';
  ctx.fillText('Victory spoils: +' + reward.gold + ' gold' +
    (reward.relicName ? ' · new relic: ' + reward.relicName : '') +
    (reward.potionName ? ' · potion: ' + reward.potionName : ''), 470, 162);
  // Three big choices
  reward.cards.forEach(function (entry, i) {
    var cx = 230 + i * 240;
    var hover = Math.abs(AL.ui.mouse.x - cx) < 100 && Math.abs(AL.ui.mouse.y - 380) < 150;
    AL.drawCardFace(ctx, entry, cx, hover ? 368 : 380, 200, 280, { hover: hover, glow: hover });
    AL.ui.buttons.push({ x: cx - 100, y: 230, w: 200, h: 300, action: 'rewardCard', index: i });
  });
  AL.drawButton(ctx, 370, 552, 200, 52, 'SKIP CARD', { action: 'rewardSkip', fontSize: 21 });
  // Deck panel with cost curve — proof the deck is really being built
  var px = 960, py = 92, pw = 292, ph = 552;
  ctx.fillStyle = 'rgba(13,20,28,0.92)';
  AL.roundRect(ctx, px, py, pw, ph, 16); ctx.fill();
  ctx.strokeStyle = 'rgba(255,179,71,0.55)';
  ctx.lineWidth = 2.5;
  AL.roundRect(ctx, px, py, pw, ph, 16); ctx.stroke();
  ctx.fillStyle = '#FFD98A';
  ctx.font = '900 21px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('YOUR DECK · ' + run.deck.length + ' CARDS', px + pw / 2, py + 38);
  var curve = AL.deckCostCurve(run.deck);
  var maxCurve = Math.max.apply(null, curve.concat([1]));
  ctx.font = '900 16px Arial, sans-serif';
  curve.forEach(function (count, cost) {
    var bx = px + 42 + cost * 58;
    var bh = 64 * count / maxCurve;
    ctx.fillStyle = '#FFB347';
    AL.roundRect(ctx, bx, py + 128 - bh, 38, bh, 5); ctx.fill();
    ctx.fillStyle = '#F5EFE0';
    ctx.fillText(String(count), bx + 19, py + 122 - bh);
    ctx.fillStyle = 'rgba(245,239,224,0.7)';
    ctx.fillText(cost === 3 ? '3+' : String(cost), bx + 19, py + 148);
  });
  ctx.fillStyle = 'rgba(245,239,224,0.7)';
  ctx.font = '700 15px Arial, sans-serif';
  ctx.fillText('COST CURVE', px + pw / 2, py + 170);
  // Deck list grouped by card
  var grouped = {};
  run.deck.forEach(function (entry) {
    var key = entry.id + (entry.up ? '+' : '');
    grouped[key] = (grouped[key] || 0) + 1;
  });
  var names = Object.keys(grouped).sort();
  ctx.textAlign = 'left';
  names.slice(0, 12).forEach(function (key, i) {
    var id = key.replace('+', '');
    var stats = AL.cardStats({ id: id, up: key.indexOf('+') >= 0 });
    var y = py + 202 + i * 26;
    AL.drawIcon(ctx, stats.icon, px + 26, y - 5, 19, AL.cardTypeColor(stats.type));
    ctx.fillStyle = '#F5EFE0';
    ctx.font = '700 17px Arial, sans-serif';
    ctx.fillText(stats.displayName, px + 44, y);
    ctx.fillStyle = '#FFD98A';
    ctx.font = '900 17px Arial, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('×' + grouped[key] + '  ·  ' + stats.cost + '⚡'.replace('⚡', 'E'), px + pw - 18, y);
    ctx.textAlign = 'left';
  });
  if (names.length > 12) {
    ctx.fillStyle = 'rgba(245,239,224,0.6)';
    ctx.font = '700 15px Arial, sans-serif';
    ctx.fillText('…and ' + (names.length - 12) + ' more kinds', px + 24, py + 202 + 12 * 26);
  }
  AL.drawContentStrip(ctx);
}
window.AL = window.AL || {};
AL.drawReward = rewardScreen;
// Rest site: heal or upgrade — one choice, then back to the road.
AL.drawRest = function (ctx, game) {
  var run = game.run;
  AL.drawBackground(ctx, run.act);
  ctx.fillStyle = 'rgba(10,15,21,0.5)';
  ctx.fillRect(0, 56, 1280, 664);
  AL.drawHud(ctx, run, {});
  // Campfire of receipts
  AL.drawIcon(ctx, 'flame', 640, 300, 190, '#FF7A33');
  AL.drawIcon(ctx, 'flame', 640, 316, 120, '#FFB347');
  AL.drawIcon(ctx, 'flame', 640, 330, 64, '#FFE3B0');
  ctx.fillStyle = '#3A2A1A';
  ctx.save();
  ctx.translate(640, 396); ctx.rotate(0.4); ctx.fillRect(-90, -9, 180, 18); ctx.restore();
  ctx.save();
  ctx.translate(640, 396); ctx.rotate(-0.4); ctx.fillRect(-90, -9, 180, 18); ctx.restore();
  ctx.fillStyle = '#FFD98A';
  ctx.font = '900 50px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('REST SITE', 640, 150);
  ctx.fillStyle = '#F5EFE0';
  ctx.font = '700 22px Arial, sans-serif';
  ctx.fillText('The drowned road cannot reach this fire. Choose one:', 640, 188);
  var healAmt = Math.round(run.maxHp * 0.3);
  AL.drawButton(ctx, 330, 470, 280, 84, 'REST — HEAL ' + healAmt + ' HP', { action: 'restHeal', primary: true, fontSize: 23 });
  AL.drawButton(ctx, 670, 470, 280, 84, 'UPGRADE A CARD', { action: 'restUpgrade', fontSize: 23 });
  ctx.fillStyle = 'rgba(245,239,224,0.75)';
  ctx.font = '700 18px Arial, sans-serif';
  ctx.fillText('HP ' + run.hp + '/' + run.maxHp + ' · deck ' + run.deck.length + ' cards', 640, 596);
  AL.drawContentStrip(ctx);
};
// Upgrade picker: click a card in the deck list.
AL.drawUpgradePicker = function (ctx, game) {
  var run = game.run;
  AL.drawBackground(ctx, run.act);
  ctx.fillStyle = 'rgba(10,15,21,0.62)';
  ctx.fillRect(0, 56, 1280, 664);
  AL.drawHud(ctx, run, {});
  ctx.fillStyle = '#FFD98A';
  ctx.font = '900 44px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('UPGRADE WHICH CARD?', 640, 122);
  var shown = run.deck.slice(0, 18);
  shown.forEach(function (entry, i) {
    var col = i % 6, row = Math.floor(i / 6);
    var cx = 170 + col * 188, cy = 262 + row * 196;
    var hover = Math.abs(AL.ui.mouse.x - cx) < 82 && Math.abs(AL.ui.mouse.y - cy) < 92;
    AL.drawCardFace(ctx, entry, cx, cy, 150, 186, { hover: hover && !entry.up, dim: entry.up });
    if (!entry.up) AL.ui.buttons.push({ x: cx - 75, y: cy - 93, w: 150, h: 186, action: 'upgradeCard', index: i });
  });
  AL.drawContentStrip(ctx);
};
// Toll shop: buy cards / relic / potion, or pay to remove a card.
AL.drawShop = function (ctx, game) {
  var run = game.run;
  var shop = game.shop;
  AL.drawBackground(ctx, run.act);
  ctx.fillStyle = 'rgba(10,15,21,0.55)';
  ctx.fillRect(0, 56, 1280, 664);
  AL.drawHud(ctx, run, {});
  ctx.fillStyle = '#FFD98A';
  ctx.font = '900 50px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('TOLL SHOP', 640, 126);
  ctx.fillStyle = '#F5EFE0';
  ctx.font = '700 21px Arial, sans-serif';
  ctx.fillText('"Everything here was paid for once already."  ·  You have ' + run.gold + ' gold', 640, 160);
  shop.cards.forEach(function (item, i) {
    var cx = 230 + i * 240;
    if (item.sold) {
      ctx.fillStyle = 'rgba(245,239,224,0.35)';
      ctx.font = '900 30px Arial, sans-serif';
      ctx.fillText('SOLD', cx, 380);
      return;
    }
    var hover = Math.abs(AL.ui.mouse.x - cx) < 100 && Math.abs(AL.ui.mouse.y - 360) < 150;
    AL.drawCardFace(ctx, item.entry, cx, hover ? 350 : 360, 196, 274, { hover: hover });
    var afford = run.gold >= item.price;
    AL.drawButton(ctx, cx - 80, 516, 160, 48, item.price + ' GOLD', {
      action: 'shopCard', data: i, primary: afford, fontSize: 20
    });
  });
  // Right column: relic, potion, removal, leave
  var rx = 960;
  ctx.fillStyle = 'rgba(13,20,28,0.92)';
  AL.roundRect(ctx, rx, 190, 292, 420, 16); ctx.fill();
  ctx.strokeStyle = 'rgba(255,179,71,0.55)'; ctx.lineWidth = 2.5;
  AL.roundRect(ctx, rx, 190, 292, 420, 16); ctx.stroke();
  var ry = 226;
  if (shop.relic && !shop.relic.sold) {
    var relic = AL.relicById[shop.relic.id];
    AL.drawIcon(ctx, relic.icon, rx + 40, ry + 16, 40, '#FFB347');
    ctx.fillStyle = '#F5EFE0';
    ctx.font = '900 20px Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(relic.name, rx + 72, ry + 8, 210);
    ctx.font = '700 15px Arial, sans-serif';
    ctx.fillStyle = 'rgba(245,239,224,0.8)';
    AL.wrapText(ctx, relic.text, rx + 72, ry + 30, 205, 19, 2);
    AL.drawButton(ctx, rx + 72, ry + 58, 150, 42, shop.relic.price + ' GOLD', { action: 'shopRelic', primary: run.gold >= shop.relic.price, fontSize: 18 });
    ry += 128;
  }
  if (shop.potion && !shop.potion.sold) {
    var potion = AL.potionById[shop.potion.id];
    AL.drawIcon(ctx, 'flask', rx + 40, ry + 16, 40, '#8FE3C0');
    ctx.fillStyle = '#F5EFE0';
    ctx.font = '900 20px Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(potion.name, rx + 72, ry + 8, 210);
    ctx.font = '700 15px Arial, sans-serif';
    ctx.fillStyle = 'rgba(245,239,224,0.8)';
    AL.wrapText(ctx, potion.text, rx + 72, ry + 30, 205, 19, 2);
    AL.drawButton(ctx, rx + 72, ry + 58, 150, 42, shop.potion.price + ' GOLD', { action: 'shopPotion', primary: run.gold >= shop.potion.price, fontSize: 18 });
    ry += 128;
  }
  if (!shop.removed) {
    ctx.fillStyle = '#F5EFE0';
    ctx.font = '900 20px Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Remove a card', rx + 24, ry + 8);
    ctx.font = '700 15px Arial, sans-serif';
    ctx.fillStyle = 'rgba(245,239,224,0.8)';
    ctx.fillText('Thin the deck. Sharpen the plan.', rx + 24, ry + 32);
    AL.drawButton(ctx, rx + 24, ry + 48, 170, 42, shop.removePrice + ' GOLD', { action: 'shopRemove', primary: run.gold >= shop.removePrice, fontSize: 18 });
  }
  AL.drawButton(ctx, 510, 612, 260, 56, 'LEAVE SHOP →', { action: 'shopLeave', primary: true, fontSize: 23 });
  AL.drawContentStrip(ctx);
};
// Card removal picker (from shop).
AL.drawRemovePicker = function (ctx, game) {
  var run = game.run;
  AL.drawBackground(ctx, run.act);
  ctx.fillStyle = 'rgba(10,15,21,0.62)';
  ctx.fillRect(0, 56, 1280, 664);
  AL.drawHud(ctx, run, {});
  ctx.fillStyle = '#FFD98A';
  ctx.font = '900 44px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('REMOVE WHICH CARD?', 640, 122);
  run.deck.slice(0, 18).forEach(function (entry, i) {
    var col = i % 6, row = Math.floor(i / 6);
    var cx = 170 + col * 188, cy = 262 + row * 196;
    var hover = Math.abs(AL.ui.mouse.x - cx) < 82 && Math.abs(AL.ui.mouse.y - cy) < 92;
    AL.drawCardFace(ctx, entry, cx, cy, 150, 186, { hover: hover });
    AL.ui.buttons.push({ x: cx - 75, y: cy - 93, w: 150, h: 186, action: 'removeCard', index: i });
  });
  AL.drawContentStrip(ctx);
};
// Roadside event with choices.
AL.drawEvent = function (ctx, game) {
  var run = game.run;
  var ev = game.event;
  AL.drawBackground(ctx, run.act);
  ctx.fillStyle = 'rgba(10,15,21,0.55)';
  ctx.fillRect(0, 56, 1280, 664);
  AL.drawHud(ctx, run, {});
  ctx.fillStyle = 'rgba(13,20,28,0.94)';
  AL.roundRect(ctx, 290, 120, 700, 470, 20); ctx.fill();
  ctx.strokeStyle = 'rgba(255,179,71,0.6)'; ctx.lineWidth = 2.5;
  AL.roundRect(ctx, 290, 120, 700, 470, 20); ctx.stroke();
  AL.drawIcon(ctx, 'bell', 640, 182, 54, '#FFB347');
  ctx.fillStyle = '#FFD98A';
  ctx.font = '900 42px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(ev.title, 640, 248);
  ctx.fillStyle = '#F5EFE0';
  ctx.font = 'italic 700 21px Arial, sans-serif';
  AL.wrapText(ctx, ev.body, 640, 292, 610, 29, 3);
  if (game.eventResult) {
    ctx.font = '900 25px Arial, sans-serif';
    ctx.fillStyle = '#8FE3C0';
    AL.wrapText(ctx, game.eventResult, 640, 410, 610, 32, 2);
    AL.drawButton(ctx, 500, 486, 280, 60, 'BACK TO THE ROAD →', { action: 'eventLeave', primary: true, fontSize: 21 });
  } else {
    ev.choices.forEach(function (choice, i) {
      var y = 386 + i * 66;
      var hover = AL.ui.mouse.x >= 360 && AL.ui.mouse.x <= 920 && AL.ui.mouse.y >= y && AL.ui.mouse.y <= y + 56;
      ctx.fillStyle = hover ? 'rgba(60,80,100,0.95)' : 'rgba(32,46,62,0.95)';
      AL.roundRect(ctx, 360, y, 560, 56, 12); ctx.fill();
      ctx.strokeStyle = 'rgba(245,239,224,0.4)'; ctx.lineWidth = 2;
      AL.roundRect(ctx, 360, y, 560, 56, 12); ctx.stroke();
      ctx.fillStyle = '#F5EFE0';
      ctx.font = '900 21px Arial, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(choice.label, 386, y + 26);
      ctx.font = '700 16px Arial, sans-serif';
      ctx.fillStyle = 'rgba(245,239,224,0.75)';
      ctx.fillText(choice.detail, 386, y + 47);
      AL.ui.buttons.push({ x: 360, y: y, w: 560, h: 56, action: 'eventChoice', index: i });
    });
  }
  AL.drawContentStrip(ctx);
};
