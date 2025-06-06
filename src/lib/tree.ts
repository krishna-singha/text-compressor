import { Node } from '@/types';

export function serializeTree(node: Node): string {
  // Leaf node
  if (!node.left && !node.right) {
    if (node.char === undefined) throw new Error("Leaf node must have a char");
    return `1${node.char}`;
  }
  // Internal node
  return `0${serializeTree(node.left!)}${serializeTree(node.right!)}`;
}

export function deserializeTree(data: string): [Node, number] {
  if (data.length === 0) throw new Error("Invalid input for deserialization");

  const type = data[0];

  if (type === '1') {
    if (data.length < 2) throw new Error("Incomplete leaf node data");
    return [{ char: data[1], freq: 0 }, 2];
  }

  // type === '0' internal node
  const [leftNode, leftSize] = deserializeTree(data.slice(1));
  const [rightNode, rightSize] = deserializeTree(data.slice(1 + leftSize));

  return [
    {
      freq: 0,
      left: leftNode,
      right: rightNode,
    },
    1 + leftSize + rightSize,
  ];
}
