"use client";

import { navItems } from "@/constants";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FiZap } from "react-icons/fi";
import { IoClose, IoMenu } from "react-icons/io5";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    if (contentRef.current) {
      setHeight(contentRef.current.scrollHeight);
    }
  }, [isOpen]);

  const isActiveLink = (href: string) => pathname === href;

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center space-x-3 group custom-no-focus"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center group-hover:scale-110 transition-transform">
              <FiZap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text group-hover:scale-105 transition-transform">
              Huffman Compressor
            </span>
          </Link>


          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className={`relative px-4 py-2 rounded-lg font-medium transition-all duration-200 ${isActiveLink(item.href)
                  ? 'text-text-primary bg-background-tertiary'
                  : 'text-text-tertiary hover:text-text-primary hover:bg-background-secondary'
                  }`}
              >
                {item.title}
                {isActiveLink(item.href) && (
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 rounded-lg border border-emerald-500/20" />
                )}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="relative w-10 h-10 rounded-lg bg-background-secondary hover:bg-background-tertiary transition-colors flex items-center justify-center"
              aria-label="Toggle navigation"
            >
              {isOpen ? (
                <IoClose size={20} className="text-text-primary transition-transform duration-200" />
              ) : (
                <IoMenu size={20} className="text-text-primary transition-transform duration-200" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-background-secondary/90 backdrop-blur-lg border-t border-border-light overflow-hidden transition-all duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 h-0'
          }`}
        style={{ height: isOpen ? height : 0 }}
      >
        <div ref={contentRef} className="px-4 py-6 space-y-2">
          {navItems.map((item) => (
            <div key={item.title}>
              <Link
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-lg font-medium transition-all duration-200 ${isActiveLink(item.href)
                  ? 'text-text-primary bg-background-tertiary border border-emerald-500/20'
                  : 'text-text-tertiary hover:text-text-primary hover:bg-background-tertiary'
                  }`}
              >
                {item.title}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
