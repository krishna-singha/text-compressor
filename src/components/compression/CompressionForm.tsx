"use client";

import LazyHuffmanTree from '@/components/visualization/LazyHuffmanTree';
import OutputDisplay from '@/components/common/OutputDisplay';
import ToggleUploadButton from '@/components/common/ToggleUploadButton';
import DebouncedTextarea from '@/components/common/DebouncedTextarea';
import CompressionStats from './CompressionStats';
import { buildHuffmanTree, encode, generateCodes, decode, buildHuffmanTreeAsync, encodeAsync } from '@/core/algorithms/huffman-compression';
import { createRecoveryKey } from '@/core/algorithms/huffman-tree';
import { bitStringToUint8Array } from '@/core/utils/binary-converter';
import type { Node } from '@/types/huffman.types';
import JSZip from 'jszip';
import { DragEvent, useState, useCallback, useMemo } from 'react';
import { FiArchive, FiUpload, FiZap } from 'react-icons/fi';
import { IoCheckmark, IoClose, IoDocumentText } from "react-icons/io5";
import { formatSize } from "@/core/utils/file-size-formatter";

export default function CompressionForm() {
  const [textInput, setTextInput] = useState('');
  const [encodedOutput, setEncodedOutput] = useState('');
  const [recoveryKey, setRecoveryKey] = useState('');
  const [treeRoot, setTreeRoot] = useState<Node | null>(null);
  const [isCopied, setIsCopied] = useState<'encoded' | 'key' | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadingStage, setLoadingStage] = useState('');
  const [filename, setFilename] = useState('');
  const [toUpload, setToUpload] = useState(false);
  const [isUploaded, setIsUploaded] = useState(false);

  const handleCopy = useCallback((payload: string, tag: 'encoded' | 'key') => {
    navigator.clipboard.writeText(payload);
    setIsCopied(tag);
    setTimeout(() => setIsCopied(null), 2_000);
  }, []);

  const handleDownload = useCallback((name: string, payload: string, binary = false) => {
    const data = binary ? bitStringToUint8Array(payload) : payload;
    const blob = new Blob([data], { type: binary ? 'application/octet-stream' : 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    link.click();
    URL.revokeObjectURL(url);
  }, []);

  const handleCompress = useCallback(async () => {
    const trimmedInput = textInput.trim();
    
    if (trimmedInput.length < 10) {
      alert('Please enter at least 10 characters.');
      return;
    }
    
    // Check for unique characters
    const uniqueChars = new Set(trimmedInput).size;
    if (uniqueChars < 2) {
      alert('Text must contain at least 2 different characters for effective compression.');
      return;
    }
    
    setIsLoading(true);
    setLoadingProgress(0);
    setLoadingStage('Initializing...');
    
    try {
      const isLargeFile = trimmedInput.length > 50000; // Reduced threshold for async processing
      
      if (isLargeFile) {
        // Use async processing for large files to prevent UI blocking
        setLoadingStage('Analyzing character frequencies...');
        
        const tree = await buildHuffmanTreeAsync(trimmedInput, (progress) => {
          setLoadingProgress(Math.floor(progress * 0.4)); // 40% for tree building
          if (progress < 30) setLoadingStage('Analyzing character frequencies...');
          else if (progress < 90) setLoadingStage('Building compression tree...');
          else setLoadingStage('Finalizing tree structure...');
        });
        
        setLoadingStage('Generating compression codes...');
        setLoadingProgress(40);
        
        const codes = generateCodes(tree);
        
        setLoadingStage('Encoding text...');
        setLoadingProgress(50);
        
        const bits = await encodeAsync(trimmedInput, codes, (progress) => {
          setLoadingProgress(50 + Math.floor(progress * 0.3)); // 30% for encoding
        });
        
        setLoadingStage('Validating compression...');
        setLoadingProgress(80);
        
        // Test round-trip to ensure correctness
        const testDecode = decode(bits, tree);
        if (testDecode !== trimmedInput) {
          throw new Error('Encoding/decoding mismatch - compression failed');
        }
        
        setLoadingStage('Generating recovery key...');
        setLoadingProgress(90);
        
        const recoveryKeyResult = createRecoveryKey(tree);
        
        setLoadingStage('Complete!');
        setLoadingProgress(100);
        
        setEncodedOutput(bits);
        setRecoveryKey(recoveryKeyResult);
        setTreeRoot(tree);
      } else {
        // Use synchronous processing for smaller files
        setLoadingStage('Building compression tree...');
        setLoadingProgress(25);
        
        const tree = buildHuffmanTree(trimmedInput);
        
        setLoadingStage('Generating codes...');
        setLoadingProgress(50);
        
        const codes = generateCodes(tree);
        const bits = encode(trimmedInput, codes);
        
        setLoadingStage('Validating...');
        setLoadingProgress(75);
        
        // Validate that encoding actually worked
        if (!bits || bits.length === 0) {
          throw new Error('Failed to generate encoded output');
        }
        
        // Test round-trip to ensure correctness
        const testDecode = decode(bits, tree);
        if (testDecode !== trimmedInput) {
          throw new Error('Encoding/decoding mismatch - compression failed');
        }
        
        setLoadingStage('Complete!');
        setLoadingProgress(100);
        
        setEncodedOutput(bits);
        setRecoveryKey(createRecoveryKey(tree));
        setTreeRoot(tree);
      }
    }
    catch (error) {
      console.error('Compression error:', error);
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
      alert(`Compression failed: ${errorMessage}. Please try again.`);
      setEncodedOutput('');
      setRecoveryKey('');
      setTreeRoot(null);
      setIsCopied(null);
    } finally {
      setIsLoading(false);
      setLoadingProgress(0);
      setLoadingStage('');
    }
  }, [textInput]);

  const handleZipDownload = useCallback(() => {
    const zip = new JSZip();
    
    // Add compressed binary file
    const binaryData = bitStringToUint8Array(encodedOutput);
    zip.file('compressed.huff', binaryData);
    
    // Add recovery key
    zip.file('recovery-key.txt', recoveryKey);
    
    // Add metadata
    const metadata = {
      originalSize: textInput.length,
      compressedSize: Math.ceil(encodedOutput.length / 8),
      compressionRatio: ((1 - (encodedOutput.length / 8) / textInput.length) * 100).toFixed(2) + '%',
      timestamp: new Date().toISOString(),
      algorithm: 'Huffman Coding (Binary Format)',
      uniqueCharacters: new Set(textInput).size
    };
    zip.file('compression-info.json', JSON.stringify(metadata, null, 2));
    
    zip.generateAsync({ type: 'blob' }).then((blob) => {
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'huffman-compressed.zip';
      link.click();
      URL.revokeObjectURL(url);
    });
  }, [encodedOutput, recoveryKey, textInput]);

  const handleUploadToggle = useCallback(() => {
    setToUpload(!toUpload);
    setTextInput('');
    setIsUploaded(false);
    setFilename('');
  }, [toUpload]);

  const handleFile = useCallback((file: File) => {
    file.text().then((text) => {
      setTextInput(text);
      setFilename(file.name);
      setIsUploaded(true);
    });
  }, []);

  const handleDrop = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type === 'text/plain') {
      handleFile(file);
    } else {
      alert('Please drop a valid .txt file.');
    }
  }, [handleFile]);

  const handleClear = useCallback(() => {
    setTextInput('');
    setEncodedOutput('');
    setRecoveryKey('');
    setTreeRoot(null);
    setIsCopied(null);
    setIsUploaded(false);
    setFilename('');
  }, []);

  const getCompressionStats = useCallback(() => {
    if (!textInput || !encodedOutput) return null;
    
    const originalSize = textInput.length;
    const compressedSize = Math.ceil(encodedOutput.length / 8);
    const ratio = ((1 - compressedSize / originalSize) * 100);
    
    return {
      originalSize,
      compressedSize,
      ratio: ratio > 0 ? ratio : 0,
      uniqueChars: new Set(textInput).size
    };
  }, [textInput, encodedOutput]);

  const compressionStats = useMemo(() => getCompressionStats(), [getCompressionStats]);

  return (
    <>
      {/* Input Section */}
      <section className="w-full max-w-4xl">
        <div className="card">
          <ToggleUploadButton
            heading="Input Text"
            type=".txt"
            toUpload={toUpload}
            onToggle={handleUploadToggle}
          />

          <div className="mt-6">
            {!toUpload ? (
              <div className="space-y-4">
                <label className="block text-sm font-medium text-text-secondary">
                  Enter text to compress
                </label>
                <DebouncedTextarea
                  className="input-base resize-none h-64"
                  placeholder="Type or paste your text here (minimum 10 characters)..."
                  value={textInput}
                  onChange={setTextInput}
                  delay={500}
                />
                <div className="flex justify-between items-center text-sm text-text-quaternary">
                  <span>{formatSize(textInput.length)} ({textInput.length} chars)</span>
                  {textInput.length >= 10 && new Set(textInput).size >= 2 && (
                    <span className="text-text-status-success flex items-center">
                      <IoCheckmark className="mr-1" />
                      Ready for compression
                    </span>
                  )}
                  {textInput.length > 0 && textInput.length < 10 && (
                    <span className="text-text-status-warning">Need {10 - textInput.length} more characters</span>
                  )}
                  {textInput.length >= 10 && new Set(textInput).size < 2 && (
                    <span className="text-text-status-warning">Need more unique characters</span>
                  )}
                </div>
              </div>
            ) : (
              <div
                onDrop={handleDrop}
                onDragOver={(e: DragEvent<HTMLDivElement>) => e.preventDefault()}
                className="flex flex-col items-center justify-center h-64 p-8 rounded-xl border-2 border-dashed border-border-default hover:border-border-accent transition-all duration-300 group"
              >
                {!isUploaded ? (
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <IoDocumentText className="w-8 h-8 text-text-accent" />
                    </div>
                    <p className="text-lg text-text-secondary mb-2">Drop your .txt file here</p>
                    <p className="text-sm text-text-quaternary mb-4">or</p>
                    <label className="btn-base btn-primary cursor-pointer">
                      <FiUpload className="mr-2" />
                      Browse Files
                      <input
                        type="file"
                        accept=".txt"
                        className="hidden"
                        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                      />
                    </label>
                  </div>
                ) : (
                  <div className="flex items-center gap-4 p-4 bg-background-tertiary rounded-lg border border-border-default">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center">
                      <IoDocumentText className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-text-primary">{filename}</p>
                      <p className="text-sm text-text-tertiary">{formatSize(textInput.length)} loaded</p>
                    </div>
                    <button
                      onClick={handleClear}
                      className="w-8 h-8 rounded-full bg-background-secondary hover:bg-red-500/20 flex items-center justify-center transition-colors group"
                    >
                      <IoClose className="w-5 h-5 text-text-tertiary group-hover:text-red-400" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Compress Button */}
      <div className="mt-8 flex flex-col items-center">
        <button
          onClick={handleCompress}
          disabled={isLoading || textInput.trim().length < 10 || new Set(textInput.trim()).size < 2}
          className="btn-base btn-primary text-lg px-12 py-4 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden"
        >
          {isLoading ? (
            <div className="flex flex-col items-center">
              <div className="flex items-center mb-2">
                <div className="spinner mr-3" />
                Compressing...
              </div>
              {loadingProgress > 0 && (
                <div className="w-full">
                  <div className="text-xs text-center mb-1">
                    {loadingStage} ({loadingProgress}%)
                  </div>
                  <div className="w-full bg-background-secondary rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-emerald-500 to-blue-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${loadingProgress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <FiZap className="mr-3 group-hover:scale-125 transition-transform" />
              Compress Text
            </>
          )}
        </button>
        
        {textInput.length > 50000 && !isLoading && (
          <p className="text-sm text-text-tertiary mt-2 text-center">
            Large file detected ({formatSize(textInput.length)}) - processing will show progress
          </p>
        )}
      </div>

      {/* Compression Statistics */}
      {compressionStats && (
        <CompressionStats
          originalSize={compressionStats.originalSize}
          compressedSize={compressionStats.compressedSize}
          ratio={compressionStats.ratio}
          uniqueChars={compressionStats.uniqueChars}
        />
      )}

      {/* Output Sections */}
      {encodedOutput && (
        <div className="w-full max-w-4xl mt-8 space-y-6">
          <OutputDisplay
            title="Compressed Output"
            content={encodedOutput}
            isCopied={isCopied === 'encoded'}
            onCopy={() => encodedOutput.length <= 10000 ? handleCopy(encodedOutput, 'encoded') : null}
            onDownload={() => handleDownload('compressed.huff', encodedOutput, true)}
            color="text-emerald-400"
          />

          <OutputDisplay
            title="Recovery Key"
            content={recoveryKey}
            isCopied={isCopied === 'key'}
            onCopy={() => handleCopy(recoveryKey, 'key')}
            onDownload={() => handleDownload('recovery-key.txt', recoveryKey)}
            color="text-pink-400"
          />

          {/* Download All Button */}
          <div className="flex justify-center">
            <button
              onClick={handleZipDownload}
              className="btn-base btn-secondary flex items-center px-6 py-3 rounded-lg"
            >
              <FiArchive className="mr-2" />
              Download Complete Package (.zip)
            </button>
          </div>
        </div>
      )}

      {/* Huffman Tree Visualization */}
      <LazyHuffmanTree root={treeRoot} />
    </>
  );
}
