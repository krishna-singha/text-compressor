import Link from 'next/link';
import Image from 'next/image';
import logo from "@/assets/images/logo.png";
import { navItems } from '@/constants';

const Navbar = () => {

    return (
        <nav className="sticky top-0 z-50 border-b border-border-light bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <Link href="/">
                        {/* <Image
                            src={logo}
                            alt="TextCompressor Logo"
                            className="h-24 w-auto"
                            width={32}
                            height={32}
                        /> */}
                        <span className="text-xl font-bold">
                            Text Compressor
                        </span>
                    </Link>
                    <div className="flex space-x-4">
                        {navItems.map((item) => (
                            <Link
                                key={item.title}
                                href={item.href}
                                className="text-gray-300 hover:text-white transition-colors"
                            >
                                {item.title}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;