// input.js — mouse and keyboard: hover, click cards/enemies/nodes, number keys, end turn.
function attachInput(canvas) {
  function toGameCoords(event) {
    var rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * 1280 / rect.width,
      y: (event.clientY - rect.top) * 720 / rect.height
    };
  }
  canvas.addEventListener('mousemove', function (event) {
    AL.ui.mouse = toGameCoords(event);
  });
  canvas.addEventListener('click', function (event) {
    var m = toGameCoords(event);
    AL.ui.mouse = m;
    // Topmost button wins: later registrations draw on top, cards carry z.
    var buttons = AL.ui.buttons.slice().sort(function (a, b) { return (a.z || 0) - (b.z || 0); });
    for (var i = buttons.length - 1; i >= 0; i--) {
      var b = buttons[i];
      if (m.x >= b.x && m.x <= b.x + b.w && m.y >= b.y && m.y <= b.y + b.h) {
        AL.handleAction(b);
        return;
      }
    }
  });
  window.addEventListener('keydown', function (event) {
    var game = AL.game;
    if (!game) return;
    if (game.screen === 'title' && (event.key === 'Enter' || event.key === ' ')) {
      AL.handleAction({ action: 'begin' });
      return;
    }
    if ((game.screen === 'victory' || game.screen === 'defeat') && event.key === 'Enter') {
      AL.handleAction({ action: 'playAgain' });
      return;
    }
    if (game.screen !== 'combat' || !game.combat) return;
    if (event.key >= '1' && event.key <= '9') {
      AL.playHandCard(parseInt(event.key, 10) - 1);
    } else if (event.key === 'e' || event.key === 'E' || event.key === ' ') {
      event.preventDefault();
      AL.handleAction({ action: 'endTurn' });
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      var dir = event.key === 'ArrowRight' ? 1 : -1;
      var n = game.combat.enemies.length;
      for (var step = 1; step <= n; step++) {
        var idx = ((game.targetIndex + dir * step) % n + n) % n;
        if (game.combat.enemies[idx].hp > 0) { game.targetIndex = idx; break; }
      }
    }
  });
}
window.AL = window.AL || {};
AL.attachInput = attachInput;
