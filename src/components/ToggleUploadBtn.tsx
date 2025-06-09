import type { UploadToggleType } from '@/types';

const ToggleUploadBtn = ({heading, type, toUpload, onToggle }: UploadToggleType) => {
  return (
    <div className="flex items-center justify-between mb-2">
      <span className="font-medium">{heading} input</span>
      <div
        onClick={onToggle}
        aria-label="Toggle button"
        className="flex items-center gap-2 cursor-pointer"
      >
        <span className="text-xs">Upload {type}</span>
        <div
          className={`flex w-[2.2rem] p-[2px] rounded-full transition-colors duration-300 ${
            toUpload ? 'bg-emerald-500 justify-end' : 'bg-gray-600 justify-start'
          }`}
        >
          <div className="w-4 h-4 rounded-full bg-white transition-transform duration-300" />
        </div>
      </div>
    </div>
  );
}

export default ToggleUploadBtn;
