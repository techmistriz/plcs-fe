"use client";

import Image from "next/image";

import { GalleryIcon } from "@/src/components/icons/GalleryIcon";
import { Lightbox } from "@/src/components/ui/Lightbox";
import { useHomeGallery } from "@/src/hooks/useHomeGallery";
import { useLightbox } from "@/src/hooks/useLightbox";
import { getGalleryImageUrl } from "@/src/utils/image";
import Link from "next/link";

interface GallerySectionProps {
  eventId?: number;
}

export default function GallerySection({ eventId }: GallerySectionProps) {
  const { gallery, loading } = useHomeGallery(eventId);

  const galleryImages = gallery.map((item) => ({
    src: getGalleryImageUrl(item.image),
    alt: `PLCS Gallery ${item.ordering}`,
  }));

  const { selectedIndex, open, close, next, previous } = useLightbox(
    galleryImages.length,
  );
  return (
    <>
      <section
        id="gallery"
        className="relative w-full scroll-mt-[88px] overflow-hidden bg-white py-12 sm:py-16 md:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
          <p className="mb-2 text-[18px] font-semibold text-[#C62027] sm:text-[24px] md:text-[32px]">
            Visual Delight
          </p>

          <h2 className="font-poppins text-[30px] font-bold leading-tight text-[#008DD2] sm:text-[32px] md:text-[45px]">
            Quick Glimpse @ PLCS 2026
          </h2>

          <div className="mx-auto mt-4 h-[2px] w-20 bg-[#C62027] sm:w-24" />
        </div>

        <div className="mx-auto mt-7 max-w-[1170px] px-4 sm:mt-8 sm:px-6">
          {loading ? (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 md:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="aspect-[1.55/1] w-full animate-pulse bg-gray-200"
                />
              ))}
            </div>
          ) : gallery.length > 0 ? (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 md:grid-cols-3">
              {gallery.map((image) => (
                <button
                  key={image.id}
                  type="button"
                  onClick={() =>
                    open(gallery.findIndex((item) => item.id === image.id))
                  }
                  className="group relative aspect-[1.55/1] w-full overflow-hidden bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#C62027] focus:ring-offset-2"
                  aria-label={`Open PLCS gallery image ${image.ordering}`}
                >
                  <Image
                    src={getGalleryImageUrl(image.image)}
                    alt={`PLCS Gallery ${image.ordering}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 flex items-center justify-center bg-[#12264f]/0 transition-all duration-300 group-hover:bg-[#12264f]/75">
                    <span className="flex h-0 w-0 items-center justify-center rounded-full bg-[#C62027] text-white opacity-0 transition-all duration-300 group-hover:h-12 group-hover:w-12 group-hover:opacity-100">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="h-6 w-6"
                      >
                        <path d="M12 5v14" />
                        <path d="M5 12h14" />
                      </svg>
                    </span>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="py-10 text-center text-gray-500">
              No gallery images available.
            </div>
          )}
        </div>

        <div className="mt-8 flex justify-center sm:mt-10">
          <Link
            href="/gallery"
            className="group mt-15 inline-flex h-[64px] items-center justify-center gap-2 rounded-[6px] border-2 border-[#C62027] bg-[#C62027] px-[27px] font-archivo text-[14px] font-medium uppercase text-white transition-all duration-300 hover:border-[#C62027] hover:bg-white hover:text-[#C62027] hover:shadow-lg max-md:mt-6 max-md:h-[58px] max-md:px-6 max-md:text-[14px] max-sm:mt-6 max-sm:h-[48px] max-sm:w-auto max-sm:px-6 max-sm:text-[13px]"
          >
            <GalleryIcon className="shrink-0 text-white transition-colors duration-300 group-hover:text-[#C62027]" />
            <span>View More</span>
          </Link>
        </div>
      </section>

      <Lightbox
        images={galleryImages}
        selectedIndex={selectedIndex}
        onClose={close}
        onNext={next}
        onPrevious={previous}
      />
    </>
  );
}
