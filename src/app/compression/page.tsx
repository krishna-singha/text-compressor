import CompressionForm from "@/components/compression/CompressionForm";

export default function CompressPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-background-secondary relative overflow-hidden">
      
      {/* Background shapes */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 sm:w-48 sm:h-48 bg-gradient-to-br from-emerald-500/5 to-blue-500/5 rounded-full blur-3xl animate-pulse-soft" />
        <div
          className="absolute bottom-1/4 left-1/4 w-64 h-64 sm:w-48 sm:h-48 bg-gradient-to-tr from-purple-500/5 to-pink-500/5 rounded-full blur-3xl animate-pulse-soft"
          style={{ animationDelay: '2s' }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-6 sm:p-8 md:p-12">
        <div className="text-center mb-12 mt-8">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4 leading-tight">
            <span className="gradient-text">⚡ Huffman</span>
            <br />
            <span className="text-text-primary">Compressor</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-text-tertiary max-w-xl md:max-w-2xl mx-auto leading-relaxed">
            Transform your text files into efficient compressed formats. Upload a{' '}
            <code className="px-2 py-1 bg-background-tertiary rounded text-text-accent">.txt</code> file
            or paste content directly to get started with lossless compression.
          </p>
        </div>

        {/* Form */}
        <div className="w-full">
          <CompressionForm />
        </div>
      </div>
    </main>
  );
}
