"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

import tree from "@/assets/images/tree.png";

export default function DocsPage() {
  const [activeTab, setActiveTab] = useState<"compress" | "decompress">("compress");

  return (
    <main className="max-w-4xl mx-auto px-6 py-12 text-white">
      <section className="mb-10">
        <h1 className="text-3xl font-bold text-emerald-400 mb-6">Documentation</h1>
        <h2 className="text-2xl font-semibold mb-2">Overview</h2>
        <p className="text-gray-300 mb-4">
          This web application implements <strong>Huffman coding</strong>, a lossless data compression algorithm.
          Huffman coding is widely used in compression formats like ZIP and is fundamental in data compression theory.
        </p>
        <p className="text-gray-300">
          The application provides two main functionalities:
        </p>
        <ul className="list-disc list-inside text-gray-300 space-y-1 mt-2 ml-4">
          <li><strong>Compression:</strong> Convert text input into compact binary representation</li>
          <li><strong>Decompression:</strong> Reconstruct original text from compressed binary using a recovery key</li>
        </ul>
      </section>

      {/* Tab Navigation */}
      <div className="mt-8 mb-10 flex justify-center">
        <div className="flex gap-4 bg-background-secondary px-4 py-2 rounded-xl" role="tablist">
          <button
            role="tab"
            aria-selected={activeTab === "compress"}
            onClick={() => setActiveTab("compress")}
            className={`cursor-pointer px-4 py-1 rounded-lg transition-colors ${activeTab === "compress" ? "bg-accent-primary text-white" : "text-gray-400 hover:text-white"}`}
          >
            Compression
          </button>
          <button
            role="tab"
            aria-selected={activeTab === "decompress"}
            onClick={() => setActiveTab("decompress")}
            className={`cursor-pointer px-4 py-1 rounded-lg transition-colors ${activeTab === "decompress" ? "bg-accent-primary text-white" : "text-gray-400 hover:text-white"}`}
          >
            Decompression
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === "compress" && (
          <motion.div
            key="compress"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <CompressionSection />
          </motion.div>
        )}

        {activeTab === "decompress" && (
          <motion.div
            key="decompress"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <DecompressionSection />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Visualization Section */}
      <section className="mt-12 pt-8 border-t border-gray-700">
        <h3 className="text-xl font-medium mb-2">Visualization Features</h3>
        <ul className="list-disc list-inside text-gray-300 space-y-1 ml-4">
          <li>Interactive Huffman tree visualization</li>
          <li>Color-coded nodes:
            <ul className="list-circle list-inside ml-6">
              <li><span className="text-orange-300">Orange</span> - Root node</li>
              <li><span className="text-blue-400">Blue</span> - Internal nodes</li>
              <li><span className="text-green-400">Green</span> - Leaf nodes (characters)</li>
            </ul>
          </li>
          <li>Click any leaf node to highlight its <span className="text-yellow-400">encoding path</span></li>
          <li>Special character representations:
            <ul className="list-circle list-inside ml-6">
              <li><code className="font-source-code-pro text-blue-300">/s</code> - Space character</li>
              <li><code className="font-source-code-pro text-blue-300">/n</code> - Newline character</li>
            </ul>
          </li>
        </ul>

        <div className="mt-4">
          <span>Example of Huffman tree visualization</span>
          <Image
            src={tree}
            alt="Huffman tree visualization showing root, internal, and leaf nodes with color-coded paths"
            className="w-full mt-3"
          />
          <div className="mt-2">
            <p>
              For example, to compress
              <span className="text-blue-300"> Hello</span>:
              <span className="ml-2">H → <code className="text-green-400">11000</code>,</span>
              <span className="ml-2">e → <code className="text-green-400">1011</code>,</span>
              <span className="ml-2">l → <code className="text-green-400">001</code>,</span>
              <span className="ml-2">o → <code className="text-green-400">010</code>, </span>
              So the compressed string will be <code className="text-red-400">110001011001001010</code>.
              If you want to see the path or compressed bit string for a character, just click on a leaf node and you will see a yellow path with its encoding values.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

function CompressionSection() {
  return (
    <>
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Compression Process</h2>
        <p className="text-gray-300 mb-4">
          The compression follows these steps to efficiently encode your text:
        </p>
        <ol className="list-decimal list-inside text-gray-300 space-y-2 ml-4">
          <li><strong>Frequency Analysis:</strong> Calculate occurrence frequency of each character</li>
          <li><strong>Tree Construction:</strong> Build a Huffman tree where:
            <ul className="list-disc list-inside ml-6 mt-1">
              <li>High Frequency characters have shorter codes</li>
              <li>Low Frequency characters have longer codes</li>
            </ul>
          </li>
          <li><strong>Prefix Code Assignment:</strong> Assign unique bit codes for each character.</li>
          <li><strong>Encoding:</strong> Replace input characters with their binary codes.</li>
          <li><strong>Recovery Key Generation:</strong> Create recovery key containing tree structure for decoding</li>
        </ol>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4 text-white">Getting Started with Compression</h2>
        <div className="space-y-6">
          <p className="text-gray-300">To compress text, you can either:</p>
          <ul className="list-disc list-inside text-gray-300 space-y-1 ml-4">
            <li>Type directly into the input text area</li>
            <li>Upload a <small className="font-source-code-pro text-blue-400">.txt</small> file</li>
          </ul>

          <div>
            <h3 className="text-xl font-medium mb-2">Example Input</h3>
            <div className="bg-background-scrim rounded-lg p-4 mb-4 text-sm text-blue-400 overflow-x-auto select-text">
              <small className="block text-gray-500 mb-1">// Sample text to compress</small>
              Hello world from Jupiter.
            </div>
          </div>

          <div>
            <h3 className="text-xl font-medium mb-2">Expected Outputs</h3>
            <p className="text-gray-300 mb-3">
              The compression process generates two outputs:
            </p>

            <div className="bg-background-scrim rounded-lg p-4 mb-4 text-sm text-green-400 overflow-x-auto select-text">
              <small className="block text-gray-500 mb-1">// Compressed binary output (.huff)</small>
              110001011001001010011110010101000011101001111011100010111000111110111110111110000000110111001010
            </div>

            <div className="bg-background-scrim rounded-lg p-4 mb-4 text-sm text-green-400 overflow-x-auto select-text">
              <small className="block text-gray-500 mb-1">// Recovery key (.txt)</small>
              00001i1t1l01o1/s001r01.1e0001H1w01d1f001m1J01u1p
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function DecompressionSection() {
  return (
    <>
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Decompression Process</h2>
        <p className="text-gray-300 mb-4">
          The decompression reconstructs your original text using:
        </p>
        <ol className="list-decimal list-inside text-gray-300 space-y-2 ml-4">
          <li><strong>Tree Reconstruction:</strong> Rebuild the Huffman tree from the recovery key</li>
          <li><strong>Bit-by-Bit Processing:</strong> Traverse the tree according to the compressed bit string</li>
          <li><strong>Character Lookup:</strong> Output characters when reaching leaf nodes</li>
        </ol>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Getting Started with Decompression</h2>
        <div className="space-y-6">
          <p className="text-gray-300">To decompress your data:</p>
          <ol className="list-decimal list-inside text-gray-300 space-y-2 ml-4">
            <li>Paste or upload <small className="font-source-code-pro text-blue-400">.huff</small> file of your compressed binary string</li>
            <li>Paste or upload <small className="font-source-code-pro text-blue-400">.txt</small> file of the corresponding recovery key</li>
            <li>Click "Decompress" to reconstruct your original text</li>
          </ol>

          <div>
            <h3 className="text-xl font-medium mb-2">Requirements</h3>
            <ul className="list-disc list-inside text-gray-300 space-y-1 ml-4">
              <li>The binary input must match the original compressed output</li>
              <li>The recovery key must be the exact one generated during compression</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-medium mb-2">Example Input</h3>
            <div className="bg-background-scrim rounded-lg p-4 mb-4 text-sm text-blue-400 overflow-x-auto select-text">
              <small className="block text-gray-500 mb-1">// Huffman bit-string input</small>
              110001011001001010011110010101000011101001111011100010111000111110111110111110000000110111001010
            </div>

            <div className="bg-background-scrim rounded-lg p-4 mb-4 text-sm text-blue-400 overflow-x-auto select-text">
              <small className="block text-gray-500 mb-1">// Recovery key input</small>
              00001i1t1l01o1/s001r01.1e0001H1w01d1f001m1J01u1p
            </div>
          </div>

          <div>
            <h3 className="text-xl font-medium mb-2">Expected Outputs</h3>
            <p className="text-gray-300 mb-3">The decompression process generates:</p>
            <div className="bg-background-scrim rounded-lg p-4 mb-4 text-sm text-green-400 overflow-x-auto select-text">
              <small className="block text-gray-500 mb-1">// Decompressed text (.txt)</small>
              Hello world from Jupiter.
            </div>
          </div>
        </div>
      </section>
    </>
  )
}