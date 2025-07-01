import type { OutputBlockType } from "@/types";
import { motion } from 'framer-motion';
import { FiCheck, FiCopy, FiDownload } from 'react-icons/fi';

const OutputBlock = ({
  title,
  content,
  isCopied,
  onCopy,
  onDownload,
  color,
}: OutputBlockType) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full card overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-background-tertiary border-b border-border-light">
        <h2 className="text-lg font-semibold text-text-primary flex items-center">
          <div className={`w-3 h-3 rounded-full mr-3 ${color.includes('emerald') ? 'bg-emerald-500' : 'bg-pink-500'}`} />
          {title}
        </h2>

        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="button"
            aria-label="Copy to clipboard"
            onClick={onCopy}
            className={`btn-base px-3 py-2 text-sm rounded-lg transition-all ${isCopied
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
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="button"
            aria-label="Download content"
            onClick={onDownload}
            className="btn-base btn-secondary px-3 py-2 text-sm"
          >
            <FiDownload className="w-4 h-4 mr-1" />
            Download
          </motion.button>
        </div>
      </div>

      {/* Content */}
      <div className="relative">
        <div className="p-4 bg-background-elevated-secondary max-h-80 overflow-y-auto scrollbar-thin scrollbar-thumb-border-heavy scrollbar-track-transparent">
          <pre className={`text-sm font-mono break-all whitespace-pre-wrap leading-relaxed ${color}`}>
            {content}
          </pre>
        </div>

        {/* Fade gradient at bottom when scrollable */}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-background-elevated-secondary to-transparent pointer-events-none" />
      </div>

      {/* Footer with content stats */}
      <div className="px-4 py-2 bg-background-tertiary border-t border-border-light">
        <div className="flex justify-between items-center text-xs text-text-quaternary">
          <span>{content.length.toLocaleString()} characters</span>
          <span>{Math.ceil(content.length / 1024)}KB estimated size</span>
        </div>
      </div>
    </motion.div>
  );
}

export default OutputBlock;