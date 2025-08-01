import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  Users,
  Calendar,
  Star,
  Clock,
  Target,
  Award
} from 'lucide-react';

const AnalyticsPage = () => {
  const [timeRange, setTimeRange] = useState('month');

  // Sample analytics data
  const revenueData = [
    { month: 'Jan', revenue: 12500, appointments: 145 },
    { month: 'Feb', revenue: 15200, appointments: 167 },
    { month: 'Mar', revenue: 18900, appointments: 189 },
    { month: 'Apr', revenue: 16800, appointments: 178 },
    { month: 'May', revenue: 21300, appointments: 203 },
    { month: 'Jun', revenue: 19600, appointments: 195 }
  ];

  const topServices = [
    { name: 'Hair Styling & Cut', bookings: 156, revenue: 13260, growth: 12 },
    { name: 'Facial Treatment', bookings: 134, revenue: 16080, growth: 8 },
    { name: 'Makeup Session', bookings: 89, revenue: 8455, growth: -3 },
    { name: 'Bridal Package', bookings: 45, revenue: 15750, growth: 25 },
    { name: 'Nail Art', bookings: 78, revenue: 3510, growth: 5 }
  ];

  const topArtists = [
    { name: 'Sarah Johnson', appointments: 89, revenue: 7565, rating: 4.9 },
    { name: 'Emma Wilson', appointments: 76, revenue: 6840, rating: 4.8 },
    { name: 'Lisa Rodriguez', appointments: 67, revenue: 8040, rating: 4.9 },
    { name: 'Maria Rodriguez', appointments: 45, revenue: 2025, rating: 4.7 }
  ];

  const customerMetrics = {
    totalCustomers: 1234,
    newCustomers: 127,
    returningCustomers: 89,
    averageSpend: 95,
    customerSatisfaction: 4.8,
    retentionRate: 72
  };

  const kpis = [
    {
      title: 'Total Revenue',
      value: '$21,300',
      change: '+18%',
      icon: <DollarSign className="h-6 w-6" />,
      color: 'bg-green-500',
      trend: 'up'
    },
    {
      title: 'Total Appointments',
      value: '203',
      change: '+12%',
      icon: <Calendar className="h-6 w-6" />,
      color: 'bg-blue-500',
      trend: 'up'
    },
    {
      title: 'New Customers',
      value: '127',
      change: '+25%',
      icon: <Users className="h-6 w-6" />,
      color: 'bg-purple-500',
      trend: 'up'
    },
    {
      title: 'Avg. Rating',
      value: '4.8',
      change: '+0.2',
      icon: <Star className="h-6 w-6" />,
      color: 'bg-yellow-500',
      trend: 'up'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics Dashboard</h1>
            <p className="text-gray-600">Track your business performance and insights</p>
          </div>
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-rose-500 focus:border-transparent"
          >
            <option value="week">Last Week</option>
            <option value="month">Last Month</option>
            <option value="quarter">Last Quarter</option>
            <option value="year">Last Year</option>
          </select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {kpis.map((kpi, index) => (
          <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">{kpi.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{kpi.value}</p>
                <div className="flex items-center mt-1">
                  {kpi.trend === 'up' ? (
                    <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-600 mr-1" />
                  )}
                  <span className={`text-sm font-medium ${
                    kpi.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {kpi.change}
                  </span>
                </div>
              </div>
              <div className={`${kpi.color} p-3 rounded-xl text-white`}>
                {kpi.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Revenue Trend</h2>
            <div className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5 text-gray-400" />
              <span className="text-sm text-gray-600">Monthly Overview</span>
            </div>
          </div>
          
          {/* Simple Bar Chart Representation */}
          <div className="space-y-4">
            {revenueData.map((data, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-12 text-sm font-medium text-gray-600">{data.month}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-700">${data.revenue.toLocaleString()}</span>
                    <span className="text-xs text-gray-500">{data.appointments} appointments</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-rose-500 to-pink-600 h-2 rounded-full"
                      style={{ width: `${(data.revenue / 25000) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Metrics */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Customer Metrics</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm font-medium text-gray-700">Total Customers</p>
                <p className="text-lg font-bold text-gray-900">{customerMetrics.totalCustomers}</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm font-medium text-gray-700">New This Month</p>
                <p className="text-lg font-bold text-green-600">{customerMetrics.newCustomers}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-500" />
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm font-medium text-gray-700">Average Spend</p>
                <p className="text-lg font-bold text-gray-900">${customerMetrics.averageSpend}</p>
              </div>
              <DollarSign className="h-8 w-8 text-yellow-500" />
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm font-medium text-gray-700">Satisfaction</p>
                <p className="text-lg font-bold text-yellow-600">{customerMetrics.customerSatisfaction}/5</p>
              </div>
              <Star className="h-8 w-8 text-yellow-500" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Top Services */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Top Services</h2>
            <Target className="h-5 w-5 text-gray-400" />
          </div>
          
          <div className="space-y-4">
            {topServices.map((service, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{service.name}</h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span>{service.bookings} bookings</span>
                    <span>${service.revenue.toLocaleString()} revenue</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`flex items-center space-x-1 ${
                    service.growth >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {service.growth >= 0 ? (
                      <TrendingUp className="h-4 w-4" />
                    ) : (
                      <TrendingDown className="h-4 w-4" />
                    )}
                    <span className="text-sm font-medium">{Math.abs(service.growth)}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Artists */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Top Performing Artists</h2>
            <Award className="h-5 w-5 text-gray-400" />
          </div>
          
          <div className="space-y-4">
            {topArtists.map((artist, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-pink-600 rounded-full flex items-center justify-center text-white font-semibold">
                    {artist.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{artist.name}</h3>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <span>{artist.appointments} appointments</span>
                      <span>•</span>
                      <div className="flex items-center space-x-1">
                        <Star className="h-3 w-3 text-yellow-500" />
                        <span>{artist.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">${artist.revenue.toLocaleString()}</p>
                  <p className="text-sm text-gray-600">revenue</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;