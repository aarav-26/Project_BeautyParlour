import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
  Calendar, 
  Clock, 
  User, 
  MapPin, 
  Phone, 
  Mail,
  Star,
  Edit,
  Trash2,
  Eye,
  Filter,
  Search,
  Plus
} from 'lucide-react';

const AppointmentsPage = () => {
  const { user } = useAuth();
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Sample appointments data
  const appointments = [
    {
      id: 1,
      service: 'Hair Styling & Cut',
      artist: {
        name: 'Sarah Johnson',
        email: 'sarah@bellebeaute.com',
        phone: '(555) 123-4567',
        avatar: 'SJ'
      },
      date: '2024-01-25',
      time: '10:00 AM',
      duration: 90,
      status: 'confirmed',
      amount: 85,
      location: 'Salon Room 1',
      notes: 'Trim and style for special event',
      services: ['Hair Cut', 'Blow Dry', 'Styling']
    },
    {
      id: 2,
      service: 'Facial Treatment',
      artist: {
        name: 'Emma Wilson',
        email: 'emma@bellebeaute.com',
        phone: '(555) 234-5678',
        avatar: 'EW'
      },
      date: '2024-01-28',
      time: '2:00 PM',
      duration: 60,
      status: 'pending',
      amount: 120,
      location: 'Spa Room 2',
      notes: 'Deep cleansing facial',
      services: ['Deep Cleansing', 'Hydration Mask', 'Moisturizing']
    },
    {
      id: 3,
      service: 'Makeup Session',
      artist: {
        name: 'Lisa Chen',
        email: 'lisa@bellebeaute.com',
        phone: '(555) 345-6789',
        avatar: 'LC'
      },
      date: '2024-01-20',
      time: '11:00 AM',
      duration: 75,
      status: 'completed',
      amount: 95,
      location: 'Makeup Studio',
      notes: 'Evening makeup for dinner party',
      services: ['Foundation', 'Eye Makeup', 'Lip Color'],
      rating: 5,
      review: 'Amazing work! Lisa is incredibly talented.'
    },
    {
      id: 4,
      service: 'Bridal Package',
      artist: {
        name: 'Sarah Johnson',
        email: 'sarah@bellebeaute.com',
        phone: '(555) 123-4567',
        avatar: 'SJ'
      },
      date: '2024-02-14',
      time: '9:00 AM',
      duration: 180,
      status: 'confirmed',
      amount: 350,
      location: 'Bridal Suite',
      notes: 'Wedding day - hair and makeup',
      services: ['Bridal Hair', 'Bridal Makeup', 'Trial Session']
    },
    {
      id: 5,
      service: 'Nail Art & Manicure',
      artist: {
        name: 'Maria Rodriguez',
        email: 'maria@bellebeaute.com',
        phone: '(555) 456-7890',
        avatar: 'MR'
      },
      date: '2024-01-15',
      time: '3:30 PM',
      duration: 45,
      status: 'cancelled',
      amount: 45,
      location: 'Nail Station 1',
      notes: 'French manicure with nail art',
      services: ['Manicure', 'Nail Art', 'Polish']
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return '✓';
      case 'confirmed':
        return '●';
      case 'pending':
        return '○';
      case 'cancelled':
        return '✕';
      default:
        return '?';
    }
  };

  const filteredAppointments = appointments.filter(appointment => {
    const matchesFilter = filter === 'all' || appointment.status === filter;
    const matchesSearch = appointment.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         appointment.artist.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const upcomingAppointments = appointments.filter(apt => 
    new Date(apt.date) >= new Date() && apt.status !== 'cancelled'
  );

  const pastAppointments = appointments.filter(apt => 
    new Date(apt.date) < new Date() || apt.status === 'completed'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Appointments</h1>
        <p className="text-gray-600">Manage your beauty appointments and view your history</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Appointments</p>
              <p className="text-2xl font-bold text-gray-900">{appointments.length}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-xl">
              <Calendar className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Upcoming</p>
              <p className="text-2xl font-bold text-gray-900">{upcomingAppointments.length}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-xl">
              <Clock className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Completed</p>
              <p className="text-2xl font-bold text-gray-900">
                {appointments.filter(apt => apt.status === 'completed').length}
              </p>
            </div>
            <div className="bg-rose-100 p-3 rounded-xl">
              <Star className="h-6 w-6 text-rose-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Spent</p>
              <p className="text-2xl font-bold text-gray-900">
                ${appointments.reduce((sum, apt) => sum + apt.amount, 0)}
              </p>
            </div>
            <div className="bg-purple-100 p-3 rounded-xl">
              <User className="h-6 w-6 text-purple-600" />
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
                placeholder="Search appointments..."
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
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          <button className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-rose-600 hover:to-pink-700 transition-all duration-300 flex items-center space-x-2">
            <Plus className="h-5 w-5" />
            <span>Book New Appointment</span>
          </button>
        </div>
      </div>

      {/* Appointments List */}
      <div className="space-y-6">
        {filteredAppointments.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No appointments found</h3>
            <p className="text-gray-600 mb-6">
              {searchTerm || filter !== 'all' 
                ? 'Try adjusting your search or filter criteria'
                : 'You haven\'t booked any appointments yet'
              }
            </p>
            <button className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-rose-600 hover:to-pink-700 transition-all duration-300">
              Book Your First Appointment
            </button>
          </div>
        ) : (
          filteredAppointments.map((appointment) => (
            <div key={appointment.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                  {/* Main Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">{appointment.service}</h3>
                        <div className="flex items-center space-x-4 text-gray-600">
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span>{new Date(appointment.date).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{appointment.time} ({appointment.duration} min)</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-4 w-4" />
                            <span>{appointment.location}</span>
                          </div>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(appointment.status)}`}>
                        {getStatusIcon(appointment.status)} {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                      </span>
                    </div>

                    {/* Artist Info */}
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-pink-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {appointment.artist.avatar}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{appointment.artist.name}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <Mail className="h-3 w-3" />
                            <span>{appointment.artist.email}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Phone className="h-3 w-3" />
                            <span>{appointment.artist.phone}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Services */}
                    <div className="mb-4">
                      <p className="text-sm font-medium text-gray-700 mb-2">Services:</p>
                      <div className="flex flex-wrap gap-2">
                        {appointment.services.map((service, index) => (
                          <span key={index} className="bg-rose-50 text-rose-700 px-3 py-1 rounded-full text-sm">
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Notes */}
                    {appointment.notes && (
                      <div className="mb-4">
                        <p className="text-sm font-medium text-gray-700 mb-1">Notes:</p>
                        <p className="text-gray-600 text-sm">{appointment.notes}</p>
                      </div>
                    )}

                    {/* Rating & Review (for completed appointments) */}
                    {appointment.status === 'completed' && appointment.rating && (
                      <div className="mb-4 p-4 bg-green-50 rounded-lg">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="text-sm font-medium text-gray-700">Your Rating:</span>
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < appointment.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        {appointment.review && (
                          <p className="text-sm text-gray-600 italic">"{appointment.review}"</p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Price and Actions */}
                  <div className="lg:ml-6 lg:text-right">
                    <div className="mb-4">
                      <p className="text-2xl font-bold text-gray-900">${appointment.amount}</p>
                    </div>
                    
                    <div className="flex lg:flex-col space-x-2 lg:space-x-0 lg:space-y-2">
                      <button className="flex items-center space-x-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                        <Eye className="h-4 w-4" />
                        <span>View</span>
                      </button>
                      
                      {(appointment.status === 'pending' || appointment.status === 'confirmed') && (
                        <>
                          <button className="flex items-center space-x-1 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors">
                            <Edit className="h-4 w-4" />
                            <span>Reschedule</span>
                          </button>
                          <button className="flex items-center space-x-1 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors">
                            <Trash2 className="h-4 w-4" />
                            <span>Cancel</span>
                          </button>
                        </>
                      )}
                      
                      {appointment.status === 'completed' && !appointment.rating && (
                        <button className="flex items-center space-x-1 px-4 py-2 bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200 transition-colors">
                          <Star className="h-4 w-4" />
                          <span>Rate</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AppointmentsPage;