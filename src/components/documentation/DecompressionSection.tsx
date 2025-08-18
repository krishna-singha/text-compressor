import { FiAlertCircle } from "react-icons/fi";

export default function DecompressionSection() {
  const steps = [
    {
      step: "1",
      title: "Load Compressed Data",
      desc: (
        <>
          Upload your{" "}
          <code className="px-1 py-0.5 bg-background-tertiary rounded text-text-blue text-xs sm:text-sm">
            .huff
          </code>{" "}
          file or paste the binary string directly. The system automatically validates input to ensure it contains only
          valid binary digits (0s and 1s) and provides detailed error messages for invalid formats.
        </>
      ),
    },
    {
      step: "2",
      title: "Load Recovery Key",
      desc: (
        <>
          Upload your recovery key file or paste the Base64-encoded key directly. The system intelligently auto-detects the
          format (new binary or legacy text) and supports seamless backward compatibility with older recovery keys,
          ensuring all your compressed files remain accessible.
        </>
      ),
    },
    {
      step: "3",
      title: "Click Decompress",
      desc: (
        <>
          The original text will be perfectly reconstructed using advanced tree traversal with comprehensive error
          checking, input validation, and automatic integrity verification. The decompression process includes multiple
          validation layers to ensure data accuracy and provide clear feedback on any issues. For large compressed files,
          async processing with progress tracking ensures smooth operation without blocking the interface.
        </>
      ),
    },
  ];

  return (
    <div className="space-y-8">
      {/* Steps Card */}
      <div className="card p-4 sm:p-6 md:p-8">
        <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold gradient-text mb-4 sm:mb-6">
          How to Decompress Files
        </h2>

        <div className="space-y-6">
          {steps.map(({ step, title, desc }) => (
            <div key={step} className="flex flex-col sm:flex-row items-start sm:space-x-4">
              <div className="flex gap-2">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-sm mb-2 sm:mb-0">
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

      {/* Important Notes Card */}
      <div className="card bg-yellow-500/10 border border-yellow-500/30 p-4 sm:p-6 md:p-8">
  <div className="flex items-center mb-3 sm:mb-4">
    <FiAlertCircle className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400 mr-2 sm:mr-3 flex-shrink-0" />
    <h3 className="text-sm sm:text-lg font-semibold text-yellow-200">Important Notes</h3>
  </div>
  <ul className="space-y-3 text-text-tertiary text-xs sm:text-sm list-disc list-outside pl-5 sm:pl-6">
    <li>Both the compressed file AND recovery key are required for decompression</li>
    <li>The recovery key must match the compressed file (from the same compression session)</li>
    <li>Built-in integrity validation guarantees accurate reconstruction or clear error reporting</li>
    <li>Large files (30MB+) up to 100MB are processed with chunked async operations and progress indicators</li>
    <li>All processing is done locally in your browser for maximum privacy and security</li>
  </ul>
</div>

    </div>
  );
}
