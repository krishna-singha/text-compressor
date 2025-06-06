export default function Home() {
  return (
    <main className="min-h-screen bg-[#212121] text-white p-8 flex flex-col items-center justify-center text-center">
      <div className="space-y-6 max-w-3xl">
        <h1 className="text-5xl font-extrabold tracking-tight text-[#FACC15] drop-shadow-lg">
          ⚡ Welcome to TextCompressor
        </h1>

        <p className="text-lg text-gray-300 leading-relaxed">
          Your one-stop tool to shrink, compress, and analyze text efficiently using the power of 
          <span className="text-white font-semibold"> Huffman Coding</span>. Whether you're trying to save space, 
          understand character frequency, or just curious about data compression — you're in the right place!
        </p>

        <p className="text-md text-gray-400">
          🔐 Fast. 💡 Smart. 💾 Minimal. Start compressing your text with just a few clicks.
        </p>

        <a
          href="/encode"
          className="inline-block px-6 py-3 bg-[#FACC15] text-[#212121] font-bold rounded-xl hover:bg-yellow-400 transition"
        >
          Get Started
        </a>
      </div>
    </main>
  );
}
