import Image from 'next/image';
import type { GalleryItem } from '@/content/site';
import { sceneMap } from '@/components/svg/Scenes';

interface GalleryImageProps {
  item: GalleryItem;
  className?: string;
}

export function GalleryImage({ item, className }: GalleryImageProps) {
  if (item.image) {
    return (
      <Image
        src={item.image}
        alt={item.alt}
        fill
        sizes="(max-width: 767px) 100vw, 400px"
        className={`object-cover ${className ?? ''}`}
      />
    );
  }

  const Scene = sceneMap[item.scene];
  return (
    <Scene
      role="img"
      aria-label={item.alt}
      width="100%"
      height="100%"
      style={{ display: 'block' }}
      className={className}
    />
  );
}
