"use client";

import { useState, useCallback, useMemo, useRef, DragEvent } from 'react';
import JSZip from 'jszip';
import { FiArchive, FiUpload, FiZap } from 'react-icons/fi';
import { IoCheckmark, IoClose, IoDocumentText } from "react-icons/io5";

import LazyHuffmanTree from '@/components/visualization/LazyHuffmanTree';
import OutputDisplay from '@/components/common/OutputDisplay';
import ToggleUploadButton from '@/components/common/ToggleUploadButton';
import DebouncedTextarea from '@/components/common/DebouncedTextarea';
import CompressionStats from './CompressionStats';

import { buildHuffmanTree, encode, generateCodes, decode, buildHuffmanTreeAsync, encodeAsync } from '@/core/algorithms/huffman-compression';
import { createRecoveryKey } from '@/core/algorithms/huffman-tree';
import { bitStringToUint8Array } from '@/core/utils/binary-converter';
import { formatSize } from "@/core/utils/file-size-formatter";

import type { Node } from '@/types/huffman.types';

const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100mb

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
  const [isUploadingFile, setIsUploadingFile] = useState(false);

  const cancelRef = useRef({ cancelled: false });

  const cancelCompression = () => {
    cancelRef.current.cancelled = true;
  };

  const handleCopy = useCallback((payload: string, tag: 'encoded' | 'key') => {
    navigator.clipboard.writeText(payload);
    setIsCopied(tag);
    setTimeout(() => setIsCopied(null), 2000);
  }, []);

  const handleDownload = useCallback((name: string, payload: string, binary = false) => {
    const data = binary ? bitStringToUint8Array(payload).data : payload;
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
    const uniqueChars = new Set(trimmedInput);
    if (trimmedInput.length < 10) return alert('Please enter at least 10 characters.');
    if (uniqueChars.size < 2) return alert('Text must contain at least 2 different characters for effective compression.');

    setIsLoading(true);
    cancelRef.current.cancelled = false;
    setLoadingProgress(0);
    setLoadingStage('Initializing...');
    await new Promise(requestAnimationFrame);

    try {
      const isLargeFile = trimmedInput.length > 50000;

      const updateProgress = (base: number, factor: number) => (progress: number) => {
        if (cancelRef.current.cancelled) throw new Error('Cancelled');
        setLoadingProgress(base + Math.floor(progress * factor));
      };

      const tree = isLargeFile
        ? await buildHuffmanTreeAsync(trimmedInput, (progress) => {
          if (cancelRef.current.cancelled) throw new Error('Cancelled');
          setLoadingProgress(Math.floor(progress * 0.4));
          if (progress < 30) setLoadingStage('Analyzing character frequencies...');
          else if (progress < 90) setLoadingStage('Building compression tree...');
          else setLoadingStage('Finalizing tree structure...');
        })
        : buildHuffmanTree(trimmedInput);

      if (cancelRef.current.cancelled) throw new Error('Cancelled');

      setLoadingProgress(isLargeFile ? 40 : 25);
      setLoadingStage('Generating compression codes...');
      const codes = generateCodes(tree);

      if (cancelRef.current.cancelled) throw new Error('Cancelled');

      setLoadingStage('Encoding text...');
      const bits = isLargeFile
        ? await encodeAsync(trimmedInput, codes, updateProgress(50, 0.3))
        : encode(trimmedInput, codes);

      if (cancelRef.current.cancelled) throw new Error('Cancelled');

      setLoadingProgress(isLargeFile ? 80 : 75);
      setLoadingStage('Validating compression...');
      if (decode(bits, tree) !== trimmedInput) throw new Error('Encoding/decoding mismatch');

      if (cancelRef.current.cancelled) throw new Error('Cancelled');

      setLoadingStage('Generating recovery key...');
      setLoadingProgress(isLargeFile ? 90 : 90);
      const recoveryKeyResult = createRecoveryKey(tree);

      setEncodedOutput(bits);
      setRecoveryKey(recoveryKeyResult);
      setTreeRoot(tree);

      setLoadingStage('Complete!');
      setLoadingProgress(100);
    } catch (error) {
      if ((error as Error).message !== 'Cancelled') {
        alert(`Compression failed: ${(error as Error).message}`);
      }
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
    zip.file('compressed.huff', bitStringToUint8Array(encodedOutput).data);
    zip.file('recovery-key.txt', recoveryKey);
    zip.generateAsync({ type: 'blob' }).then(blob => {
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'huffman-compressed.zip';
      link.click();
      URL.revokeObjectURL(url);
    });
  }, [encodedOutput, recoveryKey]);

  const handleUploadToggle = useCallback(() => {
    cancelCompression();
    setToUpload(prev => !prev);
    setTextInput('');
    setIsUploaded(false);
    setFilename('');
    setEncodedOutput('');
    setRecoveryKey('');
    setTreeRoot(null);
  }, []);

  const handleFile = useCallback((file: File) => {
    if (file.size > MAX_FILE_SIZE) {
      alert("Encoded file exceeds 100MB limit.");
      return;
    }
    setIsUploadingFile(true);
    file.text().then((text) => {
      setTextInput(text);
      setFilename(file.name);
      setIsUploaded(true);
    }).finally(() => setIsUploadingFile(false));
  }, []);

  const handleDrop = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type === 'text/plain') handleFile(file);
    else alert('Please drop a valid .txt file.');
  }, [handleFile]);

  const handleClear = useCallback(() => {
    cancelCompression();
    setTextInput('');
    setEncodedOutput('');
    setRecoveryKey('');
    setTreeRoot(null);
    setIsCopied(null);
    setIsUploaded(false);
    setFilename('');
    setToUpload(false);
    setIsUploadingFile(false);
  }, []);

  const compressionStats = useMemo(() => {
    if (!textInput || !encodedOutput) return null;
    const originalSize = textInput.length;
    const compressedSize = Math.ceil(encodedOutput.length / 8);
    const ratio = ((1 - compressedSize / originalSize) * 100);
    return {
      originalSize,
      compressedSize,
      ratio: Math.max(0, ratio),
      uniqueChars: new Set(textInput).size,
    };
  }, [textInput, encodedOutput]);

  const isReadyToCompress = useMemo(() => {
    const trimmed = textInput.trim();
    return trimmed.length >= 10 && new Set(trimmed).size >= 2;
  }, [textInput]);


  return (
    <>
      <section className="w-full max-w-4xl">
        <div className="card">
          <ToggleUploadButton heading="Input Text" type=".txt" toUpload={toUpload} onToggle={handleUploadToggle} />
          <div className="mt-6">
            {toUpload ? (
              <div
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                className="flex flex-col items-center justify-center h-64 p-8 rounded-xl border-2 border-dashed border-border-default hover:border-border-accent transition-all duration-300 group"
              >
                {isUploadingFile ? (
                  <div className="flex flex-col items-center">
                    <div className="spinner mb-3" />
                    <p className="text-text-secondary text-sm">Reading file...</p>
                  </div>
                ) : !isUploaded ? (
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center">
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
                    <button onClick={handleClear} className="w-8 h-8 rounded-full bg-background-secondary hover:bg-red-500/20 flex items-center justify-center group">
                      <IoClose className="w-5 h-5 text-text-tertiary group-hover:text-red-400" />
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <label className="block text-sm font-medium text-text-secondary">Enter text to compress</label>
                <DebouncedTextarea
                  className="input-base resize-none h-64"
                  placeholder="Type or paste your text here (minimum 10 characters)..."
                  value={textInput}
                  onChange={setTextInput}
                  delay={500}
                />
                <div className="flex justify-between text-sm text-text-quaternary">
                  <span>{formatSize(textInput.length)} ({textInput.length} chars)</span>
                  {isReadyToCompress ? (
                    <span className="text-text-status-success flex items-center">
                      <IoCheckmark className="mr-1" /> Ready for compression
                    </span>
                  ) : textInput.length > 0 ? (
                    <span className="text-text-status-warning">
                      {textInput.length < 10
                        ? `Need ${10 - textInput.length} more characters`
                        : 'Need more unique characters'}
                    </span>
                  ) : null}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="mt-8 flex flex-col items-center">
        <button
          onClick={handleCompress}
          disabled={!isReadyToCompress || isLoading}
          className="btn-base btn-primary text-lg px-12 py-4 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden"
        >
          {isLoading ? (
            <div className="flex flex-col items-center">
              <div className="flex items-center mb-2">
                <div className="spinner mr-3" />
                Compressing...
              </div>
              {loadingProgress > 0 && (
                <>
                  <div className="text-xs text-center mb-1">{loadingStage} ({loadingProgress}%)</div>
                  <div className="w-full bg-background-secondary rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-emerald-500 to-blue-500 h-2 rounded-full"
                      style={{ width: `${loadingProgress}%` }}
                    />
                  </div>
                </>
              )}
            </div>
          ) : (
            <>
              <FiZap className="mr-3 group-hover:scale-125 transition-transform" />
              Compress Text
            </>
          )}
        </button>
      </div>

      {textInput.length > 50000 && !isLoading && (
        <p className="text-sm text-text-tertiary mt-2 text-center">
          Large file detected ({formatSize(textInput.length)}) - processing will show progress
        </p>
      )}

      {compressionStats && (
        <CompressionStats
          originalSize={compressionStats.originalSize}
          compressedSize={compressionStats.compressedSize}
          ratio={compressionStats.ratio}
          uniqueChars={compressionStats.uniqueChars}
        />
      )}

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
          <div className="flex justify-center">
            <button onClick={handleZipDownload} className="btn-base btn-secondary flex items-center px-6 py-3 rounded-lg">
              <FiArchive className="mr-2" />
              Download Complete Package (.zip)
            </button>
          </div>
        </div>
      )}

      {encodedOutput && recoveryKey && treeRoot && (
        <LazyHuffmanTree root={treeRoot} />
      )}
    </>
  );
}
