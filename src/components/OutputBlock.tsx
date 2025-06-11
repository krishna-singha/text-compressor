import { FaRegCopy, FaDownload } from 'react-icons/fa6';
import type { OutputBlockType } from "@/types"

const OutputBlock = ({
  title,
  content,
  isCopied,
  onCopy,
  onDownload,
  color,
}: OutputBlockType) => {
  return (
    <div className="w-full max-w-3xl mt-10 border border-gray-700 rounded-xl flex flex-col ">
      <div className="flex items-center justify-between px-4 py-2 bg-background-secondary rounded-tl-xl rounded-tr-xl">
        <h2 className="text-sm font-semibold">{title}</h2>
        <div className="flex gap-3 text-xs font-medium">
          <button
            type="button"
            aria-label="Copy to clipboard"
            onClick={onCopy}
            className="flex items-center gap-1 hover:text-gray-400 cursor-pointer"
          >
            <FaRegCopy /> {isCopied ? 'Copied' : 'Copy'}
          </button>
          <button
            type="button"
            aria-label="Download content"
            onClick={onDownload}
            className="flex items-center gap-1 hover:text-gray-400 cursor-pointer"
          >
            <FaDownload /> Download
          </button>
        </div>
      </div>

      <div className='px-4 py-3 bg-background-scrim max-h-64 w-full h-full overflow-y-scroll overscroll-x-none scroll-smooth rounded-bl-xl rounded-br-xl'>
        <p className={`text-amber-300 text-sm break-all ${color}`}>{content}</p>
      </div>
    </div>
  );
}

export default OutputBlock;