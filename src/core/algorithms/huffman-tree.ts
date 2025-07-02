import { Node } from '@/types/huffman.types';

// Binary serialization for maximum efficiency
export function serializeTreeBinary(node: Node): Uint8Array {
  const result: number[] = [];
  
  function serialize(n: Node): void {
    if (!n.left && !n.right) {
      // Leaf node: 1 followed by character code
      result.push(1);
      result.push(n.char!.charCodeAt(0));
    } else {
      // Internal node: 0 followed by left and right subtrees
      result.push(0);
      if (n.left) serialize(n.left);
      if (n.right) serialize(n.right);
    }
  }
  
  serialize(node);
  return new Uint8Array(result);
}

export function deserializeTreeBinary(data: Uint8Array): Node {
  let index = 0;
  
  function deserialize(): Node {
    if (index >= data.length) throw new Error("Incomplete tree data");
    
    const tag = data[index++];
    
    if (tag === 1) {
      // Leaf node
      if (index >= data.length) throw new Error("Incomplete leaf node");
      const charCode = data[index++];
      return { char: String.fromCharCode(charCode), freq: 0 };
    } else if (tag === 0) {
      // Internal node
      const left = deserialize();
      const right = deserialize();
      return { freq: 0, left, right };
    } else {
      throw new Error(`Invalid tag: ${tag}`);
    }
  }
  
  return deserialize();
}

// Convert binary to Base64 for text representation
export function createRecoveryKey(tree: Node): string {
  const binaryData = serializeTreeBinary(tree);
  
  // Convert to Base64 safely (handle large arrays)
  let binaryString = '';
  for (let i = 0; i < binaryData.length; i++) {
    binaryString += String.fromCharCode(binaryData[i]);
  }
  const base64 = btoa(binaryString);
  
  // Return just the Base64 string without prefix
  return base64;
}

export function parseRecoveryKey(recoveryKey: string): Node {
  try {
    // Try to decode as Base64 binary format first
    const binaryString = atob(recoveryKey);
    const binaryData = new Uint8Array(binaryString.length);
    
    for (let i = 0; i < binaryString.length; i++) {
      binaryData[i] = binaryString.charCodeAt(i);
    }
    
    return deserializeTreeBinary(binaryData);
  } catch {
    // If Base64 decoding fails, try old text format as fallback
    try {
      return deserializeTree(recoveryKey)[0];
    } catch {
      throw new Error('Invalid recovery key format');
    }
  }
}

// Keep old functions for backward compatibility
export function serializeTree(node: Node): string {
  // Leaf node
  if (!node.left && !node.right) {
    if (node.char === undefined) throw new Error("Leaf node must have a char");
    
    // Only escape characters that would actually break parsing
    // We only need to escape if the character could be confused with structure
    return `1${node.char}`;
  }
  
  // Internal node
  if (!node.left || !node.right) {
    throw new Error("Internal node must have both left and right children");
  }
  
  return `0${serializeTree(node.left)}${serializeTree(node.right)}`;
}

export function deserializeTree(data: string): [Node, number] {
  if (!data.length) throw new Error("Empty input");

  const tag = data[0];

  // Leaf node
  if (tag === "1") {
    const i = 1;
    if (i >= data.length) throw new Error("Incomplete leaf node");
    
    // No escaping needed - just read the character directly
    // The format is simply: "1" + character
    return [{ char: data[i], freq: 0 }, 2];
  }
  
  // Internal node
  if (tag !== "0") throw new Error(`Unexpected tag "${tag}"`);

  const [leftNode, leftSize] = deserializeTree(data.slice(1));
  const [rightNode, rightSize] = deserializeTree(data.slice(1 + leftSize));

  return [
    { freq: 0, left: leftNode, right: rightNode },
    1 + leftSize + rightSize,
  ];
}
