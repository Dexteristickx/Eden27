"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, ZoomIn, Play, Camera } from "lucide-react";

type GalleryCategory =
  | "Forest & Nature"
  | "Studio & Ankara"
  | "Fine Art"
  | "The Proposal";

interface GalleryPhoto {
  src: string;
  caption: string;
  category: GalleryCategory;
  aspectClass?: string;
}

const photos: GalleryPhoto[] = [
  // Pre-Wedding — Forest & Nature
  {
    src: "/images/prewedding/forest-forehead-embrace.webp",
    caption: "Forehead to Forehead in the Forest",
    category: "Forest & Nature",
    aspectClass: "aspect-[2/3]",
  },
  {
    src: "/images/prewedding/forest-piggyback-joy.webp",
    caption: "Pure Laughter & Joy",
    category: "Forest & Nature",
    aspectClass: "aspect-[2/3]",
  },
  {
    src: "/images/prewedding/forest-teal-walk.webp",
    caption: "Walking Hand in Hand",
    category: "Forest & Nature",
    aspectClass: "aspect-[2/3]",
  },
  {
    src: "/images/prewedding/forest-teal-smile.webp",
    caption: "Caught in Her Radiant Smile",
    category: "Forest & Nature",
    aspectClass: "aspect-[2/3]",
  },
  {
    src: "/images/prewedding/forest-teal-shoulder.webp",
    caption: "Leaning Into Forever",
    category: "Forest & Nature",
    aspectClass: "aspect-[2/3]",
  },
  {
    src: "/images/prewedding/forest-leaf-walk.webp",
    caption: "A Quiet Stroll Through the Trees",
    category: "Forest & Nature",
    aspectClass: "aspect-[2/3]",
  },
  {
    src: "/images/prewedding/forest-grass-seated.webp",
    caption: "Golden Afternoon Together",
    category: "Forest & Nature",
    aspectClass: "aspect-[2/3]",
  },
  {
    src: "/images/prewedding/forest-playful-pose.webp",
    caption: "Playful Moments in Magenta & Beige",
    category: "Forest & Nature",
    aspectClass: "aspect-[2/3]",
  },
  {
    src: "/images/prewedding/forest-log-couple.webp",
    caption: "Editorial Portrait in the Woods",
    category: "Forest & Nature",
    aspectClass: "aspect-[2/3]",
  },
  {
    src: "/images/prewedding/forest-canopy-wide.webp",
    caption: "Beneath the Forest Canopy",
    category: "Forest & Nature",
    aspectClass: "aspect-[2/3]",
  },
  {
    src: "/images/prewedding/forest-sunlit-close.webp",
    caption: "Quiet Sunlit Embrace",
    category: "Forest & Nature",
    aspectClass: "aspect-[2/3]",
  },
  {
    src: "/images/prewedding/forest-bride-solo.webp",
    caption: "Ololade — The Bride-to-Be",
    category: "Forest & Nature",
    aspectClass: "aspect-[2/3]",
  },
  {
    src: "/images/prewedding/forest-groom-solo.webp",
    caption: "Oluwadunsin — The Groom-to-Be",
    category: "Forest & Nature",
    aspectClass: "aspect-[2/3]",
  },

  // Pre-Wedding — Studio & Ankara
  {
    src: "/images/prewedding/studio-royal-couple.webp",
    caption: "Ololade & Oluwadunsin — Royal Studio",
    category: "Studio & Ankara",
    aspectClass: "aspect-[2/3]",
  },
  {
    src: "/images/prewedding/studio-golden-ring.webp",
    caption: "Golden Glow & The Engagement Ring",
    category: "Studio & Ankara",
    aspectClass: "aspect-[2/3]",
  },
  {
    src: "/images/prewedding/studio-over-shoulder-ring.webp",
    caption: "A Radiant Glance Over His Shoulder",
    category: "Studio & Ankara",
    aspectClass: "aspect-[2/3]",
  },
  {
    src: "/images/prewedding/studio-beige-couple.webp",
    caption: "Timeless Studio Elegance",
    category: "Studio & Ankara",
    aspectClass: "aspect-[2/3]",
  },
  {
    src: "/images/prewedding/studio-bride-solo.webp",
    caption: "Grace in Magenta",
    category: "Studio & Ankara",
    aspectClass: "aspect-[2/3]",
  },
  {
    src: "/images/prewedding/studio-groom-solo.webp",
    caption: "Dapper in Navy",
    category: "Studio & Ankara",
    aspectClass: "aspect-[2/3]",
  },
  {
    src: "/images/prewedding/ankara-couple-pampas.webp",
    caption: "Matching Ankara & Warm Earth Tones",
    category: "Studio & Ankara",
    aspectClass: "aspect-[2/3]",
  },
  {
    src: "/images/prewedding/ankara-seated-laugh.webp",
    caption: "Sharing a Laugh Together",
    category: "Studio & Ankara",
    aspectClass: "aspect-[2/3]",
  },
  {
    src: "/images/prewedding/ankara-fond-gaze.webp",
    caption: "Eyes Only for Each Other",
    category: "Studio & Ankara",
    aspectClass: "aspect-[2/3]",
  },
  {
    src: "/images/prewedding/ankara-standing-classic.webp",
    caption: "Classic Nigerian Heritage Portrait",
    category: "Studio & Ankara",
    aspectClass: "aspect-[2/3]",
  },

  // Fine Art
  {
    src: "/images/prewedding/fineart-amber-silhouette.webp",
    caption: "Amber Silhouette — Written by God",
    category: "Fine Art",
    aspectClass: "aspect-[4/5]",
  },
  {
    src: "/images/prewedding/fineart-bw-handkiss.webp",
    caption: "A Gentle Promise in Black & White",
    category: "Fine Art",
    aspectClass: "aspect-[2/3]",
  },
  {
    src: "/images/prewedding/studio-crimson-mood.webp",
    caption: "Rembrandt Glow — Intimate Portrait",
    category: "Fine Art",
    aspectClass: "aspect-[2/3]",
  },

  // The Proposal Collection
  {
    src: "/images/proposal/couple-portrait-1.webp",
    caption: "Ololade & Oluwadunsin — Engaged",
    category: "The Proposal",
    aspectClass: "aspect-[3/4]",
  },
  {
    src: "/images/proposal/she-said-yes-ring.webp",
    caption: "She Said Yes! Showing Off the Ring",
    category: "The Proposal",
    aspectClass: "aspect-[3/4]",
  },
  {
    src: "/images/proposal/marry-me-wide-1.webp",
    caption: "In Front of 'Will You Marry Me'",
    category: "The Proposal",
    aspectClass: "aspect-[4/3]",
  },
  {
    src: "/images/proposal/couple-portrait-2.webp",
    caption: "Warm Embrace After the 'Yes'",
    category: "The Proposal",
    aspectClass: "aspect-[3/4]",
  },
  {
    src: "/images/proposal/the-ring-box.webp",
    caption: "Presenting the Ring",
    category: "The Proposal",
    aspectClass: "aspect-[3/4]",
  },
  {
    src: "/images/proposal/walking-in-bw.webp",
    caption: "Hand in Hand Into the Surprise",
    category: "The Proposal",
    aspectClass: "aspect-[4/3]",
  },
  {
    src: "/images/proposal/roses-gift-bw.webp",
    caption: "Roses for the Bride-to-Be",
    category: "The Proposal",
    aspectClass: "aspect-[4/3]",
  },
  {
    src: "/images/proposal/proposal-details.webp",
    caption: "'Will You Marry Me?' Cake & Red Roses",
    category: "The Proposal",
    aspectClass: "aspect-[3/4]",
  },
];

const categories = [
  "All",
  "Forest & Nature",
  "Studio & Ankara",
  "Fine Art",
  "The Proposal",
] as const;

export default function Gallery() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("eden27:video-modal", { detail: { open: isVideoOpen } })
    );
  }, [isVideoOpen]);

  const filteredPhotos =
    activeCategory === "All"
      ? photos
      : photos.filter((p) => p.category === activeCategory);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);
  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);
  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  return (
    <div className="min-h-screen bg-background py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs uppercase tracking-[0.25em] font-sans mb-4">
            <Camera className="w-3.5 h-3.5" /> Pre-Wedding &amp; Proposal Gallery
          </div>
          <h1 className="text-4xl md:text-6xl font-serif text-foreground mb-4">
            Our Moments Together
          </h1>
          <p className="text-lg text-foreground/75 max-w-2xl mx-auto mb-8">
            Curated pre-wedding portraits and intimate moments from the day Ololade said &ldquo;Yes!&rdquo; to Oluwadunsin.
          </p>

          {/* Featured Video Pill Button */}
          <button
            type="button"
            onClick={() => setIsVideoOpen(true)}
            className="inline-flex items-center gap-3 bg-primary text-white px-7 py-3.5 rounded-full font-medium shadow-lg hover:bg-primary/90 transition-all hover:scale-105 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Watch The Proposal Film (1:19)</span>
          </button>
        </motion.div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedIndex(null);
                setActiveCategory(cat);
              }}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-foreground text-background shadow-md"
                  : "bg-white/60 text-foreground/75 hover:bg-white border border-foreground/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Curated Editorial Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredPhotos.map((photo, index) => (
            <motion.button
              key={photo.src}
              type="button"
              onClick={() => setSelectedIndex(index)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.06 }}
              className={`relative w-full ${
                photo.aspectClass || "aspect-[2/3]"
              } break-inside-avoid rounded-3xl overflow-hidden shadow-lg border border-primary/15 group cursor-pointer block text-left focus:outline-none focus:ring-2 focus:ring-primary`}
            >
              <Image
                src={photo.src}
                alt={photo.caption}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-[11px] uppercase tracking-[0.2em] text-primary font-sans font-semibold mb-1">
                  {photo.category}
                </span>
                <div className="flex items-center justify-between text-white gap-2">
                  <span className="font-serif text-lg tracking-wide">
                    {photo.caption}
                  </span>
                  <ZoomIn className="w-5 h-5 text-white/80 shrink-0" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Photo Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && filteredPhotos[selectedIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Photo Lightbox"
          >
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute top-6 right-6 z-10 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              className="absolute left-4 md:left-8 z-10 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <motion.div
              key={filteredPhotos[selectedIndex].src}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl h-[75vh] md:h-[82vh] flex flex-col items-center justify-center"
            >
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                <Image
                  src={filteredPhotos[selectedIndex].src}
                  alt={filteredPhotos[selectedIndex].caption}
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <p className="mt-4 font-serif text-xl text-white/90 tracking-wide text-center">
                {filteredPhotos[selectedIndex].caption}{" "}
                <span className="text-sm font-sans text-white/50 ml-2">
                  ({selectedIndex + 1} / {filteredPhotos.length})
                </span>
              </p>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              className="absolute right-4 md:right-8 z-10 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
              aria-label="Next photo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Proposal Video Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsVideoOpen(false)}
            className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="The Proposal Film"
          >
            <button
              type="button"
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-6 right-6 z-10 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
              aria-label="Close video"
            >
              <X className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[420px] max-h-[88vh] aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl border-2 border-primary/40 bg-black flex items-center justify-center"
            >
              <video
                src="/videos/proposal-film.mp4"
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
