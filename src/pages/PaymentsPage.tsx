import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
  CreditCard, 
  Calendar, 
  DollarSign, 
  Download, 
  Eye, 
  Filter,
  Search,
  CheckCircle,
  XCircle,
  Clock,
  RefreshCw
} from 'lucide-react';

const PaymentsPage = () => {
  const { user } = useAuth();
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Sample payment data
  const payments = [
    {
      id: 1,
      appointmentId: 'APT-001',
      service: 'Hair Styling & Cut',
      artist: 'Sarah Johnson',
      date: '2024-01-20',
      amount: 85,
      status: 'completed',
      paymentMethod: 'Credit Card',
      transactionId: 'TXN-12345',
      receiptUrl: '#'
    },
    {
      id: 2,
      appointmentId: 'APT-002',
      service: 'Facial Treatment',
      artist: 'Emma Wilson',
      date: '2024-01-18',
      amount: 120,
      status: 'completed',
      paymentMethod: 'Debit Card',
      transactionId: 'TXN-12346',
      receiptUrl: '#'
    },
    {
      id: 3,
      appointmentId: 'APT-003',
      service: 'Makeup Session',
      artist: 'Lisa Chen',
      date: '2024-01-25',
      amount: 95,
      status: 'pending',
      paymentMethod: 'Credit Card',
      transactionId: 'TXN-12347',
      receiptUrl: '#'
    },
    {
      id: 4,
      appointmentId: 'APT-004',
      service: 'Bridal Package',
      artist: 'Sarah Johnson',
      date: '2024-02-14',
      amount: 350,
      status: 'deposit_paid',
      paymentMethod: 'Credit Card',
      transactionId: 'TXN-12348',
      receiptUrl: '#',
      depositAmount: 70,
      remainingAmount: 280
    },
    {
      id: 5,
      appointmentId: 'APT-005',
      service: 'Nail Art & Manicure',
      artist: 'Maria Rodriguez',
      date: '2024-01-15',
      amount: 45,
      status: 'refunded',
      paymentMethod: 'Credit Card',
      transactionId: 'TXN-12349',
      receiptUrl: '#',
      refundAmount: 45,
      refundReason: 'Appointment cancelled'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'deposit_paid':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'refunded':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'failed':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4" />;
      case 'pending':
        return <Clock className="h-4 w-4" />;
      case 'deposit_paid':
        return <RefreshCw className="h-4 w-4" />;
      case 'refunded':
        return <XCircle className="h-4 w-4" />;
      case 'failed':
        return <XCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const filteredPayments = payments.filter(payment => {
    const matchesFilter = filter === 'all' || payment.status === filter;
    const matchesSearch = payment.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.transactionId.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const totalSpent = payments
    .filter(p => p.status === 'completed')
    .reduce((sum, payment) => sum + payment.amount, 0);

  const pendingAmount = payments
    .filter(p => p.status === 'pending')
    .reduce((sum, payment) => sum + payment.amount, 0);

  const refundedAmount = payments
    .filter(p => p.status === 'refunded')
    .reduce((sum, payment) => sum + (payment.refundAmount || payment.amount), 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Payment History</h1>
        <p className="text-gray-600">Track your payments and manage your billing information</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Spent</p>
              <p className="text-2xl font-bold text-gray-900">${totalSpent}</p>
              <p className="text-green-600 text-sm">This year</p>
            </div>
            <div className="bg-green-100 p-3 rounded-xl">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Pending Payments</p>
              <p className="text-2xl font-bold text-gray-900">${pendingAmount}</p>
              <p className="text-yellow-600 text-sm">Awaiting payment</p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-xl">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Refunded</p>
              <p className="text-2xl font-bold text-gray-900">${refundedAmount}</p>
              <p className="text-red-600 text-sm">Total refunds</p>
            </div>
            <div className="bg-red-100 p-3 rounded-xl">
              <RefreshCw className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Loyalty Points</p>
              <p className="text-2xl font-bold text-gray-900">{user?.loyaltyPoints || 0}</p>
              <p className="text-rose-600 text-sm">Available points</p>
            </div>
            <div className="bg-rose-100 p-3 rounded-xl">
              <CreditCard className="h-6 w-6 text-rose-600" />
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
                placeholder="Search payments..."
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
                <option value="all">All Payments</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
                <option value="deposit_paid">Deposit Paid</option>
                <option value="refunded">Refunded</option>
                <option value="failed">Failed</option>
              </select>
            </div>
          </div>

          <button className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-rose-600 hover:to-pink-700 transition-all duration-300 flex items-center space-x-2">
            <Download className="h-5 w-5" />
            <span>Export History</span>
          </button>
        </div>
      </div>

      {/* Payment Cards */}
      <div className="space-y-4">
        {filteredPayments.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <CreditCard className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No payments found</h3>
            <p className="text-gray-600 mb-6">
              {searchTerm || filter !== 'all' 
                ? 'Try adjusting your search or filter criteria'
                : 'You haven\'t made any payments yet'
              }
            </p>
          </div>
        ) : (
          filteredPayments.map((payment) => (
            <div key={payment.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                  {/* Payment Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">{payment.service}</h3>
                        <div className="flex items-center space-x-4 text-gray-600 text-sm">
                          <span>with {payment.artist}</span>
                          <span>•</span>
                          <span>{new Date(payment.date).toLocaleDateString()}</span>
                          <span>•</span>
                          <span>ID: {payment.appointmentId}</span>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium border flex items-center space-x-1 ${getStatusColor(payment.status)}`}>
                        {getStatusIcon(payment.status)}
                        <span>{payment.status.replace('_', ' ').charAt(0).toUpperCase() + payment.status.replace('_', ' ').slice(1)}</span>
                      </span>
                    </div>

                    {/* Payment Details */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div>
                        <p className="text-sm font-medium text-gray-700">Payment Method</p>
                        <p className="text-gray-900">{payment.paymentMethod}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-700">Transaction ID</p>
                        <p className="text-gray-900 font-mono text-sm">{payment.transactionId}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-700">Amount</p>
                        <p className="text-gray-900 font-semibold">${payment.amount}</p>
                      </div>
                    </div>

                    {/* Special Status Info */}
                    {payment.status === 'deposit_paid' && (
                      <div className="bg-blue-50 rounded-lg p-4 mb-4">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="text-sm font-medium text-blue-800">Deposit Paid</p>
                            <p className="text-blue-600 text-sm">Remaining balance: ${payment.remainingAmount}</p>
                          </div>
                          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                            Pay Balance
                          </button>
                        </div>
                      </div>
                    )}

                    {payment.status === 'refunded' && (
                      <div className="bg-red-50 rounded-lg p-4 mb-4">
                        <p className="text-sm font-medium text-red-800">Refunded: ${payment.refundAmount}</p>
                        <p className="text-red-600 text-sm">Reason: {payment.refundReason}</p>
                      </div>
                    )}

                    {payment.status === 'pending' && (
                      <div className="bg-yellow-50 rounded-lg p-4 mb-4">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="text-sm font-medium text-yellow-800">Payment Required</p>
                            <p className="text-yellow-600 text-sm">Complete your payment to confirm appointment</p>
                          </div>
                          <button className="bg-yellow-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-yellow-700 transition-colors">
                            Pay Now
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="lg:ml-6 flex lg:flex-col space-x-2 lg:space-x-0 lg:space-y-2 mt-4 lg:mt-0">
                    <button className="flex items-center space-x-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                      <Eye className="h-4 w-4" />
                      <span>View Details</span>
                    </button>
                    
                    {payment.receiptUrl && (
                      <button className="flex items-center space-x-1 px-4 py-2 bg-rose-100 text-rose-700 rounded-lg hover:bg-rose-200 transition-colors">
                        <Download className="h-4 w-4" />
                        <span>Receipt</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Payment Methods Section */}
      <div className="mt-12">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Saved Payment Methods</h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-800 rounded flex items-center justify-center">
                  <CreditCard className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">•••• •••• •••• 4242</p>
                  <p className="text-gray-600 text-sm">Expires 12/25</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="text-rose-600 hover:text-rose-700 text-sm font-medium">Edit</button>
                <button className="text-red-600 hover:text-red-700 text-sm font-medium">Remove</button>
              </div>
            </div>

            <button className="w-full border-2 border-dashed border-gray-300 rounded-lg p-4 text-gray-600 hover:border-rose-500 hover:text-rose-600 transition-colors">
              + Add New Payment Method
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentsPage;