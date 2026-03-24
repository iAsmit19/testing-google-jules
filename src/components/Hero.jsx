import React from 'react';

const Hero = () => {
  return (
    <section className="relative h-[100vh] min-h-[600px] md:h-[972px] w-full flex items-center justify-center overflow-hidden bg-primary">
      <div className="absolute inset-0 opacity-60">
        <img
          alt="Luxury bridal lehenga editorial photography"
          className="w-full h-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlYBA9D8loR1E2XHm31Bp2m8508wSezT4UWXESdhP3U4EwKmFWTwsRuht0EN1QA-rGlm_bfbmjFVvUr1O9o3aDHtR-6ZTeX35_IPlxRdDD01ZXCol5e_MwusGhSyo0j0ialYtOMaEwAwC3u9rTKRVRUfEXJ4oVIwRp0RTH3Mm4ieUKyHHCyYKy43yb7RlRFa7NTycGbYNAF-9T3xFnLGa8TsrKRjRjZH2JX2XQuzaIYTiFX_sMdnIQeL4VwJ56I-sKr3cjaSkc5H8"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/20 to-primary/60"></div>
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <p className="font-label text-on-primary text-[10px] md:text-xs uppercase spacing-005 mb-6 tracking-widest">Est. 1924 • Handcrafted in India</p>
        <h2 className="font-headline text-4xl md:text-8xl text-on-primary tight-tracking mb-8">The Art of the Lehenga</h2>
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <button className="bg-primary px-10 py-4 text-on-primary font-label text-xs uppercase spacing-005 tracking-widest hover:bg-primary-container transition-all active:scale-95">
            Explore Collections
          </button>
          <button className="border px-10 py-4 font-label text-xs uppercase spacing-005 tracking-widest transition-all active:scale-95 border-white text-white hover:bg-white/10">
            Book Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
