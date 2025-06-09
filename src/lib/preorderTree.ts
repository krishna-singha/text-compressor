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
  if (!data.length) throw new Error("Empty input");

  const tag = data[0];

  // Leaf node
  if (tag === "1") {
    // pointer to first byte of "payload"
    const i = 1;
    if (data[i] === "/") {
      // escaped placeholder
      if (data.startsWith("/n", i)) {
        return [{ char: "\n", freq: 0 }, 1 + 2]; // "1/n"
      }
      if (data.startsWith("/s", i)) {
        return [{ char: " ", freq: 0 }, 1 + 2];  // "1/s"
      }
    }

    // normal one-char leaf
    if (data.length < 2)
      throw new Error("Incomplete leaf node");
    return [{ char: data[1], freq: 0 }, 2];      // "1A"
  }
  // Internal node
  if (tag !== "0") throw new Error(`Unexpected tag "${tag}"`);

  const [leftNode,  leftSize]  = deserializeTree(data.slice(1));
  const [rightNode, rightSize] = deserializeTree(data.slice(1 + leftSize));

  return [
    { freq: 0, left: leftNode, right: rightNode },
    1 + leftSize + rightSize,
  ];
}
