import React, { useState } from 'react';
import { ProductModal } from './ProductModal';
import storyImage from '../assets/images/hero_curly_bucket_1784626861539.jpg';
import curlyPlate from '../assets/images/curly_plate_1784629225962.jpg';
import wafflePlate from '../assets/images/waffle_plate_1784629249546.jpg';

export const ContentSections = () => {
  const [selectedProduct, setSelectedProduct] = useState<{name: string, image?: string, description?: string} | null>(null);

  const openProduct = (name: string, image?: string, description?: string) => {
    setSelectedProduct({ name, image, description });
  };

  return (
    <div className="relative z-20 w-full bg-[#050200]">
      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      {/* THE STORY */}
      <section id="the-story" className="w-full min-h-screen py-32 px-6 md:px-16 flex flex-col justify-center max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
             <span className="eyebrow font-serif italic text-[#fbbc04] text-3xl md:text-5xl mb-4 block drop-shadow-lg">Our Cinematic Journey</span>
             <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-[#ffeedd] leading-none mb-8">
               The Story
             </h2>
             <p className="text-[#ffeedd]/70 font-sans text-sm tracking-widest leading-loose mb-6">
               It started with a single, uncompromising vision: to elevate the humble potato into a cinematic experience. Every cut, every season, every golden crisp is carefully directed to create the perfect bite.
             </p>
             <p className="text-[#ffeedd]/70 font-sans text-sm tracking-widest leading-loose">
               We source only the finest potatoes, transforming them under studio-quality precision. Welcome to the premier destination for fry aficionados.
             </p>
             <div className="mt-10 flex gap-8 border-t border-[#fbbc04]/20 pt-5 text-[10px] font-semibold uppercase tracking-[.22em] text-[#ffeedd]/55">
               <span>01 / Select</span><span>02 / Season</span><span>03 / Serve</span>
             </div>
          </div>
          <div className="relative h-[60vh] w-full group flex justify-center items-center before:absolute before:inset-[10%] before:border before:border-[#fbbc04]/20 before:rounded-full before:scale-90 before:transition-transform before:duration-1000 group-hover:before:scale-100">
             <img src={storyImage} alt="Our Story" className="w-full h-full object-contain mix-blend-lighten group-hover:scale-105 transition-transform duration-1000" style={{ filter: 'contrast(1.1) brightness(1.1)', maskImage: 'radial-gradient(circle, black 40%, transparent 70%)', WebkitMaskImage: 'radial-gradient(circle, black 40%, transparent 70%)' }} />
          </div>
        </div>
      </section>

      {/* MENU / OUR CUTS */}
      <section id="our-cuts" className="w-full min-h-screen py-32 px-6 md:px-16 bg-[#030100] border-t border-[#fbbc04]/10">
        <div className="max-w-7xl mx-auto">
           <div className="text-center mb-24 flex flex-col items-center">
             <span className="eyebrow font-serif italic text-[#fbbc04] text-3xl md:text-5xl mb-4 block drop-shadow-lg">Premium Selection</span>
             <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-[#ffeedd] leading-none mb-6">
               The Menu
             </h2>
             <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#fbbc04]/50 to-transparent"></div>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
              <div className="flex flex-col gap-8">
                <h3 className="text-[#fbbc04] font-serif italic text-2xl md:text-3xl mb-4 border-b border-white/10 pb-4">Signature Fries</h3>
                {[
                  { name: 'Seasoned Curly Fries', image: 'plain curly fries.png' },
                  { name: 'Plain Curly Fries', image: 'plain curly fries.png' },
                  { name: 'Seasoned Waffle Fries', image: 'plain waffle fries.png' },
                  { name: 'Plain Waffle Fries', image: 'plain waffle fries.png' },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-baseline group cursor-pointer" onClick={() => openProduct(item.name, item.image)}>
                    <span className="text-xl md:text-2xl font-bold uppercase tracking-wider text-[#ffeedd] group-hover:text-[#fbbc04] transition-colors">{item.name}</span>
                    <div className="flex-1 mx-4 border-b border-dashed border-white/20 relative top-[-6px] group-hover:border-[#fbbc04]/50 transition-colors"></div>
                  </div>
                ))}

                <h3 className="text-[#fbbc04] font-serif italic text-2xl md:text-3xl mt-12 mb-4 border-b border-white/10 pb-4">Straight Cuts</h3>
                {[
                  { name: 'Straight Cut 7mm', image: 'Straight Cut 7mm.png' },
                  { name: 'Straight Cut 9mm', image: 'Straight Cut 9mm.png' },
                  { name: 'Straight Cut 15mm', image: 'Straight Cut 15mm.png' },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-baseline group cursor-pointer" onClick={() => openProduct(item.name, item.image)}>
                    <span className="text-xl md:text-2xl font-bold uppercase tracking-wider text-[#ffeedd] group-hover:text-[#fbbc04] transition-colors">{item.name}</span>
                    <div className="flex-1 mx-4 border-b border-dashed border-white/20 relative top-[-6px] group-hover:border-[#fbbc04]/50 transition-colors"></div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-8">
                <h3 className="text-[#fbbc04] font-serif italic text-2xl md:text-3xl mb-4 border-b border-white/10 pb-4">Chicken & Bites</h3>
                {[
                  { name: 'Chicken Pops', image: 'potato pops.png' },
                  { name: 'Chicken Shots', image: 'chicken shots.png' },
                  { name: 'Seasoned Chicken Tenders', image: 'Seasoned Chicken Tenders.png' },
                  { name: 'Chicken Smash Patties', image: 'Chicken Smash Patties.png' },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-baseline group cursor-pointer" onClick={() => openProduct(item.name, item.image)}>
                    <span className="text-xl md:text-2xl font-bold uppercase tracking-wider text-[#ffeedd] group-hover:text-[#fbbc04] transition-colors">{item.name}</span>
                    <div className="flex-1 mx-4 border-b border-dashed border-white/20 relative top-[-6px] group-hover:border-[#fbbc04]/50 transition-colors"></div>
                  </div>
                ))}

                <h3 className="text-[#fbbc04] font-serif italic text-2xl md:text-3xl mt-12 mb-4 border-b border-white/10 pb-4">Classics</h3>
                {[
                  { name: 'Hash Brown', image: 'Hash Brown.png' },
                  { name: 'Potato Pops', image: 'potato pops.png' },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-baseline group cursor-pointer" onClick={() => openProduct(item.name, item.image)}>
                    <span className="text-xl md:text-2xl font-bold uppercase tracking-wider text-[#ffeedd] group-hover:text-[#fbbc04] transition-colors">{item.name}</span>
                    <div className="flex-1 mx-4 border-b border-dashed border-white/20 relative top-[-6px] group-hover:border-[#fbbc04]/50 transition-colors"></div>
                  </div>
                ))}
              </div>
           </div>

           <div className="mt-24 flex justify-center">
             <a href="https://wa.me/923343158739" target="_blank" rel="noopener noreferrer" className="px-12 py-5 bg-transparent border border-[#fbbc04] text-[#fbbc04] uppercase tracking-[0.2em] text-sm font-bold hover:bg-[#fbbc04] hover:text-[#030100] transition-colors duration-300 rounded-full flex items-center justify-center min-w-[300px]">
               Send WhatsApp Queries
             </a>
           </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="w-full min-h-screen py-32 px-6 md:px-16 flex flex-col justify-center max-w-7xl mx-auto border-t border-[#fbbc04]/10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative h-[70vh] w-full">
             <div className="absolute top-[10%] left-0 w-[70%] h-[70%] group z-10 hover:z-30 transition-all duration-700 hover:scale-105">
               <img src={curlyPlate} alt="Curly fries" className="w-full h-full object-cover mix-blend-lighten" style={{ maskImage: 'radial-gradient(circle, black 40%, transparent 70%)', WebkitMaskImage: 'radial-gradient(circle, black 40%, transparent 70%)' }} />
             </div>
             <div className="absolute bottom-[10%] right-0 w-[70%] h-[70%] group z-20 hover:z-30 transition-all duration-700 hover:scale-105">
               <img src={wafflePlate} alt="Waffle fries" className="w-full h-full object-cover mix-blend-lighten" style={{ maskImage: 'radial-gradient(circle, black 40%, transparent 70%)', WebkitMaskImage: 'radial-gradient(circle, black 40%, transparent 70%)' }} />
             </div>
          </div>
          <div className="order-1 md:order-2">
             <span className="eyebrow font-serif italic text-[#fbbc04] text-3xl md:text-5xl mb-4 block drop-shadow-lg">Sensory Perfection</span>
             <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-[#ffeedd] leading-none mb-8">
               Experience
             </h2>
             <p className="text-[#ffeedd]/70 font-sans text-sm tracking-widest leading-loose mb-6">
               Beyond the cut, it's about the craft. Every batch is seasoned with our signature blend of spices, creating a symphony of flavor that elevates the classic fry into a gourmet masterpiece.
             </p>
             <a href="https://wa.me/923343158739" target="_blank" rel="noopener noreferrer" className="mt-8 px-10 py-4 bg-transparent border border-[#fbbc04] text-[#fbbc04] uppercase tracking-[0.2em] text-xs font-bold hover:bg-[#fbbc04] hover:text-[#030100] transition-colors duration-300 rounded-full flex items-center justify-center max-w-[300px]">
               Send WhatsApp Queries
             </a>
          </div>
        </div>
      </section>

      {/* COVERAGE */}
      <section id="coverage" className="w-full py-32 px-6 md:px-16 bg-[#030100] border-t border-[#fbbc04]/10 text-center">
        <span className="eyebrow font-serif italic text-[#fbbc04] text-3xl md:text-5xl mb-4 block drop-shadow-lg">Delivery & Reach</span>
        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-[#ffeedd] leading-none mb-16">
          Coverage
        </h2>
        <div className="flex flex-col md:flex-row justify-center items-center gap-12 md:gap-24 max-w-4xl mx-auto">
             <div className="p-12 w-full md:w-1/2 border border-white/10 hover:border-[#fbbc04]/50 rounded-2xl transition-colors duration-500 bg-[#050200]">
               <h3 className="text-3xl font-black uppercase tracking-widest text-[#fbbc04] mb-4">Global</h3>
               <p className="text-[#ffeedd]/80 font-sans text-lg tracking-widest">Available Worldwide</p>
             </div>
             <div className="p-12 w-full md:w-1/2 border border-white/10 hover:border-[#fbbc04]/50 rounded-2xl transition-colors duration-500 bg-[#050200]">
               <h3 className="text-3xl font-black uppercase tracking-widest text-[#fbbc04] mb-4">Local</h3>
               <p className="text-[#ffeedd]/80 font-sans text-lg tracking-widest">24h Delivery in Pakistan</p>
             </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="w-full py-32 px-6 md:px-16 bg-[#030100] border-t border-white/5 text-center flex flex-col items-center">
        <span className="eyebrow font-serif italic text-[#fbbc04] text-3xl md:text-5xl mb-4 block drop-shadow-lg">Get in Touch</span>
        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-[#ffeedd] leading-none mb-12">
          Contact
        </h2>
        <p className="text-[#ffeedd]/60 font-sans text-sm tracking-widest leading-loose max-w-lg mx-auto mb-12">
          For orders, partnerships, or general inquiries, our lines are always open.
        </p>
        <div className="flex flex-col gap-6 items-center">
          <a href="mailto:thefriescompanypk@gmail.com" className="text-2xl md:text-4xl font-light text-[#ffeedd] hover:text-[#fbbc04] transition-colors border-b border-transparent hover:border-[#fbbc04] pb-2">
            thefriescompanypk@gmail.com
          </a>
          <a href="tel:+923343158739" className="text-xl md:text-3xl font-bold tracking-widest text-[#fbbc04] hover:text-[#ffeedd] transition-colors mt-4">
            +92-334-3158739
          </a>
        </div>
      </section>
    </div>
  );
};
