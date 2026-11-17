import React, { useState, useRef } from 'react';
import { Image as ImageIcon, Upload, FolderOpen, X, Check } from 'lucide-react';
import { AVAILABLE_SITE_IMAGES } from '../../data/mockData';

interface ImagePickerFieldProps {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  helperText?: string;
  preserveTransparency?: boolean;
  allowClear?: boolean;
  defaultResetValue?: string;
  clearLabel?: string;
  hideLibrary?: boolean;
  accept?: string;
}

async function compressImageFileToDataUrl(
  file: File,
  preserveTransparency = false
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const rawResult = reader.result as string;

      // Preserve vector SVGs and small transparent PNGs directly
      if (file.type === 'image/svg+xml') {
        resolve(rawResult);
        return;
      }

      const isTransparentType =
        preserveTransparency || file.type === 'image/png' || file.type === 'image/webp';

      const img = new window.Image();
      img.onerror = () => reject(new Error('Invalid image format'));
      img.onload = () => {
        const maxWidth = isTransparentType ? 700 : 1100;
        const maxHeight = isTransparentType ? 480 : 800;
        let { width, height } = img;

        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(rawResult);
          return;
        }
        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        resolve(
          isTransparentType
            ? canvas.toDataURL('image/png')
            : canvas.toDataURL('image/jpeg', 0.78)
        );
      };
      img.src = rawResult;
    };
    reader.readAsDataURL(file);
  });
}

export const ImagePickerField: React.FC<ImagePickerFieldProps> = ({
  label,
  value,
  onChange,
  helperText,
  preserveTransparency = false,
  allowClear = false,
  defaultResetValue = '',
  clearLabel = 'Use Default Monogram',
  hideLibrary = false,
  accept = 'image/*',
}) => {
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    try {
      const dataUrl = await compressImageFileToDataUrl(file, preserveTransparency);
      onChange(dataUrl);
    } catch {
      // Ignore invalid image
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label className="block text-xs font-bold text-[#121212]">{label}</label>
        {helperText && <span className="text-[11px] text-[#717171]">{helperText}</span>}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center p-3 rounded-2xl border border-neutral-200 bg-neutral-50/60">
        {/* Preview Thumbnail */}
        <div
          className={`w-20 h-16 rounded-xl overflow-hidden shrink-0 border border-neutral-200 flex items-center justify-center ${
            preserveTransparency ? 'bg-white p-1.5' : 'bg-neutral-200'
          }`}
        >
          {value ? (
            <img
              src={value}
              alt={label}
              className={`w-full h-full ${preserveTransparency ? 'object-contain' : 'object-cover'}`}
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.opacity = '0.3';
              }}
            />
          ) : (
            <ImageIcon className="w-5 h-5 text-neutral-400" />
          )}
        </div>

        {/* URL Input + Quick Actions */}
        <div className="flex-1 w-full space-y-2">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={
              preserveTransparency
                ? 'Upload PNG/SVG logo or paste image URL...'
                : '/assets/images/... or https://...'
            }
            className="w-full bg-white px-3 py-2 rounded-xl border border-neutral-200 text-xs font-medium text-[#121212] focus:outline-none focus:border-[#121212]"
          />

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="px-3 py-1.5 rounded-full bg-[#121212] hover:bg-black/85 text-white text-[11px] font-bold flex items-center gap-1.5 cursor-pointer transition-colors disabled:opacity-60"
            >
              <Upload className="w-3 h-3" />
              <span>{isUploading ? 'Processing...' : preserveTransparency ? 'Upload PNG / Logo' : 'Upload Photo'}</span>
            </button>

            {!hideLibrary && (
              <button
                type="button"
                onClick={() => setLibraryOpen(true)}
                className="px-3 py-1.5 rounded-full bg-white border border-neutral-300 hover:border-[#121212] text-[#121212] text-[11px] font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <FolderOpen className="w-3 h-3" />
                <span>Site Media Library</span>
              </button>
            )}

            {allowClear && value && value !== defaultResetValue && (
              <button
                type="button"
                onClick={() => onChange(defaultResetValue)}
                className="px-3 py-1.5 rounded-full bg-white border border-neutral-300 hover:border-rose-500 text-rose-700 text-[11px] font-bold cursor-pointer transition-colors"
              >
                {clearLabel}
              </button>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept={accept}
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
        </div>
      </div>

      {/* Built-in Site Media Picker Modal */}
      {libraryOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[28px] max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-neutral-200 max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#717171]">
                  SRS Asset Library
                </span>
                <h4 className="text-lg font-extrabold text-[#121212]">
                  Select a Site Image
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setLibraryOpen(false)}
                className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-[#121212] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-5 overflow-y-auto">
              {AVAILABLE_SITE_IMAGES.map((asset) => {
                const isSelected = value === asset.url;
                return (
                  <button
                    key={asset.url}
                    type="button"
                    onClick={() => {
                      onChange(asset.url);
                      setLibraryOpen(false);
                    }}
                    className={`group text-left rounded-2xl overflow-hidden border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#121212] ring-2 ring-[#CBCEED]'
                        : 'border-neutral-200 hover:border-[#121212]'
                    }`}
                  >
                    <div className="h-28 relative overflow-hidden bg-neutral-100">
                      <img
                        src={asset.url}
                        alt={asset.label}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-white/95 text-[10px] font-bold text-[#121212]">
                        {asset.category}
                      </span>
                      {isSelected && (
                        <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#121212] text-white flex items-center justify-center">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>
                    <div className="p-2.5 bg-white">
                      <span className="text-xs font-bold text-[#121212] block line-clamp-1">
                        {asset.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
