export default function CompressionSection() {
  const steps = [
    {
      step: "1",
      title: "Input Your Text",
      desc: (
        <>
          Either type directly into the text area or upload a{" "}
          <code className="px-1 py-0.5 bg-background-tertiary rounded text-text-accent text-xs sm:text-sm">
            .txt
          </code>{" "}
          file. The system validates that text is at least 10 characters long and contains at least 2 different characters
          for effective compression. Comprehensive input validation prevents common errors and provides helpful feedback.
        </>
      ),
    },
    {
      step: "2",
      title: "Click Compress",
      desc: (
        <>
          The optimized algorithm analyzes character frequencies, builds a Huffman tree using efficient binary search insertion
          (O(log n) performance), generates compressed output, and automatically performs round-trip validation testing
          to guarantee perfect reconstruction before returning results. For large files (30MB+), the system uses chunked
          processing with real-time progress indicators to prevent UI blocking.
        </>
      ),
    },
    {
      step: "3",
      title: "Download Results",
      desc: (
        <>
          You&apos;ll receive two essential outputs: the compressed binary file (.huff) and an ultra-compact Base64-encoded recovery key.
          The new binary format produces recovery keys that are 75% smaller than previous text-based formats.
          Download files individually or as a complete ZIP bundle for easy storage and sharing.
        </>
      ),
    },
  ];

  return (
    <div className="space-y-8">
      {/* Steps Card */}
      <div className="card p-4 sm:p-6 md:p-8">
        <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold gradient-text mb-4 sm:mb-6">
          How to Compress Text
        </h2>

        <div className="space-y-6">
          {steps.map(({ step, title, desc }) => (
            <div key={step} className="flex flex-col sm:flex-row items-start sm:space-x-4">
              <div className="flex gap-2">
                <div className="flex-shrink-0 w-8 h-8 sm:w-8 sm:h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-sm sm:text-sm mb-2 sm:mb-0">
                  {step}
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-text-primary mb-1 sm:mb-2 sm:hidden">{title}</h3>
              </div>
              <div className="w-full">
                <h3 className="text-lg sm:text-xl font-semibold text-text-primary mb-1 sm:mb-2 hidden sm:block">{title}</h3>
                <p className="text-text-tertiary text-sm sm:text-base leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Example Card */}
      <div className="card p-4 sm:p-6 md:p-8">
        <h3 className="text-xl sm:text-2xl font-bold text-text-primary mb-4">Example</h3>
        <div className="space-y-4">
          <div>
            <h4 className="text-xs sm:text-sm font-medium text-text-secondary mb-1 sm:mb-2">Input Text:</h4>
            <pre className="p-3 sm:p-4 bg-background-elevated-secondary rounded-lg text-text-accent font-mono text-xs sm:text-sm overflow-x-auto">
              Hello World! This is a sample text for compression.
            </pre>
          </div>

          <div>
            <h4 className="text-xs sm:text-sm font-medium text-text-secondary mb-1 sm:mb-2">Compressed Output (binary):</h4>
            <pre className="p-3 sm:p-4 bg-background-elevated-secondary rounded-lg text-emerald-400 font-mono text-xs sm:text-sm overflow-x-auto break-all">
              110001011001001010011110010101000011101001111011100010111000111110111110111110000000110111001010...
            </pre>
          </div>

          <div>
            <h4 className="text-xs sm:text-sm font-medium text-text-secondary mb-1 sm:mb-2">Recovery Key (Binary Base64):</h4>
            <pre className="p-3 sm:p-4 bg-background-elevated-secondary rounded-lg text-pink-400 font-mono text-xs sm:text-sm overflow-x-auto">
              AAABaAFoAWUBbAFvAUIBIAF3AXIBZAFmAXM...
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
