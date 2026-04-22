import Image from "next/image";
import { galleryImages } from "@/content/gallery";

export function GalleryGrid({ limit }: { limit?: number }) {
  const images = limit ? galleryImages.slice(0, limit) : galleryImages;

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((image, index) => (
        <figure
          key={`${image.src}-${index}`}
          className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.07)]"
        >
          <div className="relative aspect-[5/4] bg-slate-100">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition duration-500 hover:scale-[1.02]"
            />
          </div>
          <figcaption className="border-t border-slate-100 px-5 py-4 text-sm font-semibold text-slate-800">
            {image.title}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
