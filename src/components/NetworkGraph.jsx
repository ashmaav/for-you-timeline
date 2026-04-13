import React, { useEffect, useRef, useState } from 'react';

const NetworkGraph = ({ nodes, edges }) => {
  const svgRef = useRef(null);
  const [simulationNodes, setSimulationNodes] = useState(() => {
    const width = 600;
    const height = 400;
    return nodes.map(node => ({
      ...node,
      x: Math.random() * width,
      y: Math.random() * height,
      vx: 0,
      vy: 0
    }));
  });

  const prevNodesRef = useRef(nodes);
  if (prevNodesRef.current !== nodes) {
    prevNodesRef.current = nodes;
    const width = 600;
    const height = 400;
    setSimulationNodes(nodes.map(node => ({
      ...node,
      x: Math.random() * width,
      y: Math.random() * height,
      vx: 0,
      vy: 0
    })));
  }

  // Force Simulation Loop
  useEffect(() => {
    if (simulationNodes.length === 0) return;

    const width = 600;
    const height = 400;
    let animationFrameId;

    const tick = () => {
      setSimulationNodes(prevNodes => {
        const newNodes = prevNodes.map(n => ({ ...n })); // Deep copy for immutability

        // 1. Repulsion (Nodes push each other away)
        for (let i = 0; i < newNodes.length; i++) {
          for (let j = i + 1; j < newNodes.length; j++) {
            const dx = newNodes[i].x - newNodes[j].x;
            const dy = newNodes[i].y - newNodes[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy) || 1;
            const force = 5000 / (distance * distance); // Inverse square law

            const fx = (dx / distance) * force;
            const fy = (dy / distance) * force;

            newNodes[i].vx += fx;
            newNodes[i].vy += fy;
            newNodes[j].vx -= fx;
            newNodes[j].vy -= fy;
          }
        }

        // 2. Attraction (Edges pull connected nodes together)
        edges.forEach(([sourceId, targetId]) => {
          const source = newNodes.find(n => n.id === sourceId);
          const target = newNodes.find(n => n.id === targetId);
          if (source && target) {
            const dx = target.x - source.x;
            const dy = target.y - source.y;
            const distance = Math.sqrt(dx * dx + dy * dy) || 1;
            const force = (distance - 100) * 0.05; // Spring force (rest length 100)

            const fx = (dx / distance) * force;
            const fy = (dy / distance) * force;

            source.vx += fx;
            source.vy += fy;
            target.vx -= fx;
            target.vy -= fy;
          }
        });

        // 3. Center Gravity (Pull towards center)
        newNodes.forEach(node => {
          const dx = width / 2 - node.x;
          const dy = height / 2 - node.y;
          node.vx += dx * 0.01;
          node.vy += dy * 0.01;
        });

        // 4. Update Positions & Apply Damping
        newNodes.forEach(node => {
          node.vx *= 0.9; // Damping
          node.vy *= 0.9;
          node.x += node.vx;
          node.y += node.vy;

          // Bounds check
          node.x = Math.max(20, Math.min(width - 20, node.x));
          node.y = Math.max(20, Math.min(height - 20, node.y));
        });

        return newNodes;
      });

      animationFrameId = requestAnimationFrame(tick);
    };

    tick();

    return () => cancelAnimationFrame(animationFrameId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [edges]); // Re-run if edges change

  return (
    <div style={{
      width: '100%',
      height: '400px',
      background: 'var(--bg-secondary)',
      borderRadius: '16px',
      overflow: 'hidden',
      border: '1px solid var(--border-color)',
      position: 'relative'
    }}>
      <svg ref={svgRef} width="100%" height="100%" viewBox="0 0 600 400">
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="28" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="var(--text-secondary)" opacity="0.5" />
          </marker>
        </defs>

        {/* Edges */}
        {edges.map(([sourceId, targetId], i) => {
          const source = simulationNodes.find(n => n.id === sourceId);
          const target = simulationNodes.find(n => n.id === targetId);
          if (!source || !target) return null;

          return (
            <line
              key={i}
              x1={source.x}
              y1={source.y}
              x2={target.x}
              y2={target.y}
              stroke="var(--text-secondary)"
              strokeWidth="1"
              opacity="0.3"
              markerEnd="url(#arrowhead)"
            />
          );
        })}

        {/* Nodes */}
        {simulationNodes.map(node => {
          // Determine color based on original node data (passed via props, matched by ID)
          const originalNode = nodes.find(n => n.id === node.id) || node;
          const score = originalNode.trustScore || 0;

          let color = '#888';
          if (originalNode.isSeed) color = 'var(--accent-purple)';
          else if (score >= 80) color = '#00ff00';
          else if (score >= 50) color = '#ffff00';
          else color = '#ff4444';

          const radius = originalNode.isSeed ? 15 : 10 + (score / 20); // Size based on trust

          return (
            <g key={node.id} transform={`translate(${node.x},${node.y})`}>
              <circle
                r={radius}
                fill={color}
                stroke="white"
                strokeWidth="2"
                style={{ transition: 'fill 0.3s ease, r 0.3s ease' }}
              />
              <text
                dy={radius + 15}
                textAnchor="middle"
                fill="var(--text-primary)"
                fontSize="10"
                style={{ pointerEvents: 'none' }}
              >
                {originalNode.author}
              </text>
              <text
                dy={radius + 25}
                textAnchor="middle"
                fill={color}
                fontSize="8"
                fontWeight="bold"
                style={{ pointerEvents: 'none' }}
              >
                {Math.round(score)}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default NetworkGraph;
