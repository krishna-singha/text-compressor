// Huffman algorithm specific types
export type Node = {
  char?: string;
  freq: number;
  left?: Node;
  right?: Node;
};

export type HuffmanNode = Node; // Alias for consistency

export type CompressionResult = {
  compressedData: string;
  recoveryKey: string;
  tree: Node;
  originalSize: number;
  compressedSize: number;
  compressionRatio: number;
};

export type CompressionProgress = {
  stage: string;
  progress: number;
};

export type CompressionOptions = {
  chunkSize?: number;
  enableProgress?: boolean;
  validateResult?: boolean;
};
