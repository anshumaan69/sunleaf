"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";

/* ─────────────────────────────────────────────────────────────
   TYPES
───────────────────────────────────────────────────────────── */
interface Property {
  id: string;
  name: string;
  location: string;
  price: string;
  specs: string;
  detail: string;
  image: string;
  coordinates: string;
  architect: string;
  materials: string;
  microclimate: string;
  solar: string;
}

/* ─────────────────────────────────────────────────────────────
   ROYAL SVG CREST
───────────────────────────────────────────────────────────── */
function RoyalCrest({ size = 72 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Outer rings */}
      <circle cx="40" cy="40" r="38" stroke="#C9A96E" strokeWidth="0.6" opacity="0.25" />
      <circle cx="40" cy="40" r="34" stroke="#C9A96E" strokeWidth="0.4" opacity="0.18" />
      {/* Crown shape */}
      <path
        d="M18 52 L18 36 L28 44 L40 24 L52 44 L62 36 L62 52 Z"
        stroke="#C9A96E"
        strokeWidth="1.4"
        fill="none"
        strokeLinejoin="round"
      />
      {/* Crown base */}
      <rect x="16" y="52" width="48" height="5" rx="0.5" stroke="#C9A96E" strokeWidth="1.2" fill="none" />
      {/* Jewels */}
      <circle cx="40" cy="24" r="2.5" fill="#C9A96E" opacity="0.9" />
      <circle cx="28" cy="44" r="1.8" fill="#C9A96E" opacity="0.8" />
      <circle cx="52" cy="44" r="1.8" fill="#C9A96E" opacity="0.8" />
      <circle cx="18" cy="36" r="1.4" fill="#C9A96E" opacity="0.6" />
      <circle cx="62" cy="36" r="1.4" fill="#C9A96E" opacity="0.6" />
      {/* Base flourish */}
      <path
        d="M22 57 L27 66 L40 63 L53 66 L58 57"
        stroke="#C9A96E"
        strokeWidth="0.9"
        fill="none"
        opacity="0.55"
      />
      {/* Corner ornaments */}
      <path d="M5 5 Q10 2 14 7"  stroke="#C9A96E" strokeWidth="0.8" fill="none" opacity="0.4" />
      <path d="M75 5 Q70 2 66 7" stroke="#C9A96E" strokeWidth="0.8" fill="none" opacity="0.4" />
      <path d="M5 75 Q10 78 14 73" stroke="#C9A96E" strokeWidth="0.8" fill="none" opacity="0.4" />
      <path d="M75 75 Q70 78 66 73" stroke="#C9A96E" strokeWidth="0.8" fill="none" opacity="0.4" />
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   GOLD ORNAMENTAL DIVIDER
───────────────────────────────────────────────────────────── */
function GoldDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="flex-1 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(201,169,110,0.6))" }} />
      <span style={{ color: "#C9A96E", fontSize: "0.6rem", opacity: 0.75 }}>✦</span>
      <div className="flex-1 h-px" style={{ background: "linear-gradient(to left, transparent, rgba(201,169,110,0.6))" }} />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────────────────────────── */
export default function Home() {
  const [splashVisible,   setSplashVisible]   = useState(true);
  const [splashExiting,   setSplashExiting]   = useState(false);
  const [heroRevealed,    setHeroRevealed]    = useState(false);
  const [isDarkMode,      setIsDarkMode]      = useState(false);
  const [mobileMenuOpen,  setMobileMenuOpen]  = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [activeFaqIndex,  setActiveFaqIndex]  = useState<number | null>(null);
  const [isSubmitted,     setIsSubmitted]     = useState(false);
  const [clientName,      setClientName]      = useState("");
  const [scrollY,         setScrollY]         = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [stats, setStats] = useState({ community: 0, keys: 0, awards: 0, satisfaction: 0 });
  const [statsAnimated, setStatsAnimated] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  /* ── Dismiss Splash ────────────────────────────────────── */
  const dismissSplash = useCallback(() => {
    if (splashExiting) return;
    setSplashExiting(true);
    setTimeout(() => {
      setSplashVisible(false);
      setHeroRevealed(true);
    }, 1300);
  }, [splashExiting]);

  /* ── Init ─────────────────────────────────────────────── */
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);

    // Restore theme
    const saved = localStorage.getItem("sunleaf-theme");
    if (saved === "dark") {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    }

    // Auto-dismiss splash after 4.5 s
    const t = setTimeout(dismissSplash, 4500);
    return () => clearTimeout(t);
  }, [dismissSplash]);

  /* ── Parallax scroll ──────────────────────────────────── */
  useEffect(() => {
    const handler = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  /* ── Scroll-reveal observer ──────────────────────────── */
  useEffect(() => {
    if (splashVisible) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    const targets = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .line-grow");
    targets.forEach((t) => observer.observe(t));
    return () => targets.forEach((t) => observer.unobserve(t));
  }, [splashVisible]);

  /* ── Stats count-up ──────────────────────────────────── */
  useEffect(() => {
    if (splashVisible || statsAnimated) return;
    const el = document.getElementById("stats-section");
    if (!el) return;

    if (prefersReducedMotion) {
      setStats({ community: 130, keys: 180, awards: 37, satisfaction: 98 });
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setStatsAnimated(true);
        let step = 0;
        const STEPS = 70;
        const tick = setInterval(() => {
          step++;
          const p = step / STEPS;
          const ease = p < 0.5 ? 2 * p * p : -1 + (4 - 2 * p) * p;
          setStats({
            community:   Math.round(ease * 130),
            keys:        Math.round(ease * 180),
            awards:      Math.round(ease * 37),
            satisfaction:Math.round(ease * 98),
          });
          if (step >= STEPS) {
            clearInterval(tick);
            setStats({ community: 130, keys: 180, awards: 37, satisfaction: 98 });
          }
        }, 1800 / STEPS);
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.unobserve(el);
  }, [splashVisible, statsAnimated, prefersReducedMotion]);

  /* ── Theme toggle ─────────────────────────────────────── */
  const toggleTheme = () => {
    const next = !isDarkMode;
    setIsDarkMode(next);
    document.documentElement.classList.toggle("dark", next);
    document.documentElement.classList.toggle("light", !next);
    localStorage.setItem("sunleaf-theme", next ? "dark" : "light");
  };

  /* ── Data ────────────────────────────────────────────── */
  const properties: Property[] = [
    {
      id: "basalt",
      name: "The Basalt House",
      location: "Alibaug, India",
      price: "₹28 Crores",
      specs: "4 BED · 5 BATH · 8,200 SQFT",
      detail: "Built from local basalt. Designed by Studio Mumbai. Features a lap pool carved into coastal stone.",
      image: "/sunleaf_hero.png",
      coordinates: "18.6584° N, 72.8777° E",
      architect: "Studio Mumbai",
      materials: "Basalt Stone, Concrete, Teak Wood",
      microclimate: "Coastal airflow cooling, plinth flood defense",
      solar: "North-South axial placement",
    },
    {
      id: "verdigris",
      name: "The Verdigris Pavilion",
      location: "Ubud, Bali",
      price: "$2.1M USD",
      specs: "3 BED · 4 BATH · 6,500 SQFT",
      detail: "Designed by Kerry Hill Alumni. Features an oxidized copper roof and open living pavilions.",
      image: "/sunleaf_hero.png",
      coordinates: "8.3405° S, 115.0920° E",
      architect: "Kerry Hill Studio",
      materials: "Copper Sheet, Concrete Pilings, Ulin Timber",
      microclimate: "Natural stack ventilation, ravine wind passage",
      solar: "East-West sun louvers",
    },
    {
      id: "monsoon",
      name: "The Monsoon Villa",
      location: "Lonavala, India",
      price: "₹42 Crores",
      specs: "5 BED · 6 BATH · 11,400 SQFT",
      detail: "Designed by Morphogenesis. Cantilevered over a ravine. Built with laterite block and board-marked concrete.",
      image: "/sunleaf_hero.png",
      coordinates: "18.7335° N, 73.4074° E",
      architect: "Morphogenesis Studio",
      materials: "Laterite Stone, Concrete Slab, Ironwood",
      microclimate: "Misty valley wind extraction",
      solar: "N-SE Axis, shadow-casting concrete fins",
    },
    {
      id: "ironwood",
      name: "The Ironwood Loft",
      location: "Sydney, Australia",
      price: "$6.8M AUD",
      specs: "3 BED · 3.5 BATH · 4,800 SQFT",
      detail: "Designed by Studio Bright. Suspended over Middle Harbour cliffs. Built from reclaimed ironwood.",
      image: "/sunleaf_hero.png",
      coordinates: "33.8055° S, 151.2425° E",
      architect: "Studio Bright",
      materials: "Reclaimed Ironwood, Concrete, Low-E Glass",
      microclimate: "Thermal mass heating, harbor breeze cooling",
      solar: "North-facing solar glazing",
    },
  ];

  const faqs = [
    { q: "How do you verify structural integrity?", a: "We run independent thermal imaging and moisture tests before representing any property. Every foundation is checked geologically by licensed structural engineers." },
    { q: "Can foreigners acquire property in Bali?", a: "Yes. We structure long-term Leaseholds (PMA structures in Indonesia) ensuring 100% legal security for international buyers." },
    { q: "What is your advisory fee structure?", a: "We charge a flat 2.5% transaction advisory fee. We do not accept developer commissions — our loyalty is solely to the buyer." },
    { q: "Do you source raw land parcels?", a: "Yes. We locate rare land parcels and match clients with architectural studios for fully bespoke commissions." },
    { q: "What is the Material Provenance Ledger?", a: "A certified document tracking the origin of every stone, timber, and metal used in the building — guaranteeing authenticity." },
    { q: "How is buyer anonymity maintained?", a: "All visits, audits, and transactions are executed under NDAs through corporate holding companies, ensuring complete discretion." },
  ];

  const HERO_TITLE = "CRAFTED LEGACIES";

  /* ── FONTS (inline style helpers) ─────────────────────── */
  const cinzel    = { fontFamily: "var(--font-cinzel), serif" } as React.CSSProperties;
  const cormorant = { fontFamily: "var(--font-cormorant), serif" } as React.CSSProperties;
  const gold      = "#C9A96E";
  const navy      = "#0E1929";
  const navyDeep  = "#080F1A";

  /* ──────────────────────────────────────────────────────── */
  return (
    <div style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}>

      {/* ═══════════════════════════════════════════════════
          SPLASH SCREEN
      ═══════════════════════════════════════════════════ */}
      {splashVisible && (
        <div
          className={`splash-screen ${splashExiting ? "exiting" : ""}`}
          onClick={dismissSplash}
          role="dialog"
          aria-modal="true"
          aria-label="Sunleaf Royal Entrance"
        >
          {/* Starfield particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
            {Array.from({ length: 40 }).map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full"
                style={{
                  width:  `${Math.random() * 2 + 1}px`,
                  height: `${Math.random() * 2 + 1}px`,
                  background: gold,
                  top:  `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  opacity: Math.random() * 0.5 + 0.1,
                  animation: `float ${4 + Math.random() * 6}s ease-in-out ${Math.random() * 4}s infinite`,
                }}
              />
            ))}
          </div>

          {/* Gradient vignette */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true"
            style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(201,169,110,0.06) 0%, transparent 70%)" }} />

          <div className="relative flex flex-col items-center gap-5 px-8 text-center">
            {/* Floating crest */}
            <div className="splash-crest float mb-2">
              <RoyalCrest size={88} />
            </div>

            {/* Wordmark */}
            <div className="splash-wordmark">
              <div style={{ ...cinzel, color: gold, fontSize: "clamp(2.5rem, 10vw, 5rem)", fontWeight: 700, letterSpacing: "0.35em", lineHeight: 1.1 }}>
                SUNLEAF
              </div>
              <div style={{ ...cinzel, color: gold, opacity: 0.55, fontSize: "0.55rem", letterSpacing: "0.45em", textTransform: "uppercase", marginTop: "0.5rem" }}>
                Royal Heritage Advisory
              </div>
            </div>

            {/* Gold rule */}
            <div
              className="splash-rule w-56 h-px"
              style={{ background: `linear-gradient(to right, transparent, ${gold}, transparent)` }}
            />

            {/* Enter prompt */}
            <div className="splash-enter mt-3 flex flex-col items-center gap-2">
              <span style={{ ...cinzel, color: gold, fontSize: "0.6rem", letterSpacing: "0.35em", textTransform: "uppercase", opacity: 0.8 }}>
                Enter the Estate
              </span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ color: gold }}>
                <path d="M7 1v12M1 7l6 6 6-6" stroke={gold} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════
          STICKY HEADER
      ═══════════════════════════════════════════════════ */}
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrollY > 80 || mobileMenuOpen ? "rgba(8,15,26,0.97)" : "transparent",
          backdropFilter: scrollY > 80 ? "blur(14px)" : "none",
          borderBottom: scrollY > 80 ? "1px solid rgba(201,169,110,0.18)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex flex-col shrink-0" aria-label="Sunleaf Home">
            <span style={{ ...cinzel, color: gold, fontSize: "1.1rem", fontWeight: 700, letterSpacing: "0.3em" }}>
              SUNLEAF
            </span>
            <span style={{ ...cinzel, color: gold, opacity: 0.5, fontSize: "0.45rem", letterSpacing: "0.3em", textTransform: "uppercase" }}>
              Royal Heritage Advisory
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-10" aria-label="Main navigation">
            {["Philosophy", "Estates", "Services", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="royal-nav-link"
                style={{ color: "rgba(245,240,232,0.85)" }}
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              id="theme-toggle"
              onClick={toggleTheme}
              className="p-2 transition-all rounded-full"
              style={{ color: gold, border: "1px solid rgba(201,169,110,0.3)", minWidth: 36, minHeight: 36 }}
              aria-label="Toggle colour theme"
            >
              {isDarkMode ? (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 17.95a1 1 0 01-1.414-1.414l.707-.707a1 1 0 111.414 1.414l-.707.707zm2.122-14.142a1 1 0 111.414 1.414L7.88 5.93a1 1 0 11-1.414-1.414l.707-.707zM3 10a1 1 0 100-2H2a1 1 0 100 2h1z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              )}
            </button>
            <a href="#contact" id="nav-request-viewing" className="btn-royal hidden sm:inline-flex" style={{ padding: "0.7rem 1.4rem" }}>
              Request Viewing
            </a>
            {/* Hamburger — mobile only */}
            <button
              id="mobile-menu-toggle"
              className="md:hidden flex flex-col justify-center items-center gap-1.5 p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
              style={{ minWidth: 36, minHeight: 36 }}
            >
              <span className="block w-5 h-px transition-all duration-300"
                style={{ background: gold, transform: mobileMenuOpen ? "rotate(45deg) translateY(6px)" : "none" }} />
              <span className="block w-5 h-px transition-all duration-300"
                style={{ background: gold, opacity: mobileMenuOpen ? 0 : 1 }} />
              <span className="block w-5 h-px transition-all duration-300"
                style={{ background: gold, transform: mobileMenuOpen ? "rotate(-45deg) translateY(-6px)" : "none" }} />
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div
          className="md:hidden transition-all duration-500 overflow-hidden"
          style={{
            maxHeight: mobileMenuOpen ? "320px" : "0px",
            borderTop: mobileMenuOpen ? "1px solid rgba(201,169,110,0.18)" : "none",
          }}
        >
          <nav className="flex flex-col px-6 py-6 gap-6" aria-label="Mobile navigation">
            {["Philosophy", "Estates", "Services", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                style={{ ...cinzel, color: "rgba(245,240,232,0.85)", fontSize: "0.85rem", letterSpacing: "0.25em", textTransform: "uppercase", textDecoration: "none" }}
              >
                {item}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-royal"
              style={{ textAlign: "center" as const, marginTop: "0.5rem" }}
            >
              Request Viewing
            </a>
          </nav>
        </div>
      </header>

      {/* ═══════════════════════════════════════════════════
          HERO — CINEMATIC FULL-SCREEN
      ═══════════════════════════════════════════════════ */}
      <section
        ref={heroRef}
        id="hero"
        className="relative min-h-screen flex flex-col justify-center overflow-hidden"
        style={{ background: `linear-gradient(140deg, ${navyDeep} 0%, #14243A 55%, #0A1220 100%)` }}
        aria-labelledby="hero-heading"
      >
        {/* Radial gold glow */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true"
          style={{ background: "radial-gradient(ellipse 60% 50% at 70% 50%, rgba(201,169,110,0.07) 0%, transparent 70%)" }} />

        {/* Decorative horizontal lines */}
        <div className="absolute inset-y-0 left-0 w-px opacity-10" aria-hidden="true"
          style={{ background: `linear-gradient(to bottom, transparent, ${gold}, transparent)` }} />
        <div className="absolute inset-y-0 right-0 w-px opacity-10" aria-hidden="true"
          style={{ background: `linear-gradient(to bottom, transparent, ${gold}, transparent)` }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24 sm:py-32 lg:py-36 w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center relative z-10">

          {/* ── Left: Copy ── */}
          <div className="flex flex-col justify-center">
            {/* Eyebrow */}
            <div className="flex items-center gap-4 mb-10">
              <div className="w-10 h-px opacity-50" style={{ background: gold }} />
              <span style={{ ...cinzel, color: gold, fontSize: "0.6rem", letterSpacing: "0.4em", textTransform: "uppercase", opacity: 0.85 }}>
                Luxury Real-Estate
              </span>
              <div className="w-10 h-px opacity-50" style={{ background: gold }} />
            </div>

            {/* Title — letter-by-letter, words stay intact */}
            <h1 id="hero-heading" className="mb-8" aria-label={HERO_TITLE}>
              {HERO_TITLE.split(" ").map((word, wordIndex) => {
                // Count letters before this word for consistent transition delays
                const lettersBeforeWord = HERO_TITLE.split(" ")
                  .slice(0, wordIndex)
                  .reduce((acc, w) => acc + w.length + 1, 0);
                return (
                  <span
                    key={wordIndex}
                    style={{ display: "inline-block", whiteSpace: "nowrap", marginRight: wordIndex < HERO_TITLE.split(" ").length - 1 ? "0.4em" : 0 }}
                  >
                    {word.split("").map((char, charIndex) => {
                      const globalIndex = lettersBeforeWord + charIndex;
                      return (
                        <span
                          key={charIndex}
                          className={`hero-letter ${heroRevealed ? "revealed" : ""}`}
                          style={{
                            ...cinzel,
                            fontSize: "clamp(2.4rem, 7vw, 5.5rem)",
                            fontWeight: 700,
                            color: "#F5F0E8",
                            lineHeight: 1,
                            letterSpacing: "0.08em",
                            transitionDelay: heroRevealed ? `${globalIndex * 0.038}s` : "0s",
                          }}
                          aria-hidden="true"
                        >
                          {char}
                        </span>
                      );
                    })}
                  </span>
                );
              })}
            </h1>

            {/* Gold ornament line */}
            <div className="mb-8 w-24 h-px line-grow" style={{ background: gold }} />

            {/* Subheadline */}
            <p className="text-lg leading-relaxed max-w-lg mb-12"
              style={{ ...cormorant, fontStyle: "italic", color: "rgba(154,165,179,0.95)", fontSize: "1.2rem", lineHeight: 1.75 }}>
              You aren&apos;t just looking for a house; you&apos;re looking for a legacy. We simplify the search by matching you with properties that offer actual value, not just fancy brochures.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 sm:gap-4">
              <a id="hero-view-estates" href="#estates" className="btn-royal" style={{ padding: "0.85rem 2rem" }}>
                View Estates
              </a>
              <a id="hero-call-now" href="tel:+912269024800" className="btn-royal btn-royal-solid" style={{ padding: "0.85rem 2rem" }}>
                Call Now
              </a>
            </div>
          </div>

          {/* ── Right: Image Frame ── */}
          <div className="flex justify-center lg:justify-end">
            <div
              className="royal-img-frame w-full max-w-md"
              style={{ aspectRatio: "4/5", border: `1px solid rgba(201,169,110,0.2)` }}
            >
              <Image
                src="/sunleaf_hero.png"
                alt="Architect-designed luxury estate overlooking the coastline"
                fill
                priority
                className="object-cover"
                style={!prefersReducedMotion ? { transform: `translateY(${scrollY * 0.04}px)` } : undefined}
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0"
                style={{ background: "linear-gradient(to top, rgba(14,25,41,0.6) 0%, transparent 55%)" }} />

              {/* Estate tag */}
              <div
                className="absolute bottom-6 left-6 right-6 p-4"
                style={{
                  background: "rgba(8,15,26,0.88)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(201,169,110,0.35)",
                }}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p style={{ ...cinzel, color: gold, fontSize: "0.5rem", letterSpacing: "0.3em", textTransform: "uppercase", opacity: 0.75, marginBottom: "0.25rem" }}>
                      Estate Registry
                    </p>
                    <p style={{ ...cinzel, color: "#F5F0E8", fontSize: "0.8rem" }}>
                      SL-2026 · Coastal Edition
                    </p>
                  </div>
                  <div className="text-right">
                    <p style={{ ...cinzel, color: gold, fontSize: "0.5rem", letterSpacing: "0.3em", textTransform: "uppercase", opacity: 0.75, marginBottom: "0.25rem" }}>
                      Status
                    </p>
                    <p style={{ ...cinzel, color: "#F5F0E8", fontSize: "0.8rem" }}>
                      Active
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 scroll-indicator flex flex-col items-center gap-2" aria-hidden="true">
          <span style={{ ...cinzel, color: gold, fontSize: "0.5rem", letterSpacing: "0.35em", textTransform: "uppercase", opacity: 0.7 }}>
            Scroll
          </span>
          <div className="w-px h-14" style={{ background: `linear-gradient(to bottom, ${gold}, transparent)`, opacity: 0.55 }} />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          STATS — DARK NAVY STRIP
      ═══════════════════════════════════════════════════ */}
      <section
        id="stats-section"
        aria-label="Key statistics"
        style={{ background: navy, borderTop: "1px solid rgba(201,169,110,0.18)", borderBottom: "1px solid rgba(201,169,110,0.18)" }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4">
          {[
            { label: "Community",        value: `${stats.community}k+`, sub: "Members Worldwide",    roman: "Ⅰ" },
            { label: "Estates Acquired", value: `${stats.keys}+`,       sub: "Keys Handed Over",     roman: "Ⅱ" },
            { label: "Industry Honours", value: `${stats.awards}+`,     sub: "Awards & Accolades",   roman: "Ⅲ" },
            { label: "Client Satisfaction", value: `${stats.satisfaction}%`, sub: "Patron Satisfaction", roman: "Ⅳ" },
          ].map((s, i) => (
            <div
              key={i}
              className="p-6 sm:p-8 md:p-10 flex flex-col items-center text-center reveal"
              style={{
                borderRight: i % 2 === 0 ? "1px solid rgba(201,169,110,0.12)" : "none",
                borderBottom: i < 2 ? "1px solid rgba(201,169,110,0.12)" : "none",
                transitionDelay: `${i * 0.12}s`,
              }}
            >
              <span style={{ ...cinzel, color: gold, fontSize: "0.9rem", opacity: 0.3, marginBottom: "0.5rem" }}>{s.roman}</span>
              <span style={{ ...cinzel, color: "#F5F0E8", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 700, lineHeight: 1, marginBottom: "0.4rem" }}>
                {s.value}
              </span>
              <span style={{ ...cinzel, color: gold, fontSize: "0.55rem", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "0.25rem" }}>
                {s.label}
              </span>
              <span style={{ ...cormorant, color: "rgba(154,165,179,0.8)", fontSize: "0.85rem" }}>
                {s.sub}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          PHILOSOPHY
      ═══════════════════════════════════════════════════ */}
      <section id="philosophy" className="py-16 sm:py-24 lg:py-28" style={{ background: "var(--bg-primary)" }} aria-labelledby="philosophy-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          {/* Section heading */}
          <div className="text-center mb-20 reveal">
            <p style={{ ...cinzel, color: gold, fontSize: "0.6rem", letterSpacing: "0.4em", textTransform: "uppercase", marginBottom: "1rem" }}>
              Our Philosophy
            </p>
            <h2
              id="philosophy-heading"
              style={{ ...cinzel, color: "var(--text-primary)", fontSize: "clamp(2rem, 5vw, 3.8rem)", fontWeight: 700, lineHeight: 1.15, marginBottom: "1.5rem" }}
            >
              BUILDINGS MUST<br />BELONG TO THE SOIL
            </h2>
            <GoldDivider className="max-w-xs mx-auto" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
            {/* Left: quote */}
            <div className="reveal-left">
              <blockquote
                style={{
                  ...cormorant,
                  fontStyle: "italic",
                  color: "var(--text-primary)",
                  fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
                  lineHeight: 1.6,
                  paddingLeft: "2rem",
                  borderLeft: `2px solid ${gold}`,
                  marginBottom: "2rem",
                }}
              >
                "Tectonic integrity is not decoration. It is the raw resolution of gravity, material sourcing, and localized thermal dynamics."
              </blockquote>
              <div className="flex items-center gap-4 mt-2">
                <div className="w-12 h-px" style={{ background: gold, opacity: 0.6 }} />
                <span style={{ ...cinzel, color: gold, fontSize: "0.6rem", letterSpacing: "0.25em", textTransform: "uppercase" }}>
                  Sunleaf Mandate
                </span>
              </div>
            </div>

            {/* Right: detail */}
            <div className="reveal-right space-y-5">
              <p style={{ ...cormorant, color: "var(--text-secondary)", fontSize: "1.1rem", lineHeight: 1.75 }}>
                Most brokerages list structures by square feet and transaction volume. Sunleaf lists works by tectonic intent — from basalt stone and laterite block to rammed earth and old-growth timber.
              </p>
              <p style={{ ...cormorant, color: "var(--text-secondary)", fontSize: "1rem", lineHeight: 1.8 }}>
                By restricting our focus to architect-designed homes, we ensure our clients acquire properties that appreciate as both structural real estate and cultural artifacts.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {[
                  { n: "A.", title: "Twelve-Estate Limit",  desc: "Thorough engineering on every file" },
                  { n: "B.", title: "Material Provenance",  desc: "Stone and timber tracked to origin" },
                  { n: "C.", title: "Blueprint Protection", desc: "Architectural integrity preserved" },
                  { n: "D.", title: "Microclimate Vetting", desc: "Passive cooling verified by CFD" },
                ].map((item) => (
                  <div key={item.n} className="flex gap-3">
                    <span style={{ ...cinzel, color: gold, fontWeight: 700, fontSize: "0.85rem", marginTop: "0.1rem", flexShrink: 0 }}>{item.n}</span>
                    <div>
                      <h4 style={{ ...cinzel, color: "var(--text-primary)", fontSize: "0.75rem", fontWeight: 600, marginBottom: "0.25rem" }}>{item.title}</h4>
                      <p style={{ ...cormorant, color: "var(--text-secondary)", fontSize: "0.85rem" }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          ESTATES GRID
      ═══════════════════════════════════════════════════ */}
      <section id="estates" className="py-16 sm:py-24 lg:py-28" style={{ background: "var(--bg-secondary)" }} aria-labelledby="estates-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="reveal">
              <p style={{ ...cinzel, color: gold, fontSize: "0.6rem", letterSpacing: "0.4em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
                The Imperial Register
              </p>
              <h2
                id="estates-heading"
                style={{ ...cinzel, color: "var(--text-primary)", fontSize: "clamp(2rem, 5vw, 3.8rem)", fontWeight: 700, lineHeight: 1.15 }}
              >
                THE ACTIVE<br />LEDGER
              </h2>
            </div>
            <p
              className="max-w-xs reveal-right"
              style={{ ...cormorant, fontStyle: "italic", color: "var(--text-secondary)", fontSize: "1.1rem", lineHeight: 1.7 }}
            >
              Four active representations. Private viewings require a non-disclosure engagement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {properties.map((prop, idx) => (
              <article
                key={prop.id}
                id={`estate-${prop.id}`}
                className="estate-card reveal"
                style={{
                  border: "1px solid rgba(201,169,110,0.22)",
                  background: "var(--bg-primary)",
                  transitionDelay: `${idx * 0.1}s`,
                }}
              >
                {/* Image */}
                <div className="royal-img-frame" style={{ aspectRatio: "16/10", width: "100%" }}>
                  <Image src={prop.image} alt={prop.name} fill className="object-cover" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(14,25,41,0.45) 0%, transparent 55%)" }} />
                  <div
                    className="absolute top-4 left-4 px-3 py-1.5"
                    style={{ background: "rgba(8,15,26,0.78)", backdropFilter: "blur(6px)", border: "1px solid rgba(201,169,110,0.4)" }}
                  >
                    <span style={{ ...cinzel, color: gold, fontSize: "0.5rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>
                      Active Listing
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-5 sm:p-8">
                  <div className="flex justify-between items-start mb-2">
                    <span style={{ ...cinzel, color: gold, fontSize: "0.6rem", letterSpacing: "0.18em", textTransform: "uppercase" }}>
                      {prop.location}
                    </span>
                    <span style={{ ...cinzel, color: "var(--text-primary)", fontSize: "0.85rem", fontWeight: 600 }}>
                      {prop.price}
                    </span>
                  </div>

                  <h3 style={{ ...cinzel, color: "var(--text-primary)", fontSize: "clamp(1.2rem, 2.5vw, 1.6rem)", fontWeight: 700, marginBottom: "0.75rem" }}>
                    {prop.name}
                  </h3>

                  <GoldDivider className="mb-5 opacity-60" />

                  <p style={{ ...cormorant, color: "var(--text-secondary)", fontSize: "1rem", lineHeight: 1.75, marginBottom: "1.5rem" }}>
                    {prop.detail}
                  </p>

                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {[
                      { label: "Architect", value: prop.architect },
                      { label: "Fabric",    value: prop.materials.split(",")[0] },
                      { label: "Climate",   value: prop.microclimate.split(",")[0] },
                      { label: "Solar",     value: prop.solar.split(",")[0] },
                    ].map(({ label, value }) => (
                      <div key={label} className="pb-2" style={{ borderBottom: "1px solid rgba(201,169,110,0.12)" }}>
                        <span style={{ ...cinzel, color: gold, fontSize: "0.5rem", letterSpacing: "0.2em", textTransform: "uppercase", display: "block", marginBottom: "0.2rem" }}>
                          {label}
                        </span>
                        <span style={{ ...cormorant, color: "var(--text-primary)", fontSize: "0.9rem" }}>{value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center">
                    <span style={{ ...cinzel, color: "var(--text-secondary)", fontSize: "0.6rem", letterSpacing: "0.12em" }}>
                      {prop.specs}
                    </span>
                    <button
                      id={`examine-${prop.id}`}
                      onClick={() => setSelectedProperty(prop)}
                      style={{ ...cinzel, color: gold, fontSize: "0.65rem", letterSpacing: "0.12em", background: "none", border: "none", cursor: "pointer", padding: 0 }}
                      className="hover:underline transition-all"
                    >
                      Examine Blueprint →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SERVICES — ROMAN PILLARS
      ═══════════════════════════════════════════════════ */}
      <section id="services" className="py-16 sm:py-24 lg:py-28" style={{ background: "var(--bg-primary)" }} aria-labelledby="services-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          <div className="text-center mb-20 reveal">
            <p style={{ ...cinzel, color: gold, fontSize: "0.6rem", letterSpacing: "0.4em", textTransform: "uppercase", marginBottom: "1rem" }}>
              Our Advisory Charter
            </p>
            <h2
              id="services-heading"
              style={{ ...cinzel, color: "var(--text-primary)", fontSize: "clamp(2rem, 5vw, 3.8rem)", fontWeight: 700, marginBottom: "1.5rem" }}
            >
              STRUCTURAL SERVICES
            </h2>
            <GoldDivider className="max-w-xs mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { roman: "Ⅰ",  title: "Private Procurement",   desc: "Private sourcing of land and architect-led estates. We bypass public listing databases entirely to find you what the market never shows." },
              { roman: "Ⅱ",  title: "Portfolio Advisory",    desc: "Portfolio structuring for family offices. We evaluate structural lifespan, resale security, and long-term material maintenance cycles." },
              { roman: "Ⅲ",  title: "Bespoke Transactions",  desc: "Full handling of foreign ownership structures, engineering audits, local authority permits, and NDA-protected acquisition strategy." },
            ].map((svc, i) => (
              <div
                key={i}
                className="relative p-6 sm:p-10 reveal"
                style={{
                  border: "1px solid rgba(201,169,110,0.2)",
                  background: "var(--bg-secondary)",
                  transitionDelay: `${i * 0.15}s`,
                }}
              >
                {/* Giant decorative numeral */}
                <div
                  className="absolute top-4 right-6 select-none pointer-events-none"
                  style={{ ...cinzel, color: gold, fontSize: "5rem", fontWeight: 700, opacity: 0.06, lineHeight: 1 }}
                  aria-hidden="true"
                >
                  {svc.roman}
                </div>

                <span style={{ ...cinzel, color: gold, fontSize: "0.75rem", letterSpacing: "0.1em", display: "block", marginBottom: "1.5rem" }}>
                  {svc.roman}
                </span>
                <h3 style={{ ...cinzel, color: "var(--text-primary)", fontSize: "1.1rem", fontWeight: 700, marginBottom: "1rem" }}>
                  {svc.title}
                </h3>
                <GoldDivider className="mb-4 opacity-50" />
                <p style={{ ...cormorant, color: "var(--text-secondary)", fontSize: "1rem", lineHeight: 1.8 }}>
                  {svc.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          TESTIMONIALS — DARK NAVY
      ═══════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 lg:py-28" style={{ background: navy }} aria-labelledby="testimonials-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          <div className="text-center mb-16 reveal">
            <p style={{ ...cinzel, color: gold, fontSize: "0.6rem", letterSpacing: "0.4em", textTransform: "uppercase", marginBottom: "1rem" }}>
              Patron Journal
            </p>
            <h2
              id="testimonials-heading"
              style={{ ...cinzel, color: "#F5F0E8", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 700, marginBottom: "1.5rem" }}
            >
              ESTEEMED<br />CORRESPONDENCE
            </h2>
            <GoldDivider className="max-w-xs mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { quote: "Sunleaf reviewed the rammed earth density before we bought. They focus on engineering, not sales talk.", name: "Devendra K.", title: "Founder, Kalpataru Tech" },
              { quote: "They found us a villa in Bali that is a liveable sculpture. They understand architectural shadow lines.", name: "Ananya R.",   title: "Principal Partner, ARC Partners" },
              { quote: "Their material provenance ledger verified the timber origin. They operate like structural curators.",    name: "Julian S.",   title: "Director, The Sonder Group" },
            ].map((t, i) => (
              <div
                key={i}
                className="p-5 sm:p-8 reveal"
                style={{ border: "1px solid rgba(201,169,110,0.2)", transitionDelay: `${i * 0.12}s` }}
              >
                {/* Opening quote mark */}
                <div style={{ ...cinzel, color: gold, fontSize: "3rem", lineHeight: 0.8, opacity: 0.35, marginBottom: "1rem" }} aria-hidden="true">
                  ❝
                </div>
                <p style={{ ...cormorant, fontStyle: "italic", color: "rgba(201,169,110,0.92)", fontSize: "1.15rem", lineHeight: 1.75, marginBottom: "2rem" }}>
                  {t.quote}
                </p>
                <div style={{ borderTop: "1px solid rgba(201,169,110,0.18)", paddingTop: "1.25rem" }}>
                  <p style={{ ...cinzel, color: "#F5F0E8", fontSize: "0.75rem", fontWeight: 600 }}>{t.name}</p>
                  <p style={{ ...cinzel, color: "rgba(201,169,110,0.55)", fontSize: "0.55rem", letterSpacing: "0.2em", textTransform: "uppercase", marginTop: "0.25rem" }}>
                    {t.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          FAQ — ACCORDION
      ═══════════════════════════════════════════════════ */}
      <section id="faq" className="py-16 sm:py-24 lg:py-28" style={{ background: "var(--bg-primary)" }} aria-labelledby="faq-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">

          <div className="text-center mb-16 reveal">
            <p style={{ ...cinzel, color: gold, fontSize: "0.6rem", letterSpacing: "0.4em", textTransform: "uppercase", marginBottom: "1rem" }}>
              Inquiries &amp; Advisory
            </p>
            <h2
              id="faq-heading"
              style={{ ...cinzel, color: "var(--text-primary)", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 700, marginBottom: "1.5rem" }}
            >
              FREQUENTLY<br />ASKED
            </h2>
            <GoldDivider className="max-w-xs mx-auto" />
          </div>

          <div className="reveal">
            {faqs.map((faq, i) => (
              <div key={i} className="faq-item">
                <button
                  id={`faq-btn-${i}`}
                  onClick={() => setActiveFaqIndex(activeFaqIndex === i ? null : i)}
                  className="w-full flex items-center justify-between py-6 text-left transition-colors"
                  style={{ ...cinzel, color: activeFaqIndex === i ? gold : "var(--text-primary)", background: "none", border: "none", cursor: "pointer" }}
                  aria-expanded={activeFaqIndex === i}
                  aria-controls={`faq-content-${i}`}
                >
                  <span style={{ fontSize: "0.8rem", fontWeight: 500, letterSpacing: "0.05em", paddingRight: "2rem" }}>
                    {faq.q}
                  </span>
                  <svg
                    className="shrink-0 w-4 h-4 transition-transform duration-300"
                    style={{ color: gold, transform: activeFaqIndex === i ? "rotate(180deg)" : "rotate(0deg)" }}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div
                  id={`faq-content-${i}`}
                  className={`faq-content ${activeFaqIndex === i ? "open" : ""}`}
                  aria-hidden={activeFaqIndex !== i}
                >
                  <p style={{ ...cormorant, color: "var(--text-secondary)", fontSize: "1.05rem", lineHeight: 1.8, paddingBottom: "1.5rem" }}>
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          CONTACT — SPLIT LAYOUT
      ═══════════════════════════════════════════════════ */}
      <section id="contact" className="py-16 sm:py-24 lg:py-28" style={{ background: "var(--bg-secondary)" }} aria-labelledby="contact-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          <div className="text-center mb-16 reveal">
            <p style={{ ...cinzel, color: gold, fontSize: "0.6rem", letterSpacing: "0.4em", textTransform: "uppercase", marginBottom: "1rem" }}>
              Request an Invitation
            </p>
            <h2
              id="contact-heading"
              style={{ ...cinzel, color: "var(--text-primary)", fontSize: "clamp(2rem, 5vw, 3.8rem)", fontWeight: 700, marginBottom: "1.5rem" }}
            >
              GET IN TOUCH
            </h2>
            <GoldDivider className="max-w-xs mx-auto" />
          </div>

          <div
            className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 p-5 sm:p-10 md:p-16"
            style={{ border: "1px solid rgba(201,169,110,0.22)", background: "var(--bg-primary)" }}
          >
            {/* Left: Address */}
            <div className="reveal-left">
              <p style={{ ...cormorant, fontStyle: "italic", color: "var(--text-secondary)", fontSize: "1.15rem", lineHeight: 1.8, marginBottom: "2.5rem" }}>
                Register your interest below under confidentiality agreement. We will send the physical monograph and full engineering files within 48 hours.
              </p>

              <div className="space-y-6">
                {[
                  { label: "Mumbai Chancery",       value: "Level 4, The Basalt Block, Worli, Mumbai" },
                  { label: "Direct Telephone",       value: "+91 22 6902 4800", href: "tel:+912269024800" },
                  { label: "Secure Correspondence",  value: "communications@sunleaf.advisory",         href: "mailto:communications@sunleaf.advisory" },
                ].map(({ label, value, href }) => (
                  <div key={label}>
                    <p style={{ ...cinzel, color: gold, fontSize: "0.55rem", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "0.3rem" }}>
                      {label}
                    </p>
                    {href ? (
                      <a href={href} style={{ ...cinzel, color: "var(--text-primary)", fontSize: "0.85rem" }} className="hover:underline transition-all">
                        {value}
                      </a>
                    ) : (
                      <p style={{ ...cinzel, color: "var(--text-primary)", fontSize: "0.85rem" }}>{value}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Form */}
            <div className="reveal-right">
              {isSubmitted ? (
                <div
                  className="h-full flex flex-col items-center justify-center text-center p-10"
                  style={{ border: "1px solid rgba(201,169,110,0.3)" }}
                >
                  <div style={{ color: gold, marginBottom: "1.5rem" }}>
                    <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <RoyalCrest size={40} />
                  <h3 style={{ ...cinzel, color: "var(--text-primary)", fontSize: "1.2rem", fontWeight: 700, marginTop: "1.5rem", marginBottom: "0.75rem" }}>
                    Invitation Received
                  </h3>
                  <p style={{ ...cormorant, color: "var(--text-secondary)", fontSize: "1rem", lineHeight: 1.7 }}>
                    Welcome, {clientName}. We shall be in touch within 2 hours on your registered line.
                  </p>
                </div>
              ) : (
                <form
                  id="contact-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setIsSubmitted(true);
                    setTimeout(() => { setIsSubmitted(false); setClientName(""); }, 7000);
                  }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="patron-name" style={{ ...cinzel, color: gold, fontSize: "0.55rem", letterSpacing: "0.3em", textTransform: "uppercase", display: "block", marginBottom: "0.5rem" }}>
                        Ⅰ. Patron Name *
                      </label>
                      <input
                        id="patron-name"
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Full Name"
                        style={{ ...cormorant, background: "var(--bg-secondary)", color: "var(--text-primary)", border: "1px solid rgba(201,169,110,0.3)", padding: "0.75rem 1rem", width: "100%", fontSize: "1rem" }}
                      />
                    </div>
                    <div>
                      <label htmlFor="patron-phone" style={{ ...cinzel, color: gold, fontSize: "0.55rem", letterSpacing: "0.3em", textTransform: "uppercase", display: "block", marginBottom: "0.5rem" }}>
                        Ⅱ. Telephone *
                      </label>
                      <input
                        id="patron-phone"
                        type="tel"
                        required
                        placeholder="+91 XXXXX XXXXX"
                        style={{ ...cormorant, background: "var(--bg-secondary)", color: "var(--text-primary)", border: "1px solid rgba(201,169,110,0.3)", padding: "0.75rem 1rem", width: "100%", fontSize: "1rem" }}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="estate-interest" style={{ ...cinzel, color: gold, fontSize: "0.55rem", letterSpacing: "0.3em", textTransform: "uppercase", display: "block", marginBottom: "0.5rem" }}>
                      Ⅲ. Estate of Interest
                    </label>
                    <select
                      id="estate-interest"
                      style={{ ...cormorant, background: "var(--bg-secondary)", color: "var(--text-primary)", border: "1px solid rgba(201,169,110,0.3)", padding: "0.75rem 1rem", width: "100%", fontSize: "1rem" }}
                    >
                      <option value="">Undecided / Custom Sourcing</option>
                      {properties.map((p) => (
                        <option key={p.id} value={p.id}>{p.name} — {p.location}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="architectural-intent" style={{ ...cinzel, color: gold, fontSize: "0.55rem", letterSpacing: "0.3em", textTransform: "uppercase", display: "block", marginBottom: "0.5rem" }}>
                      Ⅳ. Architectural Intent
                    </label>
                    <textarea
                      id="architectural-intent"
                      rows={4}
                      placeholder="Describe your vision, requirements, and preferred locations..."
                      style={{ ...cormorant, background: "var(--bg-secondary)", color: "var(--text-primary)", border: "1px solid rgba(201,169,110,0.3)", padding: "0.75rem 1rem", width: "100%", fontSize: "1rem", resize: "none" }}
                    />
                  </div>

                  <div className="flex items-start gap-3">
                    <input
                      id="nda-consent"
                      type="checkbox"
                      required
                      style={{ marginTop: "0.25rem", accentColor: gold }}
                    />
                    <label htmlFor="nda-consent" style={{ ...cinzel, color: "var(--text-secondary)", fontSize: "0.65rem", lineHeight: 1.7 }}>
                      I request an invitation under strict non-disclosure agreement
                    </label>
                  </div>

                  <button type="submit" id="contact-submit" className="btn-royal w-full">
                    Submit Advisory Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          FOOTER
      ═══════════════════════════════════════════════════ */}
      <footer style={{ background: navyDeep, borderTop: "1px solid rgba(201,169,110,0.18)", paddingTop: "4rem", paddingBottom: "3rem" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">

            {/* Brand */}
            <div style={{ maxWidth: "24rem" }}>
              <div className="flex items-center gap-3 mb-4">
                <RoyalCrest size={44} />
                <div>
                  <div style={{ ...cinzel, color: gold, fontSize: "1.4rem", fontWeight: 700, letterSpacing: "0.3em", lineHeight: 1 }}>
                    SUNLEAF
                  </div>
                  <div style={{ ...cinzel, color: "rgba(201,169,110,0.5)", fontSize: "0.48rem", letterSpacing: "0.3em", textTransform: "uppercase", marginTop: "0.25rem" }}>
                    Royal Heritage Advisory
                  </div>
                </div>
              </div>
              <p style={{ ...cormorant, color: "rgba(245,240,232,0.45)", fontSize: "0.95rem", lineHeight: 1.8 }}>
                A registered advisory serving collectors of generational architectural assets. RERA compliant and internationally recognised.
              </p>
            </div>

            {/* Links */}
            <div className="grid grid-cols-2 gap-8 sm:gap-14">
              <div>
                <h4 style={{ ...cinzel, color: gold, fontSize: "0.55rem", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "1.25rem" }}>
                  Navigation
                </h4>
                <div className="space-y-3">
                  {["Philosophy", "Estates", "Services", "Contact"].map((l) => (
                    <a
                      key={l}
                      href={`#${l.toLowerCase()}`}
                      style={{ ...cormorant, color: "rgba(245,240,232,0.45)", fontSize: "0.95rem", display: "block" }}
                      className="hover:underline transition-all"
                    >
                      {l}
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <h4 style={{ ...cinzel, color: gold, fontSize: "0.55rem", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "1.25rem" }}>
                  Regions
                </h4>
                <div className="space-y-3">
                  {["India — Alibaug, Goa", "Indonesia — Bali", "Australia — Sydney"].map((r) => (
                    <p key={r} style={{ ...cormorant, color: "rgba(245,240,232,0.45)", fontSize: "0.95rem" }}>
                      {r}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <GoldDivider />

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-8">
            <p style={{ ...cinzel, color: "rgba(201,169,110,0.38)", fontSize: "0.55rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>
              © {new Date().getFullYear()} Sunleaf Heritage Advisory. All Rights Reserved.
            </p>
            <p style={{ ...cinzel, color: "rgba(201,169,110,0.38)", fontSize: "0.55rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>
              Confidentiality Deed Active
            </p>
          </div>
        </div>
      </footer>

      {/* ═══════════════════════════════════════════════════
          PROPERTY BLUEPRINT MODAL
      ═══════════════════════════════════════════════════ */}
      {selectedProperty && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6"
          style={{ background: "rgba(8,15,26,0.92)", backdropFilter: "blur(16px)" }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(e) => { if (e.target === e.currentTarget) setSelectedProperty(null); }}
        >
          <div
            className="w-full max-w-2xl"
            style={{
              background: "var(--bg-primary)",
              border: "1px solid rgba(201,169,110,0.3)",
              maxHeight: "90vh",
              overflowY: "auto",
              padding: "clamp(2rem, 5vw, 3.5rem)",
              position: "relative",
            }}
          >
            {/* Close */}
            <button
              id="modal-close"
              onClick={() => setSelectedProperty(null)}
              className="absolute top-5 right-5 flex items-center justify-center w-8 h-8 rounded-full transition-all"
              style={{ color: gold, border: "1px solid rgba(201,169,110,0.3)", background: "none", cursor: "pointer" }}
              aria-label="Close modal"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Header */}
            <p style={{ ...cinzel, color: gold, fontSize: "0.55rem", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "0.5rem" }}>
              {selectedProperty.location}
            </p>
            <h3 id="modal-title" style={{ ...cinzel, color: "var(--text-primary)", fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 700, marginBottom: "0.25rem" }}>
              {selectedProperty.name}
            </h3>
            <GoldDivider className="my-6" />

            {/* Price row */}
            <div className="flex justify-between mb-6">
              <div>
                <p style={{ ...cinzel, color: gold, fontSize: "0.5rem", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "0.3rem" }}>Asking Price</p>
                <p style={{ ...cinzel, color: "var(--text-primary)", fontSize: "1.2rem", fontWeight: 700 }}>{selectedProperty.price}</p>
              </div>
              <div className="text-right">
                <p style={{ ...cinzel, color: gold, fontSize: "0.5rem", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "0.3rem" }}>Register</p>
                <p style={{ ...cinzel, color: "var(--text-primary)", fontSize: "0.75rem" }}>{selectedProperty.specs}</p>
              </div>
            </div>

            {/* Data table */}
            <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "2rem" }}>
              <tbody>
                {[
                  ["Architect",       selectedProperty.architect],
                  ["Coordinates",    selectedProperty.coordinates],
                  ["Tectonic Fabric", selectedProperty.materials],
                  ["Microclimate",   selectedProperty.microclimate],
                  ["Solar Geometry", selectedProperty.solar],
                ].map(([label, value]) => (
                  <tr key={label} style={{ borderBottom: "1px solid rgba(201,169,110,0.12)" }}>
                    <th style={{ ...cinzel, color: gold, fontSize: "0.5rem", letterSpacing: "0.2em", textTransform: "uppercase", textAlign: "left", padding: "0.75rem 0", width: "35%" }}>
                      {label}
                    </th>
                    <td style={{ ...cormorant, color: "var(--text-primary)", fontSize: "0.95rem", padding: "0.75rem 0" }}>
                      {value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Description */}
            <p style={{ ...cormorant, color: "var(--text-secondary)", fontSize: "1.05rem", lineHeight: 1.8, marginBottom: "2rem" }}>
              {selectedProperty.detail} This residence exemplifies localized sustainable design, prioritizing raw textures, seismic-stabilized plinths, and natural cooling cycles for generational longevity.
            </p>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                id="modal-request-viewing"
                href="#contact"
                onClick={() => setSelectedProperty(null)}
                className="btn-royal btn-royal-solid"
                style={{ flex: 1, textAlign: "center" as const }}
              >
                Request Viewing
              </a>
              <button
                id="modal-close-btn"
                onClick={() => setSelectedProperty(null)}
                className="btn-royal"
                style={{ flex: 1 }}
              >
                Close Blueprint
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
