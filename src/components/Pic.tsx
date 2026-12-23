import type { Photo } from '@/data/pieces';

/** A 4:5 product picture in two sizes. */
export default function Pic({ photo, sizes, eager, className = '' }: { photo: Photo; sizes: string; eager?: boolean; className?: string }) {
  return (
    <img
      src={`${photo.src}.webp`}
      srcSet={`${photo.src}-s.webp 500w, ${photo.src}.webp 1000w`}
      sizes={sizes}
      width={1000}
      height={1250}
      alt={photo.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`aspect-[4/5] w-full object-cover ${className}`}
    />
  );
}
