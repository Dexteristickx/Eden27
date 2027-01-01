"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/site-config";
import { CalendarDays, MapPin, Play, X, Heart, ArrowRight } from "lucide-react";
import CountdownTimer from "@/components/CountdownTimer";

const HERO_SLIDES = [
  {
    id: "forest-romance",
    mobile: {
      src: "/images/prewedding/forest-forehead-embrace.webp",
      alt: "Ololade & Oluwadunsin — Forest Embrace",
      position: "object-[center_20%]",
    },
    panels: [
      {
        src: "/images/prewedding/forest-teal-walk.webp",
        alt: "Ololade & Oluwadunsin Walking Hand in Hand",
        position: "object-[center_20%]",
      },
      {
        src: "/images/prewedding/forest-forehead-embrace.webp",
        alt: "Ololade & Oluwadunsin — Forest Embrace",
        position: "object-[center_20%]",
      },
      {
        src: "/images/prewedding/forest-leaf-walk.webp",
        alt: "Ololade & Oluwadunsin Through the Forest",
        position: "object-[center_25%]",
      },
    ],
  },
  {
    id: "joy-laughter",
    mobile: {
      src: "/images/prewedding/forest-piggyback-joy.webp",
      alt: "Ololade & Oluwadunsin — Pure Joy",
      position: "object-[center_20%]",
    },
    panels: [
      {
        src: "/images/prewedding/forest-teal-smile.webp",
        alt: "Ololade Radiant Smile",
        position: "object-[center_20%]",
      },
      {
        src: "/images/prewedding/forest-piggyback-joy.webp",
        alt: "Ololade & Oluwadunsin — Pure Joy",
        position: "object-[center_20%]",
      },
      {
        src: "/images/prewedding/forest-grass-seated.webp",
        alt: "Ololade & Oluwadunsin Seated in the Park",
        position: "object-[center_30%]",
      },
    ],
  },
  {
    id: "royal-studio",
    mobile: {
      src: "/images/prewedding/studio-golden-ring.webp",
      alt: "Ololade & Oluwadunsin — Engagement Ring Portrait",
      position: "object-[center_20%]",
    },
    panels: [
      {
        src: "/images/prewedding/studio-royal-couple.webp",
        alt: "Ololade & Oluwadunsin Formal Studio Portrait",
        position: "object-[center_18%]",
      },
      {
        src: "/images/prewedding/studio-golden-ring.webp",
        alt: "Ololade & Oluwadunsin Showing the Ring",
        position: "object-[center_20%]",
      },
      {
        src: "/images/prewedding/studio-over-shoulder-ring.webp",
        alt: "Ololade Smiling Over His Shoulder",
        position: "object-[center_20%]",
      },
    ],
  },
  {
    id: "ankara-culture",
    mobile: {
      src: "/images/prewedding/ankara-couple-pampas.webp",
      alt: "Ololade & Oluwadunsin — Ankara Editorial",
      position: "object-[center_20%]",
    },
    panels: [
      {
        src: "/images/prewedding/ankara-couple-pampas.webp",
        alt: "Ololade & Oluwadunsin — Ankara Editorial",
        position: "object-[center_20%]",
      },
      {
        src: "/images/prewedding/ankara-fond-gaze.webp",
        alt: "Ololade & Oluwadunsin Sharing a Loving Gaze",
        position: "object-[center_25%]",
      },
      {
        src: "/images/prewedding/ankara-standing-classic.webp",
        alt: "Ololade & Oluwadunsin Classic Ankara Portrait",
        position: "object-[center_18%]",
      },
    ],
  },
  {
    id: "timeless-glow",
    mobile: {
      src: "/images/prewedding/fineart-amber-silhouette.webp",
      alt: "Ololade & Oluwadunsin — Amber Silhouette",
      position: "object-center",
    },
    panels: [
      {
        src: "/images/prewedding/fineart-amber-silhouette.webp",
        alt: "Ololade & Oluwadunsin — Amber Silhouette",
        position: "object-center",
      },
      {
        src: "/images/prewedding/fineart-bw-handkiss.webp",
        alt: "Oluwadunsin Kissing Ololade's Hand",
        position: "object-center",
      },
      {
        src: "/images/prewedding/studio-crimson-mood.webp",
        alt: "Ololade & Oluwadunsin — Moody Studio Portrait",
        position: "object-[center_20%]",
      },
    ],
  },
];

export default function Home() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("eden27:video-modal", { detail: { open: isVideoOpen } })
    );
  }, [isVideoOpen]);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full h-[92vh] min-h-[620px] flex flex-col items-center justify-end pb-14 md:pb-16 text-center px-4 overflow-hidden">
        {/* Full screen background image carousel — 3-panel triptych on desktop, full portrait on mobile */}
        <div className="absolute inset-0 -z-10 bg-[#2c241b]">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === currentImageIndex;
            const isPrevious =
              idx === (currentImageIndex - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;

            return (
              <motion.div
                key={slide.id}
                initial={false}
                animate={{
                  opacity: isActive || isPrevious ? 1 : 0,
                }}
                transition={{
                  opacity: { duration: isActive ? 1.2 : 0, ease: "easeInOut" },
                }}
                style={{
                  zIndex: isActive ? 2 : isPrevious ? 1 : 0,
                }}
                className="absolute inset-0 pointer-events-none"
              >
                {/* Mobile: single crisp full-bleed vertical portrait */}
                <div className="relative w-full h-full md:hidden">
                  <Image
                    src={slide.mobile.src}
                    alt={slide.mobile.alt}
                    fill
                    sizes="100vw"
                    className={`object-cover ${slide.mobile.position}`}
                    priority={idx < 2}
                  />
                </div>

                {/* Desktop: 3-panel editorial triptych so 2:3 portraits stay uncropped */}
                <div className="hidden md:grid md:grid-cols-3 w-full h-full gap-1 bg-[#1e1812]">
                  {slide.panels.map((panel) => (
                    <div key={panel.src} className="relative w-full h-full overflow-hidden">
                      <Image
                        src={panel.src}
                        alt={panel.alt}
                        fill
                        sizes="34vw"
                        className={`object-cover ${panel.position}`}
                        priority={idx < 2}
                      />
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
          {/* Bottom-only editorial gradient: keeps upper 60% of portraits completely clear */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 via-45% to-transparent z-10" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: "easeOut" }}
          className="z-10 max-w-4xl mx-auto flex flex-col items-center"
        >
          {/* Refined Parent Eyebrow with flanking hairline rules */}
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="hidden sm:block h-px w-10 bg-primary/70" />
            <p className="text-[10px] sm:text-xs tracking-[0.26em] uppercase text-[#f4dfd0] font-sans font-medium drop-shadow">
              Mr &amp; Mrs Opatoki <span className="text-primary mx-1.5">·</span> Apst &amp; Rev&rsquo;d (Mrs) Olufolaju
            </p>
            <span className="hidden sm:block h-px w-10 bg-primary/70" />
          </div>

          <p className="text-sm sm:text-base font-serif italic text-[#f9f6f0]/85 mb-3 drop-shadow">
            Invite you to the wedding ceremony of their beloved children
          </p>

          {/* Compact Editorial Couple Title — sits below faces */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-light text-[#f9f6f0] mb-5 leading-none tracking-wide drop-shadow-[0_4px_20px_rgba(0,0,0,0.75)]">
            Ololade{" "}
            <span className="italic font-normal text-primary px-1">&amp;</span>{" "}
            Oluwadunsin
          </h1>

          {/* Frosted Glass Date & Venue Pill */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="inline-flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-5 px-5 py-2.5 mb-6 rounded-2xl sm:rounded-full bg-black/35 backdrop-blur-md border border-white/15 text-sm sm:text-base font-serif italic text-[#f9f6f0] shadow-lg"
          >
            <div className="flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-primary shrink-0" />
              <span>{siteConfig.weddingDate}</span>
            </div>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-primary" />
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary shrink-0" />
              <span>{siteConfig.weddingLocation}</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Link href="/register">
              <motion.button
                whileHover={{
                  scale: 1.04,
                  boxShadow: "0 0 25px rgba(196, 139, 113, 0.5)",
                }}
                whileTap={{ scale: 0.96 }}
                className="bg-primary text-white px-9 py-3.5 rounded-full text-sm sm:text-base font-sans font-medium shadow-xl relative overflow-hidden group tracking-[0.18em] uppercase cursor-pointer border border-white/20"
              >
                <span className="relative z-10">Book a Seat</span>
                <div className="absolute inset-0 h-full w-full bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out" />
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Subtle slide indicator dots */}
        <div className="absolute bottom-4 z-20 flex items-center gap-2.5">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrentImageIndex(idx)}
              aria-label={`View slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentImageIndex
                  ? "w-7 bg-primary"
                  : "w-2 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 px-4 bg-background relative">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-5xl font-serif text-primary mb-8"
          >
            Join Us in Celebration
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-foreground/80 leading-relaxed text-lg md:text-xl font-serif text-balance"
          >
            We are overjoyed to invite you to celebrate the beginning of our new
            chapter together. Surrounded by the people who mean the most to us,
            we will exchange our vows and dance the night away. Please use this
            website to book a seat, find event details, and read more about our special
            day.
          </motion.p>
        </div>
      </section>

      {/* Editorial Proposal Showcase Section */}
      <section className="py-16 px-4 bg-background border-t border-primary/10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card rounded-[2.5rem] p-6 md:p-12 shadow-xl border border-primary/15"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Copy & Two Couple Portraits */}
              <div className="lg:col-span-7 space-y-6 text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs uppercase tracking-[0.25em] font-sans">
                  <Heart className="w-3.5 h-3.5" /> She Said Yes
                </div>
                <h2 className="text-3xl md:text-5xl font-serif text-foreground leading-tight">
                  Relive the Moment Everything Changed
                </h2>
                <p className="text-foreground/80 text-lg leading-relaxed">
                  Before the bells ring in February, take a peek inside our
                  intimate proposal—the heartfelt words, the ring, and the
                  unforgettable &ldquo;Yes!&rdquo; that set{" "}
                  <span className="text-primary font-semibold">#Eden&apos;27</span> in
                  motion.
                </p>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-md border-2 border-white/80">
                    <Image
                      src="/images/proposal/couple-portrait-1.webp"
                      alt="Ololade & Oluwadunsin Portrait"
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-md border-2 border-white/80">
                    <Image
                      src="/images/proposal/she-said-yes-ring.webp"
                      alt="Showing off the engagement ring"
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsVideoOpen(true)}
                    className="inline-flex items-center gap-2.5 bg-primary text-white px-7 py-3.5 rounded-full font-medium shadow-lg hover:bg-primary/90 transition-all cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    <span>Watch Proposal Film</span>
                  </button>
                  <Link
                    href="/story"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-foreground/20 text-foreground hover:border-primary hover:text-primary transition-colors font-medium"
                  >
                    <span>Read Our Full Story</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Looping Vertical Proposal Cinema Reel */}
              <div className="lg:col-span-5 flex justify-center">
                <div
                  onClick={() => setIsVideoOpen(true)}
                  className="relative w-full max-w-[320px] aspect-[9/16] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-primary/40 group cursor-pointer bg-[#1a1510]"
                >
                  <video
                    src="/videos/proposal-teaser.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25 flex flex-col items-center justify-center p-6 text-center">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-16 h-16 rounded-full bg-primary/90 text-white flex items-center justify-center shadow-[0_0_30px_rgba(196,139,113,0.7)] border-2 border-white/80 mb-3"
                    >
                      <Play className="w-7 h-7 fill-white ml-1" />
                    </motion.div>
                    <span className="text-white font-serif text-xl tracking-wide drop-shadow">
                      Play With Sound
                    </span>
                    <span className="text-white/75 text-xs font-sans uppercase tracking-widest mt-1">
                      1:19 Highlight Reel
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Countdown Section */}
      <section className="py-12 px-4 bg-background border-t border-primary/10">
        <div className="max-w-4xl mx-auto">
          <CountdownTimer
            targetDate="2027-02-20T09:00:00+01:00"
            label="Traditional Wedding"
            sublabel="February 20, 2027 · 9:00 AM · Seliat Hall, Ibadan"
            accentColor="#c48b71"
          />

          {/* Decorative divider */}
          <div className="flex items-center justify-center gap-4 py-2">
            <span className="h-px w-16 bg-foreground/15" />
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="h-px w-16 bg-foreground/15" />
          </div>

          <CountdownTimer
            targetDate="2027-02-20T11:00:00+01:00"
            label="Church Wedding & Reception"
            sublabel="February 20, 2027 · 11:00 AM · Seliat Hall, Ibadan"
            accentColor="#2c241b"
          />
        </div>
      </section>

      {/* Full Proposal Video Modal */}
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
