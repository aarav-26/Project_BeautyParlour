import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { SocketProvider } from './contexts/SocketContext';

// Public pages
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';

// Protected pages
import Dashboard from './pages/Dashboard';
import Booking from './components/Booking';
import ProfilePage from './pages/ProfilePage';
import AppointmentsPage from './pages/AppointmentsPage';
import PaymentsPage from './pages/PaymentsPage';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import UserManagement from './pages/admin/UserManagement';
import ServiceManagement from './pages/admin/ServiceManagement';
import InventoryManagement from './pages/admin/InventoryManagement';
import AnalyticsPage from './pages/admin/AnalyticsPage';

// Artist pages
import ArtistDashboard from './pages/artist/ArtistDashboard';
import ArtistSchedule from './pages/artist/ArtistSchedule';
import ArtistProfile from './pages/artist/ArtistProfile';

// Components
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <SocketProvider>
          <Router>
            <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50">
              <Toaster position="top-right" />
              
              <Routes>
                {/* Public routes */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Customer routes */}
                <Route path="/dashboard" element={
                  <ProtectedRoute requiredRole="customer">
                    <Navbar />
                    <Dashboard />
                  </ProtectedRoute>
                } />
                
                <Route path="/book" element={
                  <ProtectedRoute requiredRole="customer">
                    <Navbar />
                    <Booking />
                  </ProtectedRoute>
                } />
                
                <Route path="/profile" element={
                  <ProtectedRoute requiredRole="customer">
                    <Navbar />
                    <ProfilePage />
                  </ProtectedRoute>
                } />
                
                <Route path="/appointments" element={
                  <ProtectedRoute requiredRole="customer">
                    <Navbar />
                    <AppointmentsPage />
                  </ProtectedRoute>
                } />
                
                <Route path="/payments" element={
                  <ProtectedRoute requiredRole="customer">
                    <Navbar />
                    <PaymentsPage />
                  </ProtectedRoute>
                } />

                {/* Admin routes */}
                <Route path="/admin" element={
                  <ProtectedRoute requiredRole="admin">
                    <Navbar />
                    <AdminDashboard />
                  </ProtectedRoute>
                } />
                
                <Route path="/admin/users" element={
                  <ProtectedRoute requiredRole="admin">
                    <Navbar />
                    <UserManagement />
                  </ProtectedRoute>
                } />
                
                <Route path="/admin/services" element={
                  <ProtectedRoute requiredRole="admin">
                    <Navbar />
                    <ServiceManagement />
                  </ProtectedRoute>
                } />
                
                <Route path="/admin/inventory" element={
                  <ProtectedRoute requiredRole="admin">
                    <Navbar />
                    <InventoryManagement />
                  </ProtectedRoute>
                } />
                
                <Route path="/admin/analytics" element={
                  <ProtectedRoute requiredRole="admin">
                    <Navbar />
                    <AnalyticsPage />
                  </ProtectedRoute>
                } />

                {/* Artist/Labour routes */}
                <Route path="/artist" element={
                  <ProtectedRoute requiredRole="artist">
                    <Navbar />
                    <ArtistDashboard />
                  </ProtectedRoute>
                } />
                
                <Route path="/artist/schedule" element={
                  <ProtectedRoute requiredRole="artist">
                    <Navbar />
                    <ArtistSchedule />
                  </ProtectedRoute>
                } />
                
                <Route path="/artist/profile" element={
                  <ProtectedRoute requiredRole="artist">
                    <Navbar />
                    <ArtistProfile />
                  </ProtectedRoute>
                } />

                {/* Fallback route */}
                <Route path="*" element={
                  <ProtectedRoute>
                    <Navbar />
                    <Dashboard />
                  </ProtectedRoute>
                } />
              </Routes>
            </div>
          </Router>
        </SocketProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;