import React from 'react';
import { Award, Users, Clock, Heart } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: <Award className="h-8 w-8" />, number: '500+', label: 'Satisfied Clients' },
    { icon: <Users className="h-8 w-8" />, number: '10+', label: 'Expert Stylists' },
    { icon: <Clock className="h-8 w-8" />, number: '5+', label: 'Years Experience' },
    { icon: <Heart className="h-8 w-8" />, number: '20+', label: 'Beauty Services' }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Where Beauty Meets
              <span className="block text-rose-500">Excellence</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              At Belle Beauté, we believe that beauty is more than skin deep. Our passionate team of skilled professionals is dedicated to enhancing your natural radiance while providing an exceptional, personalized experience.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              With years of experience in the beauty industry, we stay current with the latest trends and techniques to ensure you receive the highest quality treatments in a luxurious, relaxing environment.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center p-4 bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl">
                  <div className="text-rose-500 mb-2 flex justify-center">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{stat.number}</div>
                  <div className="text-gray-600 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Beauty salon interior"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-rose-500 to-pink-600 rounded-3xl blur-xl opacity-30"></div>
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-gradient-to-br from-pink-400 to-rose-500 rounded-3xl blur-xl opacity-30"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;