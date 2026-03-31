"use client";

import { useEffect } from "react";

const REVEAL_FALLBACK_TIMEOUT_MS = 1200;
const NAV_SCROLL_THRESHOLD = 60;

interface UseLandingEffectsParams {
  setIsScrolled: (value: boolean) => void;
}

export const useLandingEffects = ({ setIsScrolled }: UseLandingEffectsParams) => {
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > NAV_SCROLL_THRESHOLD);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );

    document.querySelectorAll(".reveal").forEach((element) => {
      observer.observe(element);
    });

    const revealFallbackTimeout = window.setTimeout(() => {
      document.querySelectorAll(".reveal").forEach((element) => {
        element.classList.add("visible");
      });
    }, REVEAL_FALLBACK_TIMEOUT_MS);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
      window.clearTimeout(revealFallbackTimeout);
    };
  }, [setIsScrolled]);
};
