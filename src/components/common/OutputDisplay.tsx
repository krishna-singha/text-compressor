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
  
  // Calculate actual byte size - try binary conversion for compressed data, fallback to text encoding
  const actualByteSize = useMemo(() => {
    if (content.length > 100 && /^[01]+$/.test(content)) {
      try {
        return bitStringToUint8Array(content).length;
      } catch {
        console.warn('Failed to convert content to binary, using text encoding instead.');
      }
    }
    return new TextEncoder().encode(content).length;
  }, [content]);
  return (
    <div className="w-full card overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-background-tertiary border-b border-border-light">
        <h2 className="text-lg font-semibold text-text-primary flex items-center">
          <div className={`w-3 h-3 rounded-full mr-3 ${color.includes('emerald') ? 'bg-emerald-500' : 'bg-pink-500'}`} />
          {title}
        </h2>

        <div className="flex gap-2">
          {/* Hide copy button for large content to prevent browser issues */}
          {!isLargeContent && (
            <button
              type="button"
              aria-label="Copy to clipboard"
              onClick={onCopy}
              className={`btn-base px-3 py-2 text-sm rounded-lg transition-all hover:scale-105 active:scale-95 ${isCopied
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'bg-background-secondary hover:bg-background-quaternary text-text-tertiary hover:text-text-primary border border-border-default'
                }`}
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
            <div className="text-sm text-text-tertiary bg-background-secondary px-3 py-2 rounded-lg border border-border-default">
              Too large to copy ({formatSize(actualByteSize)})
            </div>
          )}

          <button
            type="button"
            aria-label="Download content"
            onClick={onDownload}
            className="btn-base btn-secondary px-3 py-2 text-sm hover:scale-105 active:scale-95 transition-transform"
          >
            <FiDownload className="w-4 h-4 mr-1" />
            Download
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="relative">
        <div className="p-4 bg-background-elevated-secondary max-h-80 overflow-y-auto scrollbar-thin scrollbar-thumb-border-heavy scrollbar-track-transparent">
          <VirtualizedText 
            content={content}
            className={color}
            maxLines={50}
          />
        </div>

        {/* Fade gradient at bottom when scrollable */}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-background-elevated-secondary to-transparent pointer-events-none" />
      </div>

      {/* Footer with content stats */}
      <div className="px-4 py-2 bg-background-tertiary border-t border-border-light">
        <div className="flex justify-between items-center text-xs text-text-quaternary">
          <span>{content.length.toLocaleString()} characters</span>
          <span>{formatSize(actualByteSize)} actual size</span>
        </div>
      </div>
    </div>
  );
}

export default OutputBlock;