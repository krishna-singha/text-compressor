import { Node } from "@/types/huffman.types";

// Constants for chunk size and progress update frequency
const CHUNK_SIZE = 10000;
const PROGRESS_UPDATE_FREQUENCY = 5;

// Builds a Huffman tree from the given text, returning the root node.
export function buildHuffmanTree(text: string): Node {
  if (!text) throw new Error("Input text cannot be empty");
  if (text.length === 1) return { char: text, freq: 1 };

  const freqMap = new Map<string, number>();
  for (let i = 0; i < text.length; i += CHUNK_SIZE) {
    for (const ch of text.slice(i, i + CHUNK_SIZE)) {
      freqMap.set(ch, (freqMap.get(ch) || 0) + 1);
    }
  }

  const nodes: Node[] = Array.from(freqMap, ([char, freq]) => ({ char, freq }))
    .sort((a, b) => a.freq - b.freq);

  while (nodes.length > 1) {
    const left = nodes.shift()!;
    const right = nodes.shift()!;
    const newNode: Node = { freq: left.freq + right.freq, left, right };

    let low = 0, high = nodes.length;
    while (low < high) {
      const mid = (low + high) >>> 1;
      if (nodes[mid].freq <= newNode.freq) low = mid + 1;
      else high = mid;
    }
    nodes.splice(low, 0, newNode);
  }

  return nodes[0];
}

// Asynchronously builds a Huffman tree from the given text, reporting progress.
export async function buildHuffmanTreeAsync(
  text: string,
  onProgress?: (progress: number) => void
): Promise<Node> {
  if (!text) throw new Error("Input text cannot be empty");
  if (text.length === 1) return { char: text, freq: 1 };

  const freqMap = new Map<string, number>();
  const totalChunks = Math.ceil(text.length / CHUNK_SIZE);

  for (let i = 0; i < text.length; i += CHUNK_SIZE) {
    for (const ch of text.slice(i, i + CHUNK_SIZE)) {
      freqMap.set(ch, (freqMap.get(ch) || 0) + 1);
    }
    const progress = ((i + CHUNK_SIZE) / text.length) * 30;
    onProgress?.(Math.min(30, Math.floor(progress)));
    if ((i / CHUNK_SIZE + 1) % PROGRESS_UPDATE_FREQUENCY === 0) {
      await new Promise(r => setTimeout(r, 0));
    }
  }

  onProgress?.(40);
  const nodes: Node[] = Array.from(freqMap, ([char, freq]) => ({ char, freq }))
    .sort((a, b) => a.freq - b.freq);

  onProgress?.(50);
  const totalNodes = nodes.length;
  let processed = 0;

  while (nodes.length > 1) {
    const left = nodes.shift()!;
    const right = nodes.shift()!;
    const newNode: Node = { freq: left.freq + right.freq, left, right };

    let low = 0, high = nodes.length;
    while (low < high) {
      const mid = (low + high) >>> 1;
      if (nodes[mid].freq <= newNode.freq) low = mid + 1;
      else high = mid;
    }
    nodes.splice(low, 0, newNode);
    processed += 2;

    if (processed % 100 === 0 || nodes.length === 1) {
      const treeProgress = Math.min(40, (processed / totalNodes) * 40);
      onProgress?.(50 + treeProgress);
      await new Promise(r => setTimeout(r, 0));
    }
  }

  onProgress?.(100);
  return nodes[0];
}

// Generates Huffman codes from the tree, returning a map of characters to their codes.
export function generateCodes(node: Node, prefix = '', map = new Map<string, string>()): Map<string, string> {
  if (node.char && !node.left && !node.right) {
    map.set(node.char, prefix || '0');
    return map;
  }
  if (node.left) generateCodes(node.left, prefix + '0', map);
  if (node.right) generateCodes(node.right, prefix + '1', map);
  return map;
}

// Encodes the input text using the provided Huffman codes, returning the encoded binary string.
export function encode(text: string, codes: Map<string, string>): string {
  if (!text) return '';
  const result: string[] = [];
  const isLarge = text.length > 500000;
  const chunkSize = isLarge ? 10000 : CHUNK_SIZE;

  for (let i = 0; i < text.length; i += chunkSize) {
    const chunkCodes: string[] = [];
    for (const ch of text.slice(i, i + chunkSize)) {
      const code = codes.get(ch);
      if (!code) throw new Error(`No Huffman code found for '${ch}'`);
      chunkCodes.push(code);
    }
    result.push(chunkCodes.join(''));
  }

  return result.join('');
}

// Asynchronously encodes the input text using the provided Huffman codes, reporting progress.
export async function encodeAsync(
  text: string,
  codes: Map<string, string>,
  onProgress?: (progress: number) => void
): Promise<string> {
  if (!text) return '';
  const result: string[] = [];
  const totalChunks = Math.ceil(text.length / CHUNK_SIZE);

  for (let i = 0; i < text.length; i += CHUNK_SIZE) {
    const chunkCodes: string[] = [];
    for (const ch of text.slice(i, i + CHUNK_SIZE)) {
      const code = codes.get(ch);
      if (!code) throw new Error(`No Huffman code found for '${ch}'`);
      chunkCodes.push(code);
    }
    result.push(chunkCodes.join(''));

    const progress = ((i + CHUNK_SIZE) / text.length) * 100;
    onProgress?.(Math.min(100, Math.floor(progress)));
    if ((i / CHUNK_SIZE + 1) % (PROGRESS_UPDATE_FREQUENCY * 2) === 0) {
      await new Promise(r => setTimeout(r, 0));
    }
  }

  return result.join('');
}

// Decodes the encoded string using the Huffman tree, returning the original text.
export function decode(encoded: string, root: Node): string {
  if (!encoded) return '';
  if (root.char && !root.left && !root.right) return root.char.repeat(encoded.length);

  const result: string[] = [];
  let node = root;

  for (let i = 0; i < encoded.length; i++) {
    node = encoded[i] === '0' ? node.left! : node.right!;
    if (!node) throw new Error('Invalid encoded string');
    if (node.char) {
      result.push(node.char);
      node = root;
    }
  }

  return result.join('');
}

// Asynchronously decodes the encoded string using the Huffman tree, reporting progress.
export async function decodeAsync(
  encoded: string,
  root: Node,
  onProgress?: (progress: number) => void
): Promise<string> {
  if (!encoded) return '';
  if (root.char && !root.left && !root.right) return root.char.repeat(encoded.length);

  const result: string[] = [];
  let node = root;
  const len = encoded.length;
  const step = Math.max(1000, Math.floor(len / 200));

  for (let i = 0; i < len; i++) {
    node = encoded[i] === '0' ? node.left! : node.right!;
    if (!node) throw new Error('Invalid encoded string');
    if (node.char) {
      result.push(node.char);
      node = root;
    }
    if (i % step === 0) {
      onProgress?.(Math.floor((i / len) * 100));
      if (i % (step * 2) === 0) await new Promise(r => setTimeout(r, 0));
    }
  }

  onProgress?.(100);
  return result.join('');
}