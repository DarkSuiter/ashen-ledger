// map.js (render) — branching menu: lit travelled path, glowing choices, boss critic at the top.
function mapNodePositions(map, area) {
  var rows = map.rows.length;
  map.rows.forEach(function (row, r) {
    row.forEach(function (node, i) {
      node.x = area.x + area.w * (row.length === 1 ? 0.5 : 0.14 + 0.72 * i / (row.length - 1));
      node.y = area.y + area.h - (r / (rows - 1)) * area.h;
    });
  });
}
window.AL = window.AL || {};
AL.drawMapPanel = function (ctx, run, map, area, interactive) {
  mapNodePositions(map, area);
  var reachable = interactive ? AL.reachableNodes(run) : [];
  var reachableIds = reachable.map(function (n) { return n.id; });
  // Panel
  ctx.fillStyle = 'rgba(255,249,236,0.94)';
  AL.roundRect(ctx, area.x - 26, area.y - 44, area.w + 52, area.h + 96, 18);
  ctx.fill();
  ctx.strokeStyle = map.act === run.act ? '#D94F30' : 'rgba(43,33,24,0.35)';
  ctx.lineWidth = 2.5;
  AL.roundRect(ctx, area.x - 26, area.y - 44, area.w + 52, area.h + 96, 18);
  ctx.stroke();
  ctx.fillStyle = map.act === run.act ? '#A8321F' : 'rgba(43,33,24,0.7)';
  ctx.font = '900 23px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(['STARTER','MAIN','DESSERT'][map.act - 1] + ' · ' + AL.bosses[map.act - 1].name.toUpperCase(),
    area.x + area.w / 2, area.y - 56, area.w + 52);
  // Edges
  map.nodes.forEach(function (node) {
    node.next.forEach(function (nextId) {
      var target = null;
      map.nodes.forEach(function (n) { if (n.id === nextId) target = n; });
      if (!target) return;
      var travelled = run.visited[node.id] && run.visited[target.id];
      var open = interactive && run.nodeId === node.id && reachableIds.indexOf(target.id) >= 0;
      ctx.strokeStyle = travelled ? '#D94F30' : open ? '#E9A13B' : 'rgba(43,33,24,0.28)';
      ctx.lineWidth = travelled || open ? 5 : 2.5;
      ctx.setLineDash(travelled || open ? [] : [7, 8]);
      ctx.beginPath();
      ctx.moveTo(node.x, node.y);
      ctx.quadraticCurveTo((node.x + target.x) / 2, (node.y + target.y) / 2 - 12, target.x, target.y);
      ctx.stroke();
      ctx.setLineDash([]);
    });
  });
  // Nodes
  var nodeColors = { combat: '#D94F30', elite: '#B03A5B', rest: '#3E7A4E', shop: '#B87A00', event: '#14665E', boss: '#B02A1E' };
  map.nodes.forEach(function (node) {
    var isCurrent = run.nodeId === node.id && map.act === run.act;
    var isReachable = reachableIds.indexOf(node.id) >= 0;
    var visited = !!run.visited[node.id];
    var r = node.type === 'boss' ? 34 : 24;
    if (isReachable) {
      var pulse = 1 + Math.sin(AL.fx.time * 4) * 0.12;
      ctx.fillStyle = 'rgba(233,161,59,0.4)';
      ctx.beginPath(); ctx.arc(node.x, node.y, r * 1.55 * pulse, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = visited ? '#FFE9C4' : '#FFF9EC';
    ctx.beginPath(); ctx.arc(node.x, node.y, r, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = isCurrent || isReachable ? 4.5 : 2.5;
    ctx.strokeStyle = nodeColors[node.type];
    ctx.stroke();
    AL.drawIcon(ctx, AL.nodeGlyph(node.type), node.x, node.y, r * 1.25,
      visited ? '#A8321F' : nodeColors[node.type]);
    if (isCurrent) {
      AL.drawIcon(ctx, 'flame', node.x - r - 20, node.y - 8, 30, '#D94F30');
      ctx.fillStyle = '#A8321F';
      ctx.font = '900 17px Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('YOU', node.x - r - 20, node.y + 22);
    }
    if (interactive && isReachable) {
      AL.ui.buttons.push({ x: node.x - r - 6, y: node.y - r - 6, w: (r + 6) * 2, h: (r + 6) * 2, action: 'node', data: node });
      AL.ui.relicTips.push({ x: node.x - r, y: node.y - r, w: r * 2, h: r * 2, text: AL.nodeLabel(node.type) + ' — click to travel' });
    }
  });
};
AL.drawMapLegend = function (ctx, x, y) {
  var items = [
    ['sword', 'Kitchen fight', '#D94F30'], ['skull', 'Elite = tool', '#B03A5B'],
    ['flame', 'Staff meal', '#3E7A4E'], ['coin', 'Pantry shop', '#B87A00'],
    ['bell', 'Event', '#14665E'], ['crown', 'Boss ends course', '#B02A1E']
  ];
  ctx.font = '800 20px Arial, sans-serif';
  var cx = x;
  items.forEach(function (item) {
    AL.drawIcon(ctx, item[0], cx + 13, y, 27, item[2]);
    ctx.fillStyle = '#2B2118';
    ctx.textAlign = 'left';
    ctx.fillText(item[1], cx + 32, y + 7);
    cx += 44 + ctx.measureText(item[1]).width + 22;
  });
};
