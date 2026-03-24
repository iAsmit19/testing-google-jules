import React from 'react';

const SideNav = () => {
  return (
    <div className="fixed top-0 left-0 h-full w-80 bg-surface-container -translate-x-full transition-transform duration-500 z-[60] py-10 px-6 shadow-xl-ambient flex flex-col hidden lg:flex" id="sideNav">
      <div className="mb-12">
        <h2 className="text-xl font-headline text-primary mb-1">The Collections</h2>
        <p className="font-body text-xs text-tertiary/60">Explore curated artistry</p>
      </div>
      <nav className="flex flex-col gap-6">
        <a className="flex items-center gap-4 text-secondary font-headline italic font-bold text-lg group" href="#">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>styler</span>
          Bridal
        </a>
        <a className="flex items-center gap-4 text-tertiary hover:bg-surface-container-low p-2 transition-colors group" href="#">
          <span className="material-symbols-outlined">temp_preferences_custom</span>
          Couture
        </a>
        <a className="flex items-center gap-4 text-tertiary hover:bg-surface-container-low p-2 transition-colors group" href="#">
          <span className="material-symbols-outlined">history_edu</span>
          Heritage
        </a>
        <a className="flex items-center gap-4 text-tertiary hover:bg-surface-container-low p-2 transition-colors group" href="#">
          <span className="material-symbols-outlined">diamond</span>
          Accessories
        </a>
      </nav>
    </div>
  );
};

export default SideNav;
