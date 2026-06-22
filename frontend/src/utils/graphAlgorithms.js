// Graph is fixed at 8 nodes (A–H) with a predefined edge list.
// Step shape: { current, visited: Set, queue?, highlightEdge?, msg }

export const GRAPH_NODES_COUNT = 8;

export const GRAPH_EDGES = [
  [0, 1], [0, 2], [1, 2], [1, 3], [1, 4],
  [2, 5], [2, 6], [3, 7], [4, 7], [5, 7], [5, 6],
];

function buildAdjList() {
  const adj = {};
  for (let i = 0; i < GRAPH_NODES_COUNT; i++) adj[i] = [];
  GRAPH_EDGES.forEach(([a, b]) => { adj[a].push(b); adj[b].push(a); });
  return adj;
}

export function generateBFSSteps() {
  const adj = buildAdjList();
  const steps = [];
  const visited = new Set();
  const queue = [0];
  visited.add(0);
  steps.push({ current: 0, visited: new Set([0]), queue: [...queue], msg: 'Start BFS from node A. Enqueue A.' });

  while (queue.length) {
    const node = queue.shift();
    steps.push({ current: node, visited: new Set(visited), queue: [...queue], msg: `Visiting node ${String.fromCharCode(65 + node)}` });
    for (const nb of adj[node]) {
      if (!visited.has(nb)) {
        visited.add(nb);
        queue.push(nb);
        steps.push({ current: node, visited: new Set(visited), queue: [...queue], highlightEdge: [node, nb], msg: `Discovered node ${String.fromCharCode(65 + nb)} from ${String.fromCharCode(65 + node)}, enqueue it` });
      }
    }
  }
  steps.push({ current: -1, visited: new Set(visited), queue: [], msg: 'BFS complete! All reachable nodes visited.' });
  return steps;
}

export function generateDFSSteps() {
  const adj = buildAdjList();
  const steps = [];
  const visited = new Set();

  function dfs(node, from) {
    visited.add(node);
    steps.push({ current: node, visited: new Set(visited), msg: `Visiting node ${String.fromCharCode(65 + node)} (going deeper)`, highlightEdge: from !== null ? [from, node] : null });
    for (const nb of adj[node]) {
      if (!visited.has(nb)) {
        steps.push({ current: node, visited: new Set(visited), msg: `Exploring edge ${String.fromCharCode(65 + node)} → ${String.fromCharCode(65 + nb)}` });
        dfs(nb, node);
      }
    }
    steps.push({ current: node, visited: new Set(visited), msg: `Backtracking from node ${String.fromCharCode(65 + node)}` });
  }

  dfs(0, null);
  steps.push({ current: -1, visited: new Set(visited), msg: 'DFS complete! All reachable nodes visited.' });
  return steps;
}
