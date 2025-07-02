export function bitStringToUint8Array(bits: string): Uint8Array {
  // Input validation
  if (!bits) {
    throw new Error('Bit string cannot be empty');
  }
  
  if (!/^[01]+$/.test(bits)) {
    throw new Error('Bit string must contain only 0s and 1s');
  }

  // Calculate padding needed to make length divisible by 8
  const pad = (8 - (bits.length % 8)) % 8;
  const padded = bits + '0'.repeat(pad);
  
  // Convert to Uint8Array
  const arr = new Uint8Array(padded.length / 8);
  for (let i = 0; i < padded.length; i += 8) {
    arr[i / 8] = parseInt(padded.slice(i, i + 8), 2);
  }
  
  return arr;
}


export function uint8ArrayToBitString(bytes: Uint8Array): string {
  if (bytes.length === 0) {
    throw new Error('Byte array cannot be empty');
  }
  
  return Array.from(bytes)
    .map(byte => byte.toString(2).padStart(8, '0'))
    .join('');
}
