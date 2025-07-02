import React, { useMemo } from 'react';

interface VirtualizedTextProps {
  content: string;
  maxLines?: number;
  className?: string;
}

const CHARS_PER_LINE = 80; // Approximate characters per line
const DEFAULT_MAX_LINES = 100;

export default function VirtualizedText({ 
  content, 
  maxLines = DEFAULT_MAX_LINES,
  className = ""
}: VirtualizedTextProps) {
  const { displayContent, isLimited, totalLines } = useMemo(() => {
    if (!content) return { displayContent: '', isLimited: false, totalLines: 0 };
    
    const lines = content.split('\n');
    const totalLines = lines.length;
    
    // If content is reasonable size, show everything
    if (totalLines <= maxLines && content.length <= 50000) {
      return { displayContent: content, isLimited: false, totalLines };
    }
    
    // For very large content, show first portion
    const maxChars = maxLines * CHARS_PER_LINE;
    let truncatedContent = content.slice(0, maxChars);
    
    // Try to break at a reasonable point (newline or space)
    const lastNewline = truncatedContent.lastIndexOf('\n');
    const lastSpace = truncatedContent.lastIndexOf(' ');
    const breakPoint = Math.max(lastNewline, lastSpace);
    
    if (breakPoint > maxChars * 0.8) { // If break point is reasonably close to end
      truncatedContent = truncatedContent.slice(0, breakPoint);
    }
    
    return { 
      displayContent: truncatedContent, 
      isLimited: true, 
      totalLines 
    };
  }, [content, maxLines]);

  return (
    <div className={className}>
      <pre className="text-sm font-mono break-all whitespace-pre-wrap leading-relaxed">
        {displayContent}
      </pre>
      {isLimited && (
        <div className="mt-2 p-2 bg-yellow-500/10 border border-yellow-500/20 rounded text-sm text-yellow-400">
          Content truncated for performance. Showing first {displayContent.length.toLocaleString()} characters.
          Total: {content.length.toLocaleString()} characters ({totalLines} lines).
          Use download to get the complete content.
        </div>
      )}
    </div>
  );
}
