import React, { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import { GRAPH_EDGES, GRAPH_NODES_COUNT } from '../../utils/graphAlgorithms';

const NODE_RADIUS = 24;

function buildPositions(W, H) {
  return [
    { x: W * 0.5,  y: H * 0.15 },
    { x: W * 0.25, y: H * 0.38 },
    { x: W * 0.75, y: H * 0.38 },
    { x: W * 0.15, y: H * 0.65 },
    { x: W * 0.38, y: H * 0.68 },
    { x: W * 0.62, y: H * 0.68 },
    { x: W * 0.85, y: H * 0.65 },
    { x: W * 0.5,  y: H * 0.88 },
  ];
}

// Expose nodes/edges to parent via ref
const GraphVisualizer = forwardRef(({ visible }, ref) => {
  const svgRef = useRef(null);
  const nodesRef = useRef([]);

  const build = () => {
    const svg = svgRef.current;
    if (!svg) return;
    svg.innerHTML = '';
    const W = svg.clientWidth || 700;
    const H = svg.clientHeight || 400;
    const positions = buildPositions(W, H);
    nodesRef.current = positions.map((p, i) => ({ id: i, x: p.x, y: p.y, label: String.fromCharCode(65 + i) }));

    // Edges
    GRAPH_EDGES.forEach(([a, b]) => {
      const na = nodesRef.current[a], nb = nodesRef.current[b];
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', na.x); line.setAttribute('y1', na.y);
      line.setAttribute('x2', nb.x); line.setAttribute('y2', nb.y);
      line.setAttribute('stroke', '#2a2a3e'); line.setAttribute('stroke-width', '2');
      line.setAttribute('id', `edge-${a}-${b}`);
      svg.appendChild(line);
    });

    // Nodes
    nodesRef.current.forEach(n => {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('id', `node-${n.id}`);

      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', n.x); circle.setAttribute('cy', n.y);
      circle.setAttribute('r', NODE_RADIUS);
      circle.setAttribute('fill', '#1a1a26');
      circle.setAttribute('stroke', '#6c63ff'); circle.setAttribute('stroke-width', '2');

      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', n.x); text.setAttribute('y', n.y + 5);
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('fill', '#e8e8f0'); text.setAttribute('font-size', '13');
      text.setAttribute('font-family', 'JetBrains Mono, monospace');
      text.textContent = n.label;

      g.appendChild(circle); g.appendChild(text);
      svg.appendChild(g);
    });
  };

  // Let parent call build() and get nodes/edges
  useImperativeHandle(ref, () => ({
    build,
    getNodes: () => nodesRef.current,
    getEdges: () => GRAPH_EDGES,
    getSvg: () => svgRef.current,
  }));

  useEffect(() => {
    if (visible) build();
  }, [visible]); // eslint-disable-line

  return (
    <svg
      ref={svgRef}
      id="graph-canvas"
      style={{ width: '100%', height: '100%', display: visible ? 'block' : 'none' }}
    />
  );
});

GraphVisualizer.displayName = 'GraphVisualizer';
export default GraphVisualizer;
