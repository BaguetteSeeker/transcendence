'use client';

import { useState, type KeyboardEvent } from 'react';
import { Icon } from '@/components/ui';
import { cn } from '@/lib/cn';

export type GalleryImage = { id: number; url: string };

type ProductGalleryProps = { images: GalleryImage[]; title: string };

/** Main photo + clickable thumbnails. Arrow keys move between thumbnails. */
export function ProductGallery({ images, title }: ProductGalleryProps) {
  const [current, setCurrent] = useState(0);

  if (images.length === 0) {
    return (
      <div className="flex aspect-[4/3] items-center justify-center rounded-card bg-ink-100 text-ink-400">
        <Icon name="image" size={56} />
        <span className="sr-only">No photo for this product</span>
      </div>
    );
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = (current + (e.key === 'ArrowRight' ? 1 : -1) + images.length) % images.length;
    setCurrent(next);
    e.currentTarget.querySelectorAll<HTMLButtonElement>('button')[next]?.focus();
  };

  const image = images[current]!;

  return (
    <div className="space-y-3">
      <div className="aspect-[4/3] overflow-hidden rounded-card bg-ink-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.url}
          alt={`${title} – photo ${current + 1} of ${images.length}`}
          className="h-full w-full object-contain"
        />
      </div>

      {images.length > 1 && (
        <div role="group" aria-label="Product photos" className="flex flex-wrap gap-2" onKeyDown={onKeyDown}>
          {images.map((img, i) => (
            <button
              key={img.id}
              type="button"
              onClick={() => setCurrent(i)}
              aria-label={`Show photo ${i + 1} of ${images.length}`}
              aria-pressed={i === current}
              tabIndex={i === current ? 0 : -1}
              className={cn(
                'h-16 w-16 overflow-hidden rounded-control border-2 bg-ink-100 transition-colors',
                i === current ? 'border-brand-600' : 'border-transparent hover:border-ink-300',
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.url} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
