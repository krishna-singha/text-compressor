import React from 'react';
import { FiZap } from 'react-icons/fi';
import { formatSize } from "@/core/utils/file-size-formatter";

interface DecompressionStatsProps {
  encodedBits: number;
  decodedChars: number;
}

const DecompressionStats = React.memo(({ encodedBits, decodedChars }: DecompressionStatsProps) => {
  const compressionRatio = decodedChars > 0 ? ((1 - (encodedBits / 8) / decodedChars) * 100) : 0;
  const compressedSize = Math.ceil(encodedBits / 8);

  return (
    <div className="w-full max-w-4xl mt-8">
      <div className="card bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-500/20">
        <h3 className="text-xl font-bold text-text-primary mb-4 flex items-center">
          <FiZap className="mr-2 text-emerald-400" />
          Decompression Results
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-400">{formatSize(compressedSize)}</p>
            <p className="text-sm text-text-tertiary">Compressed Size</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-emerald-400">{formatSize(decodedChars)}</p>
            <p className="text-sm text-text-tertiary">Decompressed Size</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-400">{compressionRatio.toFixed(1)}%</p>
            <p className="text-sm text-text-tertiary">Space Saved</p>
          </div>
        </div>
      </div>
    </div>
  );
});

DecompressionStats.displayName = 'DecompressionStats';

export default DecompressionStats;
