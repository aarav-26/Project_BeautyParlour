import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  Star, 
  Award, 
  Calendar,
  DollarSign,
  Edit2,
  Save,
  X,
  Camera,
  Clock,
  Users
} from 'lucide-react';

const ArtistProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: 'Sarah Johnson',
    email: 'sarah@bellebeaute.com',
    phone: '(555) 123-4567',
    bio: 'Passionate makeup artist and hair stylist with over 5 years of experience in the beauty industry. Specialized in bridal makeup and modern hair styling techniques.',
    specializations: ['Hair Styling', 'Makeup Artistry', 'Bridal Services'],
    experience: 5,
    certifications: ['Certified Makeup Artist', 'Hair Styling Certificate', 'Bridal Beauty Specialist'],
    availability: [
      { day: 'Monday', startTime: '09:00', endTime: '18:00', isAvailable: true },
      { day: 'Tuesday', startTime: '09:00', endTime: '18:00', isAvailable: true },
      { day: 'Wednesday', startTime: '09:00', endTime: '18:00', isAvailable: true },
      { day: 'Thursday', startTime: '09:00', endTime: '18:00', isAvailable: true },
      { day: 'Friday', startTime: '09:00', endTime: '18:00', isAvailable: true },
      { day: 'Saturday', startTime: '10:00', endTime: '16:00', isAvailable: true },
      { day: 'Sunday', startTime: '10:00', endTime: '16:00', isAvailable: false }
    ]
  });

  const stats = {
    totalClients: 156,
    totalAppointments: 234,
    averageRating: 4.9,
    totalEarnings: 15420,
    completionRate: 98,
    responseTime: '< 2 hours'
  };

  const recentReviews = [
    {
      id: 1,
      client: 'Emma Thompson',
      rating: 5,
      comment: 'Sarah is absolutely amazing! She made me feel so beautiful on my wedding day. Her attention to detail is incredible.',
      service: 'Bridal Package',
      date: '2024-01-20'
    },
    {
      id: 2,
      client: 'David Miller',
      rating: 5,
      comment: 'Professional, talented, and friendly. The best makeup artist I\'ve worked with!',
      service: 'Makeup Session',
      date: '2024-01-18'
    },
    {
      id: 3,
      client: 'Rachel Green',
      rating: 4,
      comment: 'Great haircut and styling. Sarah really knows what works for different face shapes.',
      service: 'Hair Styling',
      date: '2024-01-15'
    },
    {
      id: 4,
      client: 'Michael Brown',
      rating: 5,
      comment: 'Excellent service and very professional. Will definitely book again!',
      service: 'Hair Treatment',
      date: '2024-01-12'
    }
  ];

  const portfolio = [
    {
      id: 1,
      title: 'Bridal Makeup',
      image: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'Bridal'
    },
    {
      id: 2,
      title: 'Evening Look',
      image: 'https://images.pexels.com/photos/3992656/pexels-photo-3992656.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'Makeup'
    },
    {
      id: 3,
      title: 'Hair Styling',
      image: 'https://images.pexels.com/photos/3997376/pexels-photo-3997376.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'Hair'
    },
    {
      id: 4,
      title: 'Natural Look',
      image: 'https://images.pexels.com/photos/3992654/pexels-photo-3992654.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'Makeup'
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAvailabilityChange = (index: number, field: string, value: string | boolean) => {
    setProfileData(prev => ({
      ...prev,
      availability: prev.availability.map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const handleSave = () => {
    // Here you would typically save to backend
    setIsEditing(false);
  };

  const handleCancel = () => {
    // Reset to original data
    setIsEditing(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
        <div className="bg-gradient-to-r from-rose-500 to-pink-600 px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="relative">
                <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center">
                  <User className="h-12 w-12 text-white" />
                </div>
                <button className="absolute bottom-0 right-0 bg-white text-rose-600 p-2 rounded-full shadow-lg hover:bg-gray-50 transition-colors">
                  <Camera className="h-4 w-4" />
                </button>
              </div>
              <div className="text-white">
                <h1 className="text-3xl font-bold">{profileData.name}</h1>
                <p className="text-rose-100 text-lg">Professional Beauty Artist</p>
                <div className="flex items-center space-x-4 mt-2">
                  <div className="flex items-center space-x-1">
                    <Star className="h-5 w-5 text-yellow-300" />
                    <span className="font-semibold">{stats.averageRating}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="h-5 w-5" />
                    <span>{stats.totalClients} clients</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Award className="h-5 w-5" />
                    <span>{profileData.experience} years exp.</span>
                  </div>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-lg transition-colors duration-200 flex items-center space-x-2"
            >
              <Edit2 className="h-5 w-5" />
              <span>{isEditing ? 'Cancel' : 'Edit Profile'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
          <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">{stats.totalClients}</p>
          <p className="text-gray-600 text-sm">Total Clients</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
          <Calendar className="h-8 w-8 text-green-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">{stats.totalAppointments}</p>
          <p className="text-gray-600 text-sm">Appointments</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
          <Star className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">{stats.averageRating}</p>
          <p className="text-gray-600 text-sm">Avg. Rating</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
          <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">${stats.totalEarnings.toLocaleString()}</p>
          <p className="text-gray-600 text-sm">Total Earnings</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
          <Award className="h-8 w-8 text-purple-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">{stats.completionRate}%</p>
          <p className="text-gray-600 text-sm">Completion Rate</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
          <Clock className="h-8 w-8 text-rose-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">{stats.responseTime}</p>
          <p className="text-gray-600 text-sm">Response Time</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Information */}
        <div className="lg:col-span-2 space-y-8">
          {/* Basic Information */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Profile Information</h2>
            
            {isEditing ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={profileData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={profileData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={profileData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Experience (years)</label>
                    <input
                      type="number"
                      name="experience"
                      value={profileData.experience}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                  <textarea
                    name="bio"
                    value={profileData.bio}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  />
                </div>
                <div className="flex space-x-4">
                  <button
                    onClick={handleSave}
                    className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-rose-600 hover:to-pink-700 transition-all duration-300 flex items-center space-x-2"
                  >
                    <Save className="h-4 w-4" />
                    <span>Save Changes</span>
                  </button>
                  <button
                    onClick={handleCancel}
                    className="border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300 flex items-center space-x-2"
                  >
                    <X className="h-4 w-4" />
                    <span>Cancel</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-rose-500" />
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-semibold text-gray-900">{profileData.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-rose-500" />
                    <div>
                      <p className="text-sm text-gray-600">Phone</p>
                      <p className="font-semibold text-gray-900">{profileData.phone}</p>
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-2">Bio</p>
                  <p className="text-gray-900">{profileData.bio}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-2">Specializations</p>
                  <div className="flex flex-wrap gap-2">
                    {profileData.specializations.map((spec, index) => (
                      <span key={index} className="bg-rose-100 text-rose-800 px-3 py-1 rounded-full text-sm">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-2">Certifications</p>
                  <div className="space-y-2">
                    {profileData.certifications.map((cert, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Award className="h-4 w-4 text-yellow-500" />
                        <span className="text-gray-900">{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Portfolio */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Portfolio</h2>
              <button className="text-rose-600 hover:text-rose-700 font-medium">
                Manage Portfolio
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {portfolio.map((item) => (
                <div key={item.id} className="group relative overflow-hidden rounded-xl">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-32 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-2 left-2 text-white">
                      <p className="text-sm font-semibold">{item.title}</p>
                      <p className="text-xs">{item.category}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Availability */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Availability</h2>
            <div className="space-y-3">
              {profileData.availability.map((day, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${day.isAvailable ? 'bg-green-500' : 'bg-red-500'}`}></div>
                    <span className="font-medium text-gray-900">{day.day}</span>
                  </div>
                  <span className="text-sm text-gray-600">
                    {day.isAvailable ? `${day.startTime} - ${day.endTime}` : 'Closed'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Reviews */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Recent Reviews</h2>
              <button className="text-rose-600 hover:text-rose-700 font-medium text-sm">
                View All
              </button>
            </div>
            <div className="space-y-4">
              {recentReviews.slice(0, 3).map((review) => (
                <div key={review.id} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{review.client}</h3>
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mb-2 italic">"{review.comment}"</p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{review.service}</span>
                    <span>{new Date(review.date).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtistProfile;