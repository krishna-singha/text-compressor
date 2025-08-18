import { featureItems } from "@/constants";
import Link from 'next/link';
import { FiArchive, FiDownload, FiEye, FiShield, FiUpload, FiZap } from 'react-icons/fi';

const iconMap = {
  "Lossless Compression": FiShield,
  "Binary Output": FiDownload,
  "Tree Visualization": FiEye,
  "Drag & Drop Files": FiUpload,
  "ZIP Bundle Download": FiArchive,
  "No Backend Needed": FiZap,
};

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-background-secondary">
      {/* Background Blurs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -right-1/2 w-72 sm:w-96 h-72 sm:h-96 bg-gradient-to-br from-emerald-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute -bottom-1/2 -left-1/2 w-72 sm:w-96 h-72 sm:h-96 bg-gradient-to-tr from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: '1s' }} />
      </div>

      {/* Hero Section */}
      <section className="relative px-6 py-16 sm:py-20">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6">
            <span className="gradient-text">Huffman</span>
            <br />
            <span className="text-text-primary">Compressor</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-text-tertiary max-w-3xl mx-auto mb-8 leading-relaxed">
            Experience lossless text compression with beautiful visualizations.
            Compress files efficiently using Huffman encoding without losing a single bit of information.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center mb-12">
            <Link
              href="/compression"
              className="btn-base btn-primary text-lg px-6 sm:px-8 py-3 sm:py-4 rounded-xl flex items-center justify-center group w-full sm:w-auto"
            >
              <FiArchive className="mr-2 group-hover:rotate-12 transition-transform" />
              Compress Text
            </Link>
            <Link
              href="/decompression"
              className="btn-base btn-secondary text-lg px-6 sm:px-8 py-3 sm:py-4 rounded-xl flex items-center justify-center group w-full sm:w-auto"
            >
              <FiDownload className="mr-2 group-hover:scale-110 transition-transform" />
              Decompress File
            </Link>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-20">
            <div className="card text-center">
              <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2">100%</div>
              <div className="text-text-tertiary text-sm sm:text-base">Lossless Compression</div>
            </div>
            <div className="card text-center">
              <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2">Client-side</div>
              <div className="text-text-tertiary text-sm sm:text-base">No Server Required</div>
            </div>
            <div className="card text-center">
              <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2">Real-time</div>
              <div className="text-text-tertiary text-sm sm:text-base">Instant Processing</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative px-6 py-16 sm:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">Powerful Features</span>
            </h2>
            <p className="text-lg sm:text-xl text-text-tertiary max-w-2xl mx-auto">
              Everything you need for efficient text compression and decompression
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {featureItems.map((feature, idx) => {
              const IconComponent = iconMap[feature.title as keyof typeof iconMap] || FiZap;
              return (
                <div
                  key={idx}
                  className="card group hover:scale-105 transition-transform duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <IconComponent className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg sm:text-xl font-semibold text-text-primary mb-2 group-hover:text-text-emerald transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-text-tertiary text-sm sm:text-base leading-relaxed">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="relative px-6 py-16 sm:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text-secondary">How It Works</span>
            </h2>
            <p className="text-lg sm:text-xl text-text-tertiary max-w-2xl mx-auto">
              Simple steps to compress your text files efficiently
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                step: "01",
                title: "Upload or Paste",
                description: "Choose your text file or paste content directly into the editor"
              },
              {
                step: "02",
                title: "Compress",
                description: "Our algorithm builds a Huffman tree and encodes your text"
              },
              {
                step: "03",
                title: "Download",
                description: "Get your compressed file and recovery key in a convenient ZIP bundle"
              }
            ].map((item, idx) => (
              <div
                key={idx}
                className="text-center relative card"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full gradient-text-secondary text-xl sm:text-2xl font-bold border-2 border-purple-500/30 mb-6">
                  {item.step}
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-text-primary mb-4">
                  {item.title}
                </h3>
                <p className="text-text-tertiary text-sm sm:text-base leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative px-6 py-16 sm:py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="card bg-gradient-to-r from-background-secondary to-background-tertiary p-8 sm:p-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold gradient-text mb-4">
              Ready to Compress?
            </h2>
            <p className="text-text-tertiary mb-8 text-base sm:text-lg">
              Start compressing your text files now and see the difference
            </p>
            <Link
              href="/compression"
              className="btn-base btn-accent text-lg px-6 sm:px-8 py-3 sm:py-4 rounded-xl inline-flex items-center justify-center group w-full sm:w-auto"
            >
              <FiZap className="mr-2 group-hover:scale-125 transition-transform" />
              Get Started Now
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
