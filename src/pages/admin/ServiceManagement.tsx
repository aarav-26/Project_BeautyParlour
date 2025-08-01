import React, { useState } from 'react';
import { 
  Scissors, 
  Search, 
  Filter, 
  Plus, 
  Edit, 
  Trash2, 
  Eye,
  Clock,
  DollarSign,
  Star,
  Users
} from 'lucide-react';

const ServiceManagement = () => {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Sample services data
  const services = [
    {
      id: 1,
      name: 'Hair Styling & Cut',
      category: 'hair',
      price: 85,
      duration: 90,
      description: 'Professional hair cutting and styling service',
      popularity: 95,
      rating: 4.8,
      totalBookings: 156,
      isActive: true,
      artists: ['Sarah Johnson', 'Emma Wilson']
    },
    {
      id: 2,
      name: 'Facial Treatment',
      category: 'skincare',
      price: 120,
      duration: 60,
      description: 'Deep cleansing and rejuvenating facial treatment',
      popularity: 88,
      rating: 4.9,
      totalBookings: 203,
      isActive: true,
      artists: ['Lisa Rodriguez', 'Emma Wilson']
    },
    {
      id: 3,
      name: 'Makeup Session',
      category: 'makeup',
      price: 95,
      duration: 75,
      description: 'Professional makeup application for special occasions',
      popularity: 76,
      rating: 4.7,
      totalBookings: 89,
      isActive: true,
      artists: ['Sarah Johnson', 'Maria Rodriguez']
    },
    {
      id: 4,
      name: 'Bridal Package',
      category: 'bridal',
      price: 350,
      duration: 180,
      description: 'Complete bridal beauty package including hair and makeup',
      popularity: 92,
      rating: 4.9,
      totalBookings: 45,
      isActive: true,
      artists: ['Sarah Johnson', 'Emma Wilson']
    },
    {
      id: 5,
      name: 'Nail Art & Manicure',
      category: 'nails',
      price: 45,
      duration: 45,
      description: 'Creative nail art with professional manicure',
      popularity: 65,
      rating: 4.6,
      totalBookings: 78,
      isActive: false,
      artists: ['Maria Rodriguez']
    }
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'hair', label: 'Hair' },
    { value: 'makeup', label: 'Makeup' },
    { value: 'skincare', label: 'Skincare' },
    { value: 'nails', label: 'Nails' },
    { value: 'spa', label: 'Spa' },
    { value: 'bridal', label: 'Bridal' }
  ];

  const filteredServices = services.filter(service => {
    const matchesFilter = filter === 'all' || service.category === filter;
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getCategoryColor = (category: string) => {
    const colors = {
      hair: 'bg-blue-100 text-blue-800',
      makeup: 'bg-pink-100 text-pink-800',
      skincare: 'bg-green-100 text-green-800',
      nails: 'bg-purple-100 text-purple-800',
      spa: 'bg-indigo-100 text-indigo-800',
      bridal: 'bg-rose-100 text-rose-800'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Service Management</h1>
        <p className="text-gray-600">Manage your beauty services and pricing</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Services</p>
              <p className="text-2xl font-bold text-gray-900">{services.length}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-xl">
              <Scissors className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Active Services</p>
              <p className="text-2xl font-bold text-gray-900">
                {services.filter(s => s.isActive).length}
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-xl">
              <Eye className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Avg. Rating</p>
              <p className="text-2xl font-bold text-gray-900">
                {(services.reduce((sum, s) => sum + s.rating, 0) / services.length).toFixed(1)}
              </p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-xl">
              <Star className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Bookings</p>
              <p className="text-2xl font-bold text-gray-900">
                {services.reduce((sum, s) => sum + s.totalBookings, 0)}
              </p>
            </div>
            <div className="bg-rose-100 p-3 rounded-xl">
              <Users className="h-6 w-6 text-rose-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search services..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-rose-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-rose-600 hover:to-pink-700 transition-all duration-300 flex items-center space-x-2">
            <Plus className="h-5 w-5" />
            <span>Add New Service</span>
          </button>
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map((service) => (
          <div key={service.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{service.name}</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(service.category)}`}>
                    {service.category.charAt(0).toUpperCase() + service.category.slice(1)}
                  </span>
                </div>
                <div className={`w-3 h-3 rounded-full ${service.isActive ? 'bg-green-500' : 'bg-red-500'}`}></div>
              </div>

              {/* Description */}
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{service.description}</p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center space-x-2">
                  <DollarSign className="h-4 w-4 text-green-600" />
                  <span className="text-lg font-bold text-gray-900">${service.price}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-blue-600" />
                  <span className="text-gray-700">{service.duration} min</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="h-4 w-4 text-yellow-500" />
                  <span className="text-gray-700">{service.rating}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-purple-600" />
                  <span className="text-gray-700">{service.totalBookings}</span>
                </div>
              </div>

              {/* Popularity Bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-gray-600">Popularity</span>
                  <span className="text-gray-900 font-medium">{service.popularity}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-rose-500 to-pink-600 h-2 rounded-full"
                    style={{ width: `${service.popularity}%` }}
                  ></div>
                </div>
              </div>

              {/* Artists */}
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Available Artists:</p>
                <div className="flex flex-wrap gap-1">
                  {service.artists.map((artist, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                      {artist}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex space-x-2">
                <button className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center space-x-1">
                  <Eye className="h-4 w-4" />
                  <span>View</span>
                </button>
                <button className="flex-1 bg-blue-100 text-blue-700 py-2 rounded-lg hover:bg-blue-200 transition-colors flex items-center justify-center space-x-1">
                  <Edit className="h-4 w-4" />
                  <span>Edit</span>
                </button>
                <button className="bg-red-100 text-red-700 p-2 rounded-lg hover:bg-red-200 transition-colors">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredServices.length === 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
          <Scissors className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No services found</h3>
          <p className="text-gray-600 mb-6">
            {searchTerm || filter !== 'all' 
              ? 'Try adjusting your search or filter criteria'
              : 'Start by adding your first service'
            }
          </p>
          <button className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-rose-600 hover:to-pink-700 transition-all duration-300">
            Add New Service
          </button>
        </div>
      )}
    </div>
  );
};

export default ServiceManagement;