import React from 'react';

const Storytelling = () => {
  return (
    <section className="bg-surface-container py-32 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
        <div className="lg:w-1/2 relative">
          {/* Asymmetric Image Layout */}
          <div className="relative z-10 w-4/5 ml-auto">
            <img
              alt="Hand embroidery detail"
              className="w-full aspect-[3/4] object-cover shadow-2xl"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFDCYgMvydzvnInrv9zonF4uNKzfT7ajfsEmUi-ABr0QhLAaPUxp75j6jheVkp0zBb6BjA9P26FwInT2HNer-NlJW_mfyW9kk81-31DTsYyvHEz7dUaRC30epW5e-LeL3TzB-QL8G4E1CWqyle0Rn8gFmlvv3LuUn3SeisYTRUOj9dPJNALa_U_rYh6Ims2-bHXTXFuRZFVkZyj49RZ4gplreihZi1NjcV7ikgwTLbEmR2tOXXfKogHlT5nU7KZYI_59NywaBjLBQ"
            />
          </div>
          <div className="absolute top-1/4 left-0 z-20 w-3/5 -translate-x-12">
            <img
              alt="Artisan at work"
              className="w-full aspect-square object-cover shadow-xl"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcxDxVjxwyAlF0sGEDMUS6LIgqr4H4u_tOfbeW-4yuSkqq7BdQn1WTuIewdr3agmfyjnOJqAwAd8idBscfaxumK529Zz7Qojdpm0Q2gW2IQGqr6-Jff_6a2tui2zw2BF7KBnj8A7HkRwM_HmzkJkBMdMXi2DKgh01DEq5_fWWfcsikuaE0HvudPFIwzmUUNHYlDg4IdIaDHL0eVi7vs3sJOVT982yLGvAkCkPEjcobPztFPHadBiudCH-6N8ob_0ku7JdJi7VI9ZY"
            />
          </div>
        </div>
        <div className="lg:w-1/2 space-y-8">
          <p className="font-label text-secondary text-xs uppercase spacing-005">The Atelier Way</p>
          <h3 className="font-headline text-5xl md:text-7xl text-primary tight-tracking leading-tight">Our Craftsmanship</h3>
          <div className="space-y-6 font-body text-lg text-tertiary/80 leading-relaxed max-w-lg">
            <p>Each Heritage Atelier piece is a labor of devotion, requiring over 1,500 hours of hand-guided embroidery. Our masters employ ancient techniques—from Zardozi to Gota Patti—passed down through generations of artisans.</p>
            <p>We source the finest organic mulberry silks and authentic gold threads, ensuring that every stitch carries the weight of history and the promise of a future heirloom.</p>
          </div>
          <div className="pt-8 flex items-center gap-12 border-t border-outline-variant/30">
            <div>
              <span className="block font-headline text-3xl text-secondary">350+</span>
              <span className="font-label text-[10px] uppercase spacing-005 text-tertiary/60">Master Artisans</span>
            </div>
            <div>
              <span className="block font-headline text-3xl text-secondary">100%</span>
              <span className="font-label text-[10px] uppercase spacing-005 text-tertiary/60">Sustainably Sourced</span>
            </div>
          </div>
          <button className="font-label text-sm text-secondary uppercase spacing-005 border-b border-secondary pb-1 inline-block hover:text-primary hover:border-primary transition-all">Explore the Process</button>
        </div>
      </div>
    </section>
  );
};

export default Storytelling;
