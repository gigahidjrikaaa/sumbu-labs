"use client";

import { useState, useEffect } from "react";
import SplashScreen from "../components/SplashScreen";
import dynamic from "next/dynamic";
import { Navigation } from "@/components/LandingPage/Navigation";
import Hero from "@/components/LandingPage/Hero";
import Slogan from "@/components/LandingPage/Slogan";

const Partner = dynamic(() => import("@/components/LandingPage/Partner"), {
  ssr: false,
  loading: () => (
    <div className="h-24 w-full animate-pulse bg-white/[0.03]" />
  ),
});

const Services = dynamic(() => import("@/components/LandingPage/Services"), {
  ssr: false,
  loading: () => (
    <div className="h-64 w-full animate-pulse bg-white/[0.03]" />
  ),
});

const Team = dynamic(() => import("@/components/LandingPage/Team"), {
  ssr: false,
  loading: () => (
    <div className="h-64 w-full animate-pulse bg-white/[0.03]" />
  ),
});

const Footer = dynamic(() => import("@/components/LandingPage/Footer"), {
  ssr: false,
  loading: () => <div className="h-24 w-full bg-white/[0.02]" />,
});

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);
  const [renderHeavy, setRenderHeavy] = useState(false);

  useEffect(() => {
    // Ensure splash screen shows immediately
    setIsLoaded(true);
  }, []);

  const handleSplashComplete = () => {
    setShowSplash(false);
    setRenderHeavy(true);
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-backgroundprimary flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <>
      {/* Background Layer - Always present */}
      {/* <Background /> */}

      {showSplash && (
        <SplashScreen onComplete={handleSplashComplete} duration={4000} />
      )}

      <Navigation />
      <div className="relative">
        <Hero />
        <Slogan />
        {renderHeavy && (
          <>
            <Partner />
            <Services />
            <Team />
            <Footer />
          </>
        )}
      </div>
    </>
  );
}

