import React from 'react';
import { 
  Users, 
  Calendar, 
  DollarSign, 
  TrendingUp,
  Star,
  Package,
  AlertCircle,
  Plus,
  Eye,
  BarChart3
} from 'lucide-react';

const AdminDashboard = () => {
  // Sample data for admin dashboard
  const stats = [
    {
      title: 'Total Revenue',
      value: '$12,450',
      change: '+12%',
      icon: <DollarSign className="h-6 w-6" />,
      color: 'bg-green-500'
    },
    {
      title: 'Total Customers',
      value: '1,234',
      change: '+8%',
      icon: <Users className="h-6 w-6" />,
      color: 'bg-blue-500'
    },
    {
      title: 'Appointments Today',
      value: '24',
      change: '+15%',
      icon: <Calendar className="h-6 w-6" />,
      color: 'bg-rose-500'
    },
    {
      title: 'Average Rating',
      value: '4.8',
      change: '+0.2',
      icon: <Star className="h-6 w-6" />,
      color: 'bg-yellow-500'
    }
  ];

  const recentAppointments = [
    {
      id: 1,
      customer: 'Sarah Johnson',
      service: 'Hair Styling',
      artist: 'Emma Wilson',
      time: '10:00 AM',
      status: 'confirmed',
      amount: '$85'
    },
    {
      id: 2,
      customer: 'Mike Chen',
      service: 'Facial Treatment',
      artist: 'Lisa Rodriguez',
      time: '11:30 AM',
      status: 'in-progress',
      amount: '$120'
    },
    {
      id: 3,
      customer: 'Anna Davis',
      service: 'Makeup Session',
      artist: 'Sarah Johnson',
      time: '2:00 PM',
      status: 'pending',
      amount: '$95'
    }
  ];

  const lowStockItems = [
    { name: 'Foundation - Shade 3', current: 5, minimum: 10 },
    { name: 'Hair Serum', current: 3, minimum: 8 },
    { name: 'Nail Polish - Red', current: 2, minimum: 5 }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'in-progress':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Overview of your beauty salon operations</p>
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
        {/* Today's Appointments */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Today's Appointments</h2>
              <button className="flex items-center space-x-2 text-rose-600 hover:text-rose-700 font-medium">
                <Eye className="h-4 w-4" />
                <span>View All</span>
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
                      <h3 className="font-semibold text-gray-900">{appointment.customer}</h3>
                      <p className="text-gray-600 text-sm">{appointment.service} with {appointment.artist}</p>
                      <p className="text-gray-500 text-sm">{appointment.time}</p>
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

        {/* Quick Actions & Alerts */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <button className="w-full bg-gradient-to-r from-rose-500 to-pink-600 text-white py-3 rounded-xl font-semibold hover:from-rose-600 hover:to-pink-700 transition-all duration-300 flex items-center justify-center space-x-2">
                <Plus className="h-4 w-4" />
                <span>Add Appointment</span>
              </button>
              <button className="w-full border-2 border-rose-500 text-rose-500 py-3 rounded-xl font-semibold hover:bg-rose-500 hover:text-white transition-all duration-300 flex items-center justify-center space-x-2">
                <Users className="h-4 w-4" />
                <span>Manage Staff</span>
              </button>
              <button className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300 flex items-center justify-center space-x-2">
                <BarChart3 className="h-4 w-4" />
                <span>View Reports</span>
              </button>
            </div>
          </div>

          {/* Low Stock Alert */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center space-x-2 mb-4">
              <AlertCircle className="h-6 w-6 text-orange-500" />
              <h2 className="text-xl font-bold text-gray-900">Low Stock Alert</h2>
            </div>
            <div className="space-y-3">
              {lowStockItems.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{item.name}</p>
                    <p className="text-orange-600 text-xs">
                      {item.current} left (min: {item.minimum})
                    </p>
                  </div>
                  <button className="text-orange-600 hover:text-orange-700 text-sm font-medium">
                    Reorder
                  </button>
                </div>
              ))}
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
                <p className="text-rose-100">Revenue Growth</p>
                <p className="text-2xl font-bold">+18%</p>
              </div>
              <div>
                <p className="text-rose-100">New Customers</p>
                <p className="text-2xl font-bold">127</p>
              </div>
              <div>
                <p className="text-rose-100">Appointments</p>
                <p className="text-2xl font-bold">456</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;