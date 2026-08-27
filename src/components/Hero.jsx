import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import ThreeDIcon from './ThreeDIcon';

const Hero = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const glareRef = useRef(null);
  const spotlightRef = useRef(null);
  const cursorDotRef = useRef(null);
  const cursorRingRef = useRef(null);
  const contentRef = useRef(null);

  const developerRoles = [
    'FEATURE FILM // FULL-STACK ARCHITECT',
    'ORIGINAL SERIES // AI & ML SPECIALIST',
    'BLOCKBUSTER // DISTRIBUTED SYSTEMS',
    'ACCLAIMED // ALGORITHMIC PROBLEM SOLVER'
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    const content = contentRef.current;
    if (!section || !card || !content) return;

    // --- GSAP CINEMATIC ENTRANCE ANIMATION ---
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    tl.fromTo(
      section.querySelector('header'),
      { y: -60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1 }
    )
    .fromTo(
      content.querySelectorAll('.hero-anim-item'),
      { y: 50, opacity: 0, filter: "blur(10px)" },
      { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.1, stagger: 0.12 },
      "-=0.7"
    )
    .fromTo(
      card,
      { scale: 0.75, opacity: 0, rotationY: 35, rotationX: -15 },
      { scale: 1, opacity: 1, rotationY: 0, rotationX: 0, duration: 1.4, ease: "back.out(1.2)" },
      "-=0.9"
    );

    // --- MOUSE PHYSICS & SPOTLIGHT TRACKING ---
    // Skip entirely on touch/mobile devices
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    gsap.set([cursorDotRef.current, cursorRingRef.current], {
      scale: 0.5,
      opacity: 0,
      transformOrigin: "50% 50%"
    });

    const xToDot = gsap.quickTo(cursorDotRef.current, "x", { duration: 0.05, ease: "power2.out" });
    const yToDot = gsap.quickTo(cursorDotRef.current, "y", { duration: 0.05, ease: "power2.out" });
    
    const xToRing = gsap.quickTo(cursorRingRef.current, "x", { duration: 0.15, ease: "power3.out" });
    const yToRing = gsap.quickTo(cursorRingRef.current, "y", { duration: 0.15, ease: "power3.out" });

    const xTilt = gsap.quickTo(card, "rotationY", { duration: 0.4, ease: "power3.out" });
    const yTilt = gsap.quickTo(card, "rotationX", { duration: 0.4, ease: "power3.out" });
    const glareX = gsap.quickTo(glareRef.current, "x", { duration: 0.3, ease: "power2.out" });
    const glareY = gsap.quickTo(glareRef.current, "y", { duration: 0.3, ease: "power2.out" });

    const handleMouseMove = (e) => {
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const dotSize = 12;
      const ringSize = 48;

      // Update Spotlight position instantly via inline style
      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`;
      }

      // Update Custom Cursor coordinates
      xToDot(x - dotSize / 2);
      yToDot(y - dotSize / 2);
      xToRing(x - ringSize / 2);
      yToRing(y - ringSize / 2);

      // Card 3D Perspective Calculations
      const cardRect = card.getBoundingClientRect();
      const cardCenterX = cardRect.left + cardRect.width / 2 - rect.left;
      const cardCenterY = cardRect.top + cardRect.height / 2 - rect.top;

      const rotateX = -((y - cardCenterY) / (cardRect.height / 2)) * 16;
      const rotateY = ((x - cardCenterX) / (cardRect.width / 2)) * 16;

      xTilt(rotateY);
      yTilt(rotateX);

      // Holographic Glare mapping
      glareX((x - cardRect.left) - cardRect.width / 2);
      glareY((y - cardRect.top) - cardRect.height / 2);
    };

    const handleMouseEnter = () => {
      gsap.to([cursorDotRef.current, cursorRingRef.current], {
        opacity: 1,
        scale: 1,
        duration: 0.3,
        ease: "power2.out"
      });
      if (spotlightRef.current) gsap.to(spotlightRef.current, { opacity: 1, duration: 0.3 });
    };

    const handleMouseLeave = () => {
      gsap.to([cursorDotRef.current, cursorRingRef.current], {
        opacity: 0,
        scale: 0.5,
        duration: 0.3,
        ease: "power2.inOut"
      });
      if (spotlightRef.current) gsap.to(spotlightRef.current, { opacity: 0, duration: 0.3 });
      xTilt(0);
      yTilt(0);
    };

    section.addEventListener("mousemove", handleMouseMove);
    section.addEventListener("mouseenter", handleMouseEnter);
    section.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      section.removeEventListener("mousemove", handleMouseMove);
      section.removeEventListener("mouseenter", handleMouseEnter);
      section.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-[#050505] overflow-hidden flex flex-col justify-between select-none cursor-none"
    >
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 35s linear infinite;
        }
      `}</style>

      {/* 1. Cinematic Background Gradient & Marquee */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/90 to-[#050505] z-0">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden opacity-10">
          <div className="flex whitespace-nowrap animate-marquee">
            {[...developerRoles, ...developerRoles].map((role, idx) => (
              <span key={idx} className="text-[14vw] font-black text-red-600 mx-8 uppercase tracking-tighter">
                {role} &bull;
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Direct Mouse Tracking Spotlight Beam (Glows wherever you move) */}
      <div
        ref={spotlightRef}
        className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full pointer-events-none z-10 opacity-0 blur-[90px] transition-opacity duration-300"
        style={{
          background: 'radial-gradient(circle, rgba(229,9,20,0.35) 0%, rgba(229,9,20,0.1) 40%, transparent 70%)'
        }}
      ></div>

      {/* 3. Main Content Layer */}
      <div ref={contentRef} className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 h-full flex flex-col justify-between pt-20 md:pt-24 pb-6 md:pb-12">
        <span className="sr-only">Home</span>
        
        {/* Top Netflix Cinematic Badge */}
        <div className="hero-anim-item flex items-center justify-between w-full">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-black/80 backdrop-blur-2xl border border-red-600/40 text-[10px] md:text-xs font-mono uppercase tracking-widest text-white shadow-2xl">
            <span className="text-red-500 font-bold">AI ENGINEERING SERIES</span>
            <span className="text-white/40">|</span>
            <span className="text-white/80">2020 - 2026</span>
          </div>
          <div className="hidden md:flex items-center gap-2 text-xs font-mono text-white/50 tracking-wider">
            <span className="px-2 py-0.5 border border-white/20 rounded bg-black/40">ML PLATFORM 4K</span>
            <span className="px-2 py-0.5 border border-white/20 rounded bg-black/40">AI / ML CERTIFIED</span>
          </div>
        </div>

        {/* Main Center Cinematic Stage Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-4 md:gap-8 my-auto py-4 md:py-0">
          
          {/* Left Side: Developer Story & Description */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-3 md:space-y-5 text-left min-w-0">
            
            <div className="hero-anim-item flex items-center gap-3">
              <span className="px-2.5 py-0.5 bg-red-600 text-white font-black text-xs rounded tracking-widest shadow-[0_0_20px_rgba(229,9,20,0.8)] animate-pulse">5+ YEARS</span>
              <span className="text-white/80 text-xs font-mono tracking-widest uppercase">AI / ML Engineer & Platform Builder</span>
            </div>

            <h1 className="hero-anim-item text-[11vw] sm:text-5xl md:text-7xl font-black tracking-tighter text-white leading-[0.9] drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)] break-words w-full">
              NAGA DHEERAJ <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-600 to-red-700 drop-shadow-[0_0_35px_rgba(220,38,38,0.5)]">
                SUDANAGUNTA
              </span>
            </h1>

            <div className="hero-anim-item flex flex-wrap items-center gap-2 text-xs font-mono text-red-400 font-bold">
              <span className="px-2 py-0.5 bg-red-500/10 border border-red-500/30 rounded text-red-500">3.1M MONTHLY INFERENCES</span>
              <span className="text-white/40 hidden sm:inline">•</span>
              <span className="hidden sm:inline">Python • FastAPI • PyTorch</span>
            </div>

            <p className="hero-anim-item text-sm text-white/75 font-light leading-relaxed max-w-md drop-shadow line-clamp-2 md:line-clamp-none">
              Building production AI systems, ML pipelines, and governed GenAI services across agriculture, banking, enterprise technology, and research.
            </p>

            {/* Action Button Set */}
            <div className="hero-anim-item flex flex-row items-center w-full gap-3 pt-1">
              <a
                href="#projects"
                className="flex-1 sm:flex-none px-5 md:px-8 py-3 bg-white text-black font-bold text-xs uppercase tracking-widest rounded hover:bg-red-600 hover:text-white transition-all duration-300 shadow-[0_10px_35px_rgba(255,255,255,0.3)] flex justify-center items-center gap-2 hover:scale-105 active:scale-95"
              >
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                View Projects
              </a>
              <a
                href="/resume.pdf"
                download="Naga-Dheeraj-Sudanagunta-Resume.pdf"
                className="flex-1 sm:flex-none px-5 md:px-8 py-3 bg-neutral-900/80 text-white border border-white/20 font-bold text-xs uppercase tracking-widest rounded hover:bg-neutral-800 transition-all duration-300 shadow-xl backdrop-blur-md flex justify-center items-center gap-2 hover:scale-105 active:scale-95"
              >
                <svg className="w-4 h-4 fill-none stroke-current stroke-2 shrink-0" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3"/></svg>
                Resume
              </a>
            </div>
          </div>

          {/* Right Side: Technical Specs & Stack — hidden on small mobile */}
          <div className="hero-anim-item hidden md:flex lg:col-span-5 w-full flex-col items-start lg:items-end space-y-4 text-left lg:text-right">
            <div className="w-full max-w-xs p-5 bg-black/80 backdrop-blur-2xl border border-white/15 rounded-xl shadow-2xl">
              <h3 className="text-xs font-mono uppercase tracking-widest text-red-500 font-bold mb-2">Core Stack & Awards</h3>
              <p className="text-xs text-white/80 leading-relaxed font-light">
                CHS Inc AI Platform Engineer. AWS Certified Machine Learning Engineer. MS in Advanced Data Analytics.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Cinematic Ticker */}
        <div className="hero-anim-item flex items-center justify-between text-xs font-mono text-white/50 tracking-widest uppercase">
          <span>ENGINEERED FOR RESPONSIBLE AI</span>
        </div>
      </div>

      {/* 4. Custom Cursor — only rendered & active on non-touch/desktop */}
      <div
        ref={cursorDotRef}
        className="hidden md:block absolute top-0 left-0 pointer-events-none w-3 h-3 bg-red-600 rounded-full shadow-[0_0_15px_#E50914]"
        style={{ zIndex: 50, opacity: 0 }}
      ></div>

      <div
        ref={cursorRingRef}
        className="hidden md:flex absolute top-0 left-0 pointer-events-none w-12 h-12 border border-red-600/60 rounded-full items-center justify-center backdrop-blur-[1px]"
        style={{ zIndex: 50, opacity: 0 }}
      ></div>

      {/* --- NETFLIX-THEMED DEVELOPER NAVBAR --- */}
      <header className="fixed top-0 left-0 z-50 w-full px-6 md:px-12 py-5 flex items-center justify-between pointer-events-auto bg-[#050505]/80 backdrop-blur-md">
        <div className="text-2xl font-black text-red-600 tracking-tighter flex items-center gap-2 drop-shadow-[0_2px_15px_rgba(229,9,20,0.9)]">
          DHEERAJ<span className="w-1.5 h-1.5 rounded-full bg-white inline-block"></span>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-mono uppercase tracking-widest text-white/80">
          <a href="#home" className="hover:text-red-500 transition-colors">Home</a>
          <a href="#about" className="hover:text-red-500 transition-colors">About</a>
          <a href="#experience" className="hover:text-red-500 transition-colors">Experience</a>
          <a href="#skills" className="hover:text-red-500 transition-colors">Skills</a>
          <a href="#projects" className="hover:text-red-500 transition-colors">Projects</a>
          <a href="#education" className="hover:text-red-500 transition-colors">Education</a>
          <a href="#certifications" className="hover:text-red-500 transition-colors">Certifications</a>
          <a href="#contact" className="hover:text-red-500 transition-colors">Contact</a>
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="/resume.pdf"
            download="Naga-Dheeraj-Sudanagunta-Resume.pdf"
            className="hidden md:inline-flex px-5 py-2 rounded bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-[0_0_20px_rgba(229,9,20,0.6)] hover:scale-105 active:scale-95"
          >
            Resume
          </a>

          {/* Mobile Hamburger Button */}
          <button 
            className="md:hidden flex flex-col gap-1.5 p-2 focus:outline-none"
            style={{ zIndex: 1000 }}
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open Menu"
          >
            <span className="block w-6 h-0.5 bg-white rounded"></span>
            <span className="block w-6 h-0.5 bg-white rounded"></span>
            <span className="block w-6 h-0.5 bg-white rounded"></span>
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Menu */}
      <div 
        className={`fixed top-0 left-0 w-screen h-screen bg-[#050505] md:hidden transition-all duration-500 ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        style={{ zIndex: 999 }}
      >
        {/* Subtle red glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-red-600/10 rounded-full blur-[100px] pointer-events-none" />

        {/* Top bar: logo + close button */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <div className="text-xl font-black text-red-600 tracking-tighter">
            DHEERAJ<span className="w-1.5 h-1.5 rounded-full bg-white inline-block ml-1"></span>
          </div>
          <button
            onClick={() => setIsMenuOpen(false)}
            aria-label="Close Menu"
            className="w-10 h-10 flex items-center justify-center rounded-full border border-white/20 text-white hover:border-red-500 hover:text-red-500 transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Scrollable Nav Links */}
        <nav className="flex flex-col overflow-y-auto h-[calc(100vh-80px)] pb-8">
          {[
            { label: 'Home', href: '#home' },
            { label: 'About', href: '#about' },
            { label: 'Experience', href: '#experience' },
            { label: 'Skills', href: '#skills' },
            { label: 'Projects', href: '#projects' },
            { label: 'Education', href: '#education' },
            { label: 'Certifications', href: '#certifications' },
            { label: 'Contact', href: '#contact' },
          ].map((item, idx) => (
            <a 
              key={item.label}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center justify-between px-8 py-5 text-lg font-black text-white/90 hover:text-red-500 uppercase tracking-[0.15em] border-b border-white/8 hover:bg-white/5 transition-all duration-200"
            >
              <span>{item.label}</span>
              <svg className="w-4 h-4 opacity-30" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          ))}

          <div className="px-8 pt-6">
            <a
              href="/resume.pdf"
              download="Naga-Dheeraj-Sudanagunta-Resume.pdf"
              onClick={() => setIsMenuOpen(false)}
              className="block w-full text-center px-8 py-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm uppercase tracking-widest shadow-[0_0_30px_rgba(229,9,20,0.4)] transition-all active:scale-95"
            >
              Download Resume
            </a>
          </div>
        </nav>
      </div>
    </section>
  );
};

export default Hero;
