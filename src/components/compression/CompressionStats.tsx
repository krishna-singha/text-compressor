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
    <div className="w-full max-w-4xl mt-8 mx-auto">
      <div className="bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border border-emerald-500/20 p-4 sm:p-6 rounded-lg shadow-sm">
        
        {/* Header */}
        <h3 className="text-lg sm:text-xl font-bold text-text-primary mb-4 flex items-center flex-wrap gap-2 justify-center sm:justify-start">
          <FiZap className="text-emerald-400 text-xl sm:text-2xl" />
          Compression Statistics
        </h3>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          
          <div className="flex flex-col items-center p-2">
            <p className="text-xl sm:text-2xl font-bold text-emerald-400 truncate">{formatSize(originalSize)}</p>
            <p className="text-sm sm:text-base text-text-tertiary truncate">Original Size</p>
          </div>
          
          <div className="flex flex-col items-center p-2">
            <p className="text-xl sm:text-2xl font-bold text-blue-400 truncate">{formatSize(compressedSize)}</p>
            <p className="text-sm sm:text-base text-text-tertiary truncate">Compressed Size</p>
          </div>
          
          <div className="flex flex-col items-center p-2">
            <p className="text-xl sm:text-2xl font-bold text-purple-400 truncate">{ratio.toFixed(1)}%</p>
            <p className="text-sm sm:text-base text-text-tertiary truncate">Space Saved</p>
          </div>
          
          <div className="flex flex-col items-center p-2">
            <p className="text-xl sm:text-2xl font-bold text-pink-400 truncate">{uniqueChars}</p>
            <p className="text-sm sm:text-base text-text-tertiary truncate">Unique Characters</p>
          </div>

        </div>
      </div>
    </div>
  );
});

CompressionStats.displayName = 'CompressionStats';

export default CompressionStats;
