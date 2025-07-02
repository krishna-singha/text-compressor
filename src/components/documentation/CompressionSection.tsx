export default function CompressionSection() {
  return (
    <div className="space-y-8">
      <div className="card">
        <h2 className="text-3xl font-bold gradient-text mb-6">How to Compress Text</h2>

        <div className="space-y-6">
          <div className="flex items-start space-x-4">
            <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-sm">1</div>
            <div className="w-full">
              <h3 className="text-lg font-semibold text-text-primary mb-2">Input Your Text</h3>
              <p className="text-text-tertiary">
                Either type directly into the text area or upload a <code className="px-2 py-1 bg-background-tertiary rounded text-text-accent">.txt</code> file.
                The system validates that text is at least 10 characters long and contains at least 2 different characters for effective compression.
                Comprehensive input validation prevents common errors and provides helpful feedback.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-sm">2</div>
            <div className="w-full">
              <h3 className="text-lg font-semibold text-text-primary mb-2">Click Compress</h3>
              <p className="text-text-tertiary">
                The optimized algorithm analyzes character frequencies, builds a Huffman tree using efficient binary search insertion
                (O(log n) performance), generates compressed output, and automatically performs round-trip validation testing
                to guarantee perfect reconstruction before returning results. For large files (30MB+), the system uses chunked 
                processing with real-time progress indicators to prevent UI blocking.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-sm">3</div>
            <div className="w-full">
              <h3 className="text-lg font-semibold text-text-primary mb-2">Download Results</h3>
              <p className="text-text-tertiary">
                You&apos;ll receive two essential outputs: the compressed binary file (.huff) and an ultra-compact Base64-encoded recovery key.
                The new binary format produces recovery keys that are 75% smaller than previous text-based formats.
                Download files individually or as a complete ZIP bundle for easy storage and sharing.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="text-2xl font-bold text-text-primary mb-4">Example</h3>
        <div className="space-y-4">
          <div>
            <h4 className="text-sm font-medium text-text-secondary mb-2">Input Text:</h4>
            <pre className="p-4 bg-background-elevated-secondary rounded-lg text-text-accent font-mono overflow-x-auto">
              Hello World! This is a sample text for compression.
            </pre>
          </div>

          <div>
            <h4 className="text-sm font-medium text-text-secondary mb-2">Compressed Output (binary):</h4>
            <pre className="p-4 bg-background-elevated-secondary rounded-lg text-emerald-400 font-mono text-sm overflow-x-auto break-all">
              110001011001001010011110010101000011101001111011100010111000111110111110111110000000110111001010...
            </pre>
          </div>

          <div>
            <h4 className="text-sm font-medium text-text-secondary mb-2">Recovery Key (Binary Base64):</h4>
            <pre className="p-4 bg-background-elevated-secondary rounded-lg text-pink-400 font-mono text-sm overflow-x-auto">
              AAABaAFoAWUBbAFvAUIBIAF3AXIBZAFmAXM...
            </pre>
            <p className="text-xs text-text-tertiary mt-2">
              New binary format - 75% smaller than legacy text format
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
