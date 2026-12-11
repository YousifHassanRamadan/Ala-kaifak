"use client";

import { useTranslation } from "react-i18next";
import Image, { type StaticImageData } from "next/image";

interface GalleryItem {
  title: string;
  image: StaticImageData;
}

interface InsideMoveGalleryProps {
  items: GalleryItem[];
}

export function InsideMoveGallery({ items }: InsideMoveGalleryProps) {
  return (
    <div className="story-reel mx-auto flex max-w-[1320px] snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-4">
      {items.map((item, index) => (
        <GalleryImage key={item.title} item={item} index={index} />
      ))}
    </div>
  );
}

function GalleryImage({ item, index }: { item: GalleryItem; index: number }) {
  const { t } = useTranslation();
  return (
    <article className="story-card group relative aspect-[.76] w-[72vw] max-w-[300px] shrink-0 snap-start overflow-hidden rounded-[18px] bg-[#222321] sm:w-[42vw] lg:w-[calc((100%-3rem)/4)]">
      <Image
        src={item.image}
        alt={t(item.title)}
        fill
        sizes="(max-width: 640px) 72vw, (max-width: 1024px) 42vw, 25vw"
        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/10" />
      <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
        <span className="mb-2 block text-[10px] font-bold uppercase tracking-[.2em] text-primary">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="text-lg font-bold leading-tight sm:text-xl">{t(item.title)}</h3>
      </div>
    </article>
  );
}
