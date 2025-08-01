import React from 'react';
import { 
  Calendar, 
  Clock, 
  DollarSign, 
  Star,
  Users,
  TrendingUp,
  Award,
  CheckCircle
} from 'lucide-react';

const ArtistDashboard = () => {
  // Sample data for artist dashboard
  const stats = [
    {
      title: 'Today\'s Appointments',
      value: '8',
      change: '+2',
      icon: <Calendar className="h-6 w-6" />,
      color: 'bg-blue-500'
    },
    {
      title: 'This Month\'s Earnings',
      value: '$3,240',
      change: '+15%',
      icon: <DollarSign className="h-6 w-6" />,
      color: 'bg-green-500'
    },
    {
      title: 'Average Rating',
      value: '4.9',
      change: '+0.1',
      icon: <Star className="h-6 w-6" />,
      color: 'bg-yellow-500'
    },
    {
      title: 'Total Clients',
      value: '156',
      change: '+12',
      icon: <Users className="h-6 w-6" />,
      color: 'bg-purple-500'
    }
  ];

  const todayAppointments = [
    {
      id: 1,
      client: 'Sarah Johnson',
      service: 'Hair Styling & Cut',
      time: '9:00 AM',
      duration: 90,
      status: 'confirmed',
      amount: 85
    },
    {
      id: 2,
      client: 'Mike Chen',
      service: 'Makeup Session',
      time: '11:00 AM',
      duration: 75,
      status: 'in-progress',
      amount: 95
    },
    {
      id: 3,
      client: 'Anna Davis',
      service: 'Bridal Package',
      time: '2:00 PM',
      duration: 180,
      status: 'upcoming',
      amount: 350
    },
    {
      id: 4,
      client: 'Lisa Wilson',
      service: 'Hair Treatment',
      time: '4:30 PM',
      duration: 60,
      status: 'upcoming',
      amount: 120
    }
  ];

  const recentReviews = [
    {
      id: 1,
      client: 'Emma Thompson',
      rating: 5,
      comment: 'Amazing work! Sarah is incredibly talented and professional.',
      service: 'Hair Styling',
      date: '2024-01-20'
    },
    {
      id: 2,
      client: 'David Miller',
      rating: 5,
      comment: 'Perfect makeup for my wedding day. Highly recommended!',
      service: 'Bridal Makeup',
      date: '2024-01-18'
    },
    {
      id: 3,
      client: 'Rachel Green',
      rating: 4,
      comment: 'Great service and very friendly. Will definitely come back.',
      service: 'Facial Treatment',
      date: '2024-01-15'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'in-progress':
        return 'bg-green-100 text-green-800';
      case 'upcoming':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, Sarah! ✨
        </h1>
        <p className="text-gray-600">Here's your schedule and performance overview for today.</p>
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
        {/* Today's Schedule */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Today's Schedule</h2>
              <button className="text-rose-600 hover:text-rose-700 font-medium">
                View Full Calendar
              </button>
            </div>
            
            <div className="space-y-4">
              {todayAppointments.map((appointment) => (
                <div key={appointment.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-pink-600 rounded-xl flex items-center justify-center">
                      <Clock className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{appointment.client}</h3>
                      <p className="text-gray-600 text-sm">{appointment.service}</p>
                      <p className="text-gray-500 text-sm">
                        {appointment.time} • {appointment.duration} min
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                      {appointment.status}
                    </span>
                    <p className="text-gray-900 font-semibold mt-1">${appointment.amount}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions & Performance */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <button className="w-full bg-gradient-to-r from-rose-500 to-pink-600 text-white py-3 rounded-xl font-semibold hover:from-rose-600 hover:to-pink-700 transition-all duration-300">
                Start Next Appointment
              </button>
              <button className="w-full border-2 border-rose-500 text-rose-500 py-3 rounded-xl font-semibold hover:bg-rose-500 hover:text-white transition-all duration-300">
                View My Schedule
              </button>
              <button className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300">
                Update Availability
              </button>
            </div>
          </div>

          {/* Performance Summary */}
          <div className="bg-gradient-to-br from-rose-500 to-pink-600 rounded-2xl shadow-lg p-6 text-white">
            <div className="flex items-center space-x-2 mb-4">
              <TrendingUp className="h-6 w-6" />
              <h2 className="text-xl font-bold">This Month</h2>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-rose-100">Appointments Completed</p>
                <p className="text-3xl font-bold">34</p>
              </div>
              <div>
                <p className="text-rose-100">Client Satisfaction</p>
                <div className="flex items-center space-x-2">
                  <p className="text-3xl font-bold">4.9</p>
                  <Star className="h-6 w-6 text-yellow-300" />
                </div>
              </div>
              <div>
                <p className="text-rose-100">Earnings</p>
                <p className="text-3xl font-bold">$3,240</p>
              </div>
            </div>
          </div>

          {/* Achievement Badge */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Top Performer!</h3>
              <p className="text-gray-600 text-sm">
                You're in the top 10% of artists this month. Keep up the excellent work!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Reviews */}
      <div className="mt-8">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Reviews</h2>
            <button className="text-rose-600 hover:text-rose-700 font-medium">
              View All Reviews
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentReviews.map((review) => (
              <div key={review.id} className="p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-between mb-3">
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
  );
};

export default ArtistDashboard;