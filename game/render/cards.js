// cards.js — card faces and the hand fan; Kindle-scaled numbers shown live on the card.
function cardTypeColor(type) {
  return { Attack: '#E4572E', Skill: '#2E86AB', Power: '#7C4DBD' }[type] || '#888888';
}
window.AL = window.AL || {};
AL.cardTypeColor = cardTypeColor;
// Draw one card centered at (cx, cy). opts: angle, hover, glow, combat (for scaled text), costOverride.
AL.drawCardFace = function (ctx, entry, cx, cy, w, h, opts) {
  opts = opts || {};
  var stats = AL.cardStats(entry);
  var color = cardTypeColor(stats.type);
  ctx.save();
  ctx.translate(cx, cy);
  if (opts.angle) ctx.rotate(opts.angle);
  if (opts.glow) {
    ctx.shadowColor = '#FFB347';
    ctx.shadowBlur = 26;
  }
  // Body
  var grad = ctx.createLinearGradient(0, -h / 2, 0, h / 2);
  grad.addColorStop(0, '#24344A');
  grad.addColorStop(1, '#16202B');
  ctx.fillStyle = grad;
  AL.roundRect(ctx, -w / 2, -h / 2, w, h, 12);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.lineWidth = opts.hover ? 5 : 3.5;
  ctx.strokeStyle = opts.hover ? '#FFD98A' : color;
  AL.roundRect(ctx, -w / 2, -h / 2, w, h, 12);
  ctx.stroke();
  // Header band in type color
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-w / 2 + 3, -h / 2 + 12);
  ctx.quadraticCurveTo(-w / 2 + 3, -h / 2 + 3, -w / 2 + 12, -h / 2 + 3);
  ctx.lineTo(w / 2 - 12, -h / 2 + 3);
  ctx.quadraticCurveTo(w / 2 - 3, -h / 2 + 3, w / 2 - 3, -h / 2 + 12);
  ctx.lineTo(w / 2 - 3, -h / 2 + h * 0.19);
  ctx.lineTo(-w / 2 + 3, -h / 2 + h * 0.19);
  ctx.closePath();
  ctx.fill();
  // Cost pip
  var cost = opts.costOverride !== undefined ? opts.costOverride : stats.cost;
  ctx.fillStyle = '#16202B';
  ctx.beginPath(); ctx.arc(-w / 2 + w * 0.145, -h / 2 + h * 0.095, w * 0.125, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#FFD98A';
  ctx.stroke();
  ctx.fillStyle = '#FFD98A';
  ctx.font = '900 ' + Math.round(w * 0.16) + 'px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(cost), -w / 2 + w * 0.145, -h / 2 + h * 0.10);
  // Name
  ctx.fillStyle = '#FFFFFF';
  var nameSize = w * 0.115;
  ctx.font = '900 ' + Math.round(nameSize) + 'px Arial, sans-serif';
  while (ctx.measureText(stats.displayName).width > w * 0.67 && nameSize > 9) {
    nameSize -= 1;
    ctx.font = '900 ' + Math.round(nameSize) + 'px Arial, sans-serif';
  }
  ctx.textAlign = 'left';
  ctx.fillText(stats.displayName, -w / 2 + w * 0.30, -h / 2 + h * 0.10);
  // Art window: big icon over a drowned-road backdrop
  var artY = -h / 2 + h * 0.215;
  var artH = h * 0.225;
  var artGrad = ctx.createLinearGradient(0, artY, 0, artY + artH);
  var tint = { Attack: ['#4A2C22', '#2E1D18', '#55352A'], Skill: ['#22404F', '#182E3A', '#2A4A5C'],
    Power: ['#36284F', '#241A38', '#40305C'] }[stats.type];
  artGrad.addColorStop(0, tint[0]);
  artGrad.addColorStop(0.7, tint[1]);
  artGrad.addColorStop(1, tint[2]);
  ctx.fillStyle = artGrad;
  AL.roundRect(ctx, -w / 2 + 8, artY, w - 16, artH, 8);
  ctx.fill();
  ctx.save();
  AL.roundRect(ctx, -w / 2 + 8, artY, w - 16, artH, 8);
  ctx.clip();
  ctx.fillStyle = 'rgba(255,179,71,0.85)';
  ctx.beginPath(); ctx.arc(w * 0.22, artY + artH * 0.32, w * 0.09, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(13,20,28,0.85)';
  ctx.beginPath();
  ctx.moveTo(-w / 2, artY + artH);
  ctx.lineTo(-w * 0.18, artY + artH * 0.55);
  ctx.lineTo(w * 0.05, artY + artH * 0.78);
  ctx.lineTo(w * 0.28, artY + artH * 0.5);
  ctx.lineTo(w / 2, artY + artH);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,179,71,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-w * 0.3, artY + artH * 0.88); ctx.lineTo(w * 0.3, artY + artH * 0.88);
  ctx.stroke();
  ctx.restore();
  AL.drawIcon(ctx, stats.icon, 0, artY + artH / 2, Math.min(w * 0.36, artH * 1.02), '#FFE3B0');
  // Type + rarity line
  ctx.fillStyle = { Attack: '#FF8A5C', Skill: '#7FB3D5', Power: '#B79CED' }[stats.type] || color;
  var typeLabel = (stats.type + ' · ' + stats.rarity).toUpperCase();
  var typeSize = w * 0.10;
  ctx.font = '900 ' + Math.round(typeSize) + 'px Arial, sans-serif';
  while (ctx.measureText(typeLabel).width > w - 18 && typeSize > 8) {
    typeSize -= 0.5;
    ctx.font = '900 ' + Math.round(typeSize) + 'px Arial, sans-serif';
  }
  ctx.textAlign = 'center';
  ctx.fillText(typeLabel, 0, artY + artH + h * 0.065);
  // Effect text, sized by length so long text fits whole above the scaled bar
  var textY = artY + artH + h * 0.135;
  var textSize = w * (stats.displayText.length <= 34 ? 0.112 :
    stats.displayText.length <= 46 ? 0.104 : 0.097);
  ctx.fillStyle = '#FFF8E8';
  ctx.font = '700 ' + Math.round(textSize) + 'px Arial, sans-serif';
  AL.wrapText(ctx, stats.displayText, 0, textY, w - 18, textSize * 1.22, 4);
  if (opts.combat && (stats.kindleDmg || stats.kindleBlock)) {
    var scaled = AL.kindleScaled(stats, opts.combat);
    var label = null;
    if (stats.kindleDmg && scaled.dmg !== stats.dmg) label = 'Deal ' + stats.dmg + ' → ' + scaled.dmg;
    if (stats.kindleBlock && scaled.block !== (stats.block || 0)) {
      label = 'Block ' + (stats.block || 0) + ' → ' + scaled.block;
    }
    if (label) {
      var barY = h / 2 - h * 0.155, barH = h * 0.125;
      ctx.fillStyle = '#FF7A33';
      AL.roundRect(ctx, -w / 2 + 7, barY, w - 14, barH, 7);
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = 'rgba(42,18,6,0.85)';
      AL.roundRect(ctx, -w / 2 + 7, barY, w - 14, barH, 7);
      ctx.stroke();
      ctx.fillStyle = '#1F0D02';
      var labelSize = w * 0.132;
      ctx.font = '900 ' + Math.round(labelSize) + 'px Arial, sans-serif';
      while (ctx.measureText(label).width > w - 24 && labelSize > 9) {
        labelSize -= 1;
        ctx.font = '900 ' + Math.round(labelSize) + 'px Arial, sans-serif';
      }
      ctx.fillText(label, 0, barY + barH / 2 + 1);
    }
  }
  if (opts.dim) {
    ctx.fillStyle = 'rgba(10,15,21,0.55)';
    AL.roundRect(ctx, -w / 2, -h / 2, w, h, 12);
    ctx.fill();
  }
  ctx.textBaseline = 'alphabetic';
  ctx.restore();
};
// The hand fan along the bottom; registers hitboxes, returns hovered index.
AL.drawHand = function (ctx, run, combat) {
  var n = combat.hand.length;
  if (!n) return -1;
  var hovered = -1;
  // Cards never overlap: width shrinks as the hand grows, 8px gap kept,
  // bottom edge rests at y=690, clear of the content strip at 694.
  var gap = 8;
  var cardW = Math.min(144, Math.floor((820 - (n - 1) * gap) / n));
  var cardH = Math.round(cardW * 200 / 144);
  var spread = cardW + gap;
  var startX = 640 - (n - 1) * spread / 2;
  var baseY = 690 - cardH / 2;
  var positions = [];
  for (var i = 0; i < n; i++) {
    var t = n === 1 ? 0 : (i / (n - 1)) * 2 - 1;
    positions.push({ x: startX + i * spread, y: baseY, angle: t * 0.045 });
  }
  for (var j = n - 1; j >= 0; j--) {
    var p = positions[j];
    var m = AL.ui.mouse;
    if (Math.abs(m.x - p.x) < cardW / 2 && m.y > p.y - cardH / 2 - 58 && m.y < 694) {
      hovered = j;
      break;
    }
  }
  positions.forEach(function (p, i) {
    var entry = combat.hand[i];
    var playable = AL.canPlay(combat, i);
    var isHover = i === hovered;
    AL.drawCardFace(ctx, entry, p.x, isHover ? p.y - 58 : p.y, cardW, cardH, {
      angle: isHover ? 0 : p.angle,
      hover: isHover,
      dim: !playable,
      combat: combat,
      costOverride: AL.cardCost(combat, entry)
    });
    AL.ui.buttons.push({
      x: p.x - cardW / 2, y: p.y - cardH / 2 - 24, w: cardW, h: cardH + 24,
      action: 'card', index: i, z: i
    });
  });
  // Keyboard hints on the left edge, drawn last so no neighbour covers them
  // and clear of the scaled bar's text.
  positions.forEach(function (p, i) {
    var cy = (i === hovered ? p.y - 58 : p.y) + cardH / 2 - 13;
    ctx.fillStyle = 'rgba(10,15,21,0.9)';
    ctx.beginPath(); ctx.arc(p.x - cardW / 2, cy, 10.5, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(255,217,138,0.7)';
    ctx.stroke();
    ctx.fillStyle = '#FFD98A';
    ctx.font = '900 14px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(String(i + 1), p.x - cardW / 2, cy + 5);
  });
  return hovered;
};
