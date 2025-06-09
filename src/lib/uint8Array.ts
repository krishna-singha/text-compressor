export function bitStringToUint8Array(bits: string): Uint8Array {
  const pad = (8 - (bits.length % 8)) % 8;
  const padded = bits + '0'.repeat(pad);
  const arr = new Uint8Array(padded.length / 8);
  for (let i = 0; i < padded.length; i += 8) {
    arr[i / 8] = parseInt(padded.slice(i, i + 8), 2);
  }
  return arr;
}


export function uint8ArrayToBitString(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map(byte => byte.toString(2).padStart(8, '0'))
    .join('');
}
