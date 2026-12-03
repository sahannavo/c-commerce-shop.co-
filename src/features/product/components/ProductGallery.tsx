"use client";

import { useState } from "react";
import Image from "next/image";

interface ProductGalleryProps {
  title: string;
  images: string[];
  mainImage: string;
}

export function ProductGallery({
  title,
  images,
  mainImage,
}: ProductGalleryProps) {
  const [activeImage, setActiveImage] = useState(mainImage);

  return (
    <div className="flex flex-col-reverse sm:flex-row gap-3.5 sm:gap-4">
      {/* Thumbnails (only shown when there are multiple images) */}
      {images.length > 1 && (
        <div className="grid grid-cols-3 sm:grid-cols-1 gap-3 sm:w-[152px] shrink-0">
          {images.map((img, idx) => {
            const isActive = activeImage === img;
            return (
              <button
                key={img}
                type="button"
                onClick={() => setActiveImage(img)}
                aria-label={`View ${title} angle ${idx + 1}`}
                className={`relative aspect-square sm:h-[167px] w-full rounded-[20px] bg-surface-card overflow-hidden border transition-all cursor-pointer ${
                  isActive
                    ? "border-black ring-1 ring-black"
                    : "border-transparent hover:border-black/30"
                }`}
              >
                <Image
                  src={img}
                  alt={`${title} thumbnail ${idx + 1}`}
                  fill
                  sizes="160px"
                  className="object-cover object-center"
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Main Preview */}
      <div className="relative flex-1 aspect-[4/4.4] sm:min-h-[530px] rounded-[20px] bg-surface-card overflow-hidden">
        <Image
          src={activeImage}
          alt={title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 45vw"
          className="object-cover object-center transition-opacity duration-200"
        />
      </div>
    </div>
  );
}
