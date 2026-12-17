import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import GallerySection from '../components/GallerySection';
import WhyChooseUs from '../components/WhyChooseUs';
import LocationSection from '../components/LocationSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import WhatsAppFloat from '../components/WhatsAppFloat';

export const HomePage = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-[#252525]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <GallerySection />
        <WhyChooseUs />
        <LocationSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default HomePage;
