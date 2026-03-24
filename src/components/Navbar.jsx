import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full flex justify-between items-center px-6 md:px-12 py-6 max-w-none bg-surface/80 backdrop-blur-md z-50">
      <div className="flex items-center gap-12">
        <h1 className="text-2xl md:text-3xl font-headline font-bold tracking-tighter text-primary">Heritage Atelier</h1>
        <div className="hidden lg:flex gap-8 items-center">
          <a className="font-label text-sm uppercase spacing-005 text-primary border-b border-secondary pb-1 transition-colors duration-300" href="#">Collections</a>
          <a className="font-label text-sm uppercase spacing-005 text-tertiary/70 hover:text-secondary transition-colors duration-300" href="#">Our Story</a>
          <a className="font-label text-sm uppercase spacing-005 text-tertiary/70 hover:text-secondary transition-colors duration-300" href="#">Artistry</a>
          <a className="font-label text-sm uppercase spacing-005 text-tertiary/70 hover:text-secondary transition-colors duration-300" href="#">Bespoke</a>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center bg-surface-container-low px-4 py-2 rounded-lg">
          <span className="material-symbols-outlined text-secondary mr-2">search</span>
          <input className="bg-transparent border-none focus:ring-0 text-xs font-label uppercase spacing-005 w-32" placeholder="SEARCH" type="text" />
        </div>
        <button className="text-secondary hover:scale-105 transition-transform"><span className="material-symbols-outlined">shopping_bag</span></button>
        <button className="text-secondary hover:scale-105 transition-transform"><span className="material-symbols-outlined">person</span></button>
      </div>
    </nav>
  );
};

export default Navbar;
