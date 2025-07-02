import React from 'react';
import { FiZap } from 'react-icons/fi';
import { formatSize } from "@/core/utils/file-size-formatter";

interface CompressionStatsProps {
  originalSize: number;
  compressedSize: number;
  ratio: number;
  uniqueChars: number;
}

const CompressionStats = React.memo(({ 
  originalSize, 
  compressedSize, 
  ratio, 
  uniqueChars 
}: CompressionStatsProps) => {
  return (
    <div className="w-full max-w-4xl mt-8">
      <div className="card bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border-emerald-500/20">
        <h3 className="text-xl font-bold text-text-primary mb-4 flex items-center">
          <FiZap className="mr-2 text-emerald-400" />
          Compression Statistics
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-emerald-400">{formatSize(originalSize)}</p>
            <p className="text-sm text-text-tertiary">Original Size</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-400">{formatSize(compressedSize)}</p>
            <p className="text-sm text-text-tertiary">Compressed Size</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-400">{ratio.toFixed(1)}%</p>
            <p className="text-sm text-text-tertiary">Space Saved</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-pink-400">{uniqueChars}</p>
            <p className="text-sm text-text-tertiary">Unique Characters</p>
          </div>
        </div>
      </div>
    </div>
  );
});

CompressionStats.displayName = 'CompressionStats';

export default CompressionStats;
