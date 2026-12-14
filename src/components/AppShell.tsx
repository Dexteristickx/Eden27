"use client";

import { useState, useEffect, useCallback } from "react";
import { Navbar } from "@/components/Navbar";
import { SplashScreen } from "@/components/SplashScreen";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import MusicPlayer from "@/components/MusicPlayer";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [showSplash, setShowSplash] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const hasSeen = sessionStorage.getItem("eden27_splash_seen");
    if (hasSeen) {
      setShowSplash(false);
    }
    setMounted(true);
  }, []);

  const handleSplashComplete = useCallback(() => {
    sessionStorage.setItem("eden27_splash_seen", "true");
    setShowSplash(false);
  }, []);

  return (
    <>
      {showSplash && (
        <SplashScreen
          onComplete={handleSplashComplete}
          onSkip={handleSplashComplete}
        />
      )}
      <div
        style={{
          opacity: mounted && !showSplash ? 1 : 0,
          transition: "opacity 0.5s ease-in-out",
        }}
      >
        <Navbar />
        <main className="flex-grow pt-16">{children}</main>
        <MusicPlayer />
        <WhatsAppFloat
          coordinatorPhone="2349064499767"
          groupInviteLink="https://chat.whatsapp.com/XXXXX"
          coupleNames="Ololade & Oluwadunsin"
        />
      </div>
    </>
  );
}
