import { Node } from "@/types";

export function buildHuffmanTree(text: string): Node {
  // Step 1: Count frequency of each character
  const freqMap = new Map<string, number>();
  for (const ch of text) {
    freqMap.set(ch, (freqMap.get(ch) || 0) + 1);
  }

  // Step 2: Create initial heap (array of nodes)
  const nodes: Node[] = [...freqMap.entries()].map(([char, freq]) => ({
    char,
    freq,
  }));

  // Step 3: Build the Huffman Tree
  while (nodes.length > 1) {
    // Sort by frequency
    nodes.sort((a, b) => a.freq - b.freq);

    // Take two nodes with smallest frequencies
    const left = nodes.shift()!;
    const right = nodes.shift()!;

    // Create a new parent node and push back to the array
    const newNode: Node = {
      freq: left.freq + right.freq,
      left,
      right,
    };

    nodes.push(newNode);
  }

  // Final node is the root of the Huffman Tree
  return nodes[0];
}

export function generateCodes(node: Node, prefix = '', map = new Map<string, string>()) {
  if (node.char) map.set(node.char, prefix);
  else {
    generateCodes(node.left!, prefix + '0', map);
    generateCodes(node.right!, prefix + '1', map);
  }
  return map;
}

export function encode(text: string, codes: Map<string, string>) {
  return text.split('').map(ch => codes.get(ch)).join('');
}

export function decode(encoded: string, root: Node) {
  let result = '', node = root;
  for (const bit of encoded) {
    node = bit === '0' ? node.left! : node.right!;
    if (node.char) {
      result += node.char;
      node = root;
    }
  }
  return result;
}