import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
  Calendar, 
  CreditCard, 
  Star, 
  TrendingUp, 
  Clock, 
  Users,
  Award,
  Heart
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();

  const stats = [
    {
      title: 'Total Appointments',
      value: '24',
      change: '+12%',
      icon: <Calendar className="h-6 w-6" />,
      color: 'bg-blue-500'
    },
    {
      title: 'Total Spent',
      value: '$1,240',
      change: '+8%',
      icon: <CreditCard className="h-6 w-6" />,
      color: 'bg-green-500'
    },
    {
      title: 'Loyalty Points',
      value: user?.loyaltyPoints || '0',
      change: '+15%',
      icon: <Star className="h-6 w-6" />,
      color: 'bg-yellow-500'
    },
    {
      title: 'Favorite Services',
      value: '3',
      change: '+2',
      icon: <Heart className="h-6 w-6" />,
      color: 'bg-rose-500'
    }
  ];

  const recentAppointments = [
    {
      id: 1,
      service: 'Hair Styling & Cut',
      artist: 'Sarah Johnson',
      date: '2024-01-15',
      time: '10:00 AM',
      status: 'completed',
      amount: '$85'
    },
    {
      id: 2,
      service: 'Facial Treatment',
      artist: 'Emma Wilson',
      date: '2024-01-20',
      time: '2:00 PM',
      status: 'confirmed',
      amount: '$120'
    },
    {
      id: 3,
      service: 'Makeup Session',
      artist: 'Lisa Chen',
      date: '2024-01-25',
      time: '11:00 AM',
      status: 'pending',
      amount: '$95'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {user?.name}! ✨
        </h1>
        <p className="text-gray-600 mt-2">
          Here's what's happening with your beauty journey today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                <p className="text-green-600 text-sm font-medium mt-1">{stat.change}</p>
              </div>
              <div className={`${stat.color} p-3 rounded-xl text-white`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Appointments */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Appointments</h2>
              <button className="text-rose-600 hover:text-rose-700 font-medium">
                View All
              </button>
            </div>
            
            <div className="space-y-4">
              {recentAppointments.map((appointment) => (
                <div key={appointment.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-pink-600 rounded-xl flex items-center justify-center">
                      <Calendar className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{appointment.service}</h3>
                      <p className="text-gray-600 text-sm">with {appointment.artist}</p>
                      <p className="text-gray-500 text-sm">{appointment.date} at {appointment.time}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                      {appointment.status}
                    </span>
                    <p className="text-gray-900 font-semibold mt-1">{appointment.amount}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions & Loyalty */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <button className="w-full bg-gradient-to-r from-rose-500 to-pink-600 text-white py-3 rounded-xl font-semibold hover:from-rose-600 hover:to-pink-700 transition-all duration-300">
                Book New Appointment
              </button>
              <button className="w-full border-2 border-rose-500 text-rose-500 py-3 rounded-xl font-semibold hover:bg-rose-500 hover:text-white transition-all duration-300">
                View My Schedule
              </button>
              <button className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300">
                Update Profile
              </button>
            </div>
          </div>

          {/* Loyalty Program */}
          <div className="bg-gradient-to-br from-rose-500 to-pink-600 rounded-2xl shadow-lg p-6 text-white">
            <div className="flex items-center space-x-2 mb-4">
              <Star className="h-6 w-6" />
              <h2 className="text-xl font-bold">Loyalty Program</h2>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-rose-100">Current Points</p>
                <p className="text-3xl font-bold">{user?.loyaltyPoints || 0}</p>
              </div>
              <div className="bg-white/20 rounded-full h-2">
                <div className="bg-white rounded-full h-2 w-3/4"></div>
              </div>
              <p className="text-rose-100 text-sm">
                250 more points to reach Gold status!
              </p>
            </div>
          </div>

          {/* Upcoming Appointment */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Next Appointment</h2>
            <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-4">
              <div className="flex items-center space-x-3 mb-3">
                <Clock className="h-5 w-5 text-rose-500" />
                <span className="font-semibold text-gray-900">Tomorrow, 2:00 PM</span>
              </div>
              <h3 className="font-semibold text-gray-900">Facial Treatment</h3>
              <p className="text-gray-600 text-sm">with Emma Wilson</p>
              <button className="mt-3 text-rose-600 hover:text-rose-700 font-medium text-sm">
                View Details →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;