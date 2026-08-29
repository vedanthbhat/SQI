import React, { useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { GalleryImage } from '../types';

interface ImageLightboxProps {
  isOpen: boolean;
  images: GalleryImage[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
  accentColor?: string;
  source?: string;
  attribution?: string;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  isOpen,
  images,
  currentIndex,
  onClose,
  onNavigate,
  accentColor = '#E9A45F',
  source,
  attribution,
}) => {
  const currentImage = images[currentIndex] || images[0];

  const handlePrev = useCallback(() => {
    if (images.length <= 1) return;
    onNavigate((currentIndex - 1 + images.length) % images.length);
  }, [currentIndex, images.length, onNavigate]);

  const handleNext = useCallback(() => {
    if (images.length <= 1) return;
    onNavigate((currentIndex + 1) % images.length);
  }, [currentIndex, images.length, onNavigate]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, handlePrev, handleNext]);

  if (!isOpen || !currentImage) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#070907]/95 backdrop-blur-md p-4 sm:p-6 select-none animate-in fade-in duration-150"
      onClick={onClose}
    >
      {/* Top Controls Bar */}
      <div
        className="w-full max-w-6xl flex items-center justify-between z-10 py-2"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <span
            className="px-2.5 py-1 text-xs font-mono-data uppercase tracking-wider rounded-xs border font-semibold"
            style={{
              borderColor: `${accentColor}40`,
              backgroundColor: `${accentColor}15`,
              color: accentColor,
            }}
          >
            {currentImage.category || 'Gallery'}
          </span>
          <span className="text-xs font-mono-data text-[#A9AAA3]">
            {currentIndex + 1} / {images.length}
          </span>
        </div>

        <button
          onClick={onClose}
          className="p-2 rounded-md bg-[#161916] border border-[#272A26] text-[#A9AAA3] hover:text-[#F2EFE6] hover:border-[#3A3E39] transition-colors"
          title="Close (Esc)"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Image Stage */}
      <div
        className="relative w-full max-w-5xl flex-1 flex items-center justify-center py-4 my-auto min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Previous Button */}
        {images.length > 1 && (
          <button
            onClick={handlePrev}
            className="absolute left-2 sm:-left-12 z-20 p-3 rounded-full bg-[#121512]/80 border border-[#272A26] text-[#F2EFE6] hover:bg-[#1C201C] hover:border-[#3A3E39] transition-all shadow-lg backdrop-blur-xs"
            title="Previous image (←)"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        )}

        {/* Active Image */}
        <div className="relative max-h-[70vh] sm:max-h-[75vh] w-full flex items-center justify-center overflow-hidden rounded-md border border-[#272A26] bg-[#0E110E]">
          <img
            src={currentImage.url}
            alt={currentImage.caption || 'Property photography'}
            className="max-h-[70vh] sm:max-h-[75vh] w-auto max-w-full object-contain mx-auto"
            referrerPolicy="no-referrer"
            onError={(e) => {
              // Understated fallback on broken image
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
        </div>

        {/* Next Button */}
        {images.length > 1 && (
          <button
            onClick={handleNext}
            className="absolute right-2 sm:-right-12 z-20 p-3 rounded-full bg-[#121512]/80 border border-[#272A26] text-[#F2EFE6] hover:bg-[#1C201C] hover:border-[#3A3E39] transition-all shadow-lg backdrop-blur-xs"
            title="Next image (→)"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        )}
      </div>

      {/* Bottom Caption & Thumbnails Strip */}
      <div
        className="w-full max-w-4xl flex flex-col items-center gap-3 z-10 pt-2 pb-1"
        onClick={(e) => e.stopPropagation()}
      >
        {currentImage.caption && (
          <p className="text-xs sm:text-sm text-[#E2DFD7] text-center max-w-2xl px-4 line-clamp-2">
            {currentImage.caption}
          </p>
        )}

        {/* Attribution line */}
        {(attribution || source) && (
          <div className="flex items-center gap-2 text-[10px] font-mono-data text-[#767873]">
            <Camera className="w-3 h-3 text-[#A9AAA3]" />
            <span>{attribution || source}</span>
          </div>
        )}

        {/* Thumbnail Selector Strip */}
        {images.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto max-w-full py-1 px-2 scrollbar-thin">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => onNavigate(idx)}
                className={`relative w-12 h-10 sm:w-14 sm:h-11 rounded shrink-0 overflow-hidden border transition-all ${
                  idx === currentIndex
                    ? 'border-2 scale-105 opacity-100 shadow-md'
                    : 'border-[#272A26] opacity-50 hover:opacity-80'
                }`}
                style={{
                  borderColor: idx === currentIndex ? accentColor : undefined,
                }}
              >
                <img
                  src={img.url}
                  alt=""
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
