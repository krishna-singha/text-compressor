import Link from 'next/link';
import { featureItems } from "@/constants"

export default function Home() {
  return (
    <main className="min-h-screen bg-background px-6 py-12">
      {/* Hero */}
      <section className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-emerald-400 to-blue-400 text-transparent bg-clip-text">
          Huffman Compressor
        </h1>
        <p className="mt-4 text-lg text-gray-300">
          Compress and decompress text using Huffman encoding and decoding efficiently without losing a single bit of information.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/compress"
            className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 rounded-md font-semibold text-white"
          >
            Compress Text
          </Link>
          <Link
            href="/decompress"
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-md font-semibold text-white"
          >
            Decompress File
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="mt-20 max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8 text-white">Features</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {featureItems.map((f, idx) => (
            <div key={idx} className="bg-background-secondary p-6 rounded-xl shadow-md text-left">
              <h3 className="text-xl font-semibold text-emerald-400">{f.title}</h3>
              <p className="text-sm text-gray-300 mt-2">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

