'use client';

import HuffmanTree from "@/components/HuffmanTree";
import OutputBlock from "@/components/OutputBlock";
import ToggleUploadBtn from "@/components/ToggleUploadBtn";
import { decode } from "@/lib/huffman";
import { deserializeTree } from "@/lib/preorderTree";
import type { Node } from "@/types";
import { AnimatePresence, motion } from 'framer-motion';
import { DragEvent, useState } from 'react';
import { FiFile, FiKey, FiUnlock, FiUpload } from 'react-icons/fi';
import { IoCheckmark, IoClose } from "react-icons/io5";

const Decompressor = () => {
  const [encodedInput, setEncodedInput] = useState("");
  const [recoveryKey, setRecoveryKey] = useState("");
  const [decodedOutput, setDecodedOutput] = useState("");
  const [treeRoot, setTreeRoot] = useState<Node | null>(null);
  const [isCopied, setIsCopied] = useState<'decoded' | 'key' | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const [toUploadEncoded, setToUploadEncoded] = useState(false);
  const [toUploadKey, setToUploadKey] = useState(false);

  const [isUploadedEncoded, setIsUploadedEncoded] = useState(false);
  const [isUploadedKey, setIsUploadedKey] = useState(false);

  const [encodedFilename, setEncodedFilename] = useState('');
  const [keyFilename, setKeyFilename] = useState('');

  const handleCopy = (content: string, key: 'decoded' | 'key') => {
    navigator.clipboard.writeText(content);
    setIsCopied(key);
    setTimeout(() => setIsCopied(null), 2000);
  };

  const handleDownload = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDecompress = async () => {
    if (!encodedInput.trim() || !recoveryKey.trim()) {
      alert("Please provide BOTH encoded text and key.");
      return;
    }

    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 50));
    try {
      const [tree] = deserializeTree(recoveryKey.trim());
      setTreeRoot(tree);
      const plain = decode(encodedInput.trim(), tree);
      setDecodedOutput(plain);
    } catch (err) {
      console.error(err);
      alert("Failed to decode. Please ensure the key and encoded text match.");
      setDecodedOutput("");
      setTreeRoot(null);
      setIsCopied(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEncodedUploadToggle = () => {
    setToUploadEncoded(!toUploadEncoded);
    setEncodedInput('');
    setIsUploadedEncoded(false);
    setEncodedFilename('');
  };

  const handleKeyUploadToggle = () => {
    setToUploadKey(!toUploadKey);
    setRecoveryKey('');
    setIsUploadedKey(false);
    setKeyFilename('');
  };

  const handleEncodedFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const buffer = reader.result as ArrayBuffer;
      const uint8 = new Uint8Array(buffer);

      // Convert binary bytes to bit string
      const bitString = Array.from(uint8)
        .map(byte => byte.toString(2).padStart(8, '0'))
        .join('');

      setEncodedInput(bitString);
      setEncodedFilename(file.name);
      setIsUploadedEncoded(true);
    };
    reader.onerror = () => {
      console.error("Failed to read encoded file.");
      alert("Error reading file.");
    };
    reader.readAsArrayBuffer(file);
  };


  const handleKeyFile = (file: File) => {
    file.text().then((text) => {
      setRecoveryKey(text.trim());
      setKeyFilename(file.name);
      setIsUploadedKey(true);
    });
  };

  const handleDropEncoded = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.name.endsWith('.huff')) {
      handleEncodedFile(file);
    } else {
      alert("Please drop a valid .huff file.");
    }
  };

  const handleDropKey = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type === 'text/plain') {
      handleKeyFile(file);
    } else {
      alert("Please drop a valid .txt file.");
    }
  };

  const handleClearEncoded = () => {
    setEncodedInput('');
    setTreeRoot(null);
    setIsCopied(null);
    setIsUploadedEncoded(false);
    setEncodedFilename('');
  }
  const handleClearKey = () => {
    setRecoveryKey('');
    setTreeRoot(null);
    setIsCopied(null);
    setIsUploadedKey(false);
    setKeyFilename('');
  }


  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-background-secondary relative overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-gradient-to-tr from-emerald-500/5 to-cyan-500/5 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 flex flex-col items-center min-h-screen p-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 mt-8"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-4">
            <span className="gradient-text">⚡ Huffman</span>
            <br />
            <span className="text-text-primary">Decompressor</span>
          </h1>
          <p className="text-lg text-text-tertiary max-w-2xl mx-auto leading-relaxed">
            Restore your original text from compressed files. Upload your <code className="px-2 py-1 bg-background-tertiary rounded text-text-accent">.huff</code> file
            and <code className="px-2 py-1 bg-background-tertiary rounded text-text-pink">.txt</code> recovery key to decrypt your content.
          </p>
        </motion.div>

        {/* Input Sections */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full max-w-4xl space-y-8"
        >
          {/* Encoded Input Section */}
          <div className="card">
            <ToggleUploadBtn
              heading="Huffman Bit-string"
              type=".huff"
              toUpload={toUploadEncoded}
              onToggle={handleEncodedUploadToggle}
            />

            <div className="mt-6">
              {!toUploadEncoded ? (
                <div className="space-y-4">
                  <label className="block text-sm font-medium text-text-secondary">
                    Enter compressed bit-string
                  </label>
                  <textarea
                    className="input-base resize-none h-64 font-mono text-sm"
                    placeholder="Paste your Huffman-encoded bit-string (0s and 1s)..."
                    value={encodedInput}
                    onChange={(e) => setEncodedInput(e.target.value)}
                  />
                  <div className="flex justify-between items-center text-sm text-text-quaternary">
                    <span>{encodedInput.length} bits</span>
                    {encodedInput.length > 0 && (
                      <span className="text-text-status-success flex items-center">
                        <IoCheckmark className="mr-1" />
                        Bit-string loaded
                      </span>
                    )}
                  </div>
                </div>
              ) : (
                <motion.div
                  onDrop={handleDropEncoded}
                  onDragOver={(e) => e.preventDefault()}
                  className="flex flex-col items-center justify-center h-64 p-8 rounded-xl border-2 border-dashed border-border-default hover:border-border-accent transition-all duration-300 group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {!isUploadedEncoded ? (
                    <AnimatePresence>
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="text-center"
                      >
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <FiFile className="w-8 h-8 text-text-blue" />
                        </div>
                        <p className="text-lg text-text-secondary mb-2">Drop your .huff file here</p>
                        <p className="text-sm text-text-quaternary mb-4">or</p>
                        <label className="btn-base btn-primary cursor-pointer">
                          <FiUpload className="mr-2" />
                          Browse Files
                          <input
                            type="file"
                            accept=".huff"
                            className="hidden"
                            onChange={(e) => e.target.files?.[0] && handleEncodedFile(e.target.files[0])}
                          />
                        </label>
                      </motion.div>
                    </AnimatePresence>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center gap-4 p-4 bg-background-tertiary rounded-lg border border-border-default"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                        <FiFile className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-text-primary">{encodedFilename}</p>
                        <p className="text-sm text-text-tertiary">Compressed file loaded</p>
                      </div>
                      <button
                        onClick={handleClearEncoded}
                        className="w-8 h-8 rounded-full bg-background-secondary hover:bg-red-500/20 flex items-center justify-center transition-colors group"
                      >
                        <IoClose className="w-5 h-5 text-text-tertiary group-hover:text-red-400" />
                      </button>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </div>
          </div>

          {/* Recovery Key Section */}
          <div className="card">
            <ToggleUploadBtn
              heading="Recovery Key"
              type=".txt"
              toUpload={toUploadKey}
              onToggle={handleKeyUploadToggle}
            />

            <div className="mt-6">
              {!toUploadKey ? (
                <div className="space-y-4">
                  <label className="block text-sm font-medium text-text-secondary">
                    Enter recovery key
                  </label>
                  <textarea
                    className="input-base resize-none h-64 font-mono text-sm"
                    placeholder="Paste your recovery key here..."
                    value={recoveryKey}
                    onChange={(e) => setRecoveryKey(e.target.value)}
                  />
                  <div className="flex justify-between items-center text-sm text-text-quaternary">
                    <span>{recoveryKey.length} characters</span>
                    {recoveryKey.length > 0 && (
                      <span className="text-text-status-success flex items-center">
                        <IoCheckmark className="mr-1" />
                        Recovery key loaded
                      </span>
                    )}
                  </div>
                </div>
              ) : (
                <motion.div
                  onDrop={handleDropKey}
                  onDragOver={(e) => e.preventDefault()}
                  className="flex flex-col items-center justify-center h-64 p-8 rounded-xl border-2 border-dashed border-border-default hover:border-border-accent transition-all duration-300 group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {!isUploadedKey ? (
                    <AnimatePresence>
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="text-center"
                      >
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <FiKey className="w-8 h-8 text-text-emerald" />
                        </div>
                        <p className="text-lg text-text-secondary mb-2">Drop your .txt key file here</p>
                        <p className="text-sm text-text-quaternary mb-4">or</p>
                        <label className="btn-base btn-secondary cursor-pointer">
                          <FiUpload className="mr-2" />
                          Browse Files
                          <input
                            type="file"
                            accept=".txt"
                            className="hidden"
                            onChange={(e) => e.target.files?.[0] && handleKeyFile(e.target.files[0])}
                          />
                        </label>
                      </motion.div>
                    </AnimatePresence>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center gap-4 p-4 bg-background-tertiary rounded-lg border border-border-default"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
                        <FiKey className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-text-primary">{keyFilename}</p>
                        <p className="text-sm text-text-tertiary">Recovery key loaded</p>
                      </div>
                      <button
                        onClick={handleClearKey}
                        className="w-8 h-8 rounded-full bg-background-secondary hover:bg-red-500/20 flex items-center justify-center transition-colors group"
                      >
                        <IoClose className="w-5 h-5 text-text-tertiary group-hover:text-red-400" />
                      </button>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </div>
          </div>
        </motion.section>

        {/* Decompress Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8"
        >
          <button
            onClick={handleDecompress}
            disabled={isLoading || !encodedInput.trim() || !recoveryKey.trim()}
            className="btn-base btn-primary text-lg px-12 py-4 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            {isLoading ? (
              <>
                <div className="spinner mr-3" />
                Decompressing...
              </>
            ) : (
              <>
                <FiUnlock className="mr-3 group-hover:scale-125 transition-transform" />
                Decompress Text
              </>
            )}
          </button>
        </motion.div>

        {/* Output */}
        <AnimatePresence>
          {decodedOutput && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-4xl mt-8"
            >
              <OutputBlock
                title="Decompressed Text"
                content={decodedOutput}
                isCopied={isCopied === 'decoded'}
                onCopy={() => handleCopy(decodedOutput, 'decoded')}
                onDownload={() => handleDownload('decompressed.txt', decodedOutput)}
                color="text-emerald-400"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Huffman Tree Visualization */}
        {treeRoot && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full mt-12 mb-8"
          >
            <div className="card">
              <h3 className="text-2xl font-bold gradient-text mb-6 text-center">
                Huffman Tree Visualization
              </h3>
              <div className="overflow-x-auto flex justify-center">
                <HuffmanTree root={treeRoot} />
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </main>
  );
};

export default Decompressor;
