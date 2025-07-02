import { FiAlertCircle } from 'react-icons/fi';

export default function DecompressionSection() {
  return (
    <div className="space-y-8">
      <div className="card">
        <h2 className="text-3xl font-bold gradient-text mb-6">How to Decompress Files</h2>

        <div className="space-y-6">
          <div className="flex items-start space-x-4">
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-sm">1</div>
            <div className="w-full">
              <h3 className="text-lg font-semibold text-text-primary mb-2">Load Compressed Data</h3>
              <p className="text-text-tertiary">
                Upload your <code className="px-2 py-1 bg-background-tertiary rounded text-text-blue">.huff</code> file or paste the binary string directly.
                The system automatically validates input to ensure it contains only valid binary digits (0s and 1s) and provides
                detailed error messages for invalid formats.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-sm">2</div>
            <div className="w-full">
              <h3 className="text-lg font-semibold text-text-primary mb-2">Load Recovery Key</h3>
              <p className="text-text-tertiary">
                Upload your recovery key file or paste the Base64-encoded key directly. 
                The system intelligently auto-detects the format (new binary or legacy text) and supports seamless
                backward compatibility with older recovery keys, ensuring all your compressed files remain accessible.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-sm">3</div>
            <div className="w-full">
              <h3 className="text-lg font-semibold text-text-primary mb-2">Click Decompress</h3>
              <p className="text-text-tertiary">
                The original text will be perfectly reconstructed using advanced tree traversal with comprehensive error checking, 
                input validation, and automatic integrity verification. The decompression process includes multiple validation
                layers to ensure data accuracy and provide clear feedback on any issues. For large compressed files, 
                async processing with progress tracking ensures smooth operation without blocking the interface.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-yellow-500/10 border-yellow-500/30">
        <div className="flex items-center mb-4">
          <FiAlertCircle className="w-6 h-6 text-yellow-400 mr-3" />
          <h3 className="text-lg font-semibold text-yellow-200">Important Notes</h3>
        </div>
        <ul className="space-y-2 text-text-tertiary">
          <li>• Both the compressed file AND recovery key are required for decompression</li>
          <li>• The recovery key must match the compressed file (from the same compression session)</li>
          <li>• New binary recovery keys are 75% smaller than legacy text format</li>
          <li>• Automatic format detection ensures compatibility with both old and new recovery keys</li>
          <li>• Built-in integrity validation guarantees accurate reconstruction or clear error reporting</li>
          <li>• Large files (30MB+) are processed with chunked async operations and progress indicators</li>
          <li>• All processing is done locally in your browser for maximum privacy and security</li>
        </ul>
      </div>
    </div>
  );
}
