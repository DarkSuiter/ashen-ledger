// map.js (render) — branching road map: lit travelled path, glowing choices, boss at the summit.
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
  ctx.fillStyle = 'rgba(13,20,28,0.82)';
  AL.roundRect(ctx, area.x - 26, area.y - 44, area.w + 52, area.h + 96, 18);
  ctx.fill();
  ctx.strokeStyle = map.act === run.act ? 'rgba(255,179,71,0.65)' : 'rgba(245,239,224,0.22)';
  ctx.lineWidth = 2.5;
  AL.roundRect(ctx, area.x - 26, area.y - 44, area.w + 52, area.h + 96, 18);
  ctx.stroke();
  ctx.fillStyle = map.act === run.act ? '#FFD98A' : 'rgba(245,239,224,0.75)';
  ctx.font = '900 21px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('ACT ' + map.act + ' · ' + AL.bosses[map.act - 1].name.toUpperCase(),
    area.x + area.w / 2, area.y - 56, area.w + 52);
  // Edges
  map.nodes.forEach(function (node) {
    node.next.forEach(function (nextId) {
      var target = null;
      map.nodes.forEach(function (n) { if (n.id === nextId) target = n; });
      if (!target) return;
      var travelled = run.visited[node.id] && run.visited[target.id];
      var open = interactive && run.nodeId === node.id && reachableIds.indexOf(target.id) >= 0;
      ctx.strokeStyle = travelled ? '#FFB347' : open ? 'rgba(255,217,138,0.9)' : 'rgba(245,239,224,0.22)';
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
  var nodeColors = { combat: '#E4572E', elite: '#B03A5B', rest: '#7BC47F', shop: '#FFB347', event: '#2E86AB', boss: '#FF5A2E' };
  map.nodes.forEach(function (node) {
    var isCurrent = run.nodeId === node.id && map.act === run.act;
    var isReachable = reachableIds.indexOf(node.id) >= 0;
    var visited = !!run.visited[node.id];
    var r = node.type === 'boss' ? 34 : 24;
    if (isReachable) {
      var pulse = 1 + Math.sin(AL.fx.time * 4) * 0.12;
      ctx.fillStyle = 'rgba(255,179,71,0.3)';
      ctx.beginPath(); ctx.arc(node.x, node.y, r * 1.55 * pulse, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = visited ? '#3A2E1E' : '#1D2E3E';
    ctx.beginPath(); ctx.arc(node.x, node.y, r, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = isCurrent || isReachable ? 4.5 : 2.5;
    ctx.strokeStyle = nodeColors[node.type];
    ctx.stroke();
    AL.drawIcon(ctx, AL.nodeGlyph(node.type), node.x, node.y, r * 1.25,
      visited ? 'rgba(255,179,71,0.85)' : nodeColors[node.type]);
    if (isCurrent) {
      AL.drawIcon(ctx, 'flame', node.x - r - 20, node.y - 8, 30, '#FFB347');
      ctx.fillStyle = '#FFD98A';
      ctx.font = '900 15px Arial, sans-serif';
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
    ['sword', 'Combat', '#E4572E'], ['skull', 'Elite = relic', '#B03A5B'],
    ['flame', 'Rest: heal / upgrade', '#7BC47F'], ['coin', 'Shop', '#FFB347'],
    ['bell', 'Event', '#2E86AB'], ['crown', 'Boss ends the act', '#FF5A2E']
  ];
  ctx.font = '700 17px Arial, sans-serif';
  var cx = x;
  items.forEach(function (item) {
    AL.drawIcon(ctx, item[0], cx + 12, y, 24, item[2]);
    ctx.fillStyle = '#F5EFE0';
    ctx.textAlign = 'left';
    ctx.fillText(item[1], cx + 30, y + 6);
    cx += 44 + ctx.measureText(item[1]).width + 22;
  });
};
