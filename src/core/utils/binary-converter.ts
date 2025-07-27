// converts a binary string (e.g., "11001010") to a Uint8Array, returning the data and padding.
export function bitStringToUint8Array(bits: string): { data: Uint8Array, padding: number } {
  if (!/^[01]+$/.test(bits)) {
    throw new Error('Bit string must contain only 0s and 1s');
  }

  const padding = (8 - (bits.length % 8)) % 8;
  const len = bits.length + padding;
  const result = new Uint8Array(len >> 3);

  for (let i = 0, byteIndex = 0; i < bits.length; i += 8, byteIndex++) {
    const byte = bits.slice(i, i + 8).padEnd(8, '0');
    result[byteIndex] = parseInt(byte, 2);
  }

  return { data: result, padding };
}

// Converts a Uint8Array to a binary string, optionally trimming padding bits.
export function uint8ArrayToBitString(bytes: Uint8Array, trimPadding = 0): string {
  let bitStr = '';
  for (let i = 0; i < bytes.length; i++) {
    bitStr += bytes[i].toString(2).padStart(8, '0');
  }
  return trimPadding > 0 ? bitStr.slice(0, -trimPadding) : bitStr;
}
