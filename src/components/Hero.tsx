import React from 'react';
import { Star, Award, Heart } from 'lucide-react';

const Hero = () => {
  const scrollToBooking = () => {
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-32 h-32 bg-rose-300 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-pink-300 rounded-full blur-xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Unveil Your
            <span className="block bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 bg-clip-text text-transparent">
              Natural Beauty
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Experience luxury beauty treatments that enhance your natural radiance. 
            Our expert team provides personalized care in a serene, elegant environment.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button
            onClick={scrollToBooking}
            className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-rose-600 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Book Your Appointment
          </button>
          <button
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            className="border-2 border-rose-500 text-rose-500 px-8 py-4 rounded-full font-semibold text-lg hover:bg-rose-500 hover:text-white transition-all duration-300"
          >
            Explore Services
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="flex flex-col items-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <Star className="h-8 w-8 text-rose-500 mb-2" />
            <span className="text-3xl font-bold text-gray-900">500+</span>
            <span className="text-gray-600 font-medium">Happy Clients</span>
          </div>
          <div className="flex flex-col items-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <Award className="h-8 w-8 text-rose-500 mb-2" />
            <span className="text-3xl font-bold text-gray-900">5+</span>
            <span className="text-gray-600 font-medium">Years Experience</span>
          </div>
          <div className="flex flex-col items-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <Heart className="h-8 w-8 text-rose-500 mb-2" />
            <span className="text-3xl font-bold text-gray-900">20+</span>
            <span className="text-gray-600 font-medium">Beauty Services</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;