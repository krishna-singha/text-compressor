import { Node } from "@/types/huffman.types";

// Optimized chunked processing for large files
const CHUNK_SIZE = 10000; // Reduced chunk size for better memory management and responsiveness
const PROGRESS_UPDATE_FREQUENCY = 5; // Update progress every 5 chunks instead of 10

export function buildHuffmanTree(text: string): Node {
  // Handle edge cases
  if (!text) throw new Error("Input text cannot be empty");
  if (text.length === 1) {
    // Special case for single character
    return { char: text, freq: 1 };
  }

  // Step 1: Count frequency of each character (optimized for large files)
  const freqMap = new Map<string, number>();
  
  // Process in chunks to avoid blocking the UI for large files
  for (let i = 0; i < text.length; i += CHUNK_SIZE) {
    const chunk = text.slice(i, i + CHUNK_SIZE);
    for (const ch of chunk) {
      freqMap.set(ch, (freqMap.get(ch) || 0) + 1);
    }
  }

  // Step 2: Create initial heap (array of nodes) - sorted once initially
  const nodes: Node[] = [...freqMap.entries()]
    .map(([char, freq]) => ({ char, freq }))
    .sort((a, b) => a.freq - b.freq);

  // Step 3: Build the Huffman Tree using optimized insertion
  while (nodes.length > 1) {
    // Take two nodes with smallest frequencies (already sorted)
    const left = nodes.shift()!;
    const right = nodes.shift()!;

    // Create a new parent node
    const newNode: Node = {
      freq: left.freq + right.freq,
      left,
      right,
    };

    // Binary search for insertion position (more efficient)
    let low = 0, high = nodes.length;
    while (low < high) {
      const mid = Math.floor((low + high) / 2);
      if (nodes[mid].freq <= newNode.freq) {
        low = mid + 1;
      } else {
        high = mid;
      }
    }
    nodes.splice(low, 0, newNode);
  }

  // Final node is the root of the Huffman Tree
  return nodes[0];
}

// Async version for large files
export async function buildHuffmanTreeAsync(
  text: string, 
  onProgress?: (progress: number) => void
): Promise<Node> {
  // Handle edge cases
  if (!text) throw new Error("Input text cannot be empty");
  if (text.length === 1) {
    return { char: text, freq: 1 };
  }

  // Step 1: Count frequency of each character with progress reporting
  const freqMap = new Map<string, number>();
  const totalChunks = Math.ceil(text.length / CHUNK_SIZE);
  
  for (let i = 0; i < text.length; i += CHUNK_SIZE) {
    const chunk = text.slice(i, i + CHUNK_SIZE);
    for (const ch of chunk) {
      freqMap.set(ch, (freqMap.get(ch) || 0) + 1);
    }
    
    // Report progress
    const currentChunk = Math.floor(i / CHUNK_SIZE) + 1;
    onProgress?.(Math.floor((currentChunk / totalChunks) * 30)); // 30% for frequency analysis
    
    // Allow event loop to breathe more frequently for large files
    if (currentChunk % PROGRESS_UPDATE_FREQUENCY === 0) { // Use constant for better control
      await new Promise(resolve => setTimeout(resolve, 0));
    }
  }

  onProgress?.(40); // Frequency analysis complete

  // Step 2: Create initial heap
  const nodes: Node[] = [...freqMap.entries()]
    .map(([char, freq]) => ({ char, freq }))
    .sort((a, b) => a.freq - b.freq);

  onProgress?.(50); // Initial sorting complete

  // Step 3: Build tree with progress reporting
  const totalNodes = nodes.length;
  let processedNodes = 0;

  while (nodes.length > 1) {
    const left = nodes.shift()!;
    const right = nodes.shift()!;

    const newNode: Node = {
      freq: left.freq + right.freq,
      left,
      right,
    };

    // Binary search insertion
    let low = 0, high = nodes.length;
    while (low < high) {
      const mid = Math.floor((low + high) / 2);
      if (nodes[mid].freq <= newNode.freq) {
        low = mid + 1;
      } else {
        high = mid;
      }
    }
    nodes.splice(low, 0, newNode);

    processedNodes += 2;
    
    // Report progress (50% to 90% for tree building)
    if (processedNodes % 100 === 0 || nodes.length === 1) {
      const treeProgress = (processedNodes / totalNodes) * 40;
      onProgress?.(50 + Math.min(treeProgress, 40));
      
      // Allow event loop to breathe for large trees
      await new Promise(resolve => setTimeout(resolve, 0));
    }
  }

  onProgress?.(100); // Complete
  return nodes[0];
}

export function generateCodes(node: Node, prefix = '', map = new Map<string, string>()): Map<string, string> {
  // Handle single character case (leaf node without children)
  if (node.char && !node.left && !node.right) {
    map.set(node.char, prefix || '0'); // Use '0' as default for single character
    return map;
  }
  
  if (node.char) {
    map.set(node.char, prefix);
  } else {
    if (node.left) generateCodes(node.left, prefix + '0', map);
    if (node.right) generateCodes(node.right, prefix + '1', map);
  }
  return map;
}

export function encode(text: string, codes: Map<string, string>): string {
  if (!text) return '';
  
  // For very large files, use streaming approach with smaller chunks
  const textLength = text.length;
  const isVeryLarge = textLength > 500000; // 500KB threshold
  const chunkSize = isVeryLarge ? 10000 : CHUNK_SIZE; // Smaller chunks for very large files
  
  const result: string[] = [];
  
  // Process in chunks for better performance with large files
  for (let i = 0; i < textLength; i += chunkSize) {
    const chunk = text.slice(i, i + chunkSize);
    const chunkResults: string[] = [];
    
    for (const ch of chunk) {
      const code = codes.get(ch);
      if (code === undefined) {
        throw new Error(`No Huffman code found for character: '${ch}'`);
      }
      chunkResults.push(code);
    }
    
    result.push(chunkResults.join(''));
    
    // For very large files, hint at garbage collection
    if (isVeryLarge && i % (chunkSize * 20) === 0) {
      // Allow garbage collection and event loop breathing
      if (typeof window !== 'undefined' && 'gc' in window) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (window as any).gc();
      }
    }
  }
  
  return result.join('');
}

// Async version for large files
export async function encodeAsync(
  text: string, 
  codes: Map<string, string>,
  onProgress?: (progress: number) => void
): Promise<string> {
  if (!text) return '';
  
  const result: string[] = [];
  const textLength = text.length;
  const totalChunks = Math.ceil(textLength / CHUNK_SIZE);
  
  for (let i = 0; i < textLength; i += CHUNK_SIZE) {
    const chunk = text.slice(i, i + CHUNK_SIZE);
    const chunkResults: string[] = [];
    
    for (const ch of chunk) {
      const code = codes.get(ch);
      if (code === undefined) {
        throw new Error(`No Huffman code found for character: '${ch}'`);
      }
      chunkResults.push(code);
    }
    
    result.push(chunkResults.join(''));
    
    // Report progress
    const currentChunk = Math.floor(i / CHUNK_SIZE) + 1;
    onProgress?.(Math.floor((currentChunk / totalChunks) * 100));
    
    // Allow event loop to breathe more frequently
    if (currentChunk % (PROGRESS_UPDATE_FREQUENCY * 2) === 0) { // Less frequent than frequency counting
      await new Promise(resolve => setTimeout(resolve, 0));
    }
  }
  
  return result.join('');
}

export function decode(encoded: string, root: Node): string {
  if (!encoded) return '';
  
  // Handle single character tree case
  if (root.char && !root.left && !root.right) {
    return root.char.repeat(encoded.length);
  }
  
  // For large encoded strings, use array for better performance
  const result: string[] = [];
  let node = root;
  const encodedLength = encoded.length;
  
  for (let i = 0; i < encodedLength; i++) {
    const bit = encoded[i];
    if (bit !== '0' && bit !== '1') {
      throw new Error(`Invalid bit: ${bit}`);
    }
    
    node = bit === '0' ? node.left! : node.right!;
    
    if (!node) {
      throw new Error('Invalid encoded string: reached null node');
    }
    
    if (node.char) {
      result.push(node.char);
      node = root;
    }
  }
  
  return result.join('');
}

// Async version for large files
export async function decodeAsync(
  encoded: string, 
  root: Node,
  onProgress?: (progress: number) => void
): Promise<string> {
  if (!encoded) return '';
  
  // Handle single character tree case
  if (root.char && !root.left && !root.right) {
    return root.char.repeat(encoded.length);
  }
  
  const result: string[] = [];
  let node = root;
  const encodedLength = encoded.length;
  const progressStep = Math.max(1000, Math.floor(encodedLength / 200)); // More frequent progress updates
  
  for (let i = 0; i < encodedLength; i++) {
    const bit = encoded[i];
    if (bit !== '0' && bit !== '1') {
      throw new Error(`Invalid bit: ${bit}`);
    }
    
    node = bit === '0' ? node.left! : node.right!;
    
    if (!node) {
      throw new Error('Invalid encoded string: reached null node');
    }
    
    if (node.char) {
      result.push(node.char);
      node = root;
    }
    
    // Report progress and allow event loop to breathe more frequently
    if (i % progressStep === 0) {
      onProgress?.(Math.floor((i / encodedLength) * 100));
      
      if (i % (progressStep * 2) === 0) { // Reduced frequency for better performance
        await new Promise(resolve => setTimeout(resolve, 0));
      }
    }
  }
  
  onProgress?.(100);
  return result.join('');
}