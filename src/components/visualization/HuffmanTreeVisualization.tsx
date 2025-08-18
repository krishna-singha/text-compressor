'use client';

import React, { useState, useMemo, useCallback, useRef, useEffect, JSX } from 'react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import type { Node } from '@/types/huffman.types';
import type { PositionedNode, Props } from '@/types/component.types';

const NODE_RADIUS = 20;
const LEVEL_HEIGHT = 80;
const MIN_WIDTH = 300;

// Position calculation
function assignPositions(node: Node, depth = 0, xOff = { val: 0 }): PositionedNode {
  if (!node.left && !node.right) {
    const x = xOff.val * 60 + 40;
    const y = depth * LEVEL_HEIGHT + 40;
    xOff.val += 1;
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
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });
  const [highlight, setHighlight] = useState<Set<string>>(new Set());

  const positionedRoot = useMemo(() => assignPositions(root), [root]);

  const svgDimensions = useMemo(() => {
    const svgW = Math.max(MIN_WIDTH, leafCount(root) * 64);
    const svgH = treeHeight(root) * LEVEL_HEIGHT + 40;
    return { svgW, svgH };
  }, [root]);

  useEffect(() => {
    if (containerRef.current) {
      const { clientWidth, clientHeight } = containerRef.current;
      setContainerSize({ width: clientWidth, height: clientHeight });
    }
    const handleResize = () => {
      if (containerRef.current) {
        const { clientWidth, clientHeight } = containerRef.current;
        setContainerSize({ width: clientWidth, height: clientHeight });
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const renderEdges = useCallback(
    (node: PositionedNode): JSX.Element[] => {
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
              >1</text>
            </g>
          );
          walk(n.right);
        }
      };
      walk(node);
      return out;
    },
    [highlight, positionedRoot]
  );

  const renderNodes = useCallback(
    (node: PositionedNode): JSX.Element[] => {
      const out: JSX.Element[] = [];
      const walk = (n: PositionedNode) => {
        const rootNode = n === positionedRoot;
        const leaf = !n.left && !n.right;
        const selected = highlight.size && [...highlight].some(k => k.startsWith(`${n.x},${n.y}`));
        const label = n.char === ' ' ? '/s' : n.char === '\n' ? '/n' : String(n.char ?? n.freq);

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
              x={n.x} y={n.y}
              textAnchor="middle" dominantBaseline="middle"
              fill="#fff"
              fontSize={leaf ? 16 : 12}
              fontFamily="monospace"
              fontWeight={leaf ? 'bold' : 'normal'}
            >
              {label}
            </text>
          </g>
        );

        if (n.left) walk(n.left);
        if (n.right) walk(n.right);
      };
      walk(node);
      return out;
    },
    [highlight, positionedRoot]
  );

  const edges = useMemo(() => renderEdges(positionedRoot), [renderEdges, positionedRoot]);
  const nodes = useMemo(() => renderNodes(positionedRoot), [renderNodes, positionedRoot]);

  const initX = (containerSize.width - svgDimensions.svgW) / 2;
  const initY = (containerSize.height - svgDimensions.svgH) / 2;

  return (
    <div ref={containerRef} className="mt-8 w-full h-[20rem] sm:h-[30rem] xl:h-[40rem] overflow-hidden rounded border bg-background-secondary flex justify-center items-center">
      <TransformWrapper
        initialScale={1}
        minScale={0.3}
        maxScale={4}
        initialPositionX={initX}
        initialPositionY={initY}
        wheel={{ step: 0.1, disabled: svgDimensions.svgW <= containerSize.width }}
        pinch={{ step: 5, disabled: svgDimensions.svgW <= containerSize.width }}
        doubleClick={{ disabled: true }}
        panning={{ disabled: svgDimensions.svgW <= containerSize.width }}
        centerOnInit={true}
        limitToBounds={false}
        smooth={true}
      >
        <TransformComponent>
          <svg width={svgDimensions.svgW} height={svgDimensions.svgH}>
            <g>{edges}{nodes}</g>
          </svg>
        </TransformComponent>
      </TransformWrapper>

    </div>
  );
};

export default HuffmanTreeVisualization;
