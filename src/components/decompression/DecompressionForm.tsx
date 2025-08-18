"use client";

import { DragEvent, useState, useCallback, useRef, useMemo } from 'react';
import LazyHuffmanTree from "@/components/visualization/LazyHuffmanTree";
import OutputDisplay from "@/components/common/OutputDisplay";
import ToggleUploadButton from "@/components/common/ToggleUploadButton";
import DebouncedTextarea from "@/components/common/DebouncedTextarea";
import DecompressionStats from "./DecompressionStats";
import { decode, decodeAsync } from "@/core/algorithms/huffman-compression";
import { parseRecoveryKey } from "@/core/algorithms/huffman-tree";
import type { Node } from "@/types/huffman.types";
import { FiFile, FiKey, FiUnlock, FiUpload } from 'react-icons/fi';
import { IoCheckmark, IoClose } from "react-icons/io5";

const MAX_ENCODED_FILE_SIZE = 100 * 1024 * 1024;  // 100mb
const MAX_KEY_FILE_SIZE = 5 * 1024 * 1024;  // 5mb

export default function DecompressionForm() {
  const [encodedInput, setEncodedInput] = useState("");
  const [recoveryKey, setRecoveryKey] = useState("");
  const [decodedOutput, setDecodedOutput] = useState("");
  const [treeRoot, setTreeRoot] = useState<Node | null>(null);
  const [isCopied, setIsCopied] = useState<'decoded' | 'key' | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadingStage, setLoadingStage] = useState('');

  const [toUploadEncoded, setToUploadEncoded] = useState(true);
  const [toUploadKey, setToUploadKey] = useState(true);
  const [isUploadingKey, setIsUploadingKey] = useState(false);
  const [isUploadedEncoded, setIsUploadedEncoded] = useState(false);
  const [isUploadedKey, setIsUploadedKey] = useState(false);
  const [isUploadingEncoded, setIsUploadingEncoded] = useState(false);
  const [encodedFilename, setEncodedFilename] = useState('');
  const [keyFilename, setKeyFilename] = useState('');

  const cancelRef = useRef({ cancelled: false });
  const cancelDecompression = () => {
    cancelRef.current.cancelled = true;
  };

  const isLargeFile = useMemo(() => encodedInput.length > 50000, [encodedInput]);

  const encodedBitInfo = useMemo(() => ({
    bits: encodedInput.length,
    loaded: encodedInput.length > 0,
  }), [encodedInput]);

  const recoveryKeyInfo = useMemo(() => ({
    length: recoveryKey.length,
    loaded: recoveryKey.length > 0,
  }), [recoveryKey]);

  const handleCopy = useCallback((content: string, key: 'decoded' | 'key') => {
    navigator.clipboard.writeText(content);
    setIsCopied(key);
    setTimeout(() => setIsCopied(null), 2000);
  }, []);

  const handleDownload = useCallback((filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }, []);

  const handleDecompress = useCallback(async () => {
    const trimmedEncoded = encodedInput.trim();
    const trimmedKey = recoveryKey.trim();

    if (!trimmedEncoded || !trimmedKey) {
      alert("Please provide BOTH encoded text and key.");
      return;
    }

    if (!/^[01]+$/.test(trimmedEncoded)) {
      alert("Encoded text must contain only 0s and 1s.");
      return;
    }

    setIsLoading(true);
    cancelRef.current.cancelled = false;
    setLoadingProgress(0);
    setLoadingStage('Initializing...');

    try {
      setLoadingStage('Parsing recovery key...');
      setLoadingProgress(20);

      const tree = parseRecoveryKey(trimmedKey);
      setTreeRoot(tree);

      setLoadingStage('Decoding data...');
      setLoadingProgress(40);

      let plain: string;

      if (isLargeFile) {
        plain = await decodeAsync(trimmedEncoded, tree, (progress) => {
          if (cancelRef.current.cancelled) throw new Error('Cancelled');
          const percent = Math.floor(progress * 50);
          const totalProgress = Math.min(90, 40 + percent);
          setLoadingProgress(totalProgress);
          setLoadingStage(progress < 0.5 ? 'Decoding data...' : 'Finalizing output...');
        });
      } else {
        plain = decode(trimmedEncoded, tree);
        setLoadingProgress(90);
      }

      if (cancelRef.current.cancelled) throw new Error('Cancelled');
      if (!plain) throw new Error('Decoding resulted in empty output');

      setDecodedOutput(plain);
      setLoadingProgress(100);
      setLoadingStage('Complete!');
    } catch (err) {
      console.error(err);
      alert(`Failed to decode: ${err instanceof Error ? err.message : 'Unknown error'}`);
      setDecodedOutput("");
      setTreeRoot(null);
      setIsCopied(null);
    } finally {
      setIsLoading(false);
      setLoadingProgress(0);
      setLoadingStage('');
    }
  }, [encodedInput, recoveryKey, isLargeFile]);

  const handleEncodedUploadToggle = useCallback(() => {
    cancelDecompression();
    setToUploadEncoded(prev => !prev);
    setEncodedInput('');
    setIsUploadedEncoded(false);
    setEncodedFilename('');
    setDecodedOutput('');
    setTreeRoot(null);
  }, []);

  const handleKeyUploadToggle = useCallback(() => {
    cancelDecompression();
    setToUploadKey(prev => !prev);
    setRecoveryKey('');
    setIsUploadedKey(false);
    setKeyFilename('');
    setDecodedOutput('');
    setTreeRoot(null);
  }, []);

  const handleEncodedFile = useCallback((file: File) => {
    if (file.size > MAX_ENCODED_FILE_SIZE) {
      alert("Encoded file exceeds 100MB limit.");
      return;
    }

    setIsUploadingEncoded(true);
    const reader = new FileReader();
    reader.onload = () => {
      const buffer = reader.result as ArrayBuffer;
      const uint8 = new Uint8Array(buffer);
      const bitString = Array.from(uint8, byte => byte.toString(2).padStart(8, '0')).join('');
      setEncodedInput(bitString);
      setEncodedFilename(file.name);
      setIsUploadedEncoded(true);
      setIsUploadingEncoded(false);
    };
    reader.onerror = () => {
      console.error("Failed to read encoded file.");
      alert("Error reading file.");
      setIsUploadingEncoded(false);
    };
    reader.readAsArrayBuffer(file);
  }, []);

  const handleKeyFile = useCallback((file: File) => {
    if (file.size > MAX_KEY_FILE_SIZE) {
      alert("Key file exceeds 5MB limit.");
      return;
    }

    setIsUploadingKey(true);
    file.text().then(text => {
      setRecoveryKey(text.trim());
      setKeyFilename(file.name);
      setIsUploadedKey(true);
    }).catch(err => {
      console.error("Failed to read key file:", err);
      alert("Error reading key file.");
    }).finally(() => setIsUploadingKey(false));
  }, []);

  const handleDropEncoded = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    file?.name.endsWith('.huff') ? handleEncodedFile(file) : alert("Please drop a valid .huff file.");
  }, [handleEncodedFile]);

  const handleDropKey = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    file?.type === 'text/plain' ? handleKeyFile(file) : alert("Please drop a valid .txt file.");
  }, [handleKeyFile]);

  const handleClearEncoded = useCallback(() => {
    cancelDecompression();
    setEncodedInput('');
    setTreeRoot(null);
    setIsCopied(null);
    setIsUploadedEncoded(false);
    setEncodedFilename('');
    setDecodedOutput('');
  }, []);

  const handleClearKey = useCallback(() => {
    cancelDecompression();
    setRecoveryKey('');
    setTreeRoot(null);
    setIsCopied(null);
    setIsUploadedKey(false);
    setKeyFilename('');
    setDecodedOutput('');
  }, []);


  return (
    <div className="py-6 flex flex-col items-center w-full mx-auto">
      {/* Input Sections */}
      <section className="w-full space-y-8 mx-auto max-w-4xl">
        {/* Encoded Input Section */}
        <div className="bg-background-secondary border border-border-light rounded-[0.75rem] p-2 sm:p-6 md:p-8">
          <ToggleUploadButton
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
                <DebouncedTextarea
                  className="input-base resize-none h-64 font-mono text-sm"
                  placeholder="Paste your Huffman-encoded bit-string (0s and 1s)..."
                  value={encodedInput}
                  onChange={setEncodedInput}
                  delay={500}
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
              <div
                onDrop={handleDropEncoded}
                onDragOver={(e: DragEvent<HTMLDivElement>) => e.preventDefault()}
                className="flex flex-col items-center justify-center h-64 p-4 md:p-8 rounded-xl border-2 border-dashed border-border-default hover:border-border-accent transition-all duration-300 group"
              >

                {isUploadingEncoded ? (
                  <div className="flex flex-col items-center">
                    <div className="spinner mb-3" />
                    <p className="text-text-secondary text-sm">Reading file...</p>
                  </div>
                ) : !isUploadedEncoded ? (
                  <div className="text-center">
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
                  </div>
                ) : (
                  <div className="flex items-center gap-4 p-4 bg-background-tertiary rounded-lg border border-border-default w-full max-w-fit">
                    <div className='flex items-center gap-2 w-[calc(100%-3rem)]'>
                      <div className="w-6 h-6 md:w-10 md:h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                        <FiFile className="w-3 h-3 md:w-5 md:h-5 text-white" />
                      </div>
                      <div className="w-[calc(100%-2rem)]">
                        <p className="text-sm font-medium text-text-primary truncate">{encodedFilename}</p>
                        <p className="text-[0.5rem] sm:text-sm text-text-tertiary">Compressed file loaded</p>
                      </div>
                    </div>
                    <button
                      onClick={handleClearEncoded}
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

        {/* Recovery Key Section */}
        <div className="bg-background-secondary border border-border-light rounded-[0.75rem] p-2 sm:p-6 md:p-8">
          <ToggleUploadButton
            heading="Recovery Key"
            type=".txt"
            toUpload={toUploadKey}
            onToggle={handleKeyUploadToggle}
          />

          <div className="mt-6">
            {isUploadingKey ? (
              <div className="flex flex-col items-center">
                <div className="spinner mb-3" />
                <p className="text-text-secondary text-sm">Reading file...</p>
              </div>
            ) : !toUploadKey ? (
              <div className="space-y-4">
                <label className="block text-sm font-medium text-text-secondary">
                  Enter recovery key
                </label>
                <DebouncedTextarea
                  className="input-base resize-none h-64 font-mono text-sm"
                  placeholder="Paste your recovery key here..."
                  value={recoveryKey}
                  onChange={setRecoveryKey}
                  delay={500}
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
              <div
                onDrop={handleDropKey}
                onDragOver={(e: DragEvent<HTMLDivElement>) => e.preventDefault()}
                className="flex flex-col items-center justify-center h-64 p-4 md:p-8 rounded-xl border-2 border-dashed border-border-default hover:border-border-accent transition-all duration-300 group"
              >
                {!isUploadedKey ? (
                  <div className="text-center">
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
                  </div>
                ) : (
                  <div className="flex items-center gap-4 p-4 bg-background-tertiary rounded-lg border border-border-default w-full max-w-fit">
                    <div className='flex items-center gap-2 w-[calc(100%-3rem)]'>
                      <div className="w-6 h-6 md:w-10 md:h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
                        <FiKey className="w-3 h-3 md:w-5 md:h-5 text-white" />
                      </div>
                      <div className="w-[calc(100%-2rem)]">
                        <p className="text-sm font-medium text-text-primary truncate">{keyFilename}</p>
                        <p className="text-[0.5rem] sm:text-sm text-text-tertiary">Recovery key loaded</p>
                      </div>
                    </div>
                    <button
                      onClick={handleClearKey}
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

      {/* Decompress Button */}
      <div className="mt-8 flex flex-col items-center">
        <button
          onClick={handleDecompress}
          disabled={isLoading || !encodedInput.trim() || !recoveryKey.trim()}
          className="btn-base btn-primary text-lg px-12 py-4 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden"
        >
          {isLoading ? (
            <div className="flex flex-col items-center">
              <div className="flex items-center mb-2">
                <div className="spinner mr-3" />
                Decompressing...
              </div>
              {loadingProgress > 0 && (
                <div className="w-full">
                  <div className="text-xs text-center mb-1">
                    {loadingStage} ({loadingProgress}%)
                  </div>
                  <div className="w-full bg-background-secondary rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${loadingProgress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <FiUnlock className="mr-3 group-hover:scale-125 transition-transform" />
              Decompress Text
            </>
          )}
        </button>

        {encodedInput.length > 50000 && !isLoading && (
          <p className="text-sm text-text-tertiary mt-2 text-center">
            Large file detected ({Math.floor(encodedInput.length / 8000)} KB compressed) -
            processing will show progress
          </p>
        )}
      </div>

      {/* Output */}
      {decodedOutput && (
        <div className="w-full max-w-4xl mt-8 space-y-6">
          <DecompressionStats
            encodedBits={encodedInput.length}
            decodedChars={decodedOutput.length}
          />
          <OutputDisplay
            title="Decompressed Text"
            content={decodedOutput}
            isCopied={isCopied === 'decoded'}
            onCopy={() => decodedOutput.length <= 10000 ? handleCopy(decodedOutput, 'decoded') : null}
            onDownload={() => handleDownload('decompressed.txt', decodedOutput)}
            color="text-emerald-400"
          />
        </div>
      )}

      {/* Huffman Tree Visualization */}
      {decodedOutput && treeRoot && (
        <LazyHuffmanTree root={treeRoot} />
      )}
    </div>
  );
}
