import DocumentationTabs from "@/components/documentation/DocumentationTabs";

export default function DocsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-background-secondary relative overflow-hidden">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/3 w-64 h-64 bg-gradient-to-br from-emerald-500/5 to-blue-500/5 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-gradient-to-tr from-purple-500/5 to-pink-500/5 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: '1.5s' }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <section className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
            <span className="gradient-text">Documentation</span>
          </h1>
          <p className="text-xl text-text-tertiary max-w-3xl mx-auto leading-relaxed">
            Learn how to use the Huffman Compressor effectively with detailed guides,
            examples, and technical explanations of the compression algorithm.
          </p>
        </section>

        <DocumentationTabs />
      </div>
    </main>
  );
}