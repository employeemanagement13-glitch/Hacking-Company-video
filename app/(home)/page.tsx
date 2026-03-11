// app/page.tsx
"use client";

import React, { useState, useEffect, useRef } from "react";
import HeroContainer from "@/Components/hero/HeroContainer";

export default function HomePage() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const SCROLL_DISTANCE_PX = 2000;
  const tickingRef = useRef(false);

  // Handle hash-based navigation (e.g. /#gothacked from another page).
  // The browser's native hash scroll miscalculates the target position
  // because the hero section uses 400vh height with sticky positioning.
  // We manually scroll to the correct element after layout has settled.
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      // Disable the browser's native scroll restoration so it doesn't fight us
      if ("scrollRestoration" in history) {
        history.scrollRestoration = "manual";
      }
      // First, scroll to top to reset position
      window.scrollTo(0, 0);

      // Wait for the layout to fully settle, then scroll to the target element
      const timeoutId = setTimeout(() => {
        requestAnimationFrame(() => {
          const targetElement = document.querySelector(hash);
          if (targetElement) {
            targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
      }, 300);

      return () => clearTimeout(timeoutId);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!tickingRef.current) {
        requestAnimationFrame(() => {
          const scrolled = window.scrollY;
          const progress = Math.min(1, scrolled / SCROLL_DISTANCE_PX);
          setScrollProgress(progress);
          tickingRef.current = false;
        });
        tickingRef.current = true;
      }
    };

    // Calculate initial state to prevent popping on refresh
    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-[#0A0A0A]">
      <HeroContainer scrollProgress={scrollProgress} />
    </div>
  );
}