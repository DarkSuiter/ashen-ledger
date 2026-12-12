// combat.js (render) — drowned toll-road arena, enemy silhouettes, intents, Kindle meter.
function drawDrownedRoad(ctx, act) {
  var sky = ctx.createLinearGradient(0, 0, 0, 720);
  sky.addColorStop(0, act === 3 ? '#2A1E2E' : '#1B2A3A');
  sky.addColorStop(0.45, '#16202B');
  sky.addColorStop(1, '#10161F');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 720);
  // Ember sun low over the flood
  var sun = ctx.createRadialGradient(980, 150, 10, 980, 150, 190);
  sun.addColorStop(0, 'rgba(255,179,71,0.9)');
  sun.addColorStop(0.25, 'rgba(255,140,60,0.45)');
  sun.addColorStop(1, 'rgba(255,140,60,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(740, 0, 540, 380);
  ctx.fillStyle = '#FFC06B';
  ctx.beginPath(); ctx.arc(980, 150, 44, 0, Math.PI * 2); ctx.fill();
  // Far drowned towers
  ctx.fillStyle = 'rgba(38,56,74,0.9)';
  var towers = [[40, 90, 70, 300], [140, 150, 46, 240], [1080, 110, 60, 280], [1170, 170, 80, 220], [820, 190, 40, 200]];
  towers.forEach(function (t) {
    ctx.fillRect(t[0], t[1], t[2], t[3]);
    ctx.fillStyle = 'rgba(255,179,71,0.5)';
    for (var wy = t[1] + 18; wy < t[1] + t[3] - 14; wy += 30) {
      if ((wy * 7 + t[0]) % 3 !== 0) ctx.fillRect(t[0] + 10, wy, 9, 12);
      if ((wy * 5 + t[0]) % 4 !== 0) ctx.fillRect(t[0] + t[2] - 20, wy + 8, 9, 12);
    }
    ctx.fillStyle = 'rgba(38,56,74,0.9)';
  });
  // Toll gantry across the road
  ctx.fillStyle = '#0E1620';
  ctx.fillRect(120, 120, 16, 300);
  ctx.fillRect(1144, 120, 16, 300);
  ctx.fillRect(100, 104, 1080, 26);
  for (var gx = 180; gx < 1120; gx += 120) {
    ctx.fillStyle = (gx / 120) % 2 ? '#3F7A4E' : '#8C3A2E';
    ctx.beginPath(); ctx.arc(gx, 117, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0E1620';
    ctx.fillRect(gx - 3, 130, 6, 26);
  }
  // Road surface in perspective with lane markings
  var road = ctx.createLinearGradient(0, 400, 0, 720);
  road.addColorStop(0, '#22303F');
  road.addColorStop(1, '#141E29');
  ctx.fillStyle = road;
  ctx.beginPath();
  ctx.moveTo(240, 400); ctx.lineTo(1040, 400); ctx.lineTo(1280, 720); ctx.lineTo(0, 720);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,217,138,0.5)';
  ctx.lineWidth = 5;
  ctx.setLineDash([34, 30]);
  [-260, 0, 260].forEach(function (off) {
    ctx.beginPath();
    ctx.moveTo(640 + off * 0.35, 404);
    ctx.lineTo(640 + off * 1.7, 720);
    ctx.stroke();
  });
  ctx.setLineDash([]);
  // Floodwater puddles reflecting the ember sun
  ctx.fillStyle = 'rgba(70,110,140,0.35)';
  [[300, 470, 190, 26], [900, 500, 240, 30], [560, 440, 150, 20], [180, 560, 200, 30], [1080, 590, 210, 32]]
    .forEach(function (p) {
      ctx.beginPath(); ctx.ellipse(p[0], p[1], p[2] / 2, p[3] / 2, 0, 0, Math.PI * 2); ctx.fill();
    });
  ctx.fillStyle = 'rgba(255,179,71,0.35)';
  ctx.beginPath(); ctx.ellipse(960, 505, 90, 9, 0, 0, Math.PI * 2); ctx.fill();
  // Toll booths midground
  [210, 1010].forEach(function (bx) {
    ctx.fillStyle = '#1A2836';
    ctx.fillRect(bx, 300, 92, 130);
    ctx.fillStyle = '#24344A';
    ctx.fillRect(bx - 8, 284, 108, 20);
    ctx.fillStyle = 'rgba(255,179,71,0.75)';
    ctx.fillRect(bx + 16, 322, 60, 44);
    ctx.fillStyle = '#8C3A2E';
    ctx.fillRect(bx + 92, 356, 74, 9);
    ctx.fillStyle = '#F5EFE0';
    ctx.fillRect(bx + 112, 356, 16, 9);
    ctx.fillRect(bx + 144, 356, 16, 9);
  });
  // Rain streaks (deterministic pattern, drifts with fx time)
  ctx.strokeStyle = 'rgba(180,205,225,0.16)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  var drift = (AL.fx.time * 260) % 90;
  for (var i = 0; i < 70; i++) {
    var rx = (i * 173) % 1280;
    var ry = ((i * 97) + drift) % 640;
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 5, ry + 17);
  }
  ctx.stroke();
}
window.AL = window.AL || {};
AL.drawBackground = drawDrownedRoad;
// Silhouette per enemy shape — distinct outlines, never discs.
AL.drawEnemySilhouette = function (ctx, enemy, cx, groundY) {
  var s = enemy.scale;
  var bob = Math.sin(AL.fx.time * 2 + cx * 0.01) * 3;
  var shakeX = enemy.shake > 0 ? Math.sin(AL.fx.time * 60) * 7 * enemy.shake : 0;
  ctx.save();
  ctx.translate(cx + shakeX, groundY + bob);
  ctx.scale(s, s);
  // Shadow + reflection
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.beginPath(); ctx.ellipse(0, 6, 72, 13, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = enemy.flash > 0.4 ? '#FFE3B0' : enemy.hue;
  ctx.strokeStyle = 'rgba(8,12,18,0.9)';
  ctx.lineWidth = 3;
  var shape = enemy.shape;
  ctx.beginPath();
  if (shape === 'humanoid' || shape === 'king') {
    // Cloaked figure with ledger / crown
    ctx.moveTo(-34, 0); ctx.lineTo(-26, -96); ctx.quadraticCurveTo(-30, -128, -14, -140);
    ctx.lineTo(14, -140); ctx.quadraticCurveTo(30, -128, 26, -96); ctx.lineTo(36, 0);
    ctx.lineTo(14, -8); ctx.lineTo(2, 0); ctx.lineTo(-12, -8); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -152, 19, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (shape === 'king') {
      ctx.fillStyle = '#FFB347';
      ctx.beginPath();
      ctx.moveTo(-22, -166); ctx.lineTo(-22, -192); ctx.lineTo(-10, -176); ctx.lineTo(0, -198);
      ctx.lineTo(10, -176); ctx.lineTo(22, -192); ctx.lineTo(22, -166); ctx.closePath();
      ctx.fill(); ctx.stroke();
    } else {
      ctx.fillStyle = '#0E1620';
      ctx.fillRect(-24, -172, 48, 9);
      ctx.fillRect(-14, -192, 28, 22);
    }
    // Arms holding a ledger
    ctx.strokeStyle = enemy.flash > 0.4 ? '#FFE3B0' : enemy.hue;
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-24, -118); ctx.lineTo(-48, -74); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(24, -118); ctx.lineTo(50, -82); ctx.stroke();
    ctx.fillStyle = '#E8DCC0';
    ctx.fillRect(34, -104, 34, 42);
    ctx.strokeStyle = '#7A4416'; ctx.lineWidth = 2.5;
    ctx.strokeRect(34, -104, 34, 42);
    ctx.beginPath();
    ctx.moveTo(40, -92); ctx.lineTo(62, -92); ctx.moveTo(40, -82); ctx.lineTo(62, -82); ctx.moveTo(40, -72); ctx.lineTo(56, -72);
    ctx.stroke();
  } else if (shape === 'knight') {
    ctx.moveTo(-30, 0); ctx.lineTo(-24, -78); ctx.lineTo(-34, -118); ctx.lineTo(-14, -132);
    ctx.lineTo(16, -132); ctx.lineTo(34, -116); ctx.lineTo(26, -76); ctx.lineTo(32, 0);
    ctx.lineTo(10, 0); ctx.lineTo(8, -52); ctx.lineTo(-8, -52); ctx.lineTo(-10, 0); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Helm with plume
    ctx.beginPath(); ctx.arc(0, -148, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#E4572E';
    ctx.beginPath();
    ctx.moveTo(-4, -166); ctx.quadraticCurveTo(26, -184, 34, -158); ctx.quadraticCurveTo(16, -160, 4, -156);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#0E1620';
    ctx.fillRect(-13, -152, 26, 5);
    // Shield + sword
    ctx.fillStyle = enemy.flash > 0.4 ? '#FFE3B0' : '#5A6B7A';
    ctx.beginPath();
    ctx.moveTo(-58, -116); ctx.lineTo(-26, -124); ctx.lineTo(-26, -70);
    ctx.quadraticCurveTo(-26, -44, -42, -34);
    ctx.quadraticCurveTo(-58, -44, -58, -70); ctx.closePath();
    ctx.fill(); ctx.stroke();
    AL.drawIcon(ctx, 'flame', -42, -84, 30, '#FFB347');
    ctx.strokeStyle = '#C8D4DE'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(38, -96); ctx.lineTo(74, -146); ctx.stroke();
    ctx.strokeStyle = '#7A4416'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(30, -88); ctx.lineTo(46, -104); ctx.stroke();
  } else if (shape === 'hound') {
    ctx.moveTo(-58, -52); ctx.quadraticCurveTo(-64, -86, -30, -92);
    ctx.lineTo(26, -96); ctx.quadraticCurveTo(58, -92, 62, -66);
    ctx.lineTo(84, -58); ctx.lineTo(86, -44); ctx.lineTo(60, -40);
    ctx.lineTo(52, 0); ctx.lineTo(38, 0); ctx.lineTo(34, -38);
    ctx.lineTo(-30, -36); ctx.lineTo(-36, 0); ctx.lineTo(-50, 0); ctx.lineTo(-52, -40);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Ears + tail
    ctx.beginPath();
    ctx.moveTo(44, -92); ctx.lineTo(52, -122); ctx.lineTo(64, -94); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-58, -84); ctx.quadraticCurveTo(-92, -104, -88, -70); ctx.quadraticCurveTo(-76, -72, -60, -66);
    ctx.closePath(); ctx.fill();
    // Tar drips + glowing eye
    ctx.fillStyle = '#14100C';
    [-30, 0, 30].forEach(function (dx) { ctx.fillRect(dx, -40, 6, 22); });
    ctx.fillStyle = '#FFB347';
    ctx.beginPath(); ctx.arc(66, -66, 4.5, 0, Math.PI * 2); ctx.fill();
  } else if (shape === 'wraith') {
    ctx.moveTo(-38, -6);
    ctx.quadraticCurveTo(-46, -90, -26, -128);
    ctx.quadraticCurveTo(-12, -156, 4, -158);
    ctx.quadraticCurveTo(30, -154, 36, -120);
    ctx.quadraticCurveTo(44, -70, 34, -6);
    ctx.lineTo(20, -26); ctx.lineTo(8, -4); ctx.lineTo(-4, -28); ctx.lineTo(-16, -6); ctx.lineTo(-28, -24);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Veil + hollow eyes
    ctx.fillStyle = 'rgba(245,239,224,0.22)';
    ctx.beginPath(); ctx.ellipse(2, -122, 24, 34, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0A1018';
    ctx.beginPath(); ctx.ellipse(-8, -128, 5, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(12, -128, 5, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = enemy.flash > 0.4 ? '#FFE3B0' : enemy.hue;
    ctx.lineWidth = 11; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-30, -96); ctx.quadraticCurveTo(-62, -76, -66, -44); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(32, -96); ctx.quadraticCurveTo(62, -80, 68, -50); ctx.stroke();
  } else if (shape === 'golem') {
    // Stacked coin slabs
    var slabs = [[-52, -52, 104, 52], [-44, -102, 88, 50], [-34, -142, 68, 42]];
    slabs.forEach(function (sl, i) {
      ctx.fillStyle = enemy.flash > 0.4 ? '#FFE3B0' : enemy.hue;
      AL.roundRect(ctx, sl[0], sl[1], sl[2], sl[3], 12);
      ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(10,14,20,0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, sl[1] + sl[3] / 2, sl[2] / 2 - 12, sl[3] / 2 - 8, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(8,12,18,0.9)';
      ctx.lineWidth = 3;
      if (i === 2) {
        ctx.fillStyle = '#FFB347';
        ctx.beginPath(); ctx.arc(-13, sl[1] + 20, 5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(13, sl[1] + 20, 5, 0, Math.PI * 2); ctx.fill();
      }
    });
    ctx.fillStyle = enemy.flash > 0.4 ? '#FFE3B0' : enemy.hue;
    AL.roundRect(ctx, -84, -118, 30, 76, 13); ctx.fill(); ctx.stroke();
    AL.roundRect(ctx, 54, -118, 30, 76, 13); ctx.fill(); ctx.stroke();
  } else if (shape === 'ghoul') {
    ctx.moveTo(-24, 0); ctx.quadraticCurveTo(-34, -70, -18, -112);
    ctx.quadraticCurveTo(-8, -138, 10, -136);
    ctx.quadraticCurveTo(30, -130, 28, -100);
    ctx.quadraticCurveTo(36, -50, 26, 0);
    ctx.lineTo(8, 0); ctx.lineTo(4, -44); ctx.lineTo(-8, -44); ctx.lineTo(-10, 0);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(4, -150, 17, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Signal-light eyes: red and green
    ctx.fillStyle = '#E4572E';
    ctx.beginPath(); ctx.arc(-3, -152, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#7BC47F';
    ctx.beginPath(); ctx.arc(11, -152, 4.5, 0, Math.PI * 2); ctx.fill();
    // Long claw arms
    ctx.strokeStyle = enemy.flash > 0.4 ? '#FFE3B0' : enemy.hue;
    ctx.lineWidth = 11; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-20, -108); ctx.quadraticCurveTo(-56, -70, -52, -22); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(24, -108); ctx.quadraticCurveTo(58, -74, 56, -30); ctx.stroke();
    ctx.strokeStyle = '#E8DCC0'; ctx.lineWidth = 3.5;
    [-58, -50, -42].forEach(function (dx) {
      ctx.beginPath(); ctx.moveTo(dx + 6, -24); ctx.lineTo(dx, -4); ctx.stroke();
    });
    [48, 56, 64].forEach(function (dx) {
      ctx.beginPath(); ctx.moveTo(dx - 6, -32); ctx.lineTo(dx, -12); ctx.stroke();
    });
  } else if (shape === 'serpent') {
    ctx.moveTo(-66, 0);
    ctx.quadraticCurveTo(-70, -44, -34, -50);
    ctx.quadraticCurveTo(6, -56, 2, -92);
    ctx.quadraticCurveTo(-2, -126, 26, -138);
    ctx.lineTo(64, -128); ctx.lineTo(66, -112); ctx.lineTo(34, -104);
    ctx.quadraticCurveTo(16, -98, 22, -70);
    ctx.quadraticCurveTo(28, -36, 62, -30);
    ctx.quadraticCurveTo(84, -24, 78, 0);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Belly bands + forked tongue + eye
    ctx.strokeStyle = 'rgba(10,14,20,0.5)'; ctx.lineWidth = 3;
    [-44, -14, 18, 48].forEach(function (dx) {
      ctx.beginPath(); ctx.moveTo(dx, -48 + Math.abs(dx) * 0.2); ctx.quadraticCurveTo(dx + 8, -24, dx, -2); ctx.stroke();
    });
    ctx.strokeStyle = '#E4572E'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(66, -118); ctx.lineTo(86, -114); ctx.moveTo(86, -114); ctx.lineTo(94, -122);
    ctx.moveTo(86, -114); ctx.lineTo(95, -106); ctx.stroke();
    ctx.fillStyle = '#FFB347';
    ctx.beginPath(); ctx.arc(38, -126, 5, 0, Math.PI * 2); ctx.fill();
  } else if (shape === 'moth') {
    // Wings
    ctx.beginPath();
    ctx.moveTo(-8, -96);
    ctx.quadraticCurveTo(-86, -158, -92, -96);
    ctx.quadraticCurveTo(-88, -52, -30, -58);
    ctx.quadraticCurveTo(-70, -34, -54, -6);
    ctx.quadraticCurveTo(-30, -16, -10, -40);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(8, -96);
    ctx.quadraticCurveTo(86, -158, 92, -96);
    ctx.quadraticCurveTo(88, -52, 30, -58);
    ctx.quadraticCurveTo(70, -34, 54, -6);
    ctx.quadraticCurveTo(30, -16, 10, -40);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Wing eyespots
    ctx.fillStyle = '#FFB347';
    ctx.beginPath(); ctx.arc(-56, -102, 11, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(56, -102, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#16202B';
    ctx.beginPath(); ctx.arc(-56, -102, 5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(56, -102, 5, 0, Math.PI * 2); ctx.fill();
    // Fuzzy body + antennae
    ctx.fillStyle = enemy.flash > 0.4 ? '#FFE3B0' : '#4A3826';
    ctx.beginPath(); ctx.ellipse(0, -72, 17, 52, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -130, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#4A3826'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-8, -142); ctx.quadraticCurveTo(-30, -170, -44, -168); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(8, -142); ctx.quadraticCurveTo(30, -170, 44, -168); ctx.stroke();
    ctx.fillStyle = '#FFE3B0';
    ctx.beginPath(); ctx.arc(-6, -132, 3.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(6, -132, 3.6, 0, Math.PI * 2); ctx.fill();
  } else if (shape === 'crab') {
    // Booth shell
    ctx.beginPath();
    ctx.moveTo(-72, -18);
    ctx.quadraticCurveTo(-78, -84, -34, -104);
    ctx.lineTo(34, -104);
    ctx.quadraticCurveTo(78, -84, 72, -18);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,179,71,0.8)';
    ctx.fillRect(-30, -92, 60, 34);
    ctx.strokeStyle = 'rgba(8,12,18,0.9)'; ctx.lineWidth = 3;
    ctx.strokeRect(-30, -92, 60, 34);
    // Barrier arm on shell
    ctx.fillStyle = '#E4572E';
    ctx.save();
    ctx.translate(30, -104); ctx.rotate(-0.5);
    ctx.fillRect(0, -5, 84, 10);
    ctx.fillStyle = '#F5EFE0';
    ctx.fillRect(22, -5, 18, 10); ctx.fillRect(58, -5, 18, 10);
    ctx.restore();
    // Claws + legs + eye stalks
    ctx.fillStyle = enemy.flash > 0.4 ? '#FFE3B0' : enemy.hue;
    ctx.beginPath(); ctx.arc(-88, -52, 26, 0.6, Math.PI * 1.75); ctx.lineTo(-70, -52); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(88, -52, 26, Math.PI * 1.25, Math.PI * 0.4); ctx.lineTo(70, -52); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = enemy.hue; ctx.lineWidth = 8; ctx.lineCap = 'round';
    [-52, -26, 26, 52].forEach(function (dx) {
      ctx.beginPath(); ctx.moveTo(dx, -16); ctx.lineTo(dx * 1.5, 2); ctx.stroke();
    });
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-14, -104); ctx.lineTo(-18, -128); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(14, -104); ctx.lineTo(18, -128); ctx.stroke();
    ctx.fillStyle = '#FFB347';
    ctx.beginPath(); ctx.arc(-18, -132, 6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(18, -132, 6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
};
// Intent badge above an enemy: big icon + number, pulsing when it will hurt.
AL.drawIntentBadge = function (ctx, enemy, combat, cx, topY) {
  var disp = AL.intentDisplay(enemy, combat);
  var danger = disp.kind === 'attack' || disp.kind === 'multi';
  var pulse = danger ? 1 + Math.sin(AL.fx.time * 5) * 0.05 : 1;
  ctx.save();
  ctx.translate(cx, topY);
  ctx.scale(pulse, pulse);
  ctx.fillStyle = danger ? 'rgba(140,40,24,0.95)' : 'rgba(24,38,54,0.95)';
  AL.roundRect(ctx, -62, -34, 124, 62, 14);
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = danger ? '#FF8A5C' : '#7FB3D5';
  AL.roundRect(ctx, -62, -34, 124, 62, 14);
  ctx.stroke();
  AL.drawIcon(ctx, disp.icon, -34, -3, 44, danger ? '#FFE3B0' : '#BFE0F2');
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 ' + (disp.number.length > 4 ? 25 : 36) + 'px Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(disp.number, -8, -2);
  ctx.textBaseline = 'alphabetic';
  ctx.restore();
  ctx.fillStyle = 'rgba(245,239,224,0.85)';
  ctx.font = 'italic 700 16px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(disp.label, cx, topY + 48);
};
// Enemy name, HP bar and status chips under the sprite.
AL.drawEnemyPlate = function (ctx, enemy, cx, groundY) {
  var w = 196;
  var plateY = groundY - 24; // raised so the hand fan never covers name/HP
  ctx.fillStyle = 'rgba(10,15,21,0.88)';
  AL.roundRect(ctx, cx - w / 2, plateY, w, 58, 10);
  ctx.fill();
  ctx.strokeStyle = 'rgba(245,239,224,0.3)';
  ctx.lineWidth = 1.5;
  AL.roundRect(ctx, cx - w / 2, plateY, w, 58, 10);
  ctx.stroke();
  ctx.fillStyle = '#F5EFE0';
  ctx.font = '900 17px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(enemy.name, cx, plateY + 22, w - 12);
  ctx.fillStyle = 'rgba(245,239,224,0.16)';
  AL.roundRect(ctx, cx - w / 2 + 10, plateY + 30, w - 20, 15, 7);
  ctx.fill();
  var frac = Math.max(0, enemy.hp) / enemy.maxHp;
  ctx.fillStyle = frac > 0.5 ? '#7BC47F' : (frac > 0.25 ? '#FFB347' : '#E4572E');
  AL.roundRect(ctx, cx - w / 2 + 10, plateY + 30, Math.max(5, (w - 20) * frac), 15, 7);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 14px Arial, sans-serif';
  ctx.fillText(Math.max(0, enemy.hp) + ' / ' + enemy.maxHp, cx, plateY + 42);
  var chips = AL.statusChips(enemy);
  var totalW = chips.length * 74;
  chips.forEach(function (chip, i) {
    var x = cx - totalW / 2 + i * 74;
    ctx.fillStyle = 'rgba(10,15,21,0.9)';
    AL.roundRect(ctx, x, plateY + 62, 70, 26, 8);
    ctx.fill();
    AL.drawIcon(ctx, chip.icon, x + 15, plateY + 75, 19, chip.color);
    ctx.fillStyle = chip.color;
    ctx.font = '900 14px Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(chip.text, x + 27, plateY + 80);
  });
};
// The tollkeeper: hooded figure with lantern and ledger, left side.
AL.drawPlayer = function (ctx, run, combat) {
  var cx = 252, groundY = 420;
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.beginPath(); ctx.ellipse(cx, groundY + 6, 66, 12, 0, 0, Math.PI * 2); ctx.fill();
  ctx.save();
  ctx.translate(cx, groundY);
  ctx.scale(1.18, 1.18);
  // Cloak
  ctx.fillStyle = '#31566B';
  ctx.strokeStyle = 'rgba(8,12,18,0.9)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-36, 0); ctx.lineTo(-28, -104);
  ctx.quadraticCurveTo(-32, -140, -12, -150);
  ctx.lineTo(16, -150);
  ctx.quadraticCurveTo(34, -138, 30, -102);
  ctx.lineTo(40, 0); ctx.lineTo(16, -10); ctx.lineTo(2, 0); ctx.lineTo(-14, -10);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  // Hood + face shadow + ember eyes
  ctx.beginPath(); ctx.arc(2, -162, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#0C141E';
  ctx.beginPath(); ctx.ellipse(6, -160, 14, 16, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#FFB347';
  ctx.beginPath(); ctx.arc(1, -162, 2.8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(12, -162, 2.8, 0, Math.PI * 2); ctx.fill();
  // Scarf in ember amber
  ctx.fillStyle = '#FFB347';
  ctx.beginPath();
  ctx.moveTo(-16, -140); ctx.lineTo(22, -140); ctx.lineTo(18, -124); ctx.lineTo(-12, -124);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-14, -126); ctx.quadraticCurveTo(-44, -110, -40, -82);
  ctx.quadraticCurveTo(-28, -92, -16, -104); ctx.closePath(); ctx.fill();
  // Arm + lantern (glow grows with Kindle)
  ctx.strokeStyle = '#31566B';
  ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(26, -122); ctx.lineTo(58, -92); ctx.stroke();
  var glow = 0.25 + combat.kindle * 0.15;
  var lg = ctx.createRadialGradient(66, -76, 4, 66, -76, 60 + combat.kindle * 12);
  lg.addColorStop(0, 'rgba(255,179,71,' + glow + ')');
  lg.addColorStop(1, 'rgba(255,179,71,0)');
  ctx.fillStyle = lg;
  ctx.fillRect(-10, -160, 170, 170);
  ctx.fillStyle = '#2A1A08';
  ctx.fillRect(54, -96, 24, 36);
  ctx.fillStyle = '#FFC06B';
  ctx.fillRect(58, -90, 16, 24);
  AL.drawIcon(ctx, 'flame', 66, -78, 20, '#E4572E');
  ctx.strokeStyle = '#7A4416'; ctx.lineWidth = 2.5;
  ctx.strokeRect(54, -96, 24, 36);
  // Ledger under other arm
  ctx.strokeStyle = '#31566B'; ctx.lineWidth = 13;
  ctx.beginPath(); ctx.moveTo(-26, -122); ctx.lineTo(-48, -84); ctx.stroke();
  ctx.fillStyle = '#E8DCC0';
  ctx.fillRect(-66, -104, 32, 42);
  ctx.strokeStyle = '#7A4416'; ctx.lineWidth = 2.5;
  ctx.strokeRect(-66, -104, 32, 42);
  AL.drawIcon(ctx, 'flame', -50, -83, 22, '#E4572E');
  ctx.restore();
  // Player plate, raised with the enemy plates, clear of the hand
  var plateY = groundY - 24;
  ctx.fillStyle = 'rgba(10,15,21,0.88)';
  AL.roundRect(ctx, cx - 98, plateY, 196, 58, 10);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,179,71,0.5)';
  ctx.lineWidth = 1.5;
  AL.roundRect(ctx, cx - 98, plateY, 196, 58, 10);
  ctx.stroke();
  ctx.fillStyle = '#F5EFE0';
  ctx.font = '900 17px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('THE TOLLKEEPER', cx, plateY + 22);
  ctx.fillStyle = 'rgba(245,239,224,0.16)';
  AL.roundRect(ctx, cx - 88, plateY + 30, 176, 15, 7); ctx.fill();
  ctx.fillStyle = run.hp / run.maxHp > 0.35 ? '#7BC47F' : '#E4572E';
  AL.roundRect(ctx, cx - 88, plateY + 30, Math.max(5, 176 * Math.max(0, run.hp) / run.maxHp), 15, 7); ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 14px Arial, sans-serif';
  ctx.fillText(run.hp + ' / ' + run.maxHp + (combat.player.block ? '   Block ' + combat.player.block : ''), cx, plateY + 42);
  var chips = AL.statusChips(combat.player).filter(function (c) { return c.icon !== 'shield'; });
  var totalW = chips.length * 74;
  chips.forEach(function (chip, i) {
    var x = cx - totalW / 2 + i * 74;
    ctx.fillStyle = 'rgba(10,15,21,0.9)';
    AL.roundRect(ctx, x, plateY + 62, 70, 26, 8); ctx.fill();
    AL.drawIcon(ctx, chip.icon, x + 15, plateY + 75, 19, chip.color);
    ctx.fillStyle = chip.color;
    ctx.font = '900 14px Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(chip.text, x + 27, plateY + 80);
  });
};
// BIG flaming Kindle meter with the hook callout — the cover's argument.
AL.drawKindleMeter = function (ctx, combat) {
  var meter = kindleMeter(combat);
  // Callout banner, top-left under the HUD, clear of intent badges.
  if (combat.kindle > 0) {
    ctx.font = '900 27px Arial, sans-serif';
    var tw = ctx.measureText(meter.callout).width + 64;
    var bx = 24, by = 68;
    var grad = ctx.createLinearGradient(bx, 0, bx + tw, 0);
    grad.addColorStop(0, 'rgba(140,40,24,0.94)');
    grad.addColorStop(0.5, 'rgba(201,106,27,0.96)');
    grad.addColorStop(1, 'rgba(140,40,24,0.94)');
    ctx.fillStyle = grad;
    AL.roundRect(ctx, bx, by, tw, 48, 12);
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#FFD98A';
    AL.roundRect(ctx, bx, by, tw, 48, 12);
    ctx.stroke();
    AL.drawIcon(ctx, 'flame', bx + 28, by + 24, 34, '#FFE3B0');
    ctx.fillStyle = '#FFF6E0';
    ctx.textAlign = 'left';
    ctx.fillText(meter.callout, bx + 52, by + 34);
  }
  // Five flame pips in a dark pill between the plates, clear of name/HP.
  var cx = 517, py = 322;
  ctx.fillStyle = 'rgba(10,15,21,0.88)';
  AL.roundRect(ctx, cx - 165, py, 330, 72, 36);
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = combat.kindle > 0 ? '#FFB347' : 'rgba(245,239,224,0.3)';
  AL.roundRect(ctx, cx - 165, py, 330, 72, 36);
  ctx.stroke();
  ctx.fillStyle = '#FFD98A';
  ctx.font = '900 19px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('KINDLE', cx - 122, py + 45);
  for (var i = 0; i < meter.max; i++) {
    var x = cx - 48 + i * 46;
    var lit = i < meter.value;
    var flicker = lit ? Math.sin(AL.fx.time * 9 + i * 1.7) * 3 : 0;
    ctx.fillStyle = lit ? 'rgba(255,122,51,0.22)' : 'rgba(245,239,224,0.06)';
    ctx.beginPath(); ctx.arc(x, py + 36, 24, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = lit ? '#FFB347' : 'rgba(245,239,224,0.28)';
    ctx.stroke();
    AL.drawIcon(ctx, 'flame', x, py + 34 + flicker * 0.3, lit ? 38 + flicker : 28,
      lit ? (i >= 4 ? '#FF5A2E' : '#FFB347') : 'rgba(245,239,224,0.28)');
  }
  if (meter.value >= 5) {
    ctx.fillStyle = '#FF5A2E';
    ctx.font = '900 20px Arial, sans-serif';
    ctx.fillText('OVERHEAT BURNS!', cx, py + 96);
  }
};
