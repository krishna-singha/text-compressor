'use client';
import React, { useState, useMemo, useCallback } from 'react';
import type { JSX } from 'react';
import type { Node } from '@/types/huffman.types';
import type { PositionedNode, Props } from '@/types/component.types';


const NODE_RADIUS = 20;
const LEVEL_HEIGHT = 80;
const MIN_WIDTH = 300;

function assignPositions(node: Node, depth = 0, xOff = { val: 0 }): PositionedNode {
  if (!node.left && !node.right) {
    const x = xOff.val * 60 + 40;
    const y = depth * LEVEL_HEIGHT + 40;
    xOff.val += 1;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { left, right, ...rest } = node;
    return { ...rest, x, y };
  }

  const left = assignPositions(node.left!, depth + 1, xOff);
  const right = assignPositions(node.right!, depth + 1, xOff);
  const x = (left.x + right.x) / 2;
  const y = depth * LEVEL_HEIGHT + 40;

  return { ...node, x, y, left, right };
}

const leafCount = (n: Node): number =>
  !n.left && !n.right ? 1 : (n.left ? leafCount(n.left) : 0) + (n.right ? leafCount(n.right) : 0);

const treeHeight = (n: Node): number =>
  !n.left && !n.right ? 1 : 1 + Math.max(n.left ? treeHeight(n.left) : 0, n.right ? treeHeight(n.right) : 0);

const edgeKey = (a: PositionedNode, b: PositionedNode) => `${a.x},${a.y}-${b.x},${b.y}`;

function collectPath(root: PositionedNode, target: PositionedNode, set: Set<string>): boolean {
  if (root === target) return true;

  if (root.left && collectPath(root.left, target, set)) {
    set.add(edgeKey(root, root.left));
    return true;
  }
  if (root.right && collectPath(root.right, target, set)) {
    set.add(edgeKey(root, root.right));
    return true;
  }
  return false;
}

const HuffmanTreeVisualization: React.FC<Props> = ({ root }) => {
  const [highlight, setHighlight] = useState<Set<string>>(new Set());

  // Memoize positioned root to avoid recalculation on every render
  const positionedRoot = useMemo(() => assignPositions(root), [root]);
  
  // Memoize SVG dimensions
  const svgDimensions = useMemo(() => {
    const svgW = Math.max(MIN_WIDTH, leafCount(root) * 64);
    const svgH = treeHeight(root) * LEVEL_HEIGHT + 40;
    return { svgW, svgH };
  }, [root]);

  // Memoize the edge rendering function
  const renderEdges = useCallback((node: PositionedNode): JSX.Element[] => {
    const out: JSX.Element[] = [];

    const walk = (n: PositionedNode) => {
      if (n.left) {
        const key = edgeKey(n, n.left);
        const active = highlight.has(key);
        const midX = (n.x + n.left.x) / 2;
        const midY = (n.y + n.left.y) / 2;

        out.push(
          <g key={key}>
            <line
              x1={n.x} y1={n.y} x2={n.left.x} y2={n.left.y}
              stroke={active ? '#facc15' : '#888'}
              strokeWidth={active ? 4 : 1.5}
              style={active ? { filter: 'drop-shadow(0 0 6px #facc15)' } : {}}
            />
            <text
              x={midX - 12} y={midY - 5}
              fontSize={12}
              fill={active ? '#facc15' : '#fff'}
              fontWeight={active ? 'bolder' : 'bold'}
              fontFamily="monospace"
              style={active ? { filter: 'drop-shadow(0 0 4px #facc15)' } : {}}
            >0</text>
          </g>
        );
        walk(n.left);
      }
      if (n.right) {
        const key = edgeKey(n, n.right);
        const active = highlight.has(key);
        const midX = (n.x + n.right.x) / 2;
        const midY = (n.y + n.right.y) / 2;

        out.push(
          <g key={key}>
            <line
              x1={n.x} y1={n.y} x2={n.right.x} y2={n.right.y}
              stroke={active ? '#facc15' : '#888'}
              strokeWidth={active ? 4 : 1.5}
              style={active ? { filter: 'drop-shadow(0 0 6px #facc15)' } : {}}
            />
            <text
              x={midX + 8} y={midY - 5}
              fontSize={12}
              fill={active ? '#facc15' : '#fff'}
              fontWeight={active ? 'bolder' : 'bold'}
              fontFamily="monospace"
              style={active ? { filter: 'drop-shadow(0 0 4px #facc15)' } : {}}
            >1</text>
          </g>
        );
        walk(n.right);
      }
    };

    walk(node);
    return out;
  }, [highlight]);

  // Memoize the node rendering function
  const renderNodes = useCallback((node: PositionedNode): JSX.Element[] => {
    const out: JSX.Element[] = [];

    const walk = (n: PositionedNode) => {
      const rootNode = n === positionedRoot;
      const leaf = !n.left && !n.right;
      const selected = highlight.size && [...highlight].some(k => k.startsWith(`${n.x},${n.y}`));

      out.push(
        <g
          key={`node-${n.x}-${n.y}`}
          onClick={() => {
            if (!leaf) return;
            const newSet = new Set<string>();
            collectPath(positionedRoot, n, newSet);
            setHighlight(newSet);
          }}
          style={{ cursor: leaf ? 'pointer' : 'default' }}
        >
          <circle
            cx={n.x} cy={n.y} r={NODE_RADIUS}
            fill={
              rootNode ? '#f59e0b' :
                leaf ? (selected ? '#22c55e' : '#10b981') :
                  (selected ? '#3b82f6' : '#1e40af')
            }
            stroke={selected ? '#facc15' : 'none'}
            strokeWidth={selected ? 2 : 0}
          />
          <text
            x={n.x}
            y={n.y}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="#fff"
            fontSize={leaf ? 16 : 12}
            fontFamily="monospace"
            fontWeight={leaf ? 'bold' : 'normal'}
          >
            {n.char === ' ' ? '/s' : n.char === '\n' ? '/n' : n.char ?? n.freq}
          </text>
        </g>
      );

      if (n.left) walk(n.left);
      if (n.right) walk(n.right);
    };

    walk(node);
    return out;
  }, [highlight, positionedRoot]);

  // Memoize the rendered edges and nodes
  const edges = useMemo(() => renderEdges(positionedRoot), [renderEdges, positionedRoot]);
  const nodes = useMemo(() => renderNodes(positionedRoot), [renderNodes, positionedRoot]);

  return (
    <div className="mt-8 overflow-auto">
      <div className={`w-[70rem] h-[30rem] overflow-auto bg-background-secondary rounded border py-6 ${svgDimensions.svgW < 1120 ? 'flex justify-center' : ''}`}>
        <svg width={svgDimensions.svgW} height={svgDimensions.svgH} className="bg-transparent rounded">
          {edges}
          {nodes}
        </svg>
      </div>
    </div>
  );
};

export default HuffmanTreeVisualization;
