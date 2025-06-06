import Link from 'next/link';

const Navbar = () => {

    return (
        <nav className="sticky top-0 z-50 border-b border-border-light bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <Link href="/">
                        <span className="text-xl font-bold">
                            TextCompressor
                        </span>
                    </Link>
                    <div className="flex space-x-4">
                        <Link href="/encode" className=" hover:text-white transition-colors">
                            Encode
                        </Link>
                        <Link href="/decode" className="text-gray-300 hover:text-white transition-colors">
                            Decode
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;