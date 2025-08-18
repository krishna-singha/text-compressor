import Link from 'next/link';
import { FiHome, FiArchive, FiUnlock, FiBook } from 'react-icons/fi';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-background-secondary relative overflow-hidden flex items-center justify-center">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/3 w-64 h-64 bg-gradient-to-br from-red-500/5 to-orange-500/5 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-gradient-to-tr from-purple-500/5 to-pink-500/5 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: '1.5s' }} />
      </div>

      <div className="relative z-10 text-center px-6 py-8 max-w-4xl mx-auto">
        {/* 404 Animation */}
        <div className="mb-8">
          <div className="text-9xl md:text-[12rem] font-extrabold tracking-tighter mb-4">
            <span className="gradient-text">4</span>
            <span className="inline-block animate-bounce text-text-accent">0</span>
            <span className="gradient-text">4</span>
          </div>
          <div className="w-32 h-1 bg-gradient-to-r from-emerald-500 to-blue-500 mx-auto rounded-full"></div>
        </div>

        {/* Error Message */}
        <div className="mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Oops! Page Not Found
          </h1>
          <p className="text-lg text-text-tertiary max-w-2xl mx-auto leading-relaxed">
            Looks like this page got compressed a bit too much! The page you&apos;re looking for 
            doesn&apos;t exist or has been moved to a different location.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <Link 
            href="/"
            className="card group hover:scale-105 transition-all duration-300 text-center p-6"
          >
            <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <FiHome className="w-6 h-6 text-text-accent" />
            </div>
            <h3 className="font-semibold text-text-primary mb-2">Home</h3>
            <p className="text-sm text-text-tertiary">Back to homepage</p>
          </Link>

          <Link 
            href="/compression"
            className="card group hover:scale-105 transition-all duration-300 text-center p-6"
          >
            <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <FiArchive className="w-6 h-6 text-text-accent" />
            </div>
            <h3 className="font-semibold text-text-primary mb-2">Compress</h3>
            <p className="text-sm text-text-tertiary">Compress your text</p>
          </Link>

          <Link 
            href="/decompression"
            className="card group hover:scale-105 transition-all duration-300 text-center p-6"
          >
            <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <FiUnlock className="w-6 h-6 text-text-accent" />
            </div>
            <h3 className="font-semibold text-text-primary mb-2">Decompress</h3>
            <p className="text-sm text-text-tertiary">Restore your files</p>
          </Link>

          <Link 
            href="/documentation"
            className="card group hover:scale-105 transition-all duration-300 text-center p-6"
          >
            <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <FiBook className="w-6 h-6 text-text-accent" />
            </div>
            <h3 className="font-semibold text-text-primary mb-2">Docs</h3>
            <p className="text-sm text-text-tertiary">Learn more</p>
          </Link>
        </div>
      </div>
    </main>
  );
}
