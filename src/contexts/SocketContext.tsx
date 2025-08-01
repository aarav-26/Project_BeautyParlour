import React, { createContext, useContext, useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

interface SocketContextType {
  socket: Socket | null;
  isConnected: boolean;
}

const SocketContext = createContext<SocketContextType | undefined>(undefined);

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (context === undefined) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
};

export const SocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const { user, token } = useAuth();

  useEffect(() => {
    if (user && token) {
      const newSocket = io('http://localhost:5000', {
        auth: {
          token
        }
      });

      newSocket.on('connect', () => {
        setIsConnected(true);
        newSocket.emit('join-room', user.id);
      });

      newSocket.on('disconnect', () => {
        setIsConnected(false);
      });

      // Listen for appointment notifications
      newSocket.on('new-appointment', (appointment) => {
        toast.success(`New appointment booked for ${new Date(appointment.date).toDateString()}`);
      });

      newSocket.on('appointment-updated', (data) => {
        toast.info(`Appointment ${data.status}: ${new Date(data.appointment.date).toDateString()}`);
      });

      newSocket.on('appointment-rescheduled', (appointment) => {
        toast.info(`Appointment rescheduled to ${new Date(appointment.date).toDateString()}`);
      });

      setSocket(newSocket);

      return () => {
        newSocket.close();
      };
    }
  }, [user, token]);

  const value = {
    socket,
    isConnected
  };

  return (
    <SocketContext.Provider value={value}>
      {children}
    </SocketContext.Provider>
  );
};