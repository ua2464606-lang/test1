export const Logo = ({ className = "" }: { className?: string }) => {
  return (
    <a href="#top" aria-label="The Fries Company home" className={`group relative block rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-[#fbbc04] focus-visible:ring-offset-4 focus-visible:ring-offset-[#050200] ${className}`}>
      <img src="/brand/logo.png" alt="The Fries Company" className="h-11 w-auto object-contain md:h-14 drop-shadow-[0_10px_24px_rgba(0,0,0,.55)] transition-transform duration-500 group-hover:scale-[1.03]" />
    </a>
  );
};
