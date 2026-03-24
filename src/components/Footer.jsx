import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full py-20 px-6 md:px-16 grid grid-cols-1 md:grid-cols-4 gap-12 bg-surface-container-low">
      <div className="col-span-1 md:col-span-1">
        <h2 className="text-2xl font-headline font-bold text-primary mb-6">Heritage Atelier</h2>
        <p className="font-body text-sm text-tertiary/60 leading-relaxed max-w-xs">
          Crafting the heritage of tomorrow. Our atelier is dedicated to the preservation of Indian textile arts through luxury couture.
        </p>
        <div className="flex gap-4 mt-8">
          <span className="material-symbols-outlined text-secondary cursor-pointer">public</span>
          <span className="material-symbols-outlined text-secondary cursor-pointer">camera</span>
          <span className="material-symbols-outlined text-secondary cursor-pointer">mail</span>
        </div>
      </div>
      <div>
        <h5 className="font-label text-xs uppercase spacing-005 text-primary mb-6">Explore</h5>
        <ul className="flex flex-col gap-4">
          <li><a className="font-label text-xs uppercase spacing-005 text-tertiary/60 hover:text-secondary transition" href="#">Craftsmanship</a></li>
          <li><a className="font-label text-xs uppercase spacing-005 text-tertiary/60 hover:text-secondary transition" href="#">Personal Styling</a></li>
          <li><a className="font-label text-xs uppercase spacing-005 text-tertiary/60 hover:text-secondary transition" href="#">Care Guide</a></li>
          <li><a className="font-label text-xs uppercase spacing-005 text-tertiary/60 hover:text-secondary transition" href="#">Bespoke Journey</a></li>
        </ul>
      </div>
      <div>
        <h5 className="font-label text-xs uppercase spacing-005 text-primary mb-6">Assistance</h5>
        <ul className="flex flex-col gap-4">
          <li><a className="font-label text-xs uppercase spacing-005 text-tertiary/60 hover:text-secondary transition" href="#">Shipping & Customs</a></li>
          <li><a className="font-label text-xs uppercase spacing-005 text-tertiary/60 hover:text-secondary transition" href="#">Privacy Policy</a></li>
          <li><a className="font-label text-xs uppercase spacing-005 text-tertiary/60 hover:text-secondary transition" href="#">Terms of Service</a></li>
          <li><a className="font-label text-xs uppercase spacing-005 text-tertiary/60 hover:text-secondary transition" href="#">Contact Us</a></li>
        </ul>
      </div>
      <div>
        <h5 className="font-label text-xs uppercase spacing-005 text-primary mb-6">The Newsletter</h5>
        <p className="font-body text-xs text-tertiary/60 mb-6">Subscribe for exclusive invitations to trunk shows and private viewings.</p>
        <div className="border-b border-outline-variant flex items-center py-2">
          <input className="bg-transparent border-none focus:ring-0 text-xs font-label w-full" placeholder="YOUR EMAIL" type="email" />
          <button className="text-secondary"><span className="material-symbols-outlined">arrow_forward</span></button>
        </div>
      </div>
      <div className="col-span-full pt-12 mt-12 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-label text-[10px] uppercase spacing-005 text-tertiary/40">© 2024 Heritage Atelier. All Rights Reserved.</p>
        <div className="flex gap-8">
          <span className="font-label text-[10px] uppercase spacing-005 text-tertiary/40">Bombay</span>
          <span className="font-label text-[10px] uppercase spacing-005 text-tertiary/40">London</span>
          <span className="font-label text-[10px] uppercase spacing-005 text-tertiary/40">Dubai</span>
          <span className="font-label text-[10px] uppercase spacing-005 text-tertiary/40">New York</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
