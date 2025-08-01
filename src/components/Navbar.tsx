import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useSocket } from '../contexts/SocketContext';
import { 
  Sparkles, 
  Menu, 
  X, 
  User, 
  Calendar, 
  CreditCard, 
  Settings, 
  LogOut,
  Bell,
  Users,
  BarChart3,
  Package,
  Scissors,
  Home
} from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { user, logout } = useAuth();
  const { isConnected } = useSocket();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getNavItems = () => {
    if (user?.role === 'admin') {
      return [
        { name: 'Dashboard', path: '/admin', icon: <Home className="h-4 w-4" /> },
        { name: 'Users', path: '/admin/users', icon: <Users className="h-4 w-4" /> },
        { name: 'Services', path: '/admin/services', icon: <Scissors className="h-4 w-4" /> },
        { name: 'Inventory', path: '/admin/inventory', icon: <Package className="h-4 w-4" /> },
        { name: 'Analytics', path: '/admin/analytics', icon: <BarChart3 className="h-4 w-4" /> },
      ];
    }

    if (user?.role === 'artist') {
      return [
        { name: 'Dashboard', path: '/artist', icon: <Home className="h-4 w-4" /> },
        { name: 'Schedule', path: '/artist/schedule', icon: <Calendar className="h-4 w-4" /> },
        { name: 'Profile', path: '/artist/profile', icon: <User className="h-4 w-4" /> },
      ];
    }

    // Customer navigation
    return [
      { name: 'Dashboard', path: '/dashboard', icon: <Home className="h-4 w-4" /> },
      { name: 'Book Appointment', path: '/book', icon: <Calendar className="h-4 w-4" /> },
      { name: 'My Appointments', path: '/appointments', icon: <Calendar className="h-4 w-4" /> },
      { name: 'Payments', path: '/payments', icon: <CreditCard className="h-4 w-4" /> },
    ];
  };

  const navItems = getNavItems();

  return (
    <nav className="bg-white/95 backdrop-blur-md shadow-sm border-b border-rose-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to={user?.role === 'admin' ? '/admin' : user?.role === 'artist' ? '/artist' : '/dashboard'} className="flex items-center space-x-2">
            <Sparkles className="h-8 w-8 text-rose-500" />
            <span className="text-2xl font-bold bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
              Belle Beauté
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors duration-200 ${
                  location.pathname === item.path
                    ? 'bg-rose-100 text-rose-700'
                    : 'text-gray-700 hover:text-rose-500 hover:bg-rose-50'
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.name}</span>
              </Link>
            ))}
          </div>

          {/* Right side items */}
          <div className="flex items-center space-x-4">
            {/* Connection status */}
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} 
                 title={isConnected ? 'Connected' : 'Disconnected'} />

            {/* Notifications */}
            <button className="p-2 text-gray-700 hover:text-rose-500 transition-colors">
              <Bell className="h-5 w-5" />
            </button>

            {/* Profile dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center space-x-2 p-2 rounded-lg hover:bg-rose-50 transition-colors"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-rose-500 to-pink-600 rounded-full flex items-center justify-center text-white font-semibold">
                  {user?.name.charAt(0).toUpperCase()}
                </div>
                <span className="hidden md:block font-medium text-gray-700">{user?.name}</span>
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2">
                  <div className="px-4 py-2 border-b border-gray-200">
                    <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                    <p className="text-xs text-gray-500">{user?.email}</p>
                    <p className="text-xs text-rose-500 capitalize">{user?.role}</p>
                  </div>
                  
                  <Link
                    to="/profile"
                    className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-rose-50"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    <User className="h-4 w-4" />
                    <span>Profile</span>
                  </Link>
                  
                  <Link
                    to="/settings"
                    className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-rose-50"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    <Settings className="h-4 w-4" />
                    <span>Settings</span>
                  </Link>
                  
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors duration-200 ${
                    location.pathname === item.path
                      ? 'bg-rose-100 text-rose-700'
                      : 'text-gray-700 hover:text-rose-500 hover:bg-rose-50'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.icon}
                  <span className="font-medium">{item.name}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;