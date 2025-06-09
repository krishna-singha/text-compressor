'use client';

import { useState, ChangeEvent, DragEvent } from 'react';
import type { Node } from '@/types';
import ToggleUploadBtn from '@/components/ToggleUploadBtn';
import { buildHuffmanTree, generateCodes, encode } from '@/lib/huffman';
import { serializeTree } from '@/lib/preorderTree';
import { bitStringToUint8Array } from '@/lib/uint8Array';
import HuffmanTree from '@/components/HuffmanTree';
import OutputBlock from '@/components/OutputBlock';
import { IoDocumentText, IoClose } from "react-icons/io5";
import JSZip from 'jszip';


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
    <main className="flex flex-col items-center min-h-screen bg-background p-6">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
          ⚡ Huffman Compressor
        </h1>
        <p className="mt-2 text-sm text-gray-400 max-w-xl mx-auto">
          Paste or upload a text file (<code>.txt</code>), compress with Huffman coding
          and download a space-saving binary.
        </p>
      </div>

      <section className="w-full max-w-3xl">
        <ToggleUploadBtn
          heading="Text"
          type=".txt"
          toUpload={toUpload}
          onToggle={handleToggleUpload}
        />

        {!toUpload ? (
          <textarea
            className="resize-none w-full h-56 p-4 bg-background-secondary rounded-lg border border-gray-600 outline-none placeholder-gray-400"
            placeholder="Enter text to compress..."
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
          />
        ) : (
          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            className="flex flex-col items-center justify-center h-56 p-6 rounded-lg border-2 bg-background-secondary border-dashed border-gray-500 hover:border-emerald-400 transition-colors"
          >
            {!isUploaded ? (
              <>
                <p className="text-sm text-gray-400">Drag &amp; drop a .txt file here</p>
                <p className="text-xs mt-1">or</p>
                <label className="mt-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 rounded cursor-pointer text-xs">
                  Browse…
                  <input
                    type="file"
                    accept=".txt"
                    className="hidden"
                    onChange={handleFileInput}
                    aria-label="Upload a text file"
                  />
                </label>
              </>
            ) : (
              <div className='flex gap-3 items-center'>
                <div className='border flex gap-2 items-center px-4 py-2 rounded bg-gray-700 text-gray-300'>
                  <IoDocumentText />
                  {filename}
                </div>
                <div>
                  <IoClose
                    onClick={handleClear}
                    className='text-2xl cursor-pointer hover:scale-110'
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      <button
        onClick={handleCompress}
        disabled={isLoading}
        className={`mt-6 px-6 py-2 rounded-md font-semibold cursor-pointer transition-transform active:scale-95 ${isLoading ? 'bg-background-secondary cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
      >
        {isLoading ? 'Compressing...' : 'Compress'}
      </button>

      {ratio && encodedOutput && (
        <p className="mt-4 text-xs text-gray-400">
          Original: {sizeOptimise(originalBytes)} &nbsp; | &nbsp; Compressed: {sizeOptimise(compressedBytes)} &nbsp; | &nbsp;
          Compression ratio: <span className="text-emerald-400">{ratio}%</span>
        </p>

      )}

      {encodedOutput && (
        <>
          <OutputBlock
            title="Compressed Output"
            content={encodedOutput}
            isCopied={isCopied === 'encoded'}
            onCopy={() => handleCopy(encodedOutput, 'encoded')}
            onDownload={() => handleDownload('compressed.huff', encodedOutput, true)}
            color="text-emerald-300"
          />
          <OutputBlock
            title="Recovery key"
            content={recoveryKey}
            isCopied={isCopied === 'key'}
            onCopy={() => handleCopy(recoveryKey, 'key')}
            onDownload={() => handleDownload('recovery_key.txt', recoveryKey)}
            color="text-rose-300"
          />
        </>
      )}

      {encodedOutput && recoveryKey && (
        <button
          onClick={handleDownloadZip}
          className="mt-8 px-6 py-2 bg-emerald-600 hover:bg-emerald-700 rounded-md text-white font-semibold transition-transform active:scale-95 cursor-pointer"
        >
          Download ZIP
        </button>
      )}


      {treeRoot && (
        <div className="w-full overflow-x-auto mt-8 flex justify-center">
          <HuffmanTree root={treeRoot} />
        </div>
      )}
    </main>
  );
}


export default Compressor;