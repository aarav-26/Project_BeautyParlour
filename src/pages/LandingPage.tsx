import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Gallery from '../components/Gallery';
import About from '../components/About';
import Booking from '../components/Booking';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50">
      <Header />
      <Hero />
      <Services />
      <Gallery />
      <About />
      <Booking />
      <Contact />
      <Footer />
    </div>
  );
};

export default LandingPage;