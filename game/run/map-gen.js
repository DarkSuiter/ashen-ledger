// map-gen.js — branching tour route per act; every path is guaranteed to reach the boss.
function generateBranchingMap(act) {
  var widths = [2, 3, 3, 2, 3, 3, 2, 1];
  var rows = [];
  var id = 0;
  for (var r = 0; r < widths.length; r++) {
    var row = [];
    for (var i = 0; i < widths[r]; i++) {
      var type;
      if (r === widths.length - 1) type = 'boss';
      else if (r === 0) type = 'combat';
      else if (r === widths.length - 2) type = 'rest';
      else {
        var roll = AL.rng();
        if (roll < 0.42) type = 'combat';
        else if (roll < 0.58) type = 'elite';
        else if (roll < 0.72) type = 'event';
        else if (roll < 0.86) type = 'shop';
        else type = 'rest';
      }
      row.push({
        id: 'a' + act + 'n' + (id++),
        act: act, row: r, col: i, type: type,
        x: 0, y: 0, next: []
      });
    }
    rows.push(row);
  }
  // Connect each node to 1-2 nodes in the next row, then repair orphans so
  // every node is reachable and every path can reach the boss.
  for (var r2 = 0; r2 < rows.length - 1; r2++) {
    var cur = rows[r2], nxt = rows[r2 + 1];
    cur.forEach(function (node, ci) {
      var center = Math.round(ci * (nxt.length - 1) / Math.max(1, cur.length - 1));
      var targets = [center];
      if (AL.rng() < 0.55) {
        var side = center + (AL.rng() < 0.5 ? -1 : 1);
        if (side >= 0 && side < nxt.length && targets.indexOf(side) < 0) targets.push(side);
      }
      node.next = targets.map(function (t) { return nxt[t].id; });
    });
    nxt.forEach(function (node, ni) {
      var hasParent = cur.some(function (c) { return c.next.indexOf(node.id) >= 0; });
      if (!hasParent) {
        var parent = cur[Math.min(cur.length - 1, Math.round(ni * (cur.length - 1) / Math.max(1, nxt.length - 1)))];
        parent.next.push(node.id);
      }
    });
  }
  var flat = [];
  rows.forEach(function (row) { row.forEach(function (n) { flat.push(n); }); });
  return { act: act, rows: rows, nodes: flat };
}
window.AL = window.AL || {};
AL.generateMap = generateBranchingMap;
AL.mapNode = function (run, id) {
  var map = run.maps[run.act - 1];
  for (var i = 0; i < map.nodes.length; i++) if (map.nodes[i].id === id) return map.nodes[i];
  return null;
};
// Nodes the player may travel to right now: row 0 at act start, else children.
AL.reachableNodes = function (run) {
  var map = run.maps[run.act - 1];
  if (!run.nodeId) return map.rows[0].slice();
  var cur = AL.mapNode(run, run.nodeId);
  if (!cur) return map.rows[0].slice();
  return cur.next.map(function (id) { return AL.mapNode(run, id); });
};
AL.nodeLabel = function (type) {
  return {
    combat: 'Ring Fight', elite: 'Elite = prop', rest: 'Intermission: heal / upgrade',
    shop: 'Prop Shop', event: 'Event', boss: 'BOSS'
  }[type] || type;
};
AL.nodeGlyph = function (type) {
  return { combat: 'sword', elite: 'skull', rest: 'flame', shop: 'coin', event: 'bell', boss: 'crown' }[type] || 'sword';
};
