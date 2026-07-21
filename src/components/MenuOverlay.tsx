import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { X } from 'lucide-react';
import menuImage from '../assets/images/cinematic_floating_fries_1784630511334.jpg';

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MenuOverlay = ({ isOpen, onClose }: MenuOverlayProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      gsap.to(containerRef.current, { 
        autoAlpha: 1, 
        duration: 0.8, 
        ease: "power3.inOut",
        display: "flex"
      });
      gsap.fromTo('.menu-link', 
        { y: 100, opacity: 0, rotateX: -45 }, 
        { y: 0, opacity: 1, rotateX: 0, duration: 1, stagger: 0.1, ease: "expo.out", delay: 0.3 }
      );
      gsap.fromTo('.menu-image',
        { scale: 1.1, opacity: 0 },
        { scale: 1, opacity: 0.2, duration: 2, ease: "power2.out" }
      );
    } else {
      gsap.to('.menu-link', { 
        y: -50, opacity: 0, duration: 0.4, stagger: 0.05, ease: "power2.in" 
      });
      gsap.to(containerRef.current, { 
        autoAlpha: 0, duration: 0.8, ease: "power3.inOut", delay: 0.3,
        onComplete: () => {
            if (containerRef.current) containerRef.current.style.display = 'none';
        }
      });
    }
  }, [isOpen]);

  return (
    <div ref={containerRef} className="fixed inset-0 z-[100] bg-[#050200] hidden items-center justify-center overflow-hidden">
      <img src={menuImage} alt="Bg" className="menu-image absolute inset-0 w-full h-full object-cover mix-blend-lighten opacity-20 blur-xl pointer-events-none" />
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" />
      
      <button onClick={onClose} className="absolute top-8 right-8 md:top-14 md:right-14 text-[#ffeedd] hover:text-white transition-colors duration-500 hover:scale-110 transform z-10 group">
        <X size={32} strokeWidth={1} className="group-hover:rotate-90 transition-transform duration-700" />
      </button>

      <div ref={linksRef} className="flex flex-col items-center gap-6 md:gap-10 z-10 perspective-[1000px]">
        {[
          { name: 'The Story', desc: 'Our Cinematic Journey' },
          { name: 'Our Cuts', desc: 'Premium Selection' },
          { name: 'Experience', desc: 'Sensory Perfection' },
          { name: 'Coverage', desc: 'Delivery & Reach' },
          { name: 'Contact', desc: 'Get in Touch' }
        ].map((item, i) => (
          <a key={i} href={`#${item.name.toLowerCase().replace(' ', '-')}`} onClick={onClose} className="menu-link group flex flex-col items-center relative font-sans text-3xl md:text-5xl lg:text-5xl font-black uppercase tracking-tighter text-[#ffeedd] hover:text-white transition-colors">
            <span className="font-serif italic text-[#fbbc04] text-sm md:text-lg font-light normal-case tracking-normal mb-[-0.5rem] md:mb-[-1rem] z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -translate-y-4 group-hover:translate-y-0">{item.desc}</span>
            <span className="relative z-10">{item.name}</span>
            <span className="absolute left-1/2 bottom-0 w-0 h-[2px] bg-[#fbbc04] group-hover:w-full group-hover:left-0 transition-all duration-700 ease-out z-0"></span>
          </a>
        ))}
      </div>
      
      <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 text-[#ffeedd]/50 font-sans text-[10px] md:text-xs tracking-[0.3em] uppercase">
        © {new Date().getFullYear()} The Fries Company. All rights reserved.
      </div>
      <div className="absolute bottom-8 right-8 md:bottom-12 md:right-12 text-[#ffeedd]/50 font-sans text-[10px] md:text-xs tracking-[0.3em] uppercase flex gap-8">
        <a href="#" className="hover:text-white transition-colors">Instagram</a>
        <a href="#" className="hover:text-white transition-colors">Twitter</a>
      </div>
    </div>
  );
};
