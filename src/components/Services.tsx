import React from 'react';
import { Scissors, Palette, Sparkles, Heart, Crown, Flower } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Scissors className="h-8 w-8" />,
      title: 'Hair Styling & Cuts',
      description: 'From trendy cuts to elegant updos, our stylists create looks that complement your face shape and lifestyle.',
      price: 'Starting at $45',
      features: ['Consultation', 'Wash & Style', 'Hair Treatment']
    },
    {
      icon: <Palette className="h-8 w-8" />,
      title: 'Makeup & Artistry',
      description: 'Professional makeup for special occasions, bridal looks, or everyday elegance using premium products.',
      price: 'Starting at $60',
      features: ['Skin Prep', 'Custom Look', 'Long-lasting Formula']
    },
    {
      icon: <Sparkles className="h-8 w-8" />,
      title: 'Facial Treatments',
      description: 'Rejuvenating facials tailored to your skin type, promoting healthy, glowing complexion.',
      price: 'Starting at $80',
      features: ['Deep Cleansing', 'Skin Analysis', 'Hydration Therapy']
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: 'Spa & Wellness',
      description: 'Relax and unwind with our therapeutic spa treatments designed to refresh body and mind.',
      price: 'Starting at $95',
      features: ['Body Massage', 'Aromatherapy', 'Stress Relief']
    },
    {
      icon: <Crown className="h-8 w-8" />,
      title: 'Bridal Packages',
      description: 'Complete bridal beauty packages including trial sessions and wedding day services.',
      price: 'Starting at $200',
      features: ['Trial Session', 'Wedding Day', 'Touch-up Kit']
    },
    {
      icon: <Flower className="h-8 w-8" />,
      title: 'Nail Art & Care',
      description: 'Beautiful nail designs and comprehensive nail care services for healthy, gorgeous nails.',
      price: 'Starting at $35',
      features: ['Manicure', 'Pedicure', 'Nail Art Design']
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Beauty Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our comprehensive range of beauty treatments designed to enhance your natural beauty and boost your confidence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-rose-50 to-pink-50 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="text-rose-500 mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
              <div className="mb-4">
                <span className="text-2xl font-bold text-rose-500">{service.price}</span>
              </div>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-rose-500 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="w-full mt-6 bg-gradient-to-r from-rose-500 to-pink-600 text-white py-3 rounded-full font-semibold hover:from-rose-600 hover:to-pink-700 transition-all duration-300 transform hover:scale-105">
                Book Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;