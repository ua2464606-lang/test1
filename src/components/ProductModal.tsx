import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import fallbackFries from '../assets/images/premium_bucket_1784624116141.jpg';

interface Product {
  name: string;
  image?: string;
  description?: string;
}

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  // Prevent scrolling when modal is open
  useEffect(() => {
    if (product) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [product]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center" role="dialog" aria-modal="true" aria-label={`${product.name} details`}>
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#030100]/90 backdrop-blur-md cursor-pointer transition-opacity duration-500"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative z-10 w-full max-w-5xl bg-[#050200] border border-[#fbbc04]/20 rounded-3xl shadow-[0_0_80px_rgba(255,170,0,0.15)] flex flex-col md:flex-row overflow-hidden transform transition-all duration-700 m-4 md:m-8 max-h-[90vh]">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-20 text-[#ffeedd]/50 hover:text-[#fbbc04] transition-colors p-2 rounded-full hover:bg-white/5"
        >
          <X size={24} />
        </button>

        {/* Image Section */}
        <div className="w-full md:w-1/2 relative bg-gradient-to-br from-[#0a0500] to-[#030100] h-64 md:h-auto flex items-center justify-center p-8">
          <div className="absolute inset-0 bg-[#fbbc04]/5 pointer-events-none" />
          {product.image ? (
            <img 
              src={`/assets/${encodeURIComponent(product.image)}`} 
              alt={product.name} 
              className="w-full h-full object-contain mix-blend-lighten drop-shadow-[0_0_50px_rgba(255,170,0,0.15)] max-h-[50vh]" 
              style={{ filter: 'contrast(1.2) brightness(1.1)', maskImage: 'radial-gradient(circle, black 50%, transparent 80%)', WebkitMaskImage: 'radial-gradient(circle, black 50%, transparent 80%)' }} 
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
               <img src={fallbackFries} alt="Fries" className="w-full h-full object-contain mix-blend-lighten opacity-30 blur-sm" style={{ filter: 'contrast(1.2) brightness(1.1)' }} />
            </div>
          )}
        </div>

        {/* Details Section */}
        <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center text-left overflow-y-auto">
          <span className="text-[#fbbc04] font-sans text-xs tracking-[0.3em] uppercase mb-4 opacity-80">Premium Quality</span>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-[#ffeedd] mb-6 leading-none">
            {product.name}
          </h2>
          <p className="text-[#ffeedd]/70 font-sans text-sm md:text-base tracking-widest leading-loose mb-12">
            {product.description || "Expertly crafted and seasoned to perfection. Experience the ultimate crunch and flavor in every bite. A true culinary masterpiece."}
          </p>
          
          <div className="mt-auto">
            <a 
              href={`https://wa.me/923343158739?text=${encodeURIComponent(`Hi, I'm interested in the ${product.name}.`)}`}
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-full py-5 bg-transparent border border-[#fbbc04] text-[#fbbc04] uppercase tracking-[0.2em] text-sm font-bold hover:bg-[#fbbc04] hover:text-[#030100] transition-colors duration-300 rounded-full flex items-center justify-center"
            >
              Send WhatsApp Queries
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
