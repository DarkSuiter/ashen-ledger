// combat.js (render) — big-top tent arena: striped canvas, spotlight beams, audience
// silhouettes, foe silhouettes with named intents, Juggle strip, showbill panel, plan line.
function drawBigTop(ctx, act) {
  // Cream tent wall with crimson canvas stripes radiating from the peak
  var wall = ctx.createLinearGradient(0, 0, 0, 720);
  wall.addColorStop(0, act === 3 ? '#FFE3C2' : '#FFF3DC');
  wall.addColorStop(0.55, '#FFE9C4');
  wall.addColorStop(1, '#F7D9A8');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 1280, 720);
  for (var sx = -160; sx < 1440; sx += 128) {
    ctx.fillStyle = ((sx / 128) % 2 === 0) ? 'rgba(217,79,48,0.20)' : 'rgba(255,249,236,0.10)';
    ctx.beginPath();
    ctx.moveTo(640, 40);
    ctx.lineTo(sx, 430);
    ctx.lineTo(sx + 128, 430);
    ctx.closePath(); ctx.fill();
  }
  // Scalloped valance under the top bar
  for (var ax = 0; ax < 1280; ax += 96) {
    ctx.fillStyle = (ax / 96) % 2 ? '#FFF9EC' : '#D94F30';
    ctx.beginPath();
    ctx.moveTo(ax, 56); ctx.lineTo(ax + 96, 56); ctx.lineTo(ax + 84, 96);
    ctx.quadraticCurveTo(ax + 48, 112, ax + 12, 96);
    ctx.closePath(); ctx.fill();
  }
  // String lights across the tent
  ctx.strokeStyle = 'rgba(94,64,32,0.55)';
  ctx.lineWidth = 2.5;
  [118, 158].forEach(function (baseY, row) {
    ctx.beginPath();
    for (var lx = 0; lx <= 1280; lx += 32) {
      var ly = baseY + Math.sin(lx / 1280 * Math.PI * 4 + row) * 12;
      if (lx === 0) ctx.moveTo(lx, ly); else ctx.lineTo(lx, ly);
    }
    ctx.stroke();
    for (var bx = 24; bx < 1280; bx += 64) {
      var by = baseY + Math.sin(bx / 1280 * Math.PI * 4 + row) * 12 + 8;
      ctx.fillStyle = ['#FFD98A', '#FF9A7A', '#8FE3C0', '#BFE0F2'][(bx / 64 + row) % 4 | 0];
      ctx.beginPath(); ctx.arc(bx, by, 6, 0, Math.PI * 2); ctx.fill();
    }
  });
  // Spotlight beams from the rigging
  [[300, '#D94F30'], [640, '#E9A13B'], [980, '#1F7A72']].forEach(function (beam) {
    var grad = ctx.createLinearGradient(beam[0], 90, beam[0], 440);
    grad.addColorStop(0, 'rgba(255,240,200,0.34)');
    grad.addColorStop(1, 'rgba(255,240,200,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(beam[0] - 16, 92);
    ctx.lineTo(beam[0] + 16, 92);
    ctx.lineTo(beam[0] + 150, 440);
    ctx.lineTo(beam[0] - 150, 440);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = beam[1];
    ctx.beginPath(); ctx.arc(beam[0], 92, 13, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(43,33,24,0.8)'; ctx.lineWidth = 2.5; ctx.stroke();
  });
  // Sawdust ring in perspective with painted ring circles
  var ring = ctx.createLinearGradient(0, 400, 0, 720);
  ring.addColorStop(0, '#E3B878');
  ring.addColorStop(1, '#C98A4B');
  ctx.fillStyle = ring;
  ctx.beginPath();
  ctx.moveTo(180, 402); ctx.lineTo(1100, 402); ctx.lineTo(1280, 720); ctx.lineTo(0, 720);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(176,42,30,0.55)';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.ellipse(640, 560, 430, 118, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(20,102,94,0.45)';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(640, 560, 300, 80, 0, 0, Math.PI * 2); ctx.stroke();
  // Audience silhouettes along the back of the ring
  for (var px = 36; px < 1280; px += 46) {
    var bob = Math.sin(AL.fx.time * 2.4 + px * 0.05) * 3;
    ctx.fillStyle = 'rgba(43,33,24,0.30)';
    ctx.beginPath(); ctx.arc(px, 392 + bob, 13, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(px, 416 + bob, 18, 13, 0, Math.PI, 0); ctx.fill();
  }
  // Confetti in the air
  for (var ci = 0; ci < 42; ci++) {
    var cx2 = (ci * 173) % 1280;
    var cy2 = 130 + ((ci * 97) % 260) + Math.sin(AL.fx.time * 1.8 + ci) * 6;
    ctx.fillStyle = ['#D94F30', '#E9A13B', '#1F7A72', '#B03A5B'][ci % 4];
    ctx.save();
    ctx.translate(cx2, cy2);
    ctx.rotate(ci * 0.7 + AL.fx.time * 0.6);
    ctx.fillRect(-5, -2, 10, 4);
    ctx.restore();
  }
}
window.AL = window.AL || {};
AL.drawBackground = drawBigTop;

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
  } else if (shape === 'monkey') {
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
  } else if (shape === 'ghost') {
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
  } else if (shape === 'booth') {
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
  } else if (shape === 'python') {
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
  } else if (shape === 'moths') {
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
  } else if (shape === 'turtle') {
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
    if (chipW >= 60) AL.drawIcon(ctx, chip.icon, x + 15, plateY + 71, 22, chip.color);
    ctx.fillStyle = chip.color;
    var cs = chipW < 70 ? 14 : 17;
    ctx.font = '900 ' + cs + 'px Arial, sans-serif';
    while (ctx.measureText(chip.text).width > chipW - (chipW >= 60 ? 32 : 8) && cs > 10) { cs -= 1; ctx.font = '900 ' + cs + 'px Arial, sans-serif'; }
    ctx.textAlign = 'left';
    if (chipW >= 60) { ctx.textAlign = 'left'; ctx.fillText(chip.text, x + 29, plateY + 78); } else { ctx.textAlign = 'center'; ctx.fillText(chip.text, x + chipW / 2, plateY + 78); }
  });
};
// The juggler: striped vest, top hat, balls in the air equal to the Juggle meter.
AL.drawPlayer = function (ctx, run, combat) {
  var cx = 330, groundY = 420;
  ctx.fillStyle = 'rgba(94,64,32,0.35)';
  ctx.beginPath(); ctx.ellipse(cx, groundY + 6, 66, 12, 0, 0, Math.PI * 2); ctx.fill();
  ctx.save();
  ctx.translate(cx, groundY);
  ctx.scale(1.18, 1.18);
  // Striped ringmaster coat
  ctx.fillStyle = '#B02A1E';
  ctx.strokeStyle = 'rgba(43,33,24,0.85)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-36, 0); ctx.lineTo(-28, -104);
  ctx.quadraticCurveTo(-32, -140, -12, -150);
  ctx.lineTo(16, -150);
  ctx.quadraticCurveTo(34, -138, 30, -102);
  ctx.lineTo(40, 0); ctx.lineTo(16, -10); ctx.lineTo(2, 0); ctx.lineTo(-14, -10);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFF9EC';
  ctx.beginPath();
  ctx.moveTo(-8, -148); ctx.lineTo(10, -148); ctx.lineTo(6, -60); ctx.lineTo(-4, -60);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#E9A13B';
  [-128, -108, -88].forEach(function (by) {
    ctx.beginPath(); ctx.arc(1, by, 4, 0, Math.PI * 2); ctx.fill();
  });
  ctx.fillStyle = '#14665E';
  ctx.fillRect(-30, -62, 62, 10);
  // Head + top hat
  ctx.fillStyle = '#F2C49B';
  ctx.beginPath(); ctx.arc(2, -162, 21, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#2B2118';
  ctx.fillRect(-26, -182, 56, 9);
  ctx.fillRect(-17, -218, 38, 38);
  ctx.fillStyle = '#D94F30';
  ctx.fillRect(-17, -190, 38, 9);
  ctx.fillStyle = '#2B2118';
  ctx.beginPath(); ctx.arc(-4, -162, 2.8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(10, -162, 2.8, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2B2118'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(3, -152, 7, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  // Arms up, juggling: one ball per Juggle point on an arc overhead
  ctx.strokeStyle = '#B02A1E';
  ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-26, -126); ctx.quadraticCurveTo(-58, -140, -62, -168); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(28, -126); ctx.quadraticCurveTo(58, -142, 64, -170); ctx.stroke();
  ctx.strokeStyle = 'rgba(43,33,24,0.35)';
  ctx.lineWidth = 2.5; ctx.setLineDash([6, 7]);
  ctx.beginPath(); ctx.ellipse(2, -196, 72, 44, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  ctx.setLineDash([]);
  var ballColors = ['#D94F30', '#E9A13B', '#1F7A72', '#B03A5B', '#7C4DBD'];
  for (var bi = 0; bi < Math.max(1, combat.juggle); bi++) {
    var t = combat.juggle <= 1 ? 0.5 : bi / (combat.juggle - 1);
    var ang = Math.PI * (1.08 + t * 0.84);
    var bx = 2 + Math.cos(ang) * 72;
    var by = -196 + Math.sin(ang) * 44;
    ctx.fillStyle = ballColors[bi % ballColors.length];
    ctx.beginPath(); ctx.arc(bx, by, 13, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(43,33,24,0.85)'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.beginPath(); ctx.arc(bx - 4, by - 4, 4, 0, Math.PI * 2); ctx.fill();
  }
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
  ctx.fillText('THE JUGGLER (YOU)', cx, plateY + 23);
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
    if (chipW >= 60) AL.drawIcon(ctx, chip.icon, x + 15, plateY + 71, 22, chip.color);
    ctx.fillStyle = chip.color;
    var cs = chipW < 70 ? 14 : 17;
    ctx.font = '900 ' + cs + 'px Arial, sans-serif';
    while (ctx.measureText(chip.text).width > chipW - (chipW >= 60 ? 32 : 8) && cs > 10) { cs -= 1; ctx.font = '900 ' + cs + 'px Arial, sans-serif'; }
    ctx.textAlign = 'left';
    if (chipW >= 60) { ctx.textAlign = 'left'; ctx.fillText(chip.text, x + 29, plateY + 78); } else { ctx.textAlign = 'center'; ctx.fillText(chip.text, x + chipW / 2, plateY + 78); }
  });
};
// Planning strip under the top bar: Juggle balls + incoming vs block, one readable line.
AL.drawJuggleStrip = function (ctx, combat) {
  var incoming = AL.incomingDamage(combat);
  var block = combat.player.block || 0;
  var take = Math.max(0, incoming - block);
  var text = 'Incoming ' + incoming + '  ·  your Block ' + block + '  ·  you would take ~' + take;
  ctx.font = '900 26px Arial, sans-serif';
  var tw = ctx.measureText(text).width;
  var pillW = tw + 470;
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
  ctx.fillText('JUGGLE ×' + combat.juggle + ' · DROP AT 5', bx + 24, by + 37);
  var ballColors = ['#FFD98A', '#FFB347', '#8FE3C0', '#FF9A7A', '#CDB8EE'];
  for (var i = 0; i < 5; i++) {
    var x = bx + 304 + i * 28;
    var lit = i < combat.juggle;
    ctx.fillStyle = lit ? ballColors[i] : 'rgba(255,249,236,0.30)';
    ctx.beginPath(); ctx.arc(x, by + 27, lit ? 12 : 9, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(43,33,24,0.7)'; ctx.lineWidth = 2; ctx.stroke();
  }
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(text, bx + 454, by + 37);
  if (combat.juggle >= 5) {
    ctx.fillStyle = '#B02A1E';
    ctx.font = '900 30px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('DROP! Juggle 5 hurts you for 8', 640, by + 92);
  }
};
// Left showbill panel: Spotlight forecast, Audience/Encore meter, combat log,
// deck composition and the road ahead — the density systems, all from live state.
AL.drawShowbillPanel = function (ctx, run, combat) {
  var x = 10, y = 128, w = 196, h = 322;
  ctx.fillStyle = 'rgba(43,33,24,0.94)';
  AL.roundRect(ctx, x, y, w, h, 14); ctx.fill();
  ctx.strokeStyle = '#E9A13B'; ctx.lineWidth = 2.5;
  AL.roundRect(ctx, x, y, w, h, 14); ctx.stroke();
  ctx.textAlign = 'left';
  ctx.fillStyle = '#FFD98A';
  ctx.font = '900 19px Arial, sans-serif';
  ctx.fillText('SHOWBILL', x + 14, y + 27);
  // Spotlight now + forecast
  var spot = AL.spotlightAt(combat, 0);
  ctx.fillStyle = spot.color;
  AL.roundRect(ctx, x + 12, y + 38, w - 24, 40, 9); ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 15px Arial, sans-serif';
  ctx.fillText('SPOTLIGHT: ' + spot.name, x + 20, y + 56);
  ctx.font = '800 14px Arial, sans-serif';
  ctx.fillText(spot.text + ' this turn', x + 20, y + 73);
  ctx.font = '800 12px Arial, sans-serif';
  for (var f = 1; f <= 3; f++) {
    var fs = AL.spotlightAt(combat, f);
    var fx = x + 12 + (f - 1) * 58;
    ctx.fillStyle = 'rgba(255,249,236,0.14)';
    AL.roundRect(ctx, fx, y + 84, 54, 26, 7); ctx.fill();
    ctx.fillStyle = fs.color;
    ctx.beginPath(); ctx.arc(fx + 12, y + 97, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFF9EC';
    ctx.fillText('+' + f + ' ' + fs.name.slice(0, 3), fx + 21, y + 102);
  }
  // Audience / Encore meter
  ctx.fillStyle = '#FFD98A';
  ctx.font = '900 16px Arial, sans-serif';
  ctx.fillText('AUDIENCE ' + combat.audience + '/' + AL.AUDIENCE_MAX, x + 14, y + 134);
  for (var s = 0; s < AL.AUDIENCE_MAX; s++) {
    ctx.fillStyle = s < combat.audience ? '#E9A13B' : 'rgba(255,249,236,0.18)';
    AL.roundRect(ctx, x + 12 + s * 17.4, y + 142, 14, 16, 4); ctx.fill();
  }
  ctx.fillStyle = '#FFF9EC';
  ctx.font = '800 13px Arial, sans-serif';
  ctx.font = '800 12px Arial, sans-serif';
  ctx.fillText('ENCORE in ' + (AL.AUDIENCE_MAX - combat.audience) + ' → +1E, draw 1', x + 14, y + 176);
  // Combat log
  ctx.fillStyle = '#FFD98A';
  ctx.font = '900 16px Arial, sans-serif';
  ctx.fillText('RING LOG', x + 14, y + 202);
  ctx.font = '700 13px Arial, sans-serif';
  ctx.fillStyle = 'rgba(255,249,236,0.92)';
  var lines = (combat.log || []).slice(-4);
  if (!lines.length) lines = ['The crowd holds its breath…'];
  lines.forEach(function (line, i) {
    ctx.fillText(line, x + 14, y + 222 + i * 17, w - 24);
  });
  // Deck composition + road ahead
  var comp = { Attack: 0, Skill: 0, Power: 0 };
  run.deck.forEach(function (entry) { comp[AL.cardById[entry.id].type]++; });
  ctx.fillStyle = '#FFD98A';
  ctx.font = '900 16px Arial, sans-serif';
  ctx.fillText('DECK ' + run.deck.length, x + 14, y + 300);
  ctx.font = '800 13px Arial, sans-serif';
  ctx.fillStyle = '#FF9A7A';
  ctx.fillText('ATK ' + comp.Attack, x + 92, y + 300);
  ctx.fillStyle = '#8FE3C0';
  ctx.fillText('SKL ' + comp.Skill, x + 140, y + 300);
  ctx.fillStyle = '#CDB8EE';
  ctx.fillText('POW ' + comp.Power, x + 14, y + 318);
  ctx.fillStyle = '#FFF9EC';
  var bossName = ['Tent Inspector', 'Rival Ringmaster', 'Grand Impresario'][run.act - 1];
  ctx.font = '800 12px Arial, sans-serif';
  ctx.fillText('ROAD: ' + bossName, x + 62, y + 318);
};
// Plan equation strip above the hand: lethal arithmetic or guard arithmetic.
AL.drawPlanStrip = function (ctx, run, combat) {
  var plan = AL.planLine(run, combat);
  ctx.font = '900 20px Arial, sans-serif';
  var tw = ctx.measureText(plan.text).width;
  var w = Math.min(760, tw + 44);
  var x = 640 - w / 2, y = 458;
  ctx.fillStyle = plan.lethal ? 'rgba(176,42,30,0.97)' : 'rgba(43,33,24,0.94)';
  AL.roundRect(ctx, x, y, w, 34, 17); ctx.fill();
  ctx.strokeStyle = plan.lethal ? '#FFD98A' : 'rgba(233,161,59,0.85)';
  ctx.lineWidth = 2.5;
  AL.roundRect(ctx, x, y, w, 34, 17); ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  var size = 20;
  while (ctx.measureText(plan.text).width > w - 30 && size > 13) {
    size -= 1;
    ctx.font = '900 ' + size + 'px Arial, sans-serif';
  }
  ctx.fillText(plan.text, 640, y + 24);
};
