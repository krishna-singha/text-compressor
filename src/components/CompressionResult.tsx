// components/CompressionResult.tsx
import React from 'react';

type Props = {
  original: string;
  encoded: string;
  decoded: string;
};

const CompressionResult: React.FC<Props> = ({ original, encoded, decoded }) => {
  const ratio = ((encoded.length / (original.length * 8)) * 100).toFixed(2);

  return (
    <div className="mt-4 space-y-4">
      <div><strong>Encoded (Binary):</strong> <pre className="whitespace-pre-wrap break-words">{encoded}</pre></div>
      <div><strong>Decoded:</strong> <pre>{decoded}</pre></div>
      <div><strong>Compression Ratio:</strong> {ratio}% of original size</div>
    </div>
  );
};

export default CompressionResult;
