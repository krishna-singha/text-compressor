'use client';

import { useState, ChangeEvent, DragEvent } from 'react';
import { decode } from "@/lib/huffman";
import { deserializeTree } from "@/lib/preorderTree";
import HuffmanTree from "@/components/HuffmanTree";
import OutputBlock from "@/components/OutputBlock";
import ToggleUploadBtn from "@/components/ToggleUploadBtn";
import type { Node } from "@/types";
import { IoDocumentText, IoClose } from "react-icons/io5";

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
    <main className="flex flex-col items-center min-h-screen bg-background p-6">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
          ⚡ Huffman Decompressor
        </h1>
        <p className="mt-2 text-sm text-gray-400 max-w-xl mx-auto">
          Paste or upload a Huffman bit-string (<code>.huff</code>) and its recovery key (<code>.txt</code>) to recover the original text.
        </p>
      </div>

      <section className="w-full max-w-3xl flex flex-col gap-6">
        {/* Encoded Input */}
        <div>
          <ToggleUploadBtn
            heading="Huffman bit-string"
            type=".huff"
            toUpload={toUploadEncoded}
            onToggle={handleEncodedUploadToggle}
          />
          {!toUploadEncoded ? (
            <textarea
              className="resize-none w-full h-56 p-4 bg-background-secondary rounded-lg border border-gray-600 outline-none placeholder-gray-400"
              placeholder="Enter Huffman-encoded bit-string (0/1)..."
              value={encodedInput}
              onChange={(e) => setEncodedInput(e.target.value)}
            />
          ) : (
            <div
              onDrop={handleDropEncoded}
              onDragOver={(e) => e.preventDefault()}
              className="flex flex-col items-center justify-center h-56 p-6 rounded-lg border-2 bg-background-secondary border-dashed border-gray-500 hover:border-emerald-400 transition-colors"
            >
              {!isUploadedEncoded ? (
                <>
                  <p className="text-sm text-gray-400">Drag & drop a .huff file here</p>
                  <p className="text-xs mt-1">or</p>
                  <label className="mt-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 rounded cursor-pointer text-xs">
                    Browse…
                    <input
                      type="file"
                      accept=".huff"
                      className="hidden"
                      onChange={(e) => e.target.files?.[0] && handleEncodedFile(e.target.files[0])}
                    />
                  </label>
                </>
              ) : (
                <div className='flex gap-3 items-center'>
                  <div className='border flex gap-2 items-center px-4 py-2 rounded bg-gray-700 text-gray-300'>
                    <IoDocumentText />
                    {encodedFilename}
                  </div>
                  <div>
                    <IoClose
                      onClick={handleClearEncoded}
                      className='text-2xl cursor-pointer hover:scale-110'
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Recovery Key */}
        <div>
          <ToggleUploadBtn
            heading="Recovery key"
            type=".txt"
            toUpload={toUploadKey}
            onToggle={handleKeyUploadToggle}
          />
          {!toUploadKey ? (
            <textarea
              className="resize-none w-full h-56 p-4 bg-background-secondary rounded-lg border border-gray-600 outline-none placeholder-gray-400"
              placeholder="Enter Recovery key..."
              value={recoveryKey}
              onChange={(e) => setRecoveryKey(e.target.value)}
            />
          ) : (
            <div
              onDrop={handleDropKey}
              onDragOver={(e) => e.preventDefault()}
              className="flex flex-col items-center justify-center h-56 p-6 rounded-lg border-2 bg-background-secondary border-dashed border-gray-500 hover:border-emerald-400 transition-colors"
            >
              {!isUploadedKey ? (
                <>
                  <p className="text-sm text-gray-400">Drag & drop a .txt file here</p>
                  <p className="text-xs mt-1">or</p>
                  <label className="mt-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 rounded cursor-pointer text-xs">
                    Browse…
                    <input
                      type="file"
                      accept=".txt"
                      className="hidden"
                      onChange={(e) => e.target.files?.[0] && handleKeyFile(e.target.files[0])}
                    />
                  </label>
                </>
              ) : (
                <div className='flex gap-3 items-center'>
                  <div className='border flex gap-2 items-center px-4 py-2 rounded bg-gray-700 text-gray-300'>
                    <IoDocumentText />
                    {keyFilename}
                  </div>
                  <div>
                    <IoClose
                      onClick={handleClearKey}
                      className='text-2xl cursor-pointer hover:scale-110'
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <button
        onClick={handleDecompress}
        disabled={isLoading}
        className={`mt-6 px-6 py-2 rounded-md font-semibold cursor-pointer transition-transform active:scale-95 ${isLoading ? 'bg-background-secondary cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
      >
        {isLoading ? 'Decompressing...' : 'Decompress'}
      </button>

      {decodedOutput && (
        <OutputBlock
          title="Decompressed text"
          content={decodedOutput}
          isCopied={isCopied === 'decoded'}
          onCopy={() => handleCopy(decodedOutput, 'decoded')}
          onDownload={() => handleDownload('decompressed.txt', decodedOutput)}
          color="text-emerald-300"
        />
      )}

      {treeRoot && (
        <div className="w-full overflow-x-auto mt-12 flex justify-center">
          <HuffmanTree root={treeRoot} />
        </div>
      )}
    </main>
  );
};

export default Decompressor;
