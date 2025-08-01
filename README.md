# Belle Beauté - Beauty Parlour Management System

A comprehensive beauty parlour management system with real-time functionality, built with React, Node.js, Express, and MySQL.

## 🚀 Features

- **Multi-Role System**: Customer, Artist/Labour, and Admin dashboards
- **Real-time Updates**: Socket.IO for live notifications and updates
- **Appointment Management**: Book, reschedule, cancel appointments
- **Service Management**: Comprehensive service catalog with pricing
- **Inventory Tracking**: Product management with low-stock alerts
- **Payment Integration**: Ready for Stripe integration
- **User Authentication**: JWT-based secure authentication
- **Responsive Design**: Beautiful UI that works on all devices

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher)
- **MySQL** (v8.0 or higher)
- **npm** or **yarn**

## 🛠️ Installation & Setup

### Step 1: Clone and Install Dependencies

```bash
# Clone the repository
git clone <repository-url>
cd beauty-parlour-management

# Install dependencies
npm install
```

### Step 2: Database Setup

1. **Create MySQL Database:**
```sql
CREATE DATABASE beauty_parlour;
```

2. **Run Database Schema:**
```bash
# Option 1: Using MySQL command line
mysql -u root -p beauty_parlour < database/schema.sql

# Option 2: Using npm script (if configured)
npm run db:setup
```

3. **Insert Demo Data:**
```bash
# Option 1: Using MySQL command line
mysql -u root -p beauty_parlour < database/demo-data.sql

# Option 2: Using npm script (if configured)
npm run db:seed
```

### Step 3: Environment Configuration

1. **Copy environment file:**
```bash
cp .env.example .env
```

2. **Update `.env` file with your configuration:**
```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=beauty_parlour

# JWT Secret (generate a strong secret)
JWT_SECRET=your-super-secret-jwt-key-here-make-it-long-and-random

# Server Configuration
PORT=5000
NODE_ENV=development
```

### Step 4: Start the Application

```bash
# Start both frontend and backend
npm run dev

# Or start them separately:
# Backend only
npm run server

# Frontend only (in another terminal)
npm run client
```

## 🌐 Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health

## 👥 Demo Accounts

The system comes with pre-configured demo accounts:

### Customer Account
- **Email**: `customer@demo.com`
- **Password**: `password123`
- **Features**: Book appointments, view history, manage profile

### Artist/Labour Account
- **Email**: `artist@demo.com`
- **Password**: `password123`
- **Features**: Manage schedule, view appointments, update availability

### Admin Account
- **Email**: `admin@demo.com`
- **Password**: `password123`
- **Features**: Full system access, user management, analytics

## 🏗️ Project Structure

```
beauty-parlour-management/
├── database/
│   ├── schema.sql          # Database schema
│   └── demo-data.sql       # Sample data
├── server/
│   ├── config/
│   │   └── database.js     # Database configuration
│   ├── models/             # Database models
│   ├── routes/             # API routes
│   ├── middleware/         # Express middleware
│   └── index.js           # Server entry point
├── src/
│   ├── components/         # React components
│   ├── pages/             # Page components
│   ├── contexts/          # React contexts
│   └── App.tsx            # Main app component
└── package.json
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Appointments
- `GET /api/appointments` - Get appointments
- `POST /api/appointments` - Create appointment
- `PUT /api/appointments/:id/status` - Update appointment status
- `POST /api/appointments/:id/review` - Add review

### Services
- `GET /api/services` - Get all services
- `GET /api/services/:id` - Get service by ID
- `GET /api/services/popular/list` - Get popular services

## 🔄 Real-time Features

The application uses Socket.IO for real-time functionality:

- **Live Notifications**: Instant updates for new appointments
- **Status Updates**: Real-time appointment status changes
- **Connection Status**: Visual indicator of connection state

## 🎨 UI/UX Features

- **Beautiful Design**: Modern, clean interface with gradient themes
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile
- **Interactive Elements**: Hover effects, smooth transitions
- **Role-based Navigation**: Different interfaces for different user types
- **Toast Notifications**: User-friendly feedback messages

## 🔐 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt for secure password storage
- **Role-based Access**: Different permissions for different user types
- **Input Validation**: Server-side validation for all inputs

## 📱 Mobile Responsive

The application is fully responsive and provides an excellent experience on:
- Desktop computers
- Tablets
- Mobile phones
- All screen sizes

## 🚀 Production Deployment

For production deployment:

1. **Environment Variables**: Update `.env` with production values
2. **Database**: Use a production MySQL database
3. **Build Frontend**: `npm run build`
4. **Process Manager**: Use PM2 or similar for the Node.js server
5. **Reverse Proxy**: Configure Nginx or Apache
6. **SSL Certificate**: Enable HTTPS

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:

1. Check the console for error messages
2. Verify database connection
3. Ensure all environment variables are set
4. Check that all dependencies are installed

For additional support, please create an issue in the repository.

---

**Happy Coding! 💄✨**