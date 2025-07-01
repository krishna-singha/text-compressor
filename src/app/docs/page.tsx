"use client";

import tree from "@/assets/images/tree.png";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { FiAlertCircle, FiBook, FiCode, FiDownload, FiInfo, FiShield, FiUnlock, FiZap } from 'react-icons/fi';

export default function DocsPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "compress" | "decompress" | "algorithm">("overview");

  const tabs = [
    { id: "overview", label: "Overview", icon: FiInfo },
    { id: "compress", label: "Compression", icon: FiCode },
    { id: "decompress", label: "Decompression", icon: FiUnlock },
    { id: "algorithm", label: "Algorithm", icon: FiBook },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-background-secondary relative overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/3 w-64 h-64 bg-gradient-to-br from-emerald-500/5 to-blue-500/5 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-gradient-to-tr from-purple-500/5 to-pink-500/5 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: '1.5s' }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.section
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
            <span className="gradient-text">Documentation</span>
          </h1>
          <p className="text-xl text-text-tertiary max-w-3xl mx-auto leading-relaxed">
            Learn how to use the Huffman Compressor effectively with detailed guides,
            examples, and technical explanations of the compression algorithm.
          </p>
        </motion.section>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <div className="flex flex-wrap gap-2 p-2 bg-background-secondary rounded-xl border border-border-light" role="tablist">
            {tabs.map((tab) => {
              const IconComponent = tab.icon;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id as "overview" | "compress" | "decompress" | "algorithm")}
                  className={`relative px-6 py-3 rounded-lg transition-all duration-300 flex items-center space-x-2 ${activeTab === tab.id
                      ? "text-text-primary bg-background-tertiary shadow-md"
                      : "text-text-tertiary hover:text-text-primary hover:bg-background-quaternary"
                    }`}
                >
                  <IconComponent className="w-4 h-4" />
                  <span className="font-medium">{tab.label}</span>
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 rounded-lg border border-emerald-500/20"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === "overview" && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <OverviewSection />
            </motion.div>
          )}
          {activeTab === "compress" && (
            <motion.div
              key="compress"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <CompressionSection />
            </motion.div>
          )}
          {activeTab === "decompress" && (
            <motion.div
              key="decompress"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <DecompressionSection />
            </motion.div>
          )}
          {activeTab === "algorithm" && (
            <motion.div
              key="algorithm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <AlgorithmSection />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}

function OverviewSection() {
  return (
    <div className="space-y-8">
      <div className="card">
        <h2 className="text-3xl font-bold gradient-text mb-6">What is Huffman Compression?</h2>
        <p className="text-text-secondary text-lg leading-relaxed mb-6">
          Huffman coding is a lossless data compression algorithm that assigns variable-length codes to characters
          based on their frequency of occurrence. Characters that appear more frequently are assigned shorter codes,
          while less frequent characters receive longer codes.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="p-6 bg-background-tertiary rounded-lg border border-border-light">
            <div className="flex items-center mb-4">
              <FiShield className="w-6 h-6 text-emerald-400 mr-3" />
              <h3 className="text-xl font-semibold text-text-primary">Lossless Compression</h3>
            </div>
            <p className="text-text-tertiary">
              No data is lost during compression and decompression. The original text can be perfectly reconstructed.
            </p>
          </div>

          <div className="p-6 bg-background-tertiary rounded-lg border border-border-light">
            <div className="flex items-center mb-4">
              <FiZap className="w-6 h-6 text-blue-400 mr-3" />
              <h3 className="text-xl font-semibold text-text-primary">Optimal Prefix Codes</h3>
            </div>
            <p className="text-text-tertiary">
              Generates the most efficient prefix-free codes possible for the given character frequencies.
            </p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="text-2xl font-bold text-text-primary mb-6">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: FiCode, title: "Easy Compression", desc: "Simply paste text or upload files to compress" },
            { icon: FiUnlock, title: "Simple Decompression", desc: "Restore original text with the recovery key" },
            { icon: FiDownload, title: "Multiple Formats", desc: "Download as individual files or ZIP bundle" },
            { icon: FiInfo, title: "Visual Learning", desc: "See the Huffman tree structure in real-time" },
            { icon: FiZap, title: "Client-Side Processing", desc: "All operations happen in your browser" },
            { icon: FiShield, title: "Privacy First", desc: "Your data never leaves your device" },
          ].map((feature, idx) => (
            <div key={idx} className="flex items-start space-x-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center">
                <feature.icon className="w-5 h-5 text-text-accent" />
              </div>
              <div>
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

function CompressionSection() {
  return (
    <div className="space-y-8">
      <div className="card">
        <h2 className="text-3xl font-bold gradient-text mb-6">How to Compress Text</h2>

        <div className="space-y-6">
          <div className="flex items-start space-x-4">
            <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-sm">1</div>
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">Input Your Text</h3>
              <p className="text-text-tertiary">
                Either type directly into the text area or upload a <code className="px-2 py-1 bg-background-tertiary rounded text-text-accent">.txt</code> file.
                The text must be at least 10 characters long for compression to work effectively.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-sm">2</div>
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">Click Compress</h3>
              <p className="text-text-tertiary">
                The algorithm will analyze character frequencies, build a Huffman tree, and generate compressed output.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-sm">3</div>
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">Download Results</h3>
              <p className="text-text-tertiary">
                You&apos;ll get two outputs: the compressed binary file and a recovery key. Download them individually or as a ZIP bundle.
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
            <h4 className="text-sm font-medium text-text-secondary mb-2">Recovery Key:</h4>
            <pre className="p-4 bg-background-elevated-secondary rounded-lg text-pink-400 font-mono text-sm overflow-x-auto">
              00001i1t1l01o1/s001r01.1e0001H1w01d1f001m1J01u1p...
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}

function DecompressionSection() {
  return (
    <div className="space-y-8">
      <div className="card">
        <h2 className="text-3xl font-bold gradient-text mb-6">How to Decompress Files</h2>

        <div className="space-y-6">
          <div className="flex items-start space-x-4">
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-sm">1</div>
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">Load Compressed Data</h3>
              <p className="text-text-tertiary">
                Upload your <code className="px-2 py-1 bg-background-tertiary rounded text-text-blue">.huff</code> file or paste the binary string directly.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-sm">2</div>
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">Load Recovery Key</h3>
              <p className="text-text-tertiary">
                Upload your <code className="px-2 py-1 bg-background-tertiary rounded text-text-pink">.txt</code> recovery key file or paste it directly.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-sm">3</div>
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">Click Decompress</h3>
              <p className="text-text-tertiary">
                The original text will be reconstructed and displayed. You can then copy or download it.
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
          <li>• Files compressed with different inputs will have different recovery keys</li>
        </ul>
      </div>
    </div>
  );
}

function AlgorithmSection() {
  return (
    <div className="space-y-8">
      <div className="card">
        <h2 className="text-3xl font-bold gradient-text mb-6">How Huffman Coding Works</h2>

        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-text-primary mb-4">1. Frequency Analysis</h3>
            <p className="text-text-tertiary mb-4">
              Count the frequency of each character in the input text.
            </p>
            <div className="bg-background-elevated-secondary p-4 rounded-lg">
              <pre className="text-text-accent font-mono text-sm">
                {`Text: "hello"
Frequencies: h:1, e:1, l:2, o:1`}
              </pre>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-text-primary mb-4">2. Build Huffman Tree</h3>
            <p className="text-text-tertiary mb-4">
              Create a binary tree where characters with higher frequencies have shorter paths from the root.
            </p>
            <div className="text-center">
              <Image
                src={tree}
                alt="Huffman tree visualization"
                className="max-w-full h-auto rounded-lg border border-border-light"
              />
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-text-primary mb-4">3. Generate Codes</h3>
            <p className="text-text-tertiary mb-4">
              Assign binary codes based on the path from root to each character (left=0, right=1).
            </p>
            <div className="bg-background-elevated-secondary p-4 rounded-lg">
              <pre className="text-text-accent font-mono text-sm">
                {`Character codes:
l: 00
o: 01  
h: 10
e: 11`}
              </pre>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-text-primary mb-4">4. Encode Text</h3>
            <p className="text-text-tertiary mb-4">
              Replace each character with its binary code to create the final compressed output.
            </p>
            <div className="bg-background-elevated-secondary p-4 rounded-lg">
              <pre className="text-text-accent font-mono text-sm">
                {`"hello" → h:10 + e:11 + l:00 + l:00 + o:01
Result: 1011000001`}
              </pre>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="text-2xl font-bold text-text-primary mb-4">Algorithm Complexity</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 bg-background-tertiary rounded-lg">
            <h4 className="font-semibold text-text-primary mb-2">Time Complexity</h4>
            <p className="text-text-tertiary">O(n log n) where n is the number of unique characters</p>
          </div>
          <div className="p-4 bg-background-tertiary rounded-lg">
            <h4 className="font-semibold text-text-primary mb-2">Space Complexity</h4>
            <p className="text-text-tertiary">O(n) for storing the tree and frequency table</p>
          </div>
        </div>
      </div>
    </div>
  );
}