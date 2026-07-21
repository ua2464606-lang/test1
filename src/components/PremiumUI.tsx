import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { MenuOverlay } from './MenuOverlay';

import { Logo } from './Logo';

export const PremiumUI = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    gsap.set(['.custom-cursor', '.custom-cursor-dot'], { xPercent: -50, yPercent: -50, opacity: 0 });
    
    let hasMoved = false;

    const handleMouseMove = (e: MouseEvent) => {
      if (!hasMoved) {
        hasMoved = true;
        gsap.to(['.custom-cursor', '.custom-cursor-dot'], { opacity: 1, duration: 0.3 });
      }
      gsap.to('.custom-cursor', {
        x: e.clientX,
        y: e.clientY,
        duration: 0.15,
        ease: 'power3.out'
      });
      gsap.to('.custom-cursor-dot', {
        x: e.clientX,
        y: e.clientY,
        duration: 0
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <MenuOverlay isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      
      {/* Noise Overlay */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-[998] opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>

      {/* Custom Cursor */}
      <div className="custom-cursor hidden md:block fixed top-0 left-0 w-8 h-8 border border-[#fbbc04]/50 rounded-full pointer-events-none z-[999] mix-blend-difference" />
      <div className="custom-cursor-dot hidden md:block fixed top-0 left-0 w-1.5 h-1.5 bg-[#fbbc04] rounded-full pointer-events-none z-[999] mix-blend-difference" />

      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-[100] flex justify-between items-center px-5 py-5 md:px-12 md:py-7 pointer-events-auto bg-gradient-to-b from-[#050200]/85 to-transparent">
        <Logo />
        <div className="flex items-center gap-2 md:gap-5">
          <a href="https://wa.me/923343158739" target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex items-center rounded-full border border-[#fbbc04]/70 bg-[#fbbc04] px-5 py-3 text-[10px] font-black uppercase tracking-[.18em] text-[#160b03] shadow-[0_8px_24px_rgba(251,188,4,.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ffcf42] hover:shadow-[0_12px_30px_rgba(251,188,4,.32)]">
            Send query
          </a>
          <button aria-label="Open navigation menu" onClick={() => setMenuOpen(true)} className="flex items-center gap-3 text-[#ffeedd] font-sans text-[10px] md:text-xs tracking-[0.3em] uppercase hover:text-white transition-colors duration-500 group drop-shadow-md border border-white/10 bg-black/20 px-4 py-3 md:px-6 rounded-full hover:bg-white/5 hover:border-[#fbbc04]/40">
            Menu 
            <div className="relative w-6 h-5 flex flex-col justify-center items-end gap-1 group-hover:gap-1.5 transition-all duration-500">
              <span className="w-full h-[2px] bg-current shadow-sm"></span>
              <span className="w-2/3 h-[2px] bg-current group-hover:w-full transition-all duration-500 shadow-sm"></span>
            </div>
          </button>
        </div>
      </header>

      {/* Footer / Scroll Indicator */}
      <footer className="fixed bottom-0 left-0 w-full z-40 hidden md:flex justify-between items-end px-6 py-6 md:px-12 md:py-8 pointer-events-none mix-blend-difference">
        <div className="text-[#ffeedd]/70 font-sans text-[10px] tracking-[0.2em] uppercase max-w-sm leading-loose">
          A cinematic storytelling experience.<br/>Scroll down to explore the journey.
        </div>
        <div className="flex flex-col items-center gap-6 text-[#ffeedd]">
          <div className="text-[9px] font-sans tracking-[0.4em] uppercase origin-bottom -rotate-90 mb-12 text-[#ffeedd]/70">
            Scroll
          </div>
          <div className="w-[1px] h-24 bg-[#ffeedd]/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[#ffeedd] origin-top animate-scroll-down" />
          </div>
        </div>
      </footer>
    </>
  );
};
