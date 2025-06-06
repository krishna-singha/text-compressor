// components/TextInput.tsx
import React from 'react';

type Props = {
  text: string;
  setText: (val: string) => void;
};

const TextInput: React.FC<Props> = ({ text, setText }) => (
  <textarea
    className="w-full p-4 border border-gray-300 rounded-md shadow-sm"
    rows={6}
    value={text}
    onChange={(e) => setText(e.target.value)}
    placeholder="Paste your text here or type..."
  />
);

export default TextInput;
