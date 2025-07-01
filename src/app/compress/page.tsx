'use client';

import HuffmanTree from '@/components/HuffmanTree';
import OutputBlock from '@/components/OutputBlock';
import ToggleUploadBtn from '@/components/ToggleUploadBtn';
import { buildHuffmanTree, encode, generateCodes } from '@/lib/huffman';
import { serializeTree } from '@/lib/preorderTree';
import { bitStringToUint8Array } from '@/lib/uint8Array';
import type { Node } from '@/types';
import { AnimatePresence, motion } from 'framer-motion';
import JSZip from 'jszip';
import { ChangeEvent, DragEvent, useState } from 'react';
import { FiArchive, FiDownload, FiUpload, FiZap } from 'react-icons/fi';
import { IoCheckmark, IoClose, IoDocumentText } from "react-icons/io5";


const Compressor = () => {
  const [textInput, setTextInput] = useState('');
  const [encodedOutput, setEncodedOutput] = useState('');
  const [recoveryKey, setRecoveryKey] = useState('');
  const [treeRoot, setTreeRoot] = useState<Node | null>(null);
  const [isCopied, setIsCopied] = useState<'encoded' | 'key' | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [filename, setFilename] = useState('');
  const [toUpload, setToUpload] = useState(false);
  const [isUploaded, setIsUploaded] = useState(false);

  const handleCopy = (payload: string, tag: 'encoded' | 'key') => {
    navigator.clipboard.writeText(payload);
    setIsCopied(tag);
    setTimeout(() => setIsCopied(null), 2_000);
  };

  const handleDownload = (name: string, payload: string, binary = false) => {
    const data = binary ? bitStringToUint8Array(payload) : payload;
    const blob = new Blob([data], { type: binary ? 'application/octet-stream' : 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleCompress = async () => {
    if (textInput.trim().length < 10) {
      alert('Please enter at least 10 characters.');
      return;
    }
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 50));
    try {

      const tree = buildHuffmanTree(textInput);
      const codes = generateCodes(tree);
      const bits = encode(textInput, codes);
      setEncodedOutput(bits);
      setRecoveryKey(serializeTree(tree).replace(/\n/g, '/n').replace(/\s+/g, '/s'));
      setTreeRoot(tree);
    }
    catch (error) {
      console.error('Compression error:', error);
      alert('An error occurred during compression. Please try again.');
      setEncodedOutput('');
      setRecoveryKey('');
      setTreeRoot(null);
      setIsCopied(null);
    }
    finally {
      setIsLoading(false);
    }
  };

  const onFile = (file: File) => file.text().then(setTextInput);
  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFile(file);
      setFilename(file.name);
      setIsUploaded(true);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files?.[0]) onFile(e.dataTransfer.files[0]);
    setFilename(e.dataTransfer.files[0].name);
    setIsUploaded(true);
  };

  const compressedBytes = encodedOutput ? bitStringToUint8Array(encodedOutput).length : 0;
  const originalBytes = new TextEncoder().encode(textInput).length;
  const ratio = originalBytes ? (compressedBytes / originalBytes * 100).toFixed(2) : null;

  const sizeOptimise = (byte: number) => {
    if (byte < 1024) return `${byte} B`;
    if (byte < 1024 * 1024) return `${(byte / 1024).toFixed(2)} KB`;
    return `${(byte / (1024 * 1024)).toFixed(2)} MB`;
  }

  const handleClear = () => {
    setTextInput('');
    setRecoveryKey('');
    setEncodedOutput('');
    setTreeRoot(null);
    setIsCopied(null);
    setIsUploaded(false);
    setFilename('');
  }

  const handleToggleUpload = () => {
    setToUpload(!toUpload);
    handleClear();
  }

  const handleDownloadZip = async () => {
    if (!encodedOutput || !recoveryKey) return;

    const zip = new JSZip();
    zip.file("compressed.huff", bitStringToUint8Array(encodedOutput));
    zip.file("recovery_key.txt", recoveryKey);

    const blob = await zip.generateAsync({ type: "blob" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'compressed_bundle.zip';
    link.click();
    URL.revokeObjectURL(url);
  };


  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-background-secondary relative overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-br from-emerald-500/5 to-blue-500/5 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-gradient-to-tr from-purple-500/5 to-pink-500/5 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: '2s' }} />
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
            <span className="text-text-primary">Compressor</span>
          </h1>
          <p className="text-lg text-text-tertiary max-w-2xl mx-auto leading-relaxed">
            Transform your text files into efficient compressed formats. Upload a <code className="px-2 py-1 bg-background-tertiary rounded text-text-accent">.txt</code> file
            or paste content directly to get started with lossless compression.
          </p>
        </motion.div>

        {/* Main Content */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full max-w-4xl"
        >
          <ToggleUploadBtn
            heading="Text Input"
            type=".txt"
            toUpload={toUpload}
            onToggle={handleToggleUpload}
          />

          <div className="card mt-6">
            {!toUpload ? (
              <div className="space-y-4">
                <label className="block text-sm font-medium text-text-secondary">
                  Enter your text content
                </label>
                <textarea
                  className="input-base resize-none h-64 font-mono text-sm"
                  placeholder="Type or paste your text here... (minimum 10 characters required)"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                />
                <div className="flex justify-between items-center text-sm text-text-quaternary">
                  <span>{textInput.length} characters</span>
                  {textInput.length >= 10 && (
                    <span className="text-text-status-success flex items-center">
                      <IoCheckmark className="mr-1" />
                      Ready to compress
                    </span>
                  )}
                </div>
              </div>
            ) : (
              <motion.div
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                className="flex flex-col items-center justify-center h-64 p-8 rounded-xl border-2 border-dashed border-border-default hover:border-border-accent transition-all duration-300 group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {!isUploaded ? (
                  <AnimatePresence>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="text-center"
                    >
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <FiUpload className="w-8 h-8 text-text-accent" />
                      </div>
                      <p className="text-lg text-text-secondary mb-2">Drop your .txt file here</p>
                      <p className="text-sm text-text-quaternary mb-4">or</p>
                      <label className="btn-base btn-primary cursor-pointer">
                        <FiArchive className="mr-2" />
                        Browse Files
                        <input
                          type="file"
                          accept=".txt"
                          className="hidden"
                          onChange={handleFileInput}
                          aria-label="Upload a text file"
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
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center">
                      <IoDocumentText className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-text-primary">{filename}</p>
                      <p className="text-sm text-text-tertiary">File uploaded successfully</p>
                    </div>
                    <button
                      onClick={handleClear}
                      className="w-8 h-8 rounded-full bg-background-secondary hover:bg-red-500/20 flex items-center justify-center transition-colors group"
                    >
                      <IoClose className="w-5 h-5 text-text-tertiary group-hover:text-red-400" />
                    </button>
                  </motion.div>
                )}
              </motion.div>
            )}
          </div>
        </motion.section>

        {/* Compress Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8"
        >
          <button
            onClick={handleCompress}
            disabled={isLoading || textInput.trim().length < 10}
            className="btn-base btn-primary text-lg px-12 py-4 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            {isLoading ? (
              <>
                <div className="spinner mr-3" />
                Compressing...
              </>
            ) : (
              <>
                <FiZap className="mr-3 group-hover:scale-125 transition-transform" />
                Compress Text
              </>
            )}
          </button>
        </motion.div>

        {/* Compression Stats */}
        {ratio && encodedOutput && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-6 p-6 rounded-xl bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border border-emerald-500/20"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-text-primary">{sizeOptimise(originalBytes)}</div>
                <div className="text-sm text-text-tertiary">Original Size</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-text-primary">{sizeOptimise(compressedBytes)}</div>
                <div className="text-sm text-text-tertiary">Compressed Size</div>
              </div>
              <div>
                <div className="text-2xl font-bold gradient-text">{ratio}%</div>
                <div className="text-sm text-text-tertiary">Compression Ratio</div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Output Blocks */}
        <AnimatePresence>
          {encodedOutput && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-4xl mt-8 space-y-6"
            >
              <OutputBlock
                title="Compressed Output"
                content={encodedOutput}
                isCopied={isCopied === 'encoded'}
                onCopy={() => handleCopy(encodedOutput, 'encoded')}
                onDownload={() => handleDownload('compressed.huff', encodedOutput, true)}
                color="text-emerald-400"
              />
              <OutputBlock
                title="Recovery Key"
                content={recoveryKey}
                isCopied={isCopied === 'key'}
                onCopy={() => handleCopy(recoveryKey, 'key')}
                onDownload={() => handleDownload('recovery_key.txt', recoveryKey)}
                color="text-pink-400"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Download ZIP Button */}
        {encodedOutput && recoveryKey && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8"
          >
            <button
              onClick={handleDownloadZip}
              className="btn-base btn-accent text-lg px-8 py-4 rounded-xl group"
            >
              <FiDownload className="mr-3 group-hover:scale-110 transition-transform" />
              Download Complete Bundle (ZIP)
            </button>
          </motion.div>
        )}

        {/* Huffman Tree Visualization */}
        {treeRoot && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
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
}


export default Compressor;