"use client";

import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX, Music } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 4200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.35;
    }
  }, []);

  const togglePlay = async () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (err) {
        console.error("Audio playback failed:", err);
      }
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/audio/wedding-theme.mp3" loop preload="none" />

      <AnimatePresence>
        {isVisible && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            onClick={togglePlay}
            aria-label={isPlaying ? "Mute wedding music" : "Play wedding music"}
            className="fixed bottom-6 left-6 z-50 flex items-center gap-2.5 bg-white/90 backdrop-blur-md text-foreground px-4 py-2.5 rounded-full shadow-lg border border-primary/25 hover:border-primary transition-all cursor-pointer group"
          >
            <span
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                isPlaying
                  ? "bg-primary text-white"
                  : "bg-primary/15 text-primary group-hover:bg-primary group-hover:text-white"
              }`}
            >
              {isPlaying ? (
                <Volume2 className="w-4 h-4" />
              ) : (
                <Music className="w-4 h-4" />
              )}
            </span>
            <div className="text-left pr-1">
              <p className="text-xs font-medium text-foreground leading-tight">
                {isPlaying ? "Now Playing" : "Play Music"}
              </p>
              <p className="text-[10px] text-foreground/60 leading-tight">
                Iyawo Mi
              </p>
            </div>
            {isPlaying && (
              <VolumeX className="w-3.5 h-3.5 text-foreground/40 ml-1" />
            )}
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
