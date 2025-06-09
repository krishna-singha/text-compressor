
export default function DocsPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-12 text-white">
      <h1 className="text-4xl font-bold text-emerald-400 mb-6">📘 Project Documentation</h1>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">🔍 Overview</h2>
        <p className="text-gray-300">
          This web application compresses text using <strong>Huffman coding</strong>, a lossless compression algorithm. 
          Users can input text manually or upload a `.txt` file, and the app will output a binary string and the serialized Huffman tree for decompression.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">⚙️ How It Works</h2>
        <ol className="list-decimal list-inside text-gray-300 space-y-1">
          <li>Calculate frequency of each character in the input.</li>
          <li>Build a Huffman tree from the frequencies.</li>
          <li>Generate binary codes for each character.</li>
          <li>Encode the input text using those codes.</li>
          <li>Serialize the tree (preorder traversal) for future decoding.</li>
        </ol>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">📦 Output</h2>
        <ul className="list-disc list-inside text-gray-300 space-y-1">
          <li><strong>Compressed Binary:</strong> A binary representation of your input.</li>
          <li><strong>Preorder Tree Key:</strong> A serialized version of the Huffman tree.</li>
          <li>Optional downloads as `.huff` and `.txt` files.</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">📁 Project Structure</h2>
        <pre className="bg-background-secondary rounded-lg p-4 text-sm text-gray-300 overflow-x-auto">
{`
├── components/
│   ├── HuffmanTree.tsx     // Tree visualizer
│   └── OutputBlock.tsx     // UI for binary/tree output
├── lib/
│   ├── huffman.ts          // Core algorithm logic
│   ├── preorderTree.ts     // Tree serialization utils
│   └── Uint8.ts            // Binary conversion helpers
├── pages/
│   ├── encode.tsx          // Encode route (main UI)
│   └── docs.tsx            // Documentation page (this page)
├── types/
│   └── index.ts            // Type definitions
`}
        </pre>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">📊 Compression Ratio</h2>
        <p className="text-gray-300">
          The app calculates the compression ratio using:
        </p>
        <pre className="bg-background-secondary rounded-lg p-4 text-sm text-emerald-300 mt-2">
          ratio = (compressedBytes / originalBytes) * 100
        </pre>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-2">🔗 Decompression</h2>
        <p className="text-gray-300">
          To decompress, the binary string and preorder key are used to reconstruct the original Huffman tree,
          and then decode the binary back to the original string. This feature will be available in the <code className="text-emerald-300">/decode</code> route.
        </p>
      </section>
    </main>
  );
}
