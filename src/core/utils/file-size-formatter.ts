export const formatSize = (byte: number) => {
  if (byte < 1024) return `${byte} B`;
  if (byte < 1024 * 1024) return `${(byte / 1024).toFixed(2)} KB`;
  return `${(byte / (1024 * 1024)).toFixed(2)} MB`;
};
