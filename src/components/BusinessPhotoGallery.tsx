import React, { useState } from 'react';
import { Camera, Expand, Layers, Image as ImageIcon } from 'lucide-react';
import { GalleryImage } from '../types';
import { ImageLightbox } from './ImageLightbox';

interface BusinessPhotoGalleryProps {
  industry: 'restaurant' | 'hotel';
  heroImage: string;
  galleryImages: GalleryImage[];
  source?: string;
  attribution?: string;
}

export const BusinessPhotoGallery: React.FC<BusinessPhotoGalleryProps> = ({
  industry,
  heroImage,
  galleryImages,
  source,
  attribution,
}) => {
  const isRest = industry === 'restaurant';
  const accentColor = isRest ? '#E9A45F' : '#D8BE89';
  const accentBorder = isRest ? 'border-[#D8893A]/30' : 'border-[#C8A96B]/30';

  // Restaurant categories: Interior, Food, Experience
  // Hotel categories: Exterior, Lobby, Rooms, Dining, Amenities
  const availableCategories = isRest
    ? ['All', 'Interior', 'Food', 'Experience']
    : ['All', 'Exterior', 'Lobby', 'Rooms', 'Dining', 'Amenities'];

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  // Combine hero into the full master images array
  const allImages: GalleryImage[] = [
    {
      url: heroImage,
      caption: 'Featured editorial perspective',
      category: isRest ? 'Interior' : 'Exterior',
    },
    ...galleryImages.filter((img) => img.url !== heroImage),
  ];

  // Filter gallery items by chosen category
  const filteredImages = selectedCategory === 'All'
    ? allImages
    : allImages.filter((img) => img.category.toLowerCase() === selectedCategory.toLowerCase());

  const openLightboxAtIndex = (index: number) => {
    // Find index in master allImages
    const selectedItem = filteredImages[index];
    const masterIdx = allImages.findIndex((img) => img.url === selectedItem?.url);
    setActiveImageIndex(masterIdx >= 0 ? masterIdx : 0);
    setLightboxOpen(true);
  };

  return (
    <div className="mb-10 space-y-4">
      {/* Category Filter Chips & Photo count bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#272A26]">
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1 sm:pb-0 scrollbar-thin">
          <span className="text-[10px] font-mono-data uppercase text-[#A9AAA3] mr-1 hidden sm:inline">
            Gallery:
          </span>
          {availableCategories.map((cat) => {
            const isSelected = selectedCategory === cat;
            const count = cat === 'All'
              ? allImages.length
              : allImages.filter((img) => img.category.toLowerCase() === cat.toLowerCase()).length;

            if (count === 0 && cat !== 'All') return null;

            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-1 rounded text-xs font-mono-data transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                  isSelected
                    ? `bg-[#1A1E1A] text-[#F2EFE6] border ${accentBorder}`
                    : 'text-[#A9AAA3] hover:text-[#F2EFE6] bg-[#121512]/60 hover:bg-[#161916] border border-transparent'
                }`}
                style={{
                  color: isSelected ? accentColor : undefined,
                }}
              >
                <span>{cat}</span>
                <span className="text-[10px] opacity-60">({count})</span>
              </button>
            );
          })}
        </div>

        {/* View All Lightbox Trigger */}
        <button
          onClick={() => {
            setActiveImageIndex(0);
            setLightboxOpen(true);
          }}
          className="flex items-center gap-1.5 text-xs font-mono-data text-[#A9AAA3] hover:text-[#F2EFE6] px-2.5 py-1 rounded bg-[#161916] border border-[#272A26] hover:border-[#3A3E39] transition-colors shrink-0"
        >
          <Layers className="w-3.5 h-3.5" style={{ color: accentColor }} />
          <span>View All ({allImages.length})</span>
        </button>
      </div>

      {/* Hero + Supporting Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 max-h-[360px] md:max-h-[320px] overflow-hidden">
        {/* Large Hero Image (Spans 8 columns on desktop) */}
        <div
          onClick={() => openLightboxAtIndex(0)}
          className="md:col-span-8 relative h-64 md:h-[320px] rounded-md overflow-hidden border border-[#272A26] group cursor-pointer bg-[#121512]"
        >
          <img
            src={filteredImages[0]?.url || heroImage}
            alt={filteredImages[0]?.caption || 'Property hero view'}
            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />

          {/* Subtle gradient vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#090B09]/90 via-transparent to-black/30 pointer-events-none" />

          {/* Top category badge */}
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span
              className="px-2 py-0.5 text-[10px] font-mono-data uppercase tracking-wider rounded-xs bg-[#090B09]/80 border backdrop-blur-xs font-semibold"
              style={{
                borderColor: `${accentColor}40`,
                color: accentColor,
              }}
            >
              {filteredImages[0]?.category || (isRest ? 'Interior' : 'Exterior')}
            </span>
          </div>

          {/* Bottom caption & attribution line */}
          <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3 text-xs">
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#F2EFE6] truncate max-w-md">
                {filteredImages[0]?.caption || 'Editorial photographic record'}
              </p>
              {(attribution || source) && (
                <div className="flex items-center gap-1.5 text-[10px] text-[#A9AAA3] font-mono-data mt-0.5 truncate">
                  <Camera className="w-3 h-3 text-[#A9AAA3] shrink-0" />
                  <span className="truncate">{attribution || source}</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-1 px-2 py-1 rounded bg-[#090B09]/80 border border-[#272A26] text-[10px] font-mono-data text-[#A9AAA3] group-hover:text-[#F2EFE6] group-hover:border-[#3A3E39] shrink-0 backdrop-blur-xs transition-colors">
              <Expand className="w-3 h-3" />
              <span className="hidden sm:inline">Expand</span>
            </div>
          </div>
        </div>

        {/* Small Supporting Gallery Grid (Spans 4 columns on desktop, 2 stacked or 2x2 items) */}
        <div className="hidden md:grid md:col-span-4 grid-cols-2 gap-3 h-[320px]">
          {filteredImages.slice(1, 5).map((img, idx) => {
            const realIdx = idx + 1;
            const isLastOfFour = idx === 3 && filteredImages.length > 5;
            const extraCount = filteredImages.length - 5;

            return (
              <div
                key={idx}
                onClick={() => openLightboxAtIndex(realIdx)}
                className="relative h-[154px] rounded-md overflow-hidden border border-[#272A26] group cursor-pointer bg-[#121512]"
              >
                <img
                  src={img.url}
                  alt={img.caption || 'Supporting photo'}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />

                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />

                {/* Category label */}
                <div className="absolute top-2 left-2">
                  <span
                    className="px-1.5 py-0.5 text-[9px] font-mono-data uppercase rounded-xs bg-[#090B09]/80 border border-[#272A26] text-[#A9AAA3]"
                  >
                    {img.category}
                  </span>
                </div>

                {/* If last slot and more images exist, show "+N more" overlay */}
                {isLastOfFour ? (
                  <div className="absolute inset-0 bg-[#090B09]/85 flex flex-col items-center justify-center text-center p-2">
                    <span className="text-lg font-bold font-mono-data text-[#F2EFE6]">
                      +{extraCount + 1}
                    </span>
                    <span className="text-[10px] font-mono-data text-[#A9AAA3] uppercase mt-0.5">
                      More Photos
                    </span>
                  </div>
                ) : (
                  <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[10px]">
                    <span className="text-[#F2EFE6] font-mono-data truncate opacity-0 group-hover:opacity-100 transition-opacity">
                      View
                    </span>
                    <Expand className="w-3 h-3 text-[#A9AAA3] group-hover:text-white transition-colors" />
                  </div>
                )}
              </div>
            );
          })}

          {/* Understated Placeholder slots if fewer than 4 supporting images */}
          {filteredImages.length < 5 &&
            Array.from({ length: Math.max(0, 5 - filteredImages.length) }).map((_, i) => (
              <div
                key={`placeholder-${i}`}
                className="h-[154px] rounded-md border border-[#272A26]/40 bg-[#121512]/30 flex flex-col items-center justify-center text-center p-3 text-[#767873]"
              >
                <ImageIcon className="w-5 h-5 opacity-40 mb-1" />
                <span className="text-[10px] font-mono-data">SQI Archive</span>
              </div>
            ))}
        </div>
      </div>

      {/* Lightbox Component */}
      <ImageLightbox
        isOpen={lightboxOpen}
        images={allImages}
        currentIndex={activeImageIndex}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(idx) => setActiveImageIndex(idx)}
        accentColor={accentColor}
        source={source}
        attribution={attribution}
      />
    </div>
  );
};
