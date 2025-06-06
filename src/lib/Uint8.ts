export function bitStringToUint8Array(bitString: string): Uint8Array {
  const extraBits = (8 - (bitString.length % 8)) % 8;
  const padded = bitString + '0'.repeat(extraBits);
  const bytes = new Uint8Array(padded.length / 8);

  for (let i = 0; i < padded.length; i += 8) {
    const byte = padded.slice(i, i + 8);
    bytes[i / 8] = parseInt(byte, 2);
  }

  return bytes;
}

export function uint8ArrayToBitString(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map(byte => byte.toString(2).padStart(8, '0'))
    .join('');
}
