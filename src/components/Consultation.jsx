import React from 'react';

const Consultation = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-surface text-center">
      <div className="max-w-4xl mx-auto bg-primary py-16 px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary-fixed to-transparent"></div>
        <div className="relative z-10">
          <h3 className="font-headline text-3xl md:text-5xl text-on-primary mb-6">Experience the Atelier, Virtually</h3>
          <p className="font-body text-on-primary-container max-w-xl mx-auto mb-10 text-lg">Work one-on-one with our senior stylists from anywhere in the world to curate your bespoke silhouette.</p>
          <button className="bg-surface px-12 py-5 text-primary font-label text-sm uppercase spacing-005 tracking-widest hover:bg-secondary hover:text-on-primary transition-all shadow-lg active:scale-95">
            Book a Virtual Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default Consultation;
