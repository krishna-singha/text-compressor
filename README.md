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
- **🔒 Privacy First**: All processing happens client-side - your data never leaves your browser
- **📦 Multiple Export Options**: Download files individually or as a ZIP bundle
- **🚀 High Performance**: Built with Next.js 15 and optimized for speed
- **♿ Accessible**: Fully accessible with keyboard navigation and screen reader support

## 🚀 Quick Start

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/krishna-singha/text-compressor.git
   cd text-compressor
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)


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

---

<div align="center">
  <p>⭐ Star this repository if you found it helpful!</p>
</div>
