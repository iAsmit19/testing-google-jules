import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Collections from './components/Collections';
import Storytelling from './components/Storytelling';
import Consultation from './components/Consultation';
import Footer from './components/Footer';
import SideNav from './components/SideNav';

function App() {
  return (
    <div className="min-h-screen bg-surface selection:bg-secondary-container selection:text-on-secondary-container">
      <Navbar />
      <SideNav />
      <main>
        <Hero />
        <Collections />
        <Storytelling />
        <Consultation />
      </main>
      <Footer />
    </div>
  );
}

export default App;
