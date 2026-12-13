// combat.js (render) — bright night-market kitchen arena, foe silhouettes, intents, Heat strip.
function drawKitchen(ctx, act) {
  // Cream wall with teal tile band
  var wall = ctx.createLinearGradient(0, 0, 0, 720);
  wall.addColorStop(0, act === 3 ? '#FFE8C8' : '#FFF3DC');
  wall.addColorStop(0.55, '#FFE9C4');
  wall.addColorStop(1, '#F7D9A8');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = 'rgba(20,102,94,0.16)';
  for (var tx = 0; tx < 1280; tx += 64) ctx.fillRect(tx, 150, 60, 60);
  ctx.fillStyle = 'rgba(20,102,94,0.10)';
  for (var tx2 = 32; tx2 < 1280; tx2 += 64) ctx.fillRect(tx2, 214, 60, 60);
  // Tomato awning stripes across the top
  for (var ax = 0; ax < 1280; ax += 96) {
    ctx.fillStyle = (ax / 96) % 2 ? '#FFF9EC' : '#D94F30';
    ctx.beginPath();
    ctx.moveTo(ax, 56); ctx.lineTo(ax + 96, 56); ctx.lineTo(ax + 84, 96);
    ctx.quadraticCurveTo(ax + 48, 112, ax + 12, 96);
    ctx.closePath(); ctx.fill();
  }
  // Hanging pans and ladles
  [92, 438, 852, 1196].forEach(function (px, i) {
    ctx.strokeStyle = '#8A6D4B'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(px, 92); ctx.lineTo(px, 122); ctx.stroke();
    ctx.fillStyle = i % 2 ? '#14665E' : '#3E3A34';
    ctx.beginPath(); ctx.arc(px, 148, 27, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,249,236,0.35)';
    ctx.beginPath(); ctx.arc(px - 8, 138, 10, 0, Math.PI * 2); ctx.fill();
  });
  // Shelves with jars
  [70, 980].forEach(function (sx) {
    ctx.fillStyle = '#8A5A2E';
    ctx.fillRect(sx, 292, 230, 12);
    for (var j = 0; j < 5; j++) {
      ctx.fillStyle = ['#D94F30', '#E9A13B', '#1F7A72', '#B03A5B', '#7BC47F'][j];
      AL.roundRect(ctx, sx + 14 + j * 44, 248 - (j % 3) * 8, 32, 44 + (j % 3) * 8, 6); ctx.fill();
      ctx.fillStyle = '#5E4020';
      ctx.fillRect(sx + 18 + j * 44, 240 - (j % 3) * 8, 24, 9);
    }
  });
  // Counter in perspective
  var counter = ctx.createLinearGradient(0, 400, 0, 720);
  counter.addColorStop(0, '#C98A4B');
  counter.addColorStop(1, '#9A652E');
  ctx.fillStyle = counter;
  ctx.beginPath();
  ctx.moveTo(180, 402); ctx.lineTo(1100, 402); ctx.lineTo(1280, 720); ctx.lineTo(0, 720);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(94,64,32,0.45)';
  ctx.lineWidth = 4;
  [-320, -160, 0, 160, 320].forEach(function (off) {
    ctx.beginPath();
    ctx.moveTo(640 + off * 0.55, 406);
    ctx.lineTo(640 + off * 1.6, 720);
    ctx.stroke();
  });
  // Checkered cloth runner
  ctx.fillStyle = 'rgba(217,79,48,0.20)';
  ctx.beginPath();
  ctx.moveTo(430, 402); ctx.lineTo(850, 402); ctx.lineTo(980, 720); ctx.lineTo(300, 720);
  ctx.closePath(); ctx.fill();
  // Steam curls drifting up
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (var i = 0; i < 9; i++) {
    var sx2 = 180 + i * 115;
    var drift = Math.sin(AL.fx.time * 1.6 + i * 1.9) * 10;
    ctx.beginPath();
    ctx.moveTo(sx2, 392);
    ctx.quadraticCurveTo(sx2 + 16 + drift, 356, sx2 + drift, 322);
    ctx.quadraticCurveTo(sx2 - 14 + drift, 292, sx2 + 4 + drift, 262);
    ctx.stroke();
  }
}
window.AL = window.AL || {};
AL.drawBackground = drawKitchen;
// Silhouette per enemy shape — distinct outlines, never discs.
AL.drawEnemySilhouette = function (ctx, enemy, cx, groundY) {
  var s = enemy.scale;
  var bob = Math.sin(AL.fx.time * 2 + cx * 0.01) * 3;
  var shakeX = enemy.shake > 0 ? Math.sin(AL.fx.time * 60) * 7 * enemy.shake : 0;
  ctx.save();
  ctx.translate(cx + shakeX, groundY + bob);
  ctx.scale(s, s);
  // Shadow + reflection
  ctx.fillStyle = 'rgba(94,64,32,0.35)';
  ctx.beginPath(); ctx.ellipse(0, 6, 72, 13, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = enemy.flash > 0.4 ? '#FFE3B0' : enemy.hue;
  ctx.strokeStyle = 'rgba(43,33,24,0.85)';
  ctx.lineWidth = 3;
  var shape = enemy.shape;
  ctx.beginPath();
  if (shape === 'humanoid' || shape === 'king') {
    // Critic / inspector figure with clipboard, Final Critic in a golden toque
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
    // Arms holding a clipboard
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
  } else if (shape === 'pantry_rat') {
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
  } else if (shape === 'freezer_ghost') {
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
  } else if (shape === 'fridge_mob') {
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
      ctx.strokeStyle = 'rgba(43,33,24,0.85)';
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
  } else if (shape === 'critic') {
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
  } else if (shape === 'eel') {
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
  } else if (shape === 'fruit_fly') {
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
  } else if (shape === 'lobster') {
    // Booth shell
    ctx.beginPath();
    ctx.moveTo(-72, -18);
    ctx.quadraticCurveTo(-78, -84, -34, -104);
    ctx.lineTo(34, -104);
    ctx.quadraticCurveTo(78, -84, 72, -18);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,179,71,0.8)';
    ctx.fillRect(-30, -92, 60, 34);
    ctx.strokeStyle = 'rgba(43,33,24,0.85)'; ctx.lineWidth = 3;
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
// Intent pill above a foe: big number, named move, and the move after it.
AL.drawIntentBadge = function (ctx, enemy, combat, cx, topY) {
  var disp = AL.intentDisplay(enemy, combat);
  var danger = disp.kind === 'attack' || disp.kind === 'multi';
  var pulse = danger ? 1 + Math.sin(AL.fx.time * 5) * 0.03 : 1;
  ctx.save();
  ctx.translate(cx, topY);
  ctx.scale(pulse, pulse);
  ctx.fillStyle = danger ? '#B02A1E' : '#14665E';
  AL.roundRect(ctx, -100, -46, 200, 84, 16);
  ctx.fill();
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = '#FFF9EC';
  AL.roundRect(ctx, -100, -46, 200, 84, 16);
  ctx.stroke();
  AL.drawIcon(ctx, disp.icon, -72, -18, 40, '#FFE3B0');
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 ' + (disp.number.length > 4 ? 26 : 38) + 'px Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(disp.number, -46, -20);
  ctx.font = '900 18px Arial, sans-serif';
  ctx.fillStyle = '#FFF3DC';
  var labelSize = 18;
  while (ctx.measureText(disp.label).width > 184 && labelSize > 11) {
    labelSize -= 1;
    ctx.font = '900 ' + labelSize + 'px Arial, sans-serif';
  }
  ctx.textAlign = 'center';
  ctx.fillText(disp.label, 0, 10);
  ctx.font = '700 15px Arial, sans-serif';
  ctx.fillStyle = 'rgba(255,243,220,0.85)';
  var nextText = 'next: ' + disp.nextLabel;
  var nextSize = 15;
  while (ctx.measureText(nextText).width > 184 && nextSize > 10) {
    nextSize -= 1;
    ctx.font = '700 ' + nextSize + 'px Arial, sans-serif';
  }
  ctx.fillText(nextText, 0, 30);
  ctx.textBaseline = 'alphabetic';
  ctx.restore();
};
// Foe name, HP bar and big status chips under the sprite.
AL.drawEnemyPlate = function (ctx, enemy, cx, groundY) {
  var w = 200;
  var plateY = groundY - 58;
  ctx.fillStyle = 'rgba(43,33,24,0.92)';
  AL.roundRect(ctx, cx - w / 2, plateY, w, 94, 10);
  ctx.fill();
  ctx.strokeStyle = '#FFF9EC';
  ctx.lineWidth = 2;
  AL.roundRect(ctx, cx - w / 2, plateY, w, 94, 10);
  ctx.stroke();
  ctx.fillStyle = '#FFF9EC';
  ctx.font = '900 19px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(enemy.name, cx, plateY + 23, w - 10);
  ctx.fillStyle = 'rgba(255,249,236,0.22)';
  AL.roundRect(ctx, cx - w / 2 + 10, plateY + 30, w - 20, 17, 8);
  ctx.fill();
  var frac = Math.max(0, enemy.hp) / enemy.maxHp;
  ctx.fillStyle = frac > 0.5 ? '#5FA85C' : (frac > 0.25 ? '#E9A13B' : '#D94F30');
  AL.roundRect(ctx, cx - w / 2 + 10, plateY + 30, Math.max(6, (w - 20) * frac), 17, 8);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 16px Arial, sans-serif';
  ctx.fillText(Math.max(0, enemy.hp) + ' / ' + enemy.maxHp, cx, plateY + 44);
  var chips = AL.statusChips(enemy);
  var chipW = chips.length ? Math.min(88, Math.floor((w - 12) / chips.length) - 4) : 88;
  var totalW = chips.length * (chipW + 4);
  chips.forEach(function (chip, i) {
    var x = cx - totalW / 2 + i * (chipW + 4);
    ctx.fillStyle = 'rgba(255,249,236,0.14)';
    AL.roundRect(ctx, x, plateY + 54, chipW, 34, 9);
    ctx.fill();
    ctx.strokeStyle = chip.color; ctx.lineWidth = 2;
    AL.roundRect(ctx, x, plateY + 54, chipW, 34, 9);
    ctx.stroke();
    AL.drawIcon(ctx, chip.icon, x + 15, plateY + 71, 22, chip.color);
    ctx.fillStyle = chip.color;
    ctx.font = '900 ' + (chipW < 70 ? 15 : 18) + 'px Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(chip.text, x + 29, plateY + 78);
  });
};
// The head chef: toque, whites, tomato scarf, holding the simmering pot.
AL.drawPlayer = function (ctx, run, combat) {
  var cx = 252, groundY = 420;
  ctx.fillStyle = 'rgba(94,64,32,0.35)';
  ctx.beginPath(); ctx.ellipse(cx, groundY + 6, 66, 12, 0, 0, Math.PI * 2); ctx.fill();
  ctx.save();
  ctx.translate(cx, groundY);
  ctx.scale(1.18, 1.18);
  // Chef whites with teal apron
  ctx.fillStyle = '#FFF9EC';
  ctx.strokeStyle = 'rgba(43,33,24,0.85)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-36, 0); ctx.lineTo(-28, -104);
  ctx.quadraticCurveTo(-32, -140, -12, -150);
  ctx.lineTo(16, -150);
  ctx.quadraticCurveTo(34, -138, 30, -102);
  ctx.lineTo(40, 0); ctx.lineTo(16, -10); ctx.lineTo(2, 0); ctx.lineTo(-14, -10);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#14665E';
  ctx.beginPath();
  ctx.moveTo(-24, -92); ctx.lineTo(26, -92); ctx.lineTo(32, -4); ctx.lineTo(-28, -4);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#D94F30';
  ctx.fillRect(-24, -92, 50, 8);
  // Head + toque
  ctx.fillStyle = '#F2C49B';
  ctx.beginPath(); ctx.arc(2, -162, 21, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFF9EC';
  ctx.beginPath();
  ctx.moveTo(-20, -176);
  ctx.quadraticCurveTo(-30, -206, -10, -210);
  ctx.quadraticCurveTo(-4, -224, 8, -214);
  ctx.quadraticCurveTo(28, -212, 24, -176);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillRect(-20, -180, 44, 10);
  ctx.strokeRect(-20, -180, 44, 10);
  ctx.fillStyle = '#2B2118';
  ctx.beginPath(); ctx.arc(-4, -162, 2.8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(10, -162, 2.8, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2B2118'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(3, -152, 7, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  // Tomato scarf
  ctx.fillStyle = '#D94F30';
  ctx.beginPath();
  ctx.moveTo(-16, -140); ctx.lineTo(22, -140); ctx.lineTo(18, -124); ctx.lineTo(-12, -124);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-14, -126); ctx.quadraticCurveTo(-44, -110, -40, -82);
  ctx.quadraticCurveTo(-28, -92, -16, -104); ctx.closePath(); ctx.fill();
  // Arm holding the pot; steam and glow grow with Heat
  ctx.strokeStyle = '#FFF9EC';
  ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(26, -122); ctx.lineTo(56, -94); ctx.stroke();
  var glow = 0.18 + combat.heat * 0.14;
  var lg = ctx.createRadialGradient(72, -72, 4, 72, -72, 56 + combat.heat * 13);
  lg.addColorStop(0, 'rgba(233,161,59,' + glow + ')');
  lg.addColorStop(1, 'rgba(233,161,59,0)');
  ctx.fillStyle = lg;
  ctx.fillRect(-6, -160, 180, 180);
  ctx.fillStyle = '#3E3A34';
  AL.roundRect(ctx, 46, -92, 54, 40, 8); ctx.fill();
  ctx.fillStyle = combat.heat >= 5 ? '#D94F30' : '#E9A13B';
  ctx.beginPath(); ctx.ellipse(73, -92, 27, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 4;
  for (var si = 0; si < 3; si++) {
    var sx = 58 + si * 15;
    var sway = Math.sin(AL.fx.time * 3 + si * 2.1) * (3 + combat.heat);
    ctx.beginPath();
    ctx.moveTo(sx, -100);
    ctx.quadraticCurveTo(sx + 8 + sway, -118, sx + sway, -136 - combat.heat * 4);
    ctx.stroke();
  }
  // Ladle in the other hand
  ctx.strokeStyle = '#FFF9EC'; ctx.lineWidth = 13;
  ctx.beginPath(); ctx.moveTo(-26, -122); ctx.lineTo(-50, -88); ctx.stroke();
  ctx.strokeStyle = '#8A6D4B'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-50, -88); ctx.lineTo(-66, -126); ctx.stroke();
  ctx.fillStyle = '#C8CDD2';
  ctx.beginPath(); ctx.ellipse(-68, -132, 11, 8, -0.6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // Player plate, clear of the hand
  var plateY = groundY - 58;
  ctx.fillStyle = 'rgba(43,33,24,0.92)';
  AL.roundRect(ctx, cx - 100, plateY, 200, 94, 10);
  ctx.fill();
  ctx.strokeStyle = '#E9A13B';
  ctx.lineWidth = 2.5;
  AL.roundRect(ctx, cx - 100, plateY, 200, 94, 10);
  ctx.stroke();
  ctx.fillStyle = '#FFF9EC';
  ctx.font = '900 19px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('HEAD CHEF (YOU)', cx, plateY + 23);
  ctx.fillStyle = 'rgba(255,249,236,0.22)';
  AL.roundRect(ctx, cx - 90, plateY + 30, 180, 17, 8); ctx.fill();
  ctx.fillStyle = run.hp / run.maxHp > 0.35 ? '#5FA85C' : '#D94F30';
  AL.roundRect(ctx, cx - 90, plateY + 30, Math.max(6, 180 * Math.max(0, run.hp) / run.maxHp), 17, 8); ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 16px Arial, sans-serif';
  ctx.fillText(run.hp + ' / ' + run.maxHp + (combat.player.block ? '   Block ' + combat.player.block : ''), cx, plateY + 44);
  var chips = AL.statusChips(combat.player).filter(function (c) { return c.icon !== 'shield'; });
  var chipW = chips.length ? Math.min(88, Math.floor(188 / chips.length) - 4) : 88;
  var totalW = chips.length * (chipW + 4);
  chips.forEach(function (chip, i) {
    var x = cx - totalW / 2 + i * (chipW + 4);
    ctx.fillStyle = 'rgba(255,249,236,0.14)';
    AL.roundRect(ctx, x, plateY + 54, chipW, 34, 9); ctx.fill();
    ctx.strokeStyle = chip.color; ctx.lineWidth = 2;
    AL.roundRect(ctx, x, plateY + 54, chipW, 34, 9); ctx.stroke();
    AL.drawIcon(ctx, chip.icon, x + 15, plateY + 71, 22, chip.color);
    ctx.fillStyle = chip.color;
    ctx.font = '900 ' + (chipW < 70 ? 15 : 18) + 'px Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(chip.text, x + 29, plateY + 78);
  });
};
// Planning strip under the top bar: Heat pips + incoming vs block, one readable line.
AL.drawHeatMeter = function (ctx, combat) {
  var incoming = AL.incomingDamage(combat);
  var block = combat.player.block || 0;
  var take = Math.max(0, incoming - block);
  var text = 'Incoming ' + incoming + '  ·  your Block ' + block + '  ·  you would take ~' + take;
  ctx.font = '900 26px Arial, sans-serif';
  var tw = ctx.measureText(text).width;
  var pillW = tw + 344;
  var bx = 640 - pillW / 2, by = 66;
  ctx.fillStyle = take > 0 ? 'rgba(176,42,30,0.96)' : 'rgba(20,102,94,0.96)';
  AL.roundRect(ctx, bx, by, pillW, 54, 27);
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#FFF9EC';
  AL.roundRect(ctx, bx, by, pillW, 54, 27);
  ctx.stroke();
  ctx.fillStyle = '#FFE3B0';
  ctx.textAlign = 'left';
  ctx.fillText('HEAT ×' + combat.heat, bx + 24, by + 37);
  for (var i = 0; i < 5; i++) {
    var x = bx + 158 + i * 30;
    var lit = i < combat.heat;
    AL.drawIcon(ctx, 'flame', x, by + 27, lit ? 34 : 26,
      lit ? (i >= 4 ? '#FFD98A' : '#FFB347') : 'rgba(255,249,236,0.35)');
  }
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(text, bx + 316, by + 37);
  if (combat.heat >= 5) {
    ctx.fillStyle = '#B02A1E';
    ctx.font = '900 30px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('BOIL OVER! Heat 5 scalds you for 8', 640, by + 92);
  }
};
