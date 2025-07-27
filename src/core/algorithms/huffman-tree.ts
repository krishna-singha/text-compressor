import { Node } from '@/types/huffman.types';

// Serializes the Huffman tree to a binary format for storage or transmission.
export function serializeTreeBinary(node: Node): Uint8Array {
  const result: number[] = [];

  const stack: Node[] = [node];
  const visited = new Set<Node>();

  while (stack.length) {
    const current = stack.pop()!;
    if (!current.left && !current.right) {
      result.push(1);
      result.push(current.char!.charCodeAt(0));
    } else {
      result.push(0);
      if (current.right) stack.push(current.right);
      if (current.left) stack.push(current.left);
    }
  }

  return new Uint8Array(result);
}

// Deserializes a binary format Huffman tree back into a Node structure.
export function deserializeTreeBinary(data: Uint8Array): Node {
  let index = 0;

  function deserialize(): Node {
    const tag = data[index++];
    if (tag === 1) {
      const charCode = data[index++];
      return { char: String.fromCharCode(charCode), freq: 0 };
    } else if (tag === 0) {
      const left = deserialize();
      const right = deserialize();
      return { freq: 0, left, right };
    } else {
      throw new Error(`Invalid tag: ${tag}`);
    }
  }

  return deserialize();
}

// Creates a recovery key from the Huffman tree, encoding it as a base64 string.
export function createRecoveryKey(tree: Node): string {
  const binary = serializeTreeBinary(tree);
  return btoa(String.fromCharCode(...binary));
}

// Parses a recovery key to reconstruct the Huffman tree, handling both binary and string formats.
export function parseRecoveryKey(recoveryKey: string): Node {
  try {
    const str = atob(recoveryKey);
    const data = Uint8Array.from(str, c => c.charCodeAt(0));
    return deserializeTreeBinary(data);
  } catch {
    try {
      return deserializeTree(recoveryKey)[0];
    } catch {
      throw new Error('Invalid recovery key format');
    }
  }
}

// Serializes the Huffman tree to a string format for storage or transmission.
export function serializeTree(node: Node): string {
  if (!node.left && !node.right) {
    if (!node.char) throw new Error('Leaf node must have a char');
    return `1${node.char}`;
  }
  if (!node.left || !node.right) throw new Error('Internal node missing child');
  return `0${serializeTree(node.left)}${serializeTree(node.right)}`;
}

// Deserializes a string format Huffman tree back into a Node structure.
export function deserializeTree(data: string): [Node, number] {
  if (!data) throw new Error('Empty input');
  const tag = data[0];

  if (tag === '1') {
    return [{ char: data[1], freq: 0 }, 2];
  } else if (tag === '0') {
    const [left, lSize] = deserializeTree(data.slice(1));
    const [right, rSize] = deserializeTree(data.slice(1 + lSize));
    return [{ freq: 0, left, right }, 1 + lSize + rSize];
  } else {
    throw new Error(`Unexpected tag: ${tag}`);
  }
}