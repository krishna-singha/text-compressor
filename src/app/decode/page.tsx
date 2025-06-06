"use client";

import React, { useState } from 'react';
import { buildHuffmanTree, generateCodes, encode } from '@/lib/huffman';
import { serializeTree } from '@/lib/tree';
import HuffmanTree from '@/components/HuffmanTree';
import type { Node } from '@/types';
import { FaRegCopy, FaDownload } from "react-icons/fa6";
import { bitStringToUint8Array } from '@/lib/Uint8';

function OutputBlock({
  title,
  content,
  copied,
  onCopy,
  onDownload,
  colorClass,
}: {
  title: string;
  content: string;
  copied: boolean;
  onCopy: () => void;
  onDownload: () => void;
  colorClass: string;
}) {
  return (
    <div className="mt-8 w-full max-w-xl border border-border-default rounded-xl text-xs">
      <div className="flex justify-between p-3">
        <h2 className="font-semibold">{title}</h2>
        <div className="flex gap-4">
          <button onClick={onCopy} className="cursor-pointer flex items-center gap-1">
            <FaRegCopy /> {copied ? "Copied" : "Copy"}
          </button>
          <button onClick={onDownload} className="cursor-pointer flex items-center gap-1">
            <FaDownload /> Download
          </button>
        </div>
      </div>
      <div className="bg-background-scrim rounded-b-xl py-3">
        <div className='max-h-[30rem] overflow-auto px-3'>
          <p className={`text-sm break-all ${colorClass}`}>{content}</p>
        </div>
      </div>
    </div>
  );
}

export default function Encode() {
  const [text, setText] = useState('');
  const [encoded, setEncoded] = useState('');
  const [preorderTree, setPreorderTree] = useState('');
  const [treeRoot, setTreeRoot] = useState<Node | null>(null);
  const [copiedKey, setCopiedKey] = useState<'encoded' | 'key' | null>(null);

  const handleCompress = () => {
    if (text.length < 10) {
      alert("Please enter at least 10 characters for compression.");
      return;
    }

    const tree = buildHuffmanTree(text);
    const codes = generateCodes(tree);
    const encodedText = encode(text, codes);
    const serialized = serializeTree(tree);

    setEncoded(encodedText);
    setPreorderTree(serialized);
    setTreeRoot(tree);
  };

  const handleCopy = (content: string, key: 'encoded' | 'key') => {
    navigator.clipboard.writeText(content);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleDownload = (filename: string, content: string, isBinary = false) => {
    let blob;

    if (isBinary) {
      const binaryArray = bitStringToUint8Array(content);
      blob = new Blob([binaryArray], { type: 'application/octet-stream' });
    } else {
      blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    }

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const ratio = text ? ((encoded.length / (text.length * 8)) * 100).toFixed(2) : null;

  return (
    <main className="min-h-screen bg-[#212121] text-white p-6 flex flex-col items-center">
      <h1 className="text-4xl font-bold mb-2">⚡ Text Compressor</h1>
      <p className="text-gray-300 mb-8 text-center max-w-lg">
        Compress your text using Huffman coding. Reduce space and visualize character frequencies.
      </p>

      <div className="w-full max-w-xl h-60 py-4 bg-background-secondary rounded-xl mb-4">
        <textarea
          className="w-full h-full resize-none outline-none placeholder-gray-400 px-4"
          placeholder="Enter text to compress..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      <button
        onClick={handleCompress}
        className="bg-blue-600 hover:bg-blue-700 transition-colors px-6 py-2 rounded-lg text-white font-semibold"
      >
        Compress Text
      </button>

      {text && encoded && (
        <p className="text-sm text-gray-400 mt-4">
          Compression Ratio: <span className="text-white">{ratio}%</span> of original size
        </p>
      )}

      {encoded && (
        <>
          <OutputBlock
            title="Compressed Output"
            content={encoded}
            copied={copiedKey === 'encoded'}
            onCopy={() => handleCopy(encoded, 'encoded')}
            onDownload={() => handleDownload('compressed.huff', encoded, true)}
            colorClass="text-green-400"
          />
          <OutputBlock
            title="Key"
            content={preorderTree}
            copied={copiedKey === 'key'}
            onCopy={() => handleCopy(preorderTree, 'key')}
            onDownload={() => handleDownload('tree.txt', preorderTree)}
            colorClass="text-red-400"
          />
        </>
      )}

      {treeRoot && <HuffmanTree root={treeRoot} />}
    </main>
  );
}
