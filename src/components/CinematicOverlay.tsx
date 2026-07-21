import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import heroFries from '../assets/images/hero_curly_floating_1784634820774.jpg';
import curlyFries from '../assets/images/curly_fry_1784624153613.jpg';
import waffleFries from '../assets/images/waffle_fry_1784624168920.jpg';
import goldenCrisp from '../assets/images/hashbrown_1784624184786.jpg';

gsap.registerPlugin(ScrollTrigger);

export const CinematicOverlay = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
        }
      });

      // SCENE 1: Hero
      tl.to('.hero-title-1', { y: -100, opacity: 0, duration: 1 })
        .to('.hero-title-2', { y: -100, opacity: 0, duration: 1 }, "<")
        .to('.hero-bucket', { scale: 1.3, y: -200, opacity: 0, duration: 1.5, ease: "power2.inOut" }, "<");
        
      // SCENE 2: The Perfect Crunch (Curly & Waffle)
      tl.fromTo('.s2-bg', { opacity: 0 }, { opacity: 1, duration: 1 }, "-=0.5")
        .fromTo('.s2-title-container', { y: 150, opacity: 0 }, { y: 0, opacity: 1, duration: 1.5, ease: "power3.out" })
        .fromTo('.s2-img-1', { y: 200, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 1.5, ease: "power3.out" }, "-=1")
        .fromTo('.s2-img-2', { y: 300, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 1.5, ease: "power3.out" }, "-=1.2")
        // Exit Scene 2
        .to('.s2-title-container', { y: -100, opacity: 0, duration: 1 }, "+=1")
        .to('.s2-img-1', { y: -200, opacity: 0, duration: 1 }, "<")
        .to('.s2-img-2', { y: -300, opacity: 0, duration: 1 }, "<")
        .to('.s2-bg', { opacity: 0, duration: 1 });

      // SCENE 3: Golden standard (Macro shot)
      tl.fromTo('.s3-bg', { opacity: 0 }, { opacity: 1, duration: 1 })
        .fromTo('.s3-img-container', { scale: 0.8, opacity: 0, rotationZ: -5 }, { scale: 1, opacity: 1, rotationZ: 0, duration: 2, ease: "expo.out" })
        .fromTo('.s3-text-1', { x: -100, opacity: 0 }, { x: 0, opacity: 1, duration: 1.5, ease: "power2.out" }, "-=1.5")
        .fromTo('.s3-text-2', { x: 100, opacity: 0 }, { x: 0, opacity: 1, duration: 1.5, ease: "power2.out" }, "-=1.5")
        // Exit Scene 3
        .to('.s3-img-container', { scale: 1.3, opacity: 0, filter: 'blur(20px)', duration: 1.5, ease: "power2.in" }, "+=1")
        .to('.s3-text-1', { x: -100, opacity: 0, duration: 1 }, "<")
        .to('.s3-text-2', { x: 100, opacity: 0, duration: 1 }, "<")
        .to('.s3-bg', { opacity: 0, duration: 1 }, "-=0.5");

      // SCENE 4: Pop and Tender (Product showcase)
      tl.fromTo('.s4-bg', { opacity: 0 }, { opacity: 1, duration: 1 })
        .fromTo('.s4-title', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power2.out" })
        .fromTo('.s4-item', 
          { y: 150, opacity: 0, scale: 0.8 }, 
          { y: 0, opacity: 1, scale: 1, duration: 1.5, stagger: 0.2, ease: "back.out(1.2)" }
        )
        // Exit Scene 4
        .to('.s4-title', { opacity: 0, y: -50, duration: 1 }, "+=1")
        .to('.s4-item', { y: -100, opacity: 0, scale: 0.9, duration: 1, stagger: 0.1 }, "<")
        .to('.s4-bg', { opacity: 0, duration: 1 });

      // SCENE 5: Final CTA
      tl.fromTo('.s5-bg', { opacity: 0 }, { opacity: 1, duration: 1.5 })
        .fromTo('.s5-logo', { scale: 0.9, opacity: 0, filter: 'blur(10px)' }, { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 2, ease: "power3.out" })
        .fromTo('.s5-cta', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.5, ease: "power2.out" }, "-=1");

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="top" ref={containerRef} className="relative w-full pointer-events-none z-10 h-[850vh]">
      <div className="film-frame sticky top-0 left-0 w-full h-[100svh] flex items-center justify-center overflow-hidden">
        <div className="absolute left-5 top-[calc(5vh+18px)] z-[80] font-sans text-[9px] uppercase tracking-[.32em] text-[#ffeedd]/45 md:left-12 md:top-[calc(5vh+28px)]">FG / 01 — Golden cut</div>
        <div className="absolute right-5 top-[calc(5vh+18px)] z-[80] font-sans text-[9px] uppercase tracking-[.32em] text-[#ffeedd]/45 md:right-12 md:top-[calc(5vh+28px)]">Pakistan · Worldwide</div>
        
        {/* ================= SCENE 1: HERO ================= */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pt-10 px-8 z-20">
          <div className="relative w-full max-w-7xl flex flex-col items-center h-full justify-center z-10">
            <div className="hero-title-1 absolute top-[25%] flex flex-col items-center w-full z-20 pointer-events-none">
              <span className="eyebrow font-serif italic text-[#fbbc04] text-3xl md:text-6xl font-normal normal-case tracking-normal mb-2 drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">The Standard of</span>
              <h1 className="text-[14vw] md:text-[10vw] font-black uppercase tracking-[-.08em] text-[#ffeedd] leading-[0.8] text-center drop-shadow-[0_10px_40px_rgba(0,0,0,0.8)]">
                Premium
              </h1>
            </div>
            
            <div className="hero-title-2 absolute top-[40%] flex flex-col items-center w-full z-20 pointer-events-none">
               <span className="font-serif italic text-[#fbbc04] text-3xl md:text-6xl font-normal normal-case tracking-normal mb-2 drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">Uncompromising</span>
               <h1 className="text-[14vw] md:text-[10vw] font-black uppercase tracking-[-.08em] text-[#ffeedd] leading-[0.8] text-center drop-shadow-[0_10px_40px_rgba(0,0,0,0.8)]">
                Quality
              </h1>
            </div>
            
            <div className="hero-bucket absolute bottom-[5%] max-h-[100vh] w-[100%] md:w-[70%] flex justify-center origin-bottom z-10 overflow-hidden" style={{ maskImage: 'radial-gradient(ellipse at center, black 60%, transparent 80%)', WebkitMaskImage: 'radial-gradient(ellipse at center, black 60%, transparent 80%)' }}>
              <img 
                src={heroFries}
                alt="Cinematic Fries"
                className="w-full h-full object-cover mix-blend-lighten opacity-95 drop-shadow-[0_0_80px_rgba(255,170,0,0.15)] hover:scale-105 transition-transform duration-1000"
                style={{ filter: 'contrast(1.2) brightness(1.1)' }}
              />
            </div>
          </div>
        </div>

        {/* ================= SCENE 2: CURLY & WAFFLE ================= */}
        <div className="s2-bg absolute inset-0 opacity-0 flex items-center justify-center bg-[#050200] z-30">
          <div className="w-full max-w-7xl px-8 md:px-16 flex flex-col md:flex-row items-center justify-between gap-16 h-full py-32">
            <div className="s2-title-container flex-1 flex flex-col justify-center items-start">
              <p className="font-serif italic text-amber-500 text-3xl md:text-5xl mb-[-1.5rem] z-10 drop-shadow-lg">The Signature</p>
              <h2 className="text-[12vw] md:text-[8vw] font-black uppercase tracking-tighter text-[#ffeedd] leading-[0.85] drop-shadow-2xl">
                Curly &<br/>Waffle<br/>Cuts
              </h2>
              <p className="text-[#ffeedd]/60 font-sans text-xs tracking-[0.2em] uppercase mt-12 max-w-sm leading-loose border-l border-amber-500/30 pl-6">
                Precision cut and perfectly seasoned for the ultimate crunch. A cinematic taste experience crafted for perfection.
              </p>
            </div>
            <div className="flex-1 relative h-full w-full max-h-[70vh]">
              <div className="s2-img-1 absolute top-[5%] right-0 w-[60%] flex justify-center items-center">
                <img 
                  src={curlyFries}
                  alt="Curly Fry"
                  className="w-full h-auto object-contain mix-blend-lighten"
                  style={{ filter: 'contrast(1.2) brightness(1.2)', maskImage: 'radial-gradient(circle, black 40%, transparent 70%)', WebkitMaskImage: 'radial-gradient(circle, black 40%, transparent 70%)' }}
                />
              </div>
              <div className="s2-img-2 absolute bottom-[10%] left-0 w-[70%] flex justify-center items-center">
                <img 
                  src={waffleFries}
                  alt="Waffle Fry"
                  className="w-full h-auto object-contain mix-blend-lighten"
                  style={{ filter: 'contrast(1.2) brightness(1.2)', maskImage: 'radial-gradient(circle, black 40%, transparent 70%)', WebkitMaskImage: 'radial-gradient(circle, black 40%, transparent 70%)' }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* ================= SCENE 3: MACRO POTATO/GOLDEN ================= */}
        <div className="s3-bg absolute inset-0 opacity-0 flex items-center justify-center bg-[#050200] z-40 overflow-hidden">
           <div className="s3-img-container absolute inset-0 w-full h-full flex items-center justify-center opacity-0 scale-90">
             <img 
                src={goldenCrisp}
                alt="Golden Crisp"
                className="w-[120vw] h-[120vh] object-cover mix-blend-lighten opacity-70"
                style={{ filter: 'contrast(1.25) brightness(1.2) sepia(0.2)' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050200] via-[#050200]/40 to-[#050200] opacity-90" />
           </div>
           <div className="relative z-10 w-full max-w-7xl px-8 flex flex-col justify-center h-full py-32">
              <div className="s3-text-1 flex flex-col items-start w-full">
                <span className="font-serif italic text-amber-500 text-3xl md:text-5xl mb-[-2rem] z-10 ml-4 drop-shadow-lg">Absolute</span>
                <h2 className="text-[12vw] md:text-[9vw] font-black uppercase tracking-tighter text-[#ffeedd] leading-none mix-blend-screen drop-shadow-2xl">
                  Golden
                </h2>
              </div>
              <div className="s3-text-2 flex flex-col items-end w-full mt-20 md:mt-32">
                <span className="font-serif italic text-amber-500 text-3xl md:text-5xl mb-[-2rem] z-10 mr-4 drop-shadow-lg">Sensational</span>
                <h2 className="text-[12vw] md:text-[9vw] font-black uppercase tracking-tighter text-[#ffeedd] leading-none mix-blend-screen drop-shadow-2xl">
                  Crisp
                </h2>
              </div>
           </div>
        </div>

        {/* ================= SCENE 4: POPS & TENDERS ================= */}
        <div className="s4-bg absolute inset-0 opacity-0 flex flex-col items-center justify-center bg-[#080402] z-50">
          <div className="w-full max-w-7xl px-8 flex flex-col items-center">
            <div className="s4-title flex flex-col items-center mb-24 opacity-0">
               <span className="font-serif italic text-amber-500 text-2xl md:text-4xl mb-[-1.5rem] z-10 drop-shadow-lg">The Perfect</span>
               <h2 className="text-[8vw] md:text-[6vw] font-black uppercase tracking-tighter text-[#ffeedd] leading-none text-center drop-shadow-2xl">
                 Seasoned<br/>Brilliance
               </h2>
            </div>
            <div className="flex flex-col md:flex-row justify-center gap-16 md:gap-32 w-full">
              <div className="s4-item flex flex-col items-center gap-8 w-64 md:w-80 opacity-0 group">
                <div className="relative w-full aspect-square overflow-visible">
                  <div className="absolute inset-0 bg-amber-600/10 rounded-full blur-[40px] group-hover:bg-amber-600/20 transition-all duration-700" />
                  <img src={curlyFries} alt="Curly Fries" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] object-contain mix-blend-lighten drop-shadow-[0_0_30px_rgba(255,170,0,0.1)] group-hover:scale-110 transition-transform duration-1000" style={{ filter: 'contrast(1.2) brightness(1.1)', maskImage: 'radial-gradient(circle, black 40%, transparent 70%)', WebkitMaskImage: 'radial-gradient(circle, black 40%, transparent 70%)' }}/>
                </div>
                <div className="flex flex-col items-center mt-8">
                  <p className="font-sans text-[#ffeedd] tracking-[0.3em] uppercase text-sm font-bold">Signature Curly</p>
                  <div className="w-12 h-[1px] bg-amber-500 mt-4 opacity-50"></div>
                </div>
              </div>
              <div className="s4-item flex flex-col items-center gap-8 w-64 md:w-80 opacity-0 group">
                <div className="relative w-full aspect-square overflow-visible">
                  <div className="absolute inset-0 bg-amber-600/10 rounded-full blur-[40px] group-hover:bg-amber-600/20 transition-all duration-700" />
                  <img src={waffleFries} alt="Waffle Fries" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] object-contain mix-blend-lighten drop-shadow-[0_0_30px_rgba(255,170,0,0.1)] group-hover:scale-110 transition-transform duration-1000" style={{ filter: 'contrast(1.2) brightness(1.1)', maskImage: 'radial-gradient(circle, black 40%, transparent 70%)', WebkitMaskImage: 'radial-gradient(circle, black 40%, transparent 70%)' }}/>
                </div>
                <div className="flex flex-col items-center mt-8">
                  <p className="font-sans text-[#ffeedd] tracking-[0.3em] uppercase text-sm font-bold">Gourmet Waffle</p>
                  <div className="w-12 h-[1px] bg-amber-500 mt-4 opacity-50"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= SCENE 5: OUTRO ================= */}
        <div className="s5-bg absolute inset-0 opacity-0 flex flex-col items-center justify-center bg-[#030100] z-50">
          <div className="s5-logo flex flex-col items-center opacity-0 drop-shadow-[0_0_40px_rgba(255,170,0,0.2)]">
            <span className="font-serif italic text-[#fbbc04] text-3xl md:text-5xl mb-[-2rem] z-10 drop-shadow-lg">Taste</span>
            <h1 className="text-[14vw] md:text-[10vw] font-black uppercase tracking-tighter text-[#ffeedd] leading-none text-center">
              THE FRIES<br/>COMPANY
            </h1>
          </div>
          <a href="#our-cuts" className="s5-cta mt-20 px-14 py-6 bg-gradient-to-r from-[#fbbc04] to-amber-600 text-[#030100] uppercase tracking-[0.3em] text-sm font-black hover:scale-105 transition-all duration-500 pointer-events-auto opacity-0 rounded-full shadow-[0_0_40px_rgba(251,188,4,0.3)] hover:shadow-[0_0_60px_rgba(251,188,4,0.5)] border border-[#fbbc04]/50">
            Experience Perfection
          </a>
        </div>
        
      </div>
    </div>
  );
};
