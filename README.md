# ⚡ Huffman Text Compressor

A modern, beautifully designed web application that implements **Huffman coding** for lossless text compression. Built with Next.js 15, TypeScript, and Tailwind CSS with stunning animations and an intuitive user interface.

![Huffman Compressor](https://img.shields.io/badge/Next.js-15.3.3-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

## ✨ Features

- **🗜️ Lossless Compression**: Compress text files without losing any data using Huffman coding
- **🔓 Easy Decompression**: Restore original text using compressed files and recovery keys
- **📊 Real-time Visualization**: Interactive Huffman tree visualization to understand the algorithm
- **🎨 Modern UI/UX**: Beautiful, responsive design with smooth animations using Framer Motion
- **📱 Mobile Friendly**: Fully responsive design that works on all devices
- **🔒 Privacy First**: All processing happens client-side - your data never leaves your browser
- **📦 Multiple Export Options**: Download files individually or as a ZIP bundle
- **🚀 High Performance**: Built with Next.js 15 and optimized for speed
- **♿ Accessible**: Fully accessible with keyboard navigation and screen reader support

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/krishna-singha/text-compressor.git
   cd text-compressor
   ```

2. **Install dependencies**
   ```bash
   # Using npm
   npm install
   
   # Using yarn
   yarn install
   
   # Using pnpm
   pnpm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🛠️ Development with Makefile

This project includes a comprehensive Makefile for easy development workflow:

```bash
# Show all available commands
make help

# Quick shortcuts
make d          # Start development server
make b          # Build for production
make l          # Run linter
make c          # Clean build artifacts

# Development
make dev        # Start development server
make dev-turbo  # Start with turbo mode
make dev-debug  # Start in debug mode

# Building & Production
make build      # Build for production
make start      # Start production server
make export     # Export static site

# Quality Assurance
make lint       # Run ESLint
make lint-fix   # Run ESLint with auto-fix
make type-check # Run TypeScript checking
make format     # Format code with Prettier
make check      # Run all quality checks

# Maintenance
make clean      # Clean build artifacts
make clean-all  # Deep clean (removes node_modules)
make update     # Update dependencies
make audit      # Run security audit

# Information
make info       # Show project information
make deps       # Show dependency tree
```

## 📖 How to Use

### Compression

1. **Input your text**: Either type directly or upload a `.txt` file
2. **Click Compress**: The algorithm analyzes character frequencies and builds a Huffman tree
3. **Download results**: Get the compressed binary file (`.huff`) and recovery key (`.txt`)
4. **Optional**: Download both files as a ZIP bundle

### Decompression

1. **Load compressed data**: Upload your `.huff` file or paste the binary string
2. **Load recovery key**: Upload the corresponding `.txt` recovery key
3. **Click Decompress**: Your original text will be reconstructed
4. **Save results**: Copy or download the restored text

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── compress/          # Compression page
│   ├── decompress/        # Decompression page
│   ├── docs/              # Documentation page
│   ├── layout.tsx         # Root layout
│   └── page.tsx          # Home page
├── components/            # Reusable React components
│   ├── Footer.tsx
│   ├── HuffmanTree.tsx   # Tree visualization
│   ├── Navbar.tsx
│   ├── OutputBlock.tsx   # Result display
│   └── ToggleUploadBtn.tsx
├── lib/                   # Core algorithms
│   ├── huffman.ts        # Huffman coding implementation
│   ├── preorderTree.ts   # Tree serialization
│   └── uint8Array.ts     # Binary utilities
├── styles/
│   └── globals.css       # Global styles & design system
├── types/
│   └── index.ts         # TypeScript definitions
└── constants/
    └── index.ts         # App constants
```

## 🎨 Design System

The application uses a carefully crafted design system with:

- **Modern Dark Theme**: Easy on the eyes with carefully chosen colors
- **Gradient Accents**: Beautiful gradients for emphasis and visual hierarchy
- **Smooth Animations**: Powered by Framer Motion for delightful interactions
- **Responsive Layout**: Mobile-first design that works everywhere
- **Custom Components**: Reusable UI components with consistent styling

## 🔧 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Icons**: React Icons (Feather Icons)
- **Fonts**: Google Fonts (Geist, Noto Sans, Source Code Pro)
- **Build Tool**: Turbopack (Next.js)
- **Development**: ESLint, Prettier, TypeScript

## 📊 Algorithm Details

The Huffman coding implementation includes:

- **Frequency Analysis**: Counts character occurrences
- **Tree Construction**: Builds optimal binary tree
- **Code Generation**: Creates prefix-free codes
- **Serialization**: Converts tree to recoverable format
- **Binary Encoding**: Efficient bit-string representation

### Complexity
- **Time**: O(n log n) where n is unique characters
- **Space**: O(n) for tree and frequency storage

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Krishna Singha**
- GitHub: [@krishna-singha](https://github.com/krishna-singha)
- Website: [krishnasingha.wiki](https://krishnasingha.wiki)

## 🙏 Acknowledgments

- Huffman coding algorithm by David A. Huffman
- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Framer Motion for smooth animations
- Vercel for hosting and deployment platform

---

<div align="center">
  <p>Made with ❤️ by Krishna Singha</p>
  <p>⭐ Star this repository if you found it helpful!</p>
</div>
