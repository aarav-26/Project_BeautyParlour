import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Mail,
  MapPin,
  Plus,
  Edit,
  X,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

const ArtistSchedule = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [view, setView] = useState('day'); // day, week, month

  // Sample schedule data
  const appointments = [
    {
      id: 1,
      client: {
        name: 'Sarah Johnson',
        email: 'sarah@example.com',
        phone: '(555) 123-4567'
      },
      service: 'Hair Styling & Cut',
      date: '2024-01-25',
      startTime: '09:00',
      endTime: '10:30',
      duration: 90,
      status: 'confirmed',
      amount: 85,
      notes: 'Client wants a modern bob cut',
      location: 'Salon Room 1'
    },
    {
      id: 2,
      client: {
        name: 'Mike Chen',
        email: 'mike@example.com',
        phone: '(555) 234-5678'
      },
      service: 'Makeup Session',
      date: '2024-01-25',
      startTime: '11:00',
      endTime: '12:15',
      duration: 75,
      status: 'in-progress',
      amount: 95,
      notes: 'Evening makeup for dinner party',
      location: 'Makeup Studio'
    },
    {
      id: 3,
      client: {
        name: 'Anna Davis',
        email: 'anna@example.com',
        phone: '(555) 345-6789'
      },
      service: 'Bridal Package',
      date: '2024-01-25',
      startTime: '14:00',
      endTime: '17:00',
      duration: 180,
      status: 'upcoming',
      amount: 350,
      notes: 'Wedding day - hair and makeup trial',
      location: 'Bridal Suite'
    },
    {
      id: 4,
      client: {
        name: 'Lisa Wilson',
        email: 'lisa@example.com',
        phone: '(555) 456-7890'
      },
      service: 'Hair Treatment',
      date: '2024-01-25',
      startTime: '16:30',
      endTime: '17:30',
      duration: 60,
      status: 'upcoming',
      amount: 120,
      notes: 'Deep conditioning treatment',
      location: 'Salon Room 2'
    }
  ];

  const availability = [
    { day: 'Monday', startTime: '09:00', endTime: '18:00', isAvailable: true },
    { day: 'Tuesday', startTime: '09:00', endTime: '18:00', isAvailable: true },
    { day: 'Wednesday', startTime: '09:00', endTime: '18:00', isAvailable: true },
    { day: 'Thursday', startTime: '09:00', endTime: '18:00', isAvailable: true },
    { day: 'Friday', startTime: '09:00', endTime: '18:00', isAvailable: true },
    { day: 'Saturday', startTime: '10:00', endTime: '16:00', isAvailable: true },
    { day: 'Sunday', startTime: '10:00', endTime: '16:00', isAvailable: false }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'in-progress':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'upcoming':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'completed':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="h-4 w-4" />;
      case 'in-progress':
        return <Clock className="h-4 w-4" />;
      case 'upcoming':
        return <AlertCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const filteredAppointments = appointments.filter(apt => apt.date === selectedDate);

  const timeSlots = [];
  for (let hour = 9; hour <= 18; hour++) {
    timeSlots.push(`${hour.toString().padStart(2, '0')}:00`);
    if (hour < 18) {
      timeSlots.push(`${hour.toString().padStart(2, '0')}:30`);
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Schedule</h1>
            <p className="text-gray-600">Manage your appointments and availability</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setView('day')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  view === 'day' ? 'bg-white text-gray-900 shadow' : 'text-gray-600'
                }`}
              >
                Day
              </button>
              <button
                onClick={() => setView('week')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  view === 'week' ? 'bg-white text-gray-900 shadow' : 'text-gray-600'
                }`}
              >
                Week
              </button>
              <button
                onClick={() => setView('month')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  view === 'month' ? 'bg-white text-gray-900 shadow' : 'text-gray-600'
                }`}
              >
                Month
              </button>
            </div>
            <button className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-rose-600 hover:to-pink-700 transition-all duration-300 flex items-center space-x-2">
              <Plus className="h-5 w-5" />
              <span>Block Time</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Calendar Sidebar */}
        <div className="space-y-6">
          {/* Date Picker */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Select Date</h2>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent"
            />
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Today's Summary</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Total Appointments</span>
                <span className="font-semibold text-gray-900">{filteredAppointments.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Total Duration</span>
                <span className="font-semibold text-gray-900">
                  {filteredAppointments.reduce((sum, apt) => sum + apt.duration, 0)} min
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Expected Earnings</span>
                <span className="font-semibold text-green-600">
                  ${filteredAppointments.reduce((sum, apt) => sum + apt.amount, 0)}
                </span>
              </div>
            </div>
          </div>

          {/* Availability Settings */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Weekly Availability</h2>
            <div className="space-y-2">
              {availability.map((day, index) => (
                <div key={index} className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${day.isAvailable ? 'bg-green-500' : 'bg-red-500'}`}></div>
                    <span className="text-sm font-medium text-gray-900">{day.day}</span>
                  </div>
                  <span className="text-xs text-gray-600">
                    {day.isAvailable ? `${day.startTime} - ${day.endTime}` : 'Closed'}
                  </span>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 text-rose-600 hover:text-rose-700 text-sm font-medium">
              Edit Availability
            </button>
          </div>
        </div>

        {/* Schedule View */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-2xl shadow-lg">
            {/* Schedule Header */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">
                  {new Date(selectedDate).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </h2>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">
                    {filteredAppointments.length} appointments
                  </span>
                </div>
              </div>
            </div>

            {/* Time Grid */}
            <div className="p-6">
              {filteredAppointments.length === 0 ? (
                <div className="text-center py-12">
                  <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No appointments today</h3>
                  <p className="text-gray-600">You have a free day! Enjoy your time off.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredAppointments
                    .sort((a, b) => a.startTime.localeCompare(b.startTime))
                    .map((appointment) => (
                    <div key={appointment.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-pink-600 rounded-xl flex items-center justify-center text-white font-semibold">
                              {appointment.client.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div>
                              <h3 className="text-lg font-bold text-gray-900">{appointment.client.name}</h3>
                              <p className="text-gray-600">{appointment.service}</p>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div className="flex items-center space-x-2 text-gray-600">
                              <Clock className="h-4 w-4" />
                              <span>{appointment.startTime} - {appointment.endTime}</span>
                              <span className="text-gray-400">({appointment.duration} min)</span>
                            </div>
                            <div className="flex items-center space-x-2 text-gray-600">
                              <MapPin className="h-4 w-4" />
                              <span>{appointment.location}</span>
                            </div>
                            <div className="flex items-center space-x-2 text-gray-600">
                              <Phone className="h-4 w-4" />
                              <span>{appointment.client.phone}</span>
                            </div>
                            <div className="flex items-center space-x-2 text-gray-600">
                              <Mail className="h-4 w-4" />
                              <span>{appointment.client.email}</span>
                            </div>
                          </div>

                          {appointment.notes && (
                            <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                              <p className="text-sm text-gray-700">
                                <strong>Notes:</strong> {appointment.notes}
                              </p>
                            </div>
                          )}
                        </div>

                        <div className="ml-6 text-right">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium border flex items-center space-x-1 mb-3 ${getStatusColor(appointment.status)}`}>
                            {getStatusIcon(appointment.status)}
                            <span>{appointment.status.replace('-', ' ')}</span>
                          </span>
                          <p className="text-xl font-bold text-gray-900 mb-4">${appointment.amount}</p>
                          
                          <div className="flex space-x-2">
                            {appointment.status === 'upcoming' && (
                              <button className="bg-green-100 text-green-700 p-2 rounded-lg hover:bg-green-200 transition-colors">
                                <CheckCircle className="h-4 w-4" />
                              </button>
                            )}
                            <button className="bg-blue-100 text-blue-700 p-2 rounded-lg hover:bg-blue-200 transition-colors">
                              <Edit className="h-4 w-4" />
                            </button>
                            <button className="bg-red-100 text-red-700 p-2 rounded-lg hover:bg-red-200 transition-colors">
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtistSchedule;