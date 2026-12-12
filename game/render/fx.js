// fx.js — particles, damage numbers, card tweens, screen shake and the icon set.
function fxState() {
  return { particles: [], numbers: [], tweens: [], shake: 0, time: 0, frozen: false };
}
window.AL = window.AL || {};
AL.fx = fxState();
AL.spawnParticles = function (x, y, color, count, speed) {
  for (var i = 0; i < count; i++) {
    var a = Math.random() * Math.PI * 2;
    var v = (0.3 + Math.random() * 0.7) * (speed || 120);
    AL.fx.particles.push({
      x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60,
      life: 0.5 + Math.random() * 0.6, age: 0, color: color,
      size: 2 + Math.random() * 4
    });
  }
};
AL.spawnNumber = function (x, y, text, color, size) {
  AL.fx.numbers.push({ x: x, y: y, text: text, color: color, size: size || 40, age: 0, life: 1.1 });
};
AL.spawnCardTween = function (entry, fromX, fromY, toX, toY) {
  AL.fx.tweens.push({ entry: entry, x: fromX, y: fromY, tx: toX, ty: toY, age: 0, life: 0.45, trail: [] });
};
AL.updateFx = function (dt) {
  if (AL.fx.frozen) return;
  AL.fx.time += dt;
  AL.fx.shake = Math.max(0, AL.fx.shake - dt * 3);
  AL.fx.particles = AL.fx.particles.filter(function (p) {
    p.age += dt;
    p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 220 * dt;
    return p.age < p.life;
  });
  AL.fx.numbers = AL.fx.numbers.filter(function (n) {
    n.age += dt;
    n.y -= 46 * dt;
    return n.age < n.life;
  });
  AL.fx.tweens = AL.fx.tweens.filter(function (t) {
    t.age += dt;
    t.trail.push({ x: t.x, y: t.y });
    if (t.trail.length > 10) t.trail.shift();
    var k = Math.min(1, t.age / t.life);
    t.x += (t.tx - t.x) * 0.22;
    t.y += (t.ty - t.y) * 0.22;
    if (k >= 1) AL.spawnParticles(t.tx, t.ty, '#FFB347', 16, 160);
    return k < 1;
  });
};
AL.drawFx = function (ctx) {
  AL.fx.particles.forEach(function (p) {
    ctx.globalAlpha = Math.max(0, 1 - p.age / p.life);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  AL.fx.tweens.forEach(function (t, ti) {
    t.trail.forEach(function (pt, i) {
      ctx.globalAlpha = i / t.trail.length * 0.35;
      ctx.fillStyle = '#FFB347';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 4 + i, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    AL.drawCardFace(ctx, t.entry, t.x, t.y, 92, 128, { angle: -0.25 + ti * 0.05, glow: true });
  });
  AL.fx.numbers.forEach(function (n) {
    var pop = n.age < 0.15 ? 0.6 + (n.age / 0.15) * 0.55 : 1.15 - Math.min(0.15, (n.age - 0.15) * 0.2);
    ctx.save();
    ctx.translate(n.x, n.y);
    ctx.scale(pop, pop);
    ctx.globalAlpha = Math.max(0, 1 - Math.max(0, n.age - 0.6) / 0.5);
    ctx.font = '900 ' + n.size + 'px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = 7;
    ctx.strokeStyle = 'rgba(10,14,20,0.9)';
    ctx.strokeText(n.text, 0, 0);
    ctx.fillStyle = n.color;
    ctx.fillText(n.text, 0, 0);
    ctx.restore();
  });
  ctx.globalAlpha = 1;
};
// Small vector icons drawn with paths — no image assets anywhere.
AL.drawIcon = function (ctx, icon, x, y, size, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 24, size / 24);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  if (icon === 'sword') {
    ctx.moveTo(-7, 9); ctx.lineTo(6, -8); ctx.moveTo(2, -9); ctx.lineTo(8, -9); ctx.lineTo(8, -3);
    ctx.moveTo(-9, 4); ctx.lineTo(-3, 10);
    ctx.stroke();
  } else if (icon === 'swords') {
    ctx.moveTo(-8, 8); ctx.lineTo(7, -8); ctx.moveTo(8, 8); ctx.lineTo(-7, -8);
    ctx.stroke();
  } else if (icon === 'shield') {
    ctx.moveTo(0, -10); ctx.lineTo(8, -6); ctx.lineTo(8, 2);
    ctx.quadraticCurveTo(8, 8, 0, 11);
    ctx.quadraticCurveTo(-8, 8, -8, 2);
    ctx.lineTo(-8, -6); ctx.closePath();
    ctx.fill();
  } else if (icon === 'flame') {
    ctx.moveTo(0, -11);
    ctx.quadraticCurveTo(7, -3, 6, 3);
    ctx.quadraticCurveTo(5, 9, 0, 10);
    ctx.quadraticCurveTo(-6, 9, -6, 2);
    ctx.quadraticCurveTo(-6, -4, -2, -7);
    ctx.quadraticCurveTo(-2, -3, 1, -2);
    ctx.quadraticCurveTo(0, -7, 0, -11);
    ctx.fill();
  } else if (icon === 'coin') {
    ctx.arc(0, 0, 8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 4, 0, Math.PI * 2); ctx.fill();
  } else if (icon === 'bell') {
    ctx.moveTo(-7, 7); ctx.quadraticCurveTo(-7, -6, 0, -8);
    ctx.quadraticCurveTo(7, -6, 7, 7); ctx.lineTo(9, 9); ctx.lineTo(-9, 9); ctx.closePath();
    ctx.fill();
    ctx.beginPath(); ctx.arc(0, 11, 2.4, 0, Math.PI * 2); ctx.fill();
  } else if (icon === 'bolt') {
    ctx.moveTo(3, -11); ctx.lineTo(-6, 2); ctx.lineTo(0, 2); ctx.lineTo(-3, 11); ctx.lineTo(7, -2); ctx.lineTo(1, -2);
    ctx.closePath(); ctx.fill();
  } else if (icon === 'heart') {
    ctx.moveTo(0, 9);
    ctx.bezierCurveTo(-11, 0, -8, -9, -3, -9);
    ctx.bezierCurveTo(-1, -9, 0, -7, 0, -5);
    ctx.bezierCurveTo(0, -7, 1, -9, 3, -9);
    ctx.bezierCurveTo(8, -9, 11, 0, 0, 9);
    ctx.fill();
  } else if (icon === 'book') {
    ctx.rect(-7, -9, 14, 18);
    ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-3, -4); ctx.lineTo(3, -4); ctx.moveTo(-3, 0); ctx.lineTo(3, 0); ctx.moveTo(-3, 4); ctx.lineTo(1, 4);
    ctx.stroke();
  } else if (icon === 'crown') {
    ctx.moveTo(-9, 7); ctx.lineTo(-9, -4); ctx.lineTo(-4, 1); ctx.lineTo(0, -8); ctx.lineTo(4, 1); ctx.lineTo(9, -4); ctx.lineTo(9, 7);
    ctx.closePath(); ctx.fill();
  } else if (icon === 'skull') {
    ctx.arc(0, -2, 8, Math.PI * 0.95, Math.PI * 2.05);
    ctx.lineTo(5, 6); ctx.lineTo(-5, 6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#16202B';
    ctx.beginPath(); ctx.arc(-3.4, -1, 2.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(3.4, -1, 2.2, 0, Math.PI * 2); ctx.fill();
  } else if (icon === 'arrowup') {
    ctx.moveTo(0, 10); ctx.lineTo(0, -8); ctx.moveTo(-6, -2); ctx.lineTo(0, -9); ctx.lineTo(6, -2);
    ctx.stroke();
  } else if (icon === 'arrowdown') {
    ctx.moveTo(0, -10); ctx.lineTo(0, 8); ctx.moveTo(-6, 2); ctx.lineTo(0, 9); ctx.lineTo(6, 2);
    ctx.stroke();
  } else if (icon === 'wind') {
    ctx.moveTo(-9, -4); ctx.quadraticCurveTo(4, -7, 7, -3); ctx.quadraticCurveTo(9, 0, 5, 1);
    ctx.moveTo(-9, 4); ctx.quadraticCurveTo(2, 1, 6, 5); ctx.quadraticCurveTo(8, 8, 4, 9);
    ctx.stroke();
  } else if (icon === 'tar') {
    ctx.moveTo(0, -10);
    ctx.quadraticCurveTo(7, 0, 6, 5);
    ctx.quadraticCurveTo(4, 10, 0, 10);
    ctx.quadraticCurveTo(-5, 10, -6, 4);
    ctx.quadraticCurveTo(-6, -1, 0, -10);
    ctx.fill();
  } else if (icon === 'stamp') {
    ctx.rect(-8, 4, 16, 6); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-3, 4); ctx.lineTo(-3, -3); ctx.arc(0, -5, 4, Math.PI, 0); ctx.lineTo(3, 4);
    ctx.closePath(); ctx.fill();
  } else if (icon === 'flask') {
    ctx.moveTo(-3, -10); ctx.lineTo(3, -10); ctx.lineTo(3, -4); ctx.lineTo(8, 6);
    ctx.quadraticCurveTo(8, 10, 3, 10); ctx.lineTo(-3, 10);
    ctx.quadraticCurveTo(-8, 10, -8, 6); ctx.lineTo(-3, -4); ctx.closePath();
    ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-6, 4); ctx.lineTo(6, 4); ctx.lineTo(8, 6);
    ctx.quadraticCurveTo(8, 10, 3, 10); ctx.lineTo(-3, 10);
    ctx.quadraticCurveTo(-8, 10, -8, 6); ctx.closePath(); ctx.fill();
  } else if (icon === 'key') {
    ctx.arc(-4, -4, 5, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-1, -1); ctx.lineTo(9, 9); ctx.moveTo(5, 5); ctx.lineTo(9, 4); ctx.moveTo(8, 8); ctx.lineTo(11, 7);
    ctx.stroke();
  } else if (icon === 'boot') {
    ctx.moveTo(-4, -10); ctx.lineTo(3, -10); ctx.lineTo(3, 3); ctx.lineTo(9, 7); ctx.lineTo(9, 10); ctx.lineTo(-4, 10);
    ctx.closePath(); ctx.fill();
  } else if (icon === 'crack') {
    ctx.moveTo(2, -10); ctx.lineTo(-3, -2); ctx.lineTo(3, 1); ctx.lineTo(-2, 10);
    ctx.stroke();
  } else {
    ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
};
AL.roundRect = function (ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
};
AL.wrapText = function (ctx, text, x, y, maxWidth, lineHeight, maxLines) {
  var words = text.split(' ');
  var line = '';
  var lines = 0;
  for (var i = 0; i < words.length; i++) {
    var test = line ? line + ' ' + words[i] : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y + lines * lineHeight);
      lines++;
      if (maxLines && lines >= maxLines) return lines;
      line = words[i];
    } else line = test;
  }
  if (line) { ctx.fillText(line, x, y + lines * lineHeight); lines++; }
  return lines;
};
