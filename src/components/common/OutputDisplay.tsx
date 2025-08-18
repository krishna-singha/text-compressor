import type { OutputBlockType } from "@/types/component.types";
import VirtualizedText from './VirtualizedText';
import { useMemo } from 'react';
import { FiCheck, FiCopy, FiDownload } from 'react-icons/fi';
import { formatSize } from "@/core/utils/file-size-formatter";
import { bitStringToUint8Array } from '@/core/utils/binary-converter';

const OutputBlock = ({
  title,
  content,
  isCopied,
  onCopy,
  onDownload,
  color,
}: OutputBlockType) => {
  const isLargeContent = content.length > 50000;
  
  const actualByteSize = useMemo(() => {
  if (/^[01]+$/.test(content)) {
    // Binary string case (any length)
    try {
      return bitStringToUint8Array(content).data.length;
    } catch {
      console.warn("Failed to convert content to binary, using text encoding instead.");
    }
  }

  // Fallback: treat as normal text
  return new TextEncoder().encode(content).length;
}, [content]);


  return (
    <div className="w-full overflow-hidden rounded-lg shadow-sm bg-background-secondary">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-background-tertiary border-b border-border-light gap-2">
        <h2 className="text-base sm:text-lg font-semibold text-text-primary flex items-center gap-2 flex-wrap sm:flex-nowrap">
          <div
            className={`w-3 h-3 rounded-full ${color.includes('emerald') ? 'bg-emerald-500' : 'bg-pink-500'}`}
          />
          {title}
        </h2>

        <div className="flex gap-3 flex-nowrap">
          {!isLargeContent && (
            <button
              type="button"
              aria-label="Copy to clipboard"
              onClick={onCopy}
              className={`btn-base rounded-lg transition-all hover:scale-105 active:scale-95
                ${isCopied
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'bg-background-secondary hover:bg-background-quaternary text-text-tertiary hover:text-text-primary border border-border-default'
                } 
                px-2 py-1 text-xs sm:px-3 sm:py-2 sm:text-sm flex items-center`}
            >
              {isCopied ? (
                <>
                  <FiCheck className="w-4 h-4 mr-1" />
                  Copied!
                </>
              ) : (
                <>
                  <FiCopy className="w-4 h-4 mr-1" />
                  Copy
                </>
              )}
            </button>
          )}

          {isLargeContent && (
            <div className="text-xs sm:text-sm text-text-tertiary bg-background-secondary px-2 py-1 rounded-lg border border-border-default whitespace-nowrap">
              Too large to copy ({formatSize(actualByteSize)})
            </div>
          )}

          <button
            type="button"
            aria-label="Download content"
            onClick={onDownload}
            className="btn-base btn-secondary px-2 py-1 sm:px-3 sm:py-2 text-xs sm:text-sm hover:scale-105 active:scale-95 transition-transform flex items-center"
          >
            <FiDownload className="w-4 h-4 mr-1" />
            Download
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="relative">
        <div className="p-4 bg-background-elevated-secondary max-h-80 sm:max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-border-heavy scrollbar-track-transparent">
          <VirtualizedText 
            content={content}
            className={color}
            maxLines={50}
          />
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-background-elevated-secondary to-transparent pointer-events-none" />
      </div>

      {/* Footer */}
      <div className="px-4 py-2 bg-background-tertiary border-t border-border-light text-xs sm:text-sm text-text-quaternary flex flex-row justify-between gap-1 sm:gap-0">
        <span>{content.length.toLocaleString()} characters</span>
        <span>{formatSize(actualByteSize)} actual size</span>
      </div>
    </div>
  );
}

export default OutputBlock;
