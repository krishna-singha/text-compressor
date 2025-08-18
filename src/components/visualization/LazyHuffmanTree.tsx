import React, { Suspense, lazy } from 'react';
import type { Node } from '@/types/huffman.types';

// Lazy load the heavy visualization component
const HuffmanTreeVisualization = lazy(() => import('./HuffmanTreeVisualization'));

interface LazyHuffmanTreeProps {
  root: Node | null;
}

const LoadingSpinner = () => (
  <div className="flex items-center justify-center h-64 bg-background-secondary rounded border">
    <div className="text-center">
      <div className="spinner mx-auto mb-4"></div>
      <p className="text-text-tertiary">Loading tree visualization...</p>
    </div>
  </div>
);

export default function LazyHuffmanTree({ root }: LazyHuffmanTreeProps) {
  if (!root) return null;

  return (
    <div className="w-full mt-12 mb-8">
      <div className="xl:px-10">
        <h3 className="text-2xl font-bold gradient-text mb-6 text-center">
          Huffman Tree Visualization
        </h3>
        <div className="flex justify-center w-full">
          <Suspense fallback={<LoadingSpinner />}>
            <HuffmanTreeVisualization root={root} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
