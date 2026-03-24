import React from 'react';

const Collections = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-surface">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16">
        <div className="max-w-xl">
          <p className="font-label text-secondary text-xs uppercase spacing-005 mb-4">Curated Selections</p>
          <h3 className="font-headline text-4xl md:text-6xl text-primary tight-tracking">A Legacy of Elegance</h3>
        </div>
        <a className="font-label text-secondary text-xs uppercase spacing-005 border-b border-secondary pb-1 mt-6 md:mt-0" href="#">View All Collections</a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-full">
        {/* Bridal */}
        <div className="md:col-span-7 group cursor-pointer relative overflow-hidden">
          <div className="aspect-[4/5] md:aspect-auto md:h-[700px] overflow-hidden">
            <img
              alt="Bridal Collection Lehenga"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCck59-q_TSv-LwGQ_UNFQ58osA6L_6pPGTEI3fViB7KhWDA-kjajeLbLWAIdFixGR3Sm-nkfAFqXRA4cQJperYLs3uV5iptb-Wo7w1oYNN1EvDi5VlnEQPZywBW6yuAJBG9t5OjBU-MR9_tsSxYGkvpQZBuaSd-d84x6tsU3qHeOzQ8S-71dsNQD60zXZuGUm-yWYHXxGFRS4mn0n9IEJB3SrTs5Iw7ZNy6B1nWn6i58VHkRjqMqWv748b9Xx9B2J41TlZTCR5pu0"
            />
          </div>
          <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-10">
            <div className="text-on-primary">
              <h4 className="font-headline text-3xl mb-2">Bridal</h4>
              <p className="font-body text-sm opacity-90 max-w-xs">Timeless silhouettes for the modern heirloom bride.</p>
            </div>
          </div>
          <div className="mt-6">
            <h4 className="font-headline text-2xl text-primary italic">Bridal</h4>
            <p className="font-label text-[10px] uppercase spacing-005 text-tertiary/60 mt-1">The Eternal Wedding Edit</p>
          </div>
        </div>
        <div className="md:col-span-5 flex flex-col gap-8">
          {/* Couture */}
          <div className="group cursor-pointer">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                alt="Couture Collection"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJ8eOnML-xK9sQNTsOJwldwcH_K9H6V1S-1PqxgQnq6bUs5D26ty_zwUa15xT0TmbVQVTLvIbNnTJRhNoAmkZUgyGV6ZPnKw9a0kZpzcUrAXrW7UnS-K3veGo7CJklRYhaN2Ic6oR0VMCvEgDOvxujzKQBqoDaD4xwaqCBP__uBdBd3F2fKjgh0I1fWeLKKPo2IX0CfyE2Z9OXeiw-J8XeHhh9fa2XbKIRAmu2IJhX4Cn5jP4qBnkNLDiP5GEz1Q4ZXzAhZ2YhLiw"
              />
            </div>
            <div className="mt-6">
              <h4 className="font-headline text-2xl text-primary italic">Couture</h4>
              <p className="font-label text-[10px] uppercase spacing-005 text-tertiary/60 mt-1">Bespoke Evening Artistry</p>
            </div>
          </div>
          {/* Heritage */}
          <div className="group cursor-pointer">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                alt="Heritage Collection"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDF7xx5w9K4EVH-709RL1yJjPEBwKbInEoDUtAWV0rjmrSRY8UUngSWqwMoGtGcj_m9vcrAvZgFczbypZcpxbrZFJtDKSHnk720yIoJezUF4fa5QWsSqJvXNsVkmACaHGAsi01v9Dq1jFr31IGR-red4m6MG7iRhoqVDke0z6bc2LAt-MsJ_d4JcH0Y227unkB0-L2m1K_-D8yel4AE0kuf4_qXgWKPRRSgfo_HjSGTkwA6I-EGbUh3Z7rrjn3vE77XUgTkj2_ZPOg"
              />
            </div>
            <div className="mt-6">
              <h4 className="font-headline text-2xl text-primary italic">Heritage</h4>
              <p className="font-label text-[10px] uppercase spacing-005 text-tertiary/60 mt-1">Preserving Ancient Weaves</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Collections;
