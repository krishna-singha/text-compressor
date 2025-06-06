'use client';
import React from 'react';
import type { JSX } from 'react';

type Node = {
  char?: string;
  freq: number;
  left?: Node;
  right?: Node;
};

type PositionedNode = Omit<Node, 'left' | 'right'> & {
  x: number;
  y: number;
  left?: PositionedNode;
  right?: PositionedNode;
};

type Props = {
  root: Node;
};

const NODE_RADIUS = 20;
const LEVEL_HEIGHT = 80;
const MIN_WIDTH = 300;

function assignPositions(node: Node, depth = 0, xOffset = { val: 0 }): PositionedNode {
  if (!node.left && !node.right) {
    const x = xOffset.val * 60 + 40;
    const y = depth * LEVEL_HEIGHT + 40;
    xOffset.val += 1;
    const { left, right, ...rest } = node;
    return { ...rest, x, y };
  }

  const left = assignPositions(node.left!, depth + 1, xOffset);
  const right = assignPositions(node.right!, depth + 1, xOffset);
  const x = (left.x + right.x) / 2;
  const y = depth * LEVEL_HEIGHT + 40;

  return { ...node, x, y, left, right };
}

function countLeaves(node: Node): number {
  if (!node.left && !node.right) return 1;
  return (node.left ? countLeaves(node.left) : 0) + (node.right ? countLeaves(node.right) : 0);
}

function getTreeWidth(root: Node): number {
  const leafCount = countLeaves(root);
  return Math.max(MIN_WIDTH, leafCount * 64);
}

function getTreeHeight(node: Node): number {
  if (!node.left && !node.right) return 1;
  return 1 + Math.max(
    node.left ? getTreeHeight(node.left) : 0,
    node.right ? getTreeHeight(node.right) : 0
  );
}

const renderEdges = (node: PositionedNode): JSX.Element[] => {
  const lines: JSX.Element[] = [];

  const draw = (n: PositionedNode) => {
    if (n.left) {
      lines.push(
        <g key={`edge-${n.x}-${n.left.x}`}>
          <line x1={n.x} y1={n.y} x2={n.left.x} y2={n.left.y} stroke="#888" />
          <text
            x={(n.x + n.left.x) / 2 - 12}
            y={(n.y + n.left.y) / 2 - 5}
            fontSize={12}
            fill="#fff"
            fontWeight="bold"
            fontFamily="monospace"
          >0</text>
        </g>
      );
      draw(n.left);
    }
    if (n.right) {
      lines.push(
        <g key={`edge-${n.x}-${n.right.x}`}>
          <line x1={n.x} y1={n.y} x2={n.right.x} y2={n.right.y} stroke="#888" />
          <text
            x={(n.x + n.right.x) / 2 + 8}
            y={(n.y + n.right.y) / 2 - 5}
            fontSize={12}
            fill="#fff"
            fontWeight="bold"
            fontFamily="monospace"
          >1</text>
        </g>
      );
      draw(n.right);
    }
  };

  draw(node);
  return lines;
};

const renderNodes = (node: PositionedNode, root: PositionedNode): JSX.Element[] => {
  const nodes: JSX.Element[] = [];

  const draw = (n: PositionedNode) => {
    const isRoot = n === root;
    nodes.push(
      <g key={`node-${n.x}-${n.y}`}>
        <circle
          cx={n.x}
          cy={n.y}
          r={NODE_RADIUS}
          fill={isRoot ? '#f59e0b' : n.char ? '#10b981' : '#3b82f6'}
        >
          <title>{n.char ? `${n.char}: ${n.freq}` : `Freq: ${n.freq}`}</title>
        </circle>
        <text
          x={n.x}
          y={n.y + 4}
          textAnchor="middle"
          fill="white"
          fontSize="12"
          fontFamily="monospace"
        >
          {n.char ?? n.freq}
        </text>
      </g>
    );
    if (n.left) draw(n.left);
    if (n.right) draw(n.right);
  };

  draw(node);
  return nodes;
};

const HuffmanTree: React.FC<Props> = ({ root }) => {
  const positionedRoot = assignPositions(root);
  const svgWidth = getTreeWidth(root);
  const svgHeight = getTreeHeight(root) * LEVEL_HEIGHT + 40;

  return (
    <div className="mt-16 overflow-auto">
      <h2 className="text-xl font-bold mb-4 text-center">Huffman Tree Visualization</h2>
      <div className={`w-[70rem] h-[30rem] overflow-auto border rounded bg-background-secondary py-4 ${svgWidth < 1120 ? 'flex justify-center items-center' : ''}`}>
        <svg
          width={svgWidth}
          height={svgHeight}
          className="bg-transparent rounded shadow-md"
        >
          {renderEdges(positionedRoot)}
          {renderNodes(positionedRoot, positionedRoot)}
        </svg>
      </div>
    </div>
  );
};

export default HuffmanTree;
