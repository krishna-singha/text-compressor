import type { UploadToggleType } from '@/types/component.types';
import { FiEdit3, FiUpload } from 'react-icons/fi';

const ToggleUploadBtn = ({ heading, type, toUpload, onToggle }: UploadToggleType) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-background-secondary rounded-lg border border-border-light gap-4 sm:gap-0">
      
      {/* Icon + Text */}
      <div className="flex items-center space-x-3 flex-1 min-w-0">
        <div className="w-10 h-10 flex-shrink-0 rounded-lg bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center">
          {toUpload ? (
            <FiUpload className="w-5 h-5 text-text-accent" />
          ) : (
            <FiEdit3 className="w-5 h-5 text-text-accent" />
          )}
        </div>
        <div className="truncate">
          <h3 className="font-semibold text-text-primary truncate">{heading}</h3>
          <p className="text-sm text-text-tertiary truncate">
            {toUpload ? `Upload ${type} file` : 'Type or paste content'}
          </p>
        </div>
      </div>

      {/* Toggle */}
      <div
        onClick={onToggle}
        aria-label="Toggle input method"
        className="flex items-center gap-3 cursor-pointer group flex-shrink-0"
      >
        <span className="text-sm text-text-tertiary group-hover:text-text-primary transition-colors whitespace-nowrap">
          {toUpload ? 'Switch to text input' : `Upload ${type} file`}
        </span>

        <div
          className={`relative flex w-12 h-6 p-1 rounded-full transition-colors duration-300 ${
            toUpload
              ? 'bg-gradient-to-r from-emerald-500 to-emerald-600'
              : 'bg-background-tertiary'
          }`}
        >
          <div
            className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-300 ease-out ${
              toUpload ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </div>
      </div>
    </div>
  );
};

export default ToggleUploadBtn;
