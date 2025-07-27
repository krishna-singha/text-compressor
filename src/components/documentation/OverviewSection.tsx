import { FiCode, FiDownload, FiInfo, FiShield, FiUnlock, FiZap } from 'react-icons/fi';

export default function OverviewSection() {
  return (
    <div className="space-y-8">
      <div className="card">
        <h2 className="text-3xl font-bold gradient-text mb-6">What is Huffman Compression?</h2>
        <p className="text-text-secondary text-lg leading-relaxed mb-6">
          Huffman coding is a lossless data compression algorithm that assigns variable-length codes to characters
          based on their frequency of occurrence. Characters that appear more frequently are assigned shorter codes,
          while less frequent characters receive longer codes. Our implementation features cutting-edge optimizations
          including binary search tree construction, compact binary serialization, chunked processing for large files,
          async operations with progress tracking, and comprehensive validation for maximum efficiency and reliability.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="p-6 bg-background-tertiary rounded-lg border border-border-light">
            <div className="flex items-center mb-4">
              <FiShield className="w-6 h-6 text-emerald-400 mr-3" />
              <h3 className="text-xl font-semibold text-text-primary">Lossless Compression</h3>
            </div>
            <p className="text-text-tertiary">
              No data is lost during compression and decompression. The original text can be perfectly reconstructed
              with built-in round-trip validation that automatically verifies compression accuracy before returning results.
            </p>
          </div>

          <div className="p-6 bg-background-tertiary rounded-lg border border-border-light">
            <div className="flex items-center mb-4">
              <FiZap className="w-6 h-6 text-blue-400 mr-3" />
              <h3 className="text-xl font-semibold text-text-primary">Optimized Performance</h3>
            </div>
            <p className="text-text-tertiary">
              Uses binary search insertion for O(log n) Huffman tree construction, ultra-compact binary serialization 
              that produces recovery keys 75% smaller than text-based formats, and advanced chunked processing with 
              async operations for large files (30MB+) upto 100MB with real-time progress tracking and automatic format detection for backward compatibility.
            </p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="text-2xl font-bold gradient-text mb-6">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: FiCode, title: "Large File Optimization", desc: "Chunked processing and async operations handle 30MB+ upto 100MB files with real-time progress tracking" },
            { icon: FiUnlock, title: "Recovery Keys", desc: "Ultra-compact Base64-encoded keys that are 75% smaller with automatic format detection" },
            { icon: FiDownload, title: "Multiple Export Formats", desc: "Download compressed files, recovery keys, or complete ZIP bundles" },
            { icon: FiInfo, title: "Real-time Tree Visualization", desc: "Interactive Huffman tree display with detailed algorithm insights" },
            { icon: FiZap, title: "Client-Side Processing", desc: "100% local processing with progress indicators - no server required, maximum privacy" },
            { icon: FiShield, title: "Data Integrity Checks", desc: "Automatic round-trip testing and comprehensive validation ensures perfect reconstruction" },
          ].map((feature, idx) => (
            <div key={idx} className="flex items-start space-x-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center">
                <feature.icon className="w-5 h-5 text-text-accent" />
              </div>
              <div className='w-full'>
                <h3 className="font-semibold text-text-primary mb-2">{feature.title}</h3>
                <p className="text-text-tertiary text-sm">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
