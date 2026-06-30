"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";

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

export default function Home() {
  // Theme & layout states
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(null);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [clientName, setClientName] = useState<string>("");
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  // Stats count-up state
  const [stats, setStats] = useState({ patrons: 0, capital: 0, years: 0, retention: 0 });
  const [statsAnimated, setStatsAnimated] = useState(false);

  // Parallax scroll position
  const [scrollY, setScrollY] = useState(0);

  // Custom cursor & motion preferences
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);

  // Detect visual loaded states, scroll positions, and user preferences
  useEffect(() => {
    setIsLoaded(true);

    // Check system preferences
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(motionQuery.matches);
    const motionHandler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    motionQuery.addEventListener("change", motionHandler);

    // Initial theme check
    const isDark = document.documentElement.classList.contains("dark") || 
      (!("theme" in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches);
    setIsDarkMode(isDark);

    // Scroll listener for parallax
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      motionQuery.removeEventListener("change", motionHandler);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Theme configuration
  const toggleTheme = () => {
    const nextDark = !isDarkMode;
    setIsDarkMode(nextDark);
    if (nextDark) {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  // Scroll Trigger reveals (IntersectionObserver)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const revealSections = document.querySelectorAll(".reveal-section");
    revealSections.forEach((sec) => observer.observe(sec));

    return () => {
      revealSections.forEach((sec) => observer.unobserve(sec));
    };
  }, [isLoaded]);

  // Viewport Stats counter trigger
  useEffect(() => {
    const statsSection = document.getElementById("stats-bar");
    if (!statsSection || prefersReducedMotion) {
      if (prefersReducedMotion) {
        setStats({ patrons: 140, capital: 380, years: 16, retention: 99.2 });
      }
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !statsAnimated) {
          setStatsAnimated(true);
          
          let currentStep = 0;
          const duration = 1800; // 1.8 seconds count
          const steps = 60;
          const stepTime = duration / steps;
          
          const timer = setInterval(() => {
            currentStep++;
            const progress = currentStep / steps;
            const easeProgress = progress * (2 - progress); // Ease out
            
            setStats({
              patrons: Math.round(easeProgress * 140),
              capital: Math.round(easeProgress * 380),
              years: Math.round(easeProgress * 16),
              retention: parseFloat((easeProgress * 99.2).toFixed(1))
            });

            if (currentStep >= steps) {
              clearInterval(timer);
              setStats({ patrons: 140, capital: 380, years: 16, retention: 99.2 });
            }
          }, stepTime);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(statsSection);
    return () => observer.unobserve(statsSection);
  }, [statsAnimated, prefersReducedMotion]);

  // Custom cursor movement handler
  useEffect(() => {
    const dot = cursorDotRef.current;
    const ring = cursorRingRef.current;
    if (!dot || !ring || prefersReducedMotion) return;

    const moveCursor = (e: MouseEvent) => {
      // Use requestAnimationFrame for smooth execution
      window.requestAnimationFrame(() => {
        dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate3d(-50%, -50%, 0)`;
        ring.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate3d(-50%, -50%, 0)`;
      });
    };

    window.addEventListener("mousemove", moveCursor);

    const handleMouseEnter = () => ring.classList.add("cursor-hover");
    const handleMouseLeave = () => ring.classList.remove("cursor-hover");

    // Dynamic attachment to target links/buttons
    const attachListeners = () => {
      const hoverables = document.querySelectorAll("a, button, select, input, textarea, [role='button']");
      hoverables.forEach((item) => {
        item.addEventListener("mouseenter", handleMouseEnter);
        item.addEventListener("mouseleave", handleMouseLeave);
      });
    };

    attachListeners();

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      const hoverables = document.querySelectorAll("a, button, select, input, textarea, [role='button']");
      hoverables.forEach((item) => {
        item.removeEventListener("mouseenter", handleMouseEnter);
        item.removeEventListener("mouseleave", handleMouseLeave);
      });
    };
  }, [prefersReducedMotion, selectedProperty, activeFaqIndex, isSubmitted]);

  // Mouse Move Tilt Effect on cards
  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Rotate maximum 6 degrees to keep it subtle
    card.style.transform = `perspective(1000px) rotateX(${-y / rect.height * 12}deg) rotateY(${x / rect.width * 12}deg) scale(1.015)`;
  };

  const handleCardMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const card = e.currentTarget;
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
  };

  const properties: Property[] = [
    {
      id: "basalt",
      name: "The Basalt House",
      location: "Alibaug, India",
      price: "₹28 Crores ($3.4M)",
      specs: "4 BED / 5 BATH / 8,200 SQFT",
      detail: "Built from local basalt. Designed by Studio Mumbai. Features a lap pool carved into coastal stone.",
      image: "/basalt_house.png",
      coordinates: "18.6584° N, 72.8777° E",
      architect: "Studio Mumbai",
      materials: "Basalt Stone, Concrete, Teak Wood",
      microclimate: "Coastal airflow cooling, plinth flood defense",
      solar: "North-South axial placement"
    },
    {
      id: "verdigris",
      name: "The Verdigris Pavilion",
      location: "Ubud, Bali",
      price: "$2.1M USD",
      specs: "3 BED / 4 BATH / 6,500 SQFT",
      detail: "Designed by Kerry Hill Alumni. Features an oxidized copper roof and open living pavilions.",
      image: "/verdigris_pavilion.png",
      coordinates: "8.3405° S, 115.0920° E",
      architect: "Kerry Hill Studio",
      materials: "Copper Sheet, Concrete Pilings, Ulin Timber",
      microclimate: "Natural stack ventilation, ravine wind passage",
      solar: "East-West sun louvers"
    },
    {
      id: "monsoon",
      name: "The Monsoon Villa",
      location: "Lonavala, India",
      price: "₹42 Crores ($5.0M)",
      specs: "5 BED / 6 BATH / 11,400 SQFT",
      detail: "Designed by Morphogenesis. Cantilevered over a ravine. Built with laterite block and board-marked concrete.",
      image: "/monsoon_villa.png",
      coordinates: "18.7335° N, 73.4074° E",
      architect: "Morphogenesis Studio",
      materials: "Laterite Stone, Concrete Slab, Ironwood",
      microclimate: "Misty valley wind extraction",
      solar: "N-SE Axis, shadow-casting concrete fins"
    },
    {
      id: "ironwood",
      name: "The Ironwood Loft",
      location: "Sydney, Australia",
      price: "$6.8M AUD",
      specs: "3 BED / 3.5 BATH / 4,800 SQFT",
      detail: "Designed by Studio Bright. Suspended over Middle Harbour cliffs. Built from reclaimed ironwood and raw concrete.",
      image: "/ironwood_loft.png",
      coordinates: "33.8055° S, 151.2425° E",
      architect: "Studio Bright",
      materials: "Reclaimed Ironwood, Concrete, Low-E Glass",
      microclimate: "Thermal mass heating, harbor breeze cooling",
      solar: "North-facing solar glazing"
    }
  ];

  const faqs = [
    {
      question: "How do you verify structural integrity?",
      answer: "We run independent thermal imaging and moisture tests before representing any property. Every foundation is checked geologically."
    },
    {
      question: "Can foreigners buy in Bali?",
      answer: "Yes. We structure long-term Leaseholds (PMA structures in Indonesia) ensuring 100% legal security."
    },
    {
      question: "What is your fee structure?",
      answer: "We charge a flat 2.5% transaction advisory fee. We do not accept developer commission."
    },
    {
      question: "Do you source raw land?",
      answer: "Yes. We locate rare land parcels and match clients with architectural studios for custom commissions."
    },
    {
      question: "What is the Material Provenance Ledger?",
      answer: "A certified document tracking the origin of stone, timber, and metal used in the building."
    },
    {
      question: "How is buyer anonymity maintained?",
      answer: "All visits, audits, and transactions are executed under NDAs through corporate holding companies."
    }
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setClientName("");
    }, 6000);
  };

  // Simplified title elements
  const titleWords = ["WE", "CURATE", "LAND,", "LIGHT,", "AND", "MASS."];

  return (
    <div className="flex flex-col min-h-screen bg-bg-primary text-text-primary transition-colors duration-400 blueprint-grid relative">
      
      {/* Custom Cursor elements */}
      <div ref={cursorDotRef} className="custom-cursor" />
      <div ref={cursorRingRef} className="custom-cursor-ring" />

      {/* 1. Header / Navigation */}
      <header className="border-tectonic-b border-color-border-primary sticky top-0 z-50 bg-bg-primary/95 backdrop-blur-md transition-colors duration-400">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <a href="#" className="flex flex-col focus:outline-none">
            <span className="font-display font-extrabold text-2xl tracking-widest leading-none">SUNLEAF</span>
            <span className="font-mono text-[9px] tracking-[0.25em] text-text-secondary mt-0.5 uppercase">Architectural Patrimony</span>
          </a>
          
          <nav className="hidden md:flex items-center space-x-8 font-mono text-xs tracking-wider">
            <a href="#about" className="nav-link hover:text-accent-rust focus-visible:outline-none transition-colors">Philosophy</a>
            <a href="#properties" className="nav-link hover:text-accent-rust focus-visible:outline-none transition-colors">Estates</a>
            <a href="#services" className="nav-link hover:text-accent-rust focus-visible:outline-none transition-colors">Services</a>
            <a href="#faq" className="nav-link hover:text-accent-rust focus-visible:outline-none transition-colors">FAQ</a>
            <a href="#contact" className="nav-link hover:text-accent-rust focus-visible:outline-none transition-colors">Contact</a>
          </nav>

          <div className="flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 border border-color-border-primary rounded-full hover:bg-bg-secondary focus-visible:outline-none transition-all hover:scale-105 active:scale-95"
              aria-label="Toggle theme"
            >
              {isDarkMode ? (
                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 17.95a1 1 0 01-1.414-1.414l.707-.707a1 1 0 111.414 1.414l-.707.707zm2.122-14.142a1 1 0 111.414 1.414L7.88 5.93a1 1 0 11-1.414-1.414l.707-.707zM3 10a1 1 0 100-2H2a1 1 0 100 2h1z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              )}
            </button>

            <a
              href="#contact"
              className="btn-tectonic border-tectonic hover:bg-border-primary hover:text-bg-primary text-[10px] tracking-widest px-4 py-2 font-mono hidden sm:inline-flex"
            >
              Request Entry
            </a>
          </div>
        </div>
      </header>

      {/* 2. Hero Section (Staggered Text Clip Reveal) */}
      <section className="relative min-h-[85vh] flex flex-col justify-center border-tectonic-b border-color-border-primary overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-16 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Hero Content */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="inline-flex mb-6 py-1 px-3 border border-color-border-primary self-start bg-bg-secondary font-mono text-[9px] tracking-widest uppercase">
              // OFF-MARKET LEDGER
            </div>
            
            {/* Signature Page-Load Sequence: Clip path staggered reveal */}
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tighter leading-[0.9] text-text-primary mb-8 max-w-2xl">
              {titleWords.map((word, i) => (
                <span key={i} className="clip-text-container mr-3 inline-block">
                  <span 
                    className={`clip-text-item ${isLoaded ? "revealed" : ""}`}
                    style={{ 
                      animationDelay: prefersReducedMotion ? "0s" : `${i * 0.08}s`
                    }}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </h1>
            
            {/* Simplified Copy Subheading */}
            <p className="text-text-secondary text-base md:text-lg max-w-xl mb-10 leading-relaxed font-sans font-light">
              A private advisory for architect-led residences. We represent twelve off-market estates in India, Bali, and Australia. No speculative developer catalogs. Only raw material integrity.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#properties" className="btn-tectonic btn-tectonic-solid">
                Examine Ledger
              </a>
              <a href="#about" className="btn-tectonic">
                Our Mandate
              </a>
            </div>
          </div>

          {/* Hero Image Block - With Parallax translation */}
          <div className="lg:col-span-5 relative w-full aspect-square md:aspect-[4/3] lg:aspect-square flex items-center justify-center">
            <div 
              className="absolute inset-0 border-tectonic -translate-x-3 translate-y-3 z-0 bg-accent-green/10 transition-transform duration-500 hover:translate-x-0 hover:translate-y-0"
              style={{
                transform: (!prefersReducedMotion) ? `translate3d(${-3}px, ${3 + scrollY * 0.05}px, 0)` : undefined
              }}
            />
            
            <div className="tectonic-img-wrapper w-full h-full z-10">
              <div 
                className="w-full h-full relative"
                style={{
                  transform: (!prefersReducedMotion) ? `translate3d(0, ${scrollY * 0.08}px, 0) scale(1.05)` : undefined,
                  willChange: "transform"
                }}
              >
                <Image 
                  src="/sunleaf_hero.png"
                  alt="Brutalist concrete estate overlooking the ocean" 
                  fill
                  priority
                  sizes="(max-w-720px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              
              <div className="absolute bottom-4 left-4 right-4 bg-bg-primary/95 border-tectonic p-4 font-mono text-[10px] space-y-2 backdrop-blur-sm z-20">
                <div className="flex justify-between border-b border-color-border-primary pb-1">
                  <span className="font-bold text-accent-rust">// CORE SYSTEM ID</span>
                  <span>#SL-00</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-text-secondary">
                  <div>ARCHITECT: <span className="text-text-primary font-semibold">Tectonic Core</span></div>
                  <div>GPS: <span className="text-text-primary font-semibold">18.9750° N, 72.8258° E</span></div>
                  <div>MATERIALS: <span className="text-text-primary font-semibold">Concrete, Cedar</span></div>
                  <div>CLIMATE: <span className="text-text-primary font-semibold">Eolian wind relief</span></div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Trust Stats Bar (Count-up animation on scroll in) */}
      <section id="stats-bar" className="border-tectonic-b border-color-border-primary bg-bg-secondary/70">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 font-mono text-center">
          <div className="p-8 border-r border-color-border-primary/30 flex flex-col justify-center items-center">
            <span className="text-xs text-text-secondary tracking-widest uppercase mb-2">// PATRONS</span>
            <span className="text-2xl sm:text-3xl font-extrabold font-display text-accent-rust">
              {stats.patrons}+
            </span>
            <span className="text-[9px] text-text-secondary tracking-wider mt-1 uppercase">Total Acquisitions</span>
          </div>
          <div className="p-8 border-r-0 md:border-r border-color-border-primary/30 flex flex-col justify-center items-center">
            <span className="text-xs text-text-secondary tracking-widest uppercase mb-2">// VOLUME</span>
            <span className="text-2xl sm:text-3xl font-extrabold font-display text-text-primary">
              ${stats.capital}M+
            </span>
            <span className="text-[9px] text-text-secondary tracking-wider mt-1 uppercase">Advisory volume</span>
          </div>
          <div className="p-8 border-r border-color-border-primary/30 flex flex-col justify-center items-center">
            <span className="text-xs text-text-secondary tracking-widest uppercase mb-2">// EXPERIENCE</span>
            <span className="text-2xl sm:text-3xl font-extrabold font-display text-accent-green">
              {stats.years} Yrs
            </span>
            <span className="text-[9px] text-text-secondary tracking-wider mt-1 uppercase">Active advisory</span>
          </div>
          <div className="p-8 flex flex-col justify-center items-center">
            <span className="text-xs text-text-secondary tracking-widest uppercase mb-2">// RETENTION</span>
            <span className="text-2xl sm:text-3xl font-extrabold font-display text-text-primary">
              {stats.retention}%
            </span>
            <span className="text-[9px] text-text-secondary tracking-wider mt-1 uppercase">Repeat acquisition rate</span>
          </div>
        </div>
      </section>

      {/* 4. Philosophy Section (Scroll triggered reveal) */}
      <section id="about" className="border-tectonic-b border-color-border-primary py-24 reveal-section reveal-container">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            <div className="lg:col-span-5 flex flex-col justify-between reveal-item">
              <div>
                <span className="font-mono text-xs text-accent-rust tracking-widest uppercase block mb-4">// THESIS</span>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight leading-none mb-8">
                  BUILDINGS MUST BELONG TO THE SOIL.
                </h2>
              </div>
              
              <div className="border-tectonic p-6 bg-bg-primary hidden lg:block">
                <span className="font-mono text-[10px] text-text-secondary block mb-3 uppercase tracking-wider">// Structural Audit Directives</span>
                <p className="font-mono text-[11px] text-text-secondary leading-relaxed">
                  We vet properties by construction method, material origin, and local climate integration. We do not list spec-built homes.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center border-tectonic-t lg:border-tectonic-t-0 lg:border-tectonic-l border-color-border-primary pt-12 lg:pt-0 lg:pl-16 reveal-item" style={{ transitionDelay: "150ms" }}>
              <h3 className="font-mono text-xs text-text-secondary uppercase tracking-widest mb-6">// Vetting Standard</h3>
              <p className="text-lg md:text-xl font-light text-text-primary leading-relaxed mb-8">
                Most brokerages list structures by square feet and transaction volume. Sunleaf lists works by tectonic intent. We broker structures built from basalt stone, laterite block, rammed earth, and timber.
              </p>
              <blockquote className="border-l-4 border-accent-green pl-6 font-sans italic text-text-secondary text-base mb-8">
                “Tectonic integrity is not decoration. It is the raw resolution of gravity, material sourcing, and localized thermal dynamics.”
              </blockquote>
              <p className="text-text-secondary text-sm leading-relaxed">
                By restricting our focus to architect-designed homes, we ensure our clients acquire properties that appreciate both as structural real estate and cultural artifacts.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Featured Properties (Tilt hover effect + scroll trigger) */}
      <section id="properties" className="border-tectonic-b border-color-border-primary py-24 bg-bg-secondary/40 reveal-section reveal-container">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 reveal-item">
            <div>
              <span className="font-mono text-xs text-accent-green tracking-widest uppercase block mb-4">// REGISTRY</span>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-none">
                THE ACTIVE LEDGER
              </h2>
            </div>
            <p className="font-mono text-[11px] text-text-secondary max-w-sm mt-4 md:mt-0 leading-normal border-tectonic-t md:border-tectonic-t-0 md:border-tectonic-l border-color-border-primary pt-4 md:pt-0 md:pl-6">
              // Four active representations. Access to structural blueprints requires an NDA.
            </p>
          </div>

          {/* Grid Layout - 2 columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {properties.map((prop, idx) => (
              <div 
                key={prop.id}
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
                className="border-tectonic bg-bg-primary flex flex-col group hover:shadow-2xl transition-all duration-300 relative tilt-card reveal-item"
                style={{ 
                  transitionDelay: prefersReducedMotion ? "0s" : `${idx * 150}ms`
                }}
              >
                <div className="tilt-card-inner flex flex-col h-full w-full">
                  
                  {/* Image Wrap */}
                  <div className="tectonic-img-wrapper aspect-[16/10] w-full border-b-3 border-color-border-primary">
                    <Image 
                      src={prop.image} 
                      alt={prop.name}
                      fill
                      sizes="(max-w-768px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-accent-rust text-bg-primary font-mono text-[9px] font-bold px-3 py-1 tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Acquisition File Available
                    </div>
                  </div>

                  {/* Content Block */}
                  <div className="p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-xs text-accent-rust font-bold tracking-widest">{prop.location}</span>
                        <span className="font-mono text-xs font-bold text-text-primary">{prop.price}</span>
                      </div>

                      <h3 className="font-display font-bold text-2xl tracking-tight mb-4 group-hover:text-accent-green transition-colors">
                        {prop.name}
                      </h3>
                      
                      <p className="text-text-secondary text-sm mb-6 leading-relaxed">
                        {prop.detail}
                      </p>
                    </div>

                    {/* SIGNATURE ELEMENT: Tectonic Spec Card (TSC) */}
                    <div className="border-t border-color-border-primary/20 pt-4 mt-auto">
                      <div className="flex items-center space-x-2 mb-3">
                        <span className="inline-block w-2 h-2 bg-accent-green rounded-full" />
                        <span className="font-mono text-[9px] font-bold tracking-widest text-text-secondary uppercase">
                          Architectural Spec Stamp
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-x-6 gap-y-3 font-mono text-[10px] text-text-secondary">
                        <div className="border-b border-color-border-primary/10 pb-1">
                          ARCHITECT: <span className="text-text-primary font-semibold block sm:inline">{prop.architect}</span>
                        </div>
                        <div className="border-b border-color-border-primary/10 pb-1">
                          GPS: <span className="text-text-primary font-semibold block sm:inline">{prop.coordinates}</span>
                        </div>
                        <div className="border-b border-color-border-primary/10 pb-1">
                          MATERIALS: <span className="text-text-primary font-semibold block sm:inline">{prop.materials}</span>
                        </div>
                        <div className="border-b border-color-border-primary/10 pb-1">
                          THERMAL: <span className="text-text-primary font-semibold block sm:inline">{prop.microclimate}</span>
                        </div>
                      </div>

                      <div className="mt-6 flex justify-between items-center">
                        <span className="font-mono text-[9px] text-text-secondary uppercase tracking-widest">
                          Specs: {prop.specs}
                        </span>
                        <button 
                          onClick={() => setSelectedProperty(prop)}
                          className="text-xs font-mono font-bold text-accent-rust hover:underline focus:outline-none transition-transform hover:scale-105"
                          aria-label={`View technical spec sheet for ${prop.name}`}
                        >
                          Request Logs →
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. Services & Why Choose Us (Staggered Scroll Trigger) */}
      <section id="services" className="border-tectonic-b border-color-border-primary py-24 reveal-section reveal-container">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 reveal-item">
            <div className="lg:col-span-6">
              <span className="font-mono text-xs text-accent-rust tracking-widest uppercase block mb-4">// SERVICES</span>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-none">
                STRUCTURAL SERVICES
              </h2>
            </div>
            <div className="lg:col-span-6 flex items-center">
              <p className="text-text-secondary text-base leading-relaxed">
                We manage material vetting, microclimate wind auditing, corporate acquisition structures, and RERA compliance.
              </p>
            </div>
          </div>

          {/* 3 Columns of Services */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            <div className="border-tectonic p-8 bg-bg-primary hover:-translate-y-2 transition-transform duration-300 reveal-item">
              <span className="font-mono text-xs text-accent-green font-bold block mb-4">01 // SOURCE</span>
              <h3 className="font-display font-bold text-xl mb-4">Private Sourcing</h3>
              <p className="text-text-secondary text-xs leading-relaxed">
                Private procurement of land and architect-led estates. We bypass public listing databases entirely.
              </p>
            </div>
            <div className="border-tectonic p-8 bg-bg-primary hover:-translate-y-2 transition-transform duration-300 reveal-item" style={{ transitionDelay: "100ms" }}>
              <span className="font-mono text-xs text-accent-rust font-bold block mb-4">02 // ADVISE</span>
              <h3 className="font-display font-bold text-xl mb-4">Portfolio Advisory</h3>
              <p className="text-text-secondary text-xs leading-relaxed">
                Portfolio structuring for family offices. We evaluate structural lifespan and resale security.
              </p>
            </div>
            <div className="border-tectonic p-8 bg-bg-primary hover:-translate-y-2 transition-transform duration-300 reveal-item" style={{ transitionDelay: "200ms" }}>
              <span className="font-mono text-xs text-text-primary font-bold block mb-4">03 // EXECUTE</span>
              <h3 className="font-display font-bold text-xl mb-4">Transaction Handling</h3>
              <p className="text-text-secondary text-xs leading-relaxed">
                Full handling of foreign ownership structures, engineering audits, and local building permits.
              </p>
            </div>
          </div>

          {/* Why Choose Us - 4 Points Grid */}
          <div className="border-tectonic p-8 md:p-12 bg-bg-secondary/40 reveal-item" style={{ transitionDelay: "300ms" }}>
            <div className="mb-10 text-center">
              <span className="font-mono text-xs text-accent-green tracking-widest uppercase block mb-3">// METHODOLOGY</span>
              <h3 className="font-display font-bold text-2xl md:text-3xl tracking-tight">WHY PATRONS ENTRUST SUNLEAF</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-sans">
              <div className="flex gap-4">
                <span className="font-mono text-sm text-accent-rust font-bold mt-1">A //</span>
                <div>
                  <h4 className="font-bold text-base mb-2">Twelve-Estate Limit</h4>
                  <p className="text-text-secondary text-xs leading-relaxed">
                    We limit our active files to twelve properties to ensure thorough engineering and structural audits.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="font-mono text-sm text-accent-rust font-bold mt-1">B //</span>
                <div>
                  <h4 className="font-bold text-base mb-2">Thermal CFD Vetting</h4>
                  <p className="text-text-secondary text-xs leading-relaxed">
                    We run computational airflow simulations to verify passive cooling efficiency before listing.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="font-mono text-sm text-accent-rust font-bold mt-1">C //</span>
                <div>
                  <h4 className="font-bold text-base mb-2">Blueprint Protection</h4>
                  <p className="text-text-secondary text-xs leading-relaxed">
                    We hold legal agreements with original architects to block unauthorized structural alterations.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="font-mono text-sm text-accent-rust font-bold mt-1">D //</span>
                <div>
                  <h4 className="font-bold text-base mb-2">Provenance Audits</h4>
                  <p className="text-text-secondary text-xs leading-relaxed">
                    We trace wood and stone to their forest stands and quarries to guarantee build pedigree.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 7. Testimonials (Simplified Copy + Scroll triggered reveal) */}
      <section className="border-tectonic-b border-color-border-primary py-24 bg-bg-secondary/20 reveal-section reveal-container">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center mb-16 reveal-item">
            <span className="font-mono text-xs text-accent-green tracking-widest uppercase block mb-4">// TRANSACTION REVIEWS</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-none">
              PATRON RECORD
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border-tectonic p-8 bg-bg-primary flex flex-col justify-between h-full reveal-item">
              <p className="text-text-secondary text-sm italic leading-relaxed mb-8">
                “Sunleaf reviewed the rammed earth density before we bought. They focus on engineering, not sales talk.”
              </p>
              <div className="border-t border-color-border-primary/20 pt-4 font-mono">
                <h4 className="text-xs font-bold text-text-primary">Devendra K.</h4>
                <p className="text-[10px] text-text-secondary mt-0.5 uppercase">Founder, Kalpataru Tech</p>
              </div>
            </div>

            <div className="border-tectonic p-8 bg-bg-primary flex flex-col justify-between h-full reveal-item" style={{ transitionDelay: "100ms" }}>
              <p className="text-text-secondary text-sm italic leading-relaxed mb-8">
                “They found us a villa in Bali that is a liveable sculpture. They understand architectural shadow lines.”
              </p>
              <div className="border-t border-color-border-primary/20 pt-4 font-mono">
                <h4 className="text-xs font-bold text-text-primary">Ananya R.</h4>
                <p className="text-[10px] text-text-secondary mt-0.5 uppercase">Principal Partner, ARC Partners</p>
              </div>
            </div>

            <div className="border-tectonic p-8 bg-bg-primary flex flex-col justify-between h-full reveal-item" style={{ transitionDelay: "200ms" }}>
              <p className="text-text-secondary text-sm italic leading-relaxed mb-8">
                “Their material provenance ledger verified the timber origin. They operate like structural curators.”
              </p>
              <div className="border-t border-color-border-primary/20 pt-4 font-mono">
                <h4 className="text-xs font-bold text-text-primary">Julian S.</h4>
                <p className="text-[10px] text-text-secondary mt-0.5 uppercase">Director, The Sonder Group</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 8. FAQ Accordion (Click reveal, scroll animated reveal) */}
      <section id="faq" className="border-tectonic-b border-color-border-primary py-24 reveal-section reveal-container">
        <div className="max-w-4xl mx-auto px-6">
          
          <div className="text-center mb-16 reveal-item">
            <span className="font-mono text-xs text-accent-rust tracking-widest uppercase block mb-4">// AUDIT FAQ</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight leading-none">
              ACQUISITION INTEL
            </h2>
          </div>

          <div className="space-y-4 reveal-item">
            {faqs.map((faq, index) => {
              const isActive = activeFaqIndex === index;
              return (
                <div 
                  key={index} 
                  className={`border-tectonic bg-bg-primary accordion-item ${isActive ? "active" : ""}`}
                >
                  <button
                    onClick={() => setActiveFaqIndex(isActive ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-left font-display font-bold text-base md:text-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-rust transition-colors hover:bg-bg-secondary/40"
                    aria-expanded={isActive}
                    aria-controls={`faq-answer-${index}`}
                  >
                    <span>{faq.question}</span>
                    <svg 
                      className={`w-5 h-5 ml-4 flex-shrink-0 text-accent-rust transform transition-transform duration-300 ${isActive ? "rotate-180" : ""}`}
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  <div 
                    id={`faq-answer-${index}`}
                    className="accordion-content"
                    style={{
                      maxHeight: isActive ? "250px" : "0px",
                      transition: "max-height 0.4s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.3s ease",
                      opacity: isActive ? 1 : 0
                    }}
                  >
                    <div className="p-6 pt-0 border-t border-color-border-primary/10 font-sans text-sm text-text-secondary leading-relaxed">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 9. Contact / Booking CTA (Simplified copy) */}
      <section id="contact" className="py-24 bg-bg-secondary/40 relative reveal-section reveal-container">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 border-tectonic bg-bg-primary p-8 md:p-16 reveal-item">
            
            {/* Left Block */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs text-accent-rust tracking-widest uppercase block mb-4">// REGISTRY ACCESS</span>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tighter leading-[0.9] mb-8">
                  INITIATE AUDIT
                </h2>
                <p className="text-text-secondary text-sm leading-relaxed mb-8">
                  Register below under confidentiality agreement. We will send the physical monograph and engineering files.
                </p>
              </div>

              {/* Office Details */}
              <div className="border-t border-color-border-primary/20 pt-8 font-mono text-[11px] text-text-secondary space-y-4">
                <div>
                  <span className="text-text-primary font-bold block uppercase mb-1">// MUMBAI HQ</span>
                  Level 4, The Basalt Block, Worli, Mumbai
                </div>
                <div>
                  <span className="text-text-primary font-bold block uppercase mb-1">// SECURE LINE</span>
                  <a href="tel:+912269024800" className="hover:text-accent-rust focus-visible:outline-none text-text-primary font-bold text-sm transition-transform hover:scale-105 inline-block">
                    +91 22 6902 4800
                  </a>
                </div>
                <div>
                  <span className="text-text-primary font-bold block uppercase mb-1">// ENVELOPE SECURE</span>
                  communications@sunleaf.advisory
                </div>
              </div>
            </div>

            {/* Right Block (Contact Form) */}
            <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-color-border-primary/20 pt-8 lg:pt-0 lg:pl-12">
              {isSubmitted ? (
                <div className="h-full flex flex-col justify-center items-center text-center p-8 border-tectonic bg-bg-secondary/20">
                  <svg className="w-16 h-16 text-accent-green mb-6 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <h3 className="font-display font-bold text-xl mb-2">REGISTRY INITIATED</h3>
                  <p className="font-mono text-[10px] text-text-secondary tracking-wider uppercase mb-2">CLIENT REGISTERED: {clientName.toUpperCase()}</p>
                  <p className="text-text-secondary text-sm max-w-sm">
                    We will call you on your secure telephone line within 2 hours. Your structural portfolio is queued for courier dispatch.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block font-mono text-[9px] text-text-secondary uppercase tracking-widest mb-2">
                        01 // Patron Name *
                      </label>
                      <input 
                        type="text" 
                        id="name"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Name" 
                        className="w-full bg-bg-secondary border-tectonic px-4 py-3 font-mono text-xs text-text-primary focus:outline-none focus:bg-bg-primary transition-colors placeholder:text-text-secondary/50"
                      />
                    </div>
                    <div>
                      <label htmlFor="telephone" className="block font-mono text-[9px] text-text-secondary uppercase tracking-widest mb-2">
                        02 // Secure Telephone *
                      </label>
                      <input 
                        type="tel" 
                        id="telephone" 
                        required
                        placeholder="Number" 
                        className="w-full bg-bg-secondary border-tectonic px-4 py-3 font-mono text-xs text-text-primary focus:outline-none focus:bg-bg-primary transition-colors placeholder:text-text-secondary/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="interest" className="block font-mono text-[9px] text-text-secondary uppercase tracking-widest mb-2">
                      03 // Target Acquisition
                    </label>
                    <select 
                      id="interest"
                      className="w-full bg-bg-secondary border-tectonic px-4 py-3 font-mono text-xs text-text-primary focus:outline-none focus:bg-bg-primary transition-colors"
                    >
                      <option value="none">Undecided / Custom Sourcing</option>
                      <option value="basalt">The Basalt House (Alibaug)</option>
                      <option value="verdigris">The Verdigris Pavilion (Bali)</option>
                      <option value="monsoon">The Monsoon Villa (Lonavala)</option>
                      <option value="ironwood">The Ironwood Loft (Sydney)</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block font-mono text-[9px] text-text-secondary uppercase tracking-widest mb-2">
                      04 // Architectural intent / preferences
                    </label>
                    <textarea 
                      id="message" 
                      rows={4}
                      placeholder="Specify material requirements, locations, and structural intent..." 
                      className="w-full bg-bg-secondary border-tectonic px-4 py-3 font-mono text-xs text-text-primary focus:outline-none focus:bg-bg-primary transition-colors placeholder:text-text-secondary/50"
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <input 
                      type="checkbox" 
                      id="nda" 
                      required 
                      className="focus-visible:outline-none"
                    />
                    <label htmlFor="nda" className="font-mono text-[9px] text-text-secondary uppercase tracking-wider">
                      I agree to submit preliminary interest under strict transaction confidentiality.
                    </label>
                  </div>

                  <button 
                    type="submit" 
                    className="btn-tectonic btn-tectonic-solid w-full"
                  >
                    Register Advisory Access
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* 10. Interactive Spec Sheet Modal for TSC Detail Drawer */}
      {selectedProperty && (
        <div 
          className="fixed inset-0 z-50 bg-bg-primary/80 backdrop-blur-md flex items-center justify-center p-6 transition-opacity duration-300"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div className="border-tectonic bg-bg-primary w-full max-w-2xl max-h-[90vh] overflow-y-auto p-8 md:p-12 relative shadow-2xl">
            <button
              onClick={() => setSelectedProperty(null)}
              className="absolute top-4 right-4 p-2 border border-color-border-primary/30 rounded-full hover:bg-bg-secondary focus-visible:outline-none transition-all hover:scale-105 active:scale-95"
              aria-label="Close details"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>

            <div className="font-mono text-xs text-accent-rust font-bold tracking-widest mb-2">
              {selectedProperty.location}
            </div>
            
            <h3 id="modal-title" className="font-display font-extrabold text-3xl tracking-tight mb-4">
              {selectedProperty.name}
            </h3>

            <div className="border-b-3 border-color-border-primary pb-6 mb-6">
              <span className="font-mono text-sm font-bold text-text-primary block mb-1">PRICE: {selectedProperty.price}</span>
              <span className="font-mono text-xs text-text-secondary block">SYSTEM REGISTER: {selectedProperty.specs}</span>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="font-mono text-[10px] text-text-secondary uppercase tracking-widest mb-2">// TECHNICAL SPECIFICATION</h4>
                <table className="w-full font-mono text-xs text-text-secondary text-left border-collapse">
                  <tbody>
                    <tr className="border-b border-color-border-primary/10">
                      <th className="py-2 font-bold text-text-primary uppercase w-1/3">Architect:</th>
                      <td className="py-2">{selectedProperty.architect}</td>
                    </tr>
                    <tr className="border-b border-color-border-primary/10">
                      <th className="py-2 font-bold text-text-primary uppercase">GPS Location:</th>
                      <td className="py-2">{selectedProperty.coordinates}</td>
                    </tr>
                    <tr className="border-b border-color-border-primary/10">
                      <th className="py-2 font-bold text-text-primary uppercase">Tectonic Fabric:</th>
                      <td className="py-2">{selectedProperty.materials}</td>
                    </tr>
                    <tr className="border-b border-color-border-primary/10">
                      <th className="py-2 font-bold text-text-primary uppercase">Microclimate:</th>
                      <td className="py-2">{selectedProperty.microclimate}</td>
                    </tr>
                    <tr className="border-b border-color-border-primary/10">
                      <th className="py-2 font-bold text-text-primary uppercase">Solar Geometry:</th>
                      <td className="py-2">{selectedProperty.solar}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div>
                <h4 className="font-mono text-[10px] text-text-secondary uppercase tracking-widest mb-2">// DETAILED ARCHITECTURAL NARRATIVE</h4>
                <p className="text-sm text-text-secondary leading-relaxed font-sans">
                  {selectedProperty.detail} This residence serves as an example of localized sustainable design, prioritizing raw textures, seismic-stabilized plinths, and natural cooling cycles that merge indoor and outdoor spaces.
                </p>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <a 
                  href="#contact" 
                  onClick={() => setSelectedProperty(null)}
                  className="btn-tectonic btn-tectonic-solid flex-1 text-center"
                >
                  Request Technical Logbook
                </a>
                <button 
                  onClick={() => setSelectedProperty(null)} 
                  className="btn-tectonic flex-1 text-center"
                >
                  Dismiss Ledger
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 11. Footer */}
      <footer className="border-tectonic-t border-color-border-primary bg-bg-secondary text-text-primary py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            
            <div className="md:col-span-6 flex flex-col justify-between">
              <div>
                <span className="font-display font-extrabold text-3xl tracking-widest block mb-2">SUNLEAF</span>
                <span className="font-mono text-[10px] tracking-[0.25em] text-text-secondary uppercase block mb-6">Architectural Patrimony</span>
              </div>
              <p className="text-text-secondary text-xs max-w-sm leading-relaxed mb-6">
                Sunleaf is a registered advisory under RERA and international architectural conservation councils. We serve collectors of generational assets.
              </p>
              <div className="font-mono text-[9px] text-text-secondary uppercase">
                © {new Date().getFullYear()} SUNLEAF ADVISORY SERVICES. SECURED SYSTEM.
              </div>
            </div>

            <div className="md:col-span-3 font-mono text-[11px] text-text-secondary space-y-3">
              <span className="text-text-primary font-bold block uppercase mb-1">// REGIONS OF OPERATION</span>
              <div>India (Alibaug, Goa, Western Ghats)</div>
              <div>Indonesia (Bali)</div>
              <div>Australia (Sydney)</div>
            </div>

            <div className="md:col-span-3 font-mono text-[11px] text-text-secondary space-y-3">
              <span className="text-text-primary font-bold block uppercase mb-1">// DATA PRIVACY</span>
              <p className="leading-relaxed">
                All client registration data is stored in locally protected servers under RSA-4096 encryption. We never share leads or property specs with public advertising agencies.
              </p>
              <a href="#about" className="text-accent-rust font-bold hover:underline block mt-4">
                View Thesis Paper →
              </a>
            </div>

          </div>
        </div>
      </footer>

    </div>
  );
}
