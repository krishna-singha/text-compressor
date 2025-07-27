import { FiGithub, FiZap } from 'react-icons/fi';
import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="text-white">
            <div className="max-w-6xl mx-auto px-6 py-12">
                {/* Main content */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                    {/* Brand */}
                    <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center">
                            <FiZap className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold">Huffman Compressor</h3>
                            <p className="text-gray-400 text-sm">Lossless text compression</p>
                        </div>
                    </div>

                    {/* Links */}
                    <div className="flex flex-wrap gap-8">
                        <Link href="/compression" className="text-gray-300 hover:text-white transition-colors">
                            Compress
                        </Link>
                        <Link href="/decompression" className="text-gray-300 hover:text-white transition-colors">
                            Decompress
                        </Link>
                        <Link href="/documentation" className="text-gray-300 hover:text-white transition-colors">
                            Docs
                        </Link>
                        <Link
                            href="https://github.com/krishna-singha/text-compressor"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
                        >
                            <FiGithub className="w-4 h-4" />
                            <span>GitHub</span>
                        </Link>
                    </div>
                </div>

                {/* Bottom */}
                <div className="border-t border-gray-800 mt-8 pt-6 text-center">
                    <p className="text-gray-400 text-sm">
                        © 2025 Developed by{' '}
                        <Link
                            href="https://github.com/krishna-singha"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-emerald-400 hover:text-emerald-300 transition-colors"
                        >
                            Krishna Singha
                        </Link>
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
