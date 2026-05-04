# 📚 Boarding House Management System - Complete Documentation

**Status**: ✅ Production Ready | **Version**: 1.0.0 | **Date**: May 2026

---

## 🚀 Quick Start (5 Minutes)

### Prerequisites
- **Node.js** 16+
- **MySQL** 5.7+
- **npm** or yarn

### 3-Step Setup

```bash
# 1️⃣ Create Database
mysql -u root -p
CREATE DATABASE boarding_house;
EXIT;

# 2️⃣ Start Backend
cd backend && npm install && npm run db:setup && npm run dev

# 3️⃣ Start Frontend (new terminal)
npm install && npm run dev
```

**Access**: http://localhost:3000  
**Demo Login**: admin@example.com / admin123

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [10 Implemented Features](#10-implemented-features)
3. [Complete Setup Instructions](#complete-setup-instructions)
4. [API Endpoints (22 Total)](#api-endpoints)
5. [Database Schema](#database-schema)
6. [Authentication & Security](#authentication--security)
7. [File Structure](#file-structure)
8. [Deployment Guide](#deployment-guide)
9. [Troubleshooting](#troubleshooting)
10. [Demo Data](#demo-data)

---

## 📊 Project Overview

A complete **full-stack boarding house management system** demonstrating production-grade code, architecture, and best practices.

### Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Frontend** | React + TypeScript | 19.0.1 |
| **Styling** | Tailwind CSS | 4.1.14 |
| **HTTP Client** | Axios | 1.6.0 |
| **Backend** | Express.js + TypeScript | 4.18.2 |
| **Database** | MySQL | 5.7+ |
| **Authentication** | JWT | 9.1.2 |
| **Password Hash** | bcryptjs | 2.4.3 |
| **Build Tool** | Vite | 6.2.3 |

### Key Metrics

| Metric | Count |
|--------|-------|
| Frontend Components | 40+ |
| Backend Controllers | 5 |
| API Endpoints | 22 |
| Database Tables | 5 |
| Custom React Hooks | 8 |
| TypeScript Files | 30+ |
| Total Code Lines | 3000+ |

---

## 🎯 10 Implemented Features

### 1️⃣ Authentication ✅

**Functionality**:
- User login with email/password
- JWT token generation (7-day expiration)
- User registration
- Session persistence in localStorage
- Auto-logout on 401 errors

**Endpoints**:
- `POST /api/auth/login` - Login user
- `POST /api/auth/register` - Register new user
- `GET /api/auth/me` - Get current user

**Demo Credentials**:
```
Admin:
- Email: admin@example.com
- Password: admin123

Tenants:
- Email: sarah@example.com (or marcus, david, emma)
- Password: tenant123
```

**Files**:
- Backend: `backend/src/controllers/authController.ts`
- Frontend: `src/pages/Login.tsx`, `src/context/AuthContext.tsx`

---

### 2️⃣ Role-Based Access Control ✅

**Roles**:
- **Admin**: Full system access, can manage all resources
- **Tenant**: Personal data only, limited access

**Implementation**:
- Backend: `authMiddleware` validates JWT, `adminOnly` checks role
- Frontend: Conditional rendering based on `isAdmin` property
- All admin endpoints protected with role verification

**Files**:
- Backend: `backend/src/middleware/auth.ts`
- Frontend: `src/context/AuthContext.tsx`

---

### 3️⃣ Room Management ✅

**CRUD Operations**:
- Create room (admin only)
- Read all rooms (filtered by role)
- Update room details (admin only)
- Delete room (admin only)

**Features**:
- Room status: available/occupied/maintenance
- Track tenant assignment
- Store price, size, amenities
- Room image/avatar

**Endpoints**:
```
GET    /api/rooms              - List all rooms
GET    /api/rooms/:id          - Get room details
POST   /api/rooms              - Create room (admin)
PUT    /api/rooms/:id          - Update room (admin)
DELETE /api/rooms/:id          - Delete room (admin)
```

**Files**:
- Backend: `backend/src/controllers/roomController.ts`, `backend/src/routes/rooms.ts`
- Frontend: `src/pages/Rooms.tsx`

---

### 4️⃣ Tenant Management ✅

**CRUD Operations**:
- Add tenant (admin only)
- View tenants (admin, role-filtered)
- Update tenant info (admin only)
- Remove tenant (admin only)

**Features**:
- Assign tenant to room
- Track join date and lease end date
- Update tenant status
- Auto-update room status when assigned

**Endpoints**:
```
GET    /api/tenants            - List tenants (admin)
GET    /api/tenants/:id        - Get tenant details
POST   /api/tenants            - Add tenant (admin)
PUT    /api/tenants/:id        - Update tenant (admin)
DELETE /api/tenants/:id        - Remove tenant (admin)
```

**Files**:
- Backend: `backend/src/controllers/tenantController.ts`, `backend/src/routes/tenants.ts`
- Frontend: `src/pages/Tenants.tsx`

---

### 5️⃣ Payment System ✅

**Features**:
- Create invoices for tenants
- Track payment status: paid/pending/late/overdue
- Due date management
- Payment history
- Admin payment management
- Tenant payment view (own invoices only)

**Endpoints**:
```
GET    /api/payments           - List payments (filtered by role)
GET    /api/payments/:id       - Get payment details
POST   /api/payments           - Create payment (admin)
PUT    /api/payments/:id       - Update payment status
DELETE /api/payments/:id       - Delete payment (admin)
```

**Files**:
- Backend: `backend/src/controllers/paymentController.ts`, `backend/src/routes/payments.ts`
- Frontend: `src/pages/Payments.tsx`

---

### 6️⃣ Admin Dashboard ✅

**Admin Analytics**:
- Total rooms count
- Occupied rooms count
- Monthly revenue calculation
- Recent transactions list
- Tenant statistics

**Tenant Dashboard**:
- Personal room information
- Current rent amount
- Room specifications (size, beds, baths)
- Payment status
- Room image

**Endpoint**:
```
GET /api/payments/dashboard/stats - Admin statistics
```

**Files**:
- Frontend: `src/pages/Dashboard.tsx`

---

### 7️⃣ Notifications ✅

**Functionality**:
- View notifications (user-specific)
- Mark notification as read
- Mark all notifications as read
- Create notifications (admin)

**Types**:
- `payment` - Payment reminders
- `maintenance` - Maintenance alerts
- `announcement` - General announcements

**Endpoints**:
```
GET    /api/notifications           - Get notifications
PATCH  /api/notifications/:id/read  - Mark as read
PATCH  /api/notifications/mark-all-read - Mark all as read
POST   /api/notifications           - Create notification (admin)
```

**Files**:
- Backend: `backend/src/controllers/notificationController.ts`, `backend/src/routes/notifications.ts`
- Frontend: `src/pages/Notifications.tsx`

---

### 8️⃣ API Integration ✅

**Real API Client**:
- Axios HTTP client (singleton pattern)
- Automatic JWT token injection in headers
- Auto-logout on 401 errors
- Error handling and validation

**Service Functions**:
- Centralized API functions in `src/services/index.ts`
- Consistent error handling
- Type-safe responses

**Custom Hooks**:
- `useAsync<T>` - Generic async state management
- `useTenants()`, `useRooms()`, `usePayments()` - Domain-specific hooks
- Loading, error, and data state

**No Mock Data**:
- All components use real API
- Real database responses
- Dynamic data updates

**Files**:
- API Client: `src/services/apiClient.ts`
- Services: `src/services/index.ts`
- Hooks: `src/hooks/useAsync.ts`

---

### 9️⃣ Database Consistency ✅

**Schema** (5 Tables):

```
users
├── id (PRIMARY KEY)
├── name
├── email (UNIQUE)
├── password (bcrypt hashed)
├── role (admin | tenant)
├── avatar
└── created_at

rooms
├── id (PRIMARY KEY)
├── unit (UNIQUE)
├── type
├── status (available | occupied | maintenance)
├── rent
├── sqft
├── bed
├── bath
├── image
├── tenant_id (FK → users, ON DELETE SET NULL)
└── created_at

tenants
├── id (PRIMARY KEY)
├── user_id (FK → users, UNIQUE, ON DELETE CASCADE)
├── room_id (FK → rooms, ON DELETE RESTRICT)
├── join_date
├── lease_end_date
├── status (active | inactive | pending)
└── created_at

payments
├── id (PRIMARY KEY)
├── tenant_id (FK → users, ON DELETE CASCADE)
├── room_id (FK → rooms, ON DELETE CASCADE)
├── amount (DECIMAL)
├── due_date
├── paid_date
├── status (paid | pending | late | overdue)
├── description
└── created_at

notifications
├── id (PRIMARY KEY)
├── user_id (FK → users, ON DELETE CASCADE)
├── type (payment | maintenance | announcement)
├── title
├── description
├── is_read (BOOLEAN)
├── action_url
└── created_at
```

**Relationships**:
- Proper foreign keys with cascading deletes
- Data integrity constraints
- No orphaned records
- Referential consistency

**Seed Data**:
- 1 admin user
- 4 tenant users
- 4 rooms (2 available, 2 occupied)
- Multiple payment records
- Notification samples

**Files**:
- Schema: `backend/src/config/schema.ts`
- Database: `backend/src/config/database.ts`

---

### 🔟 Error Handling & State ✅

**Frontend Validation**:
- Email format validation
- Password strength checks
- Required field validation
- Real-time error display

**Backend Validation**:
- Input sanitization
- SQL injection prevention
- Business logic validation
- Clear error messages

**API Error Handling**:
- 400 Bad Request - Validation errors
- 401 Unauthorized - Invalid credentials
- 403 Forbidden - Insufficient permissions
- 404 Not Found - Resource doesn't exist
- 500 Server Error - Internal errors

**State Management**:
- Loading states during API calls
- Error messages displayed to users
- Auto-logout on authentication errors
- Success feedback for operations

**Files**:
- Context: `src/context/AuthContext.tsx`
- Hooks: `src/hooks/useAsync.ts`
- Client: `src/services/apiClient.ts`

---

## 🔧 Complete Setup Instructions

### Backend Setup

#### Step 1: Install Dependencies
```bash
cd backend
npm install
```

#### Step 2: Create Environment File
```bash
# Windows
copy .env.example .env.local

# Mac/Linux
cp .env.example .env.local
```

#### Step 3: Configure Environment
```env
# .env.local
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=boarding_house
DB_PORT=3306
JWT_SECRET=boarding_house_dev_secret_2024
PORT=5000
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

#### Step 4: Setup MySQL Database
```bash
# Create database
mysql -u root -p
CREATE DATABASE boarding_house;
EXIT;

# Run migrations/seed
npm run db:setup
```

#### Step 5: Start Development Server
```bash
npm run dev
```

Server runs on: `http://localhost:5000`

#### Available Scripts
- `npm run dev` - Development with auto-reload
- `npm run build` - Build for production
- `npm run start` - Production server
- `npm run db:setup` - Initialize database

---

### Frontend Setup

#### Step 1: Install Dependencies
```bash
npm install
```

#### Step 2: Create Environment File
```bash
# Windows
copy .env.example .env.local

# Mac/Linux
cp .env.example .env.local
```

#### Step 3: Configure Environment
```env
# .env.local
VITE_API_URL=http://localhost:5000/api
```

#### Step 4: Start Development Server
```bash
npm run dev
```

Application runs on: `http://localhost:3000`

#### Available Scripts
- `npm run dev` - Development with HMR
- `npm run build` - Build for production
- `npm run preview` - Preview production build

---

## 📡 API Endpoints

### Complete List (22 Endpoints)

#### Authentication (3)
```
POST   /api/auth/login              Login user
POST   /api/auth/register           Register new user
GET    /api/auth/me                 Get current user
```

#### Rooms (5)
```
GET    /api/rooms                   List all rooms
GET    /api/rooms/:id               Get room by ID
POST   /api/rooms                   Create room (admin)
PUT    /api/rooms/:id               Update room (admin)
DELETE /api/rooms/:id               Delete room (admin)
```

#### Tenants (5)
```
GET    /api/tenants                 List tenants (admin)
GET    /api/tenants/:id             Get tenant (role-filtered)
POST   /api/tenants                 Create tenant (admin)
PUT    /api/tenants/:id             Update tenant (admin)
DELETE /api/tenants/:id             Delete tenant (admin)
```

#### Payments (5)
```
GET    /api/payments                List payments (role-filtered)
GET    /api/payments/:id            Get payment details
POST   /api/payments                Create payment (admin)
PUT    /api/payments/:id            Update payment status
DELETE /api/payments/:id            Delete payment (admin)
```

#### Dashboard (1)
```
GET    /api/payments/dashboard/stats  Admin statistics
```

#### Notifications (3)
```
GET    /api/notifications           Get notifications
PATCH  /api/notifications/:id/read  Mark as read
PATCH  /api/notifications/mark-all-read  Mark all read
```

---

### Example API Calls

#### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123"
  }'
```

**Response**:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "name": "Admin User",
    "email": "admin@example.com",
    "role": "admin",
    "avatar": "..."
  }
}
```

#### List Rooms
```bash
curl -X GET http://localhost:5000/api/rooms \
  -H "Authorization: Bearer {token}"
```

#### Create Room (Admin Only)
```bash
curl -X POST http://localhost:5000/api/rooms \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "unit": "A101",
    "type": "Single",
    "rent": 500,
    "sqft": 300,
    "bed": 1,
    "bath": 1,
    "image": "url"
  }'
```

#### Update Payment
```bash
curl -X PUT http://localhost:5000/api/payments/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "status": "paid",
    "paid_date": "2026-05-04"
  }'
```

---

## 🗄️ Database Schema

### users Table
```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'tenant') DEFAULT 'tenant',
  avatar VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### rooms Table
```sql
CREATE TABLE rooms (
  id INT AUTO_INCREMENT PRIMARY KEY,
  unit VARCHAR(50) UNIQUE NOT NULL,
  type VARCHAR(100),
  status ENUM('available', 'occupied', 'maintenance') DEFAULT 'available',
  rent DECIMAL(10, 2),
  sqft INT,
  bed INT,
  bath INT,
  image VARCHAR(255),
  tenant_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (tenant_id) REFERENCES users(id) ON DELETE SET NULL
);
```

### tenants Table
```sql
CREATE TABLE tenants (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNIQUE NOT NULL,
  room_id INT NOT NULL,
  join_date DATE,
  lease_end_date DATE,
  status ENUM('active', 'inactive', 'pending') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE RESTRICT
);
```

### payments Table
```sql
CREATE TABLE payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tenant_id INT NOT NULL,
  room_id INT NOT NULL,
  amount DECIMAL(10, 2),
  due_date DATE,
  paid_date DATE,
  status ENUM('paid', 'pending', 'late', 'overdue') DEFAULT 'pending',
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (tenant_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE CASCADE
);
```

### notifications Table
```sql
CREATE TABLE notifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  type ENUM('payment', 'maintenance', 'announcement') DEFAULT 'announcement',
  title VARCHAR(255),
  description TEXT,
  is_read BOOLEAN DEFAULT FALSE,
  action_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

---

## 🔐 Authentication & Security

### JWT Authentication

**Token Format**:
```
Header: Bearer {token}
```

**Token Payload**:
```json
{
  "id": 1,
  "email": "admin@example.com",
  "role": "admin",
  "name": "Admin User",
  "iat": 1234567890,
  "exp": 1234654290
}
```

**Token Duration**: 7 days

**Auto-Logout**: 
- Triggered on 401 Unauthorized
- Clears localStorage
- Redirects to login

### Password Security

- **Hashing**: bcryptjs (10 salt rounds)
- **Minimum Length**: 6 characters
- **Stored**: Never stored in plain text
- **Transmission**: Over HTTPS in production

### Role-Based Access Control

**Admin Routes**:
- POST /api/rooms - Create rooms
- PUT /api/rooms/:id - Update rooms
- DELETE /api/rooms/:id - Delete rooms
- GET /api/tenants - View all tenants
- POST /api/tenants - Add tenants
- DELETE /api/tenants/:id - Remove tenants
- POST /api/payments - Create payments
- DELETE /api/payments/:id - Delete payments
- GET /api/payments/dashboard/stats - View stats

**Tenant Routes**:
- GET /api/rooms - View rooms (personal only)
- GET /api/payments - View own payments
- PUT /api/payments/:id - Update own payment
- GET /api/notifications - View notifications

---

## 📁 File Structure

```
manajemen kost/
│
├── 📄 DOCUMENTATION.md           (This file)
├── 📄 README.md                  (GitHub)
├── 📄 package.json
├── 📄 tsconfig.json
├── 📄 vite.config.ts
│
├── 📁 src/ (Frontend - React)
│   ├── 📁 components/ui/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   ├── Badge.tsx
│   │   ├── Avatar.tsx
│   │   └── ...
│   ├── 📁 layouts/
│   │   ├── MainLayout.tsx
│   │   ├── Sidebar.tsx
│   │   └── Topbar.tsx
│   ├── 📁 pages/
│   │   ├── Dashboard.tsx
│   │   ├── Rooms.tsx
│   │   ├── Tenants.tsx
│   │   ├── Payments.tsx
│   │   ├── Notifications.tsx
│   │   └── Login.tsx
│   ├── 📁 services/
│   │   ├── apiClient.ts
│   │   ├── api.config.ts
│   │   └── index.ts
│   ├── 📁 hooks/
│   │   ├── useAsync.ts
│   │   ├── useRooms.ts
│   │   ├── useTenants.ts
│   │   ├── usePayments.ts
│   │   └── useNotifications.ts
│   ├── 📁 context/
│   │   ├── AuthContext.tsx
│   │   └── ProtectedRoute.tsx
│   ├── 📁 utils/
│   │   ├── string.ts
│   │   ├── number.ts
│   │   └── date.ts
│   ├── types.ts
│   ├── constants.ts
│   ├── main.tsx
│   ├── App.tsx
│   └── index.css
│
└── 📁 backend/ (Express)
    ├── 📁 src/
    │   ├── 📁 config/
    │   │   ├── database.ts
    │   │   └── schema.ts
    │   ├── 📁 middleware/
    │   │   └── auth.ts
    │   ├── 📁 controllers/
    │   │   ├── authController.ts
    │   │   ├── roomController.ts
    │   │   ├── tenantController.ts
    │   │   ├── paymentController.ts
    │   │   └── notificationController.ts
    │   ├── 📁 routes/
    │   │   ├── auth.ts
    │   │   ├── rooms.ts
    │   │   ├── tenants.ts
    │   │   ├── payments.ts
    │   │   └── notifications.ts
    │   └── server.ts
    ├── 📄 package.json
    ├── 📄 tsconfig.json
    ├── 📄 .env.example
    ├── 📄 .env.local
    └── 📄 README.md
```

---

## 🌐 Deployment Guide

### Frontend Deployment (Vercel/Netlify)

1. **Build**:
   ```bash
   npm run build
   ```

2. **Deploy**:
   - Connect GitHub repo to Vercel/Netlify
   - Set `VITE_API_URL` environment variable
   - Auto-deploys on push

### Backend Deployment (Heroku/Railway)

1. **Build**:
   ```bash
   cd backend
   npm run build
   ```

2. **Deploy**:
   - Connect GitHub repo
   - Set environment variables:
     - DB_HOST, DB_USER, DB_PASSWORD
     - JWT_SECRET
     - FRONTEND_URL
   - Auto-deploys on push

### Database Migration

1. **Backup local database**:
   ```bash
   mysqldump -u root -p boarding_house > backup.sql
   ```

2. **Setup production database**:
   - Use RDS, DigitalOcean, or managed MySQL
   - Update credentials in .env

3. **Run schema**:
   ```bash
   npm run db:setup
   ```

---

## 🐛 Troubleshooting

### Database Connection Issues

**Error**: "ER_ACCESS_DENIED_FOR_USER"
- **Solution**: Check DB_USER and DB_PASSWORD in .env.local

**Error**: "ER_BAD_DB_ERROR"
- **Solution**: Create database first: `CREATE DATABASE boarding_house;`

### API Connection Issues

**Error**: "CORS error" or "Network Error"
- **Solution**: Check backend is running on port 5000
- Verify VITE_API_URL in frontend .env

**Error**: "401 Unauthorized"
- **Solution**: Login again, JWT token may have expired

### Login Issues

**Error**: "Invalid credentials"
- **Solution**: Use correct demo credentials (see below)

**Error**: "Email already exists"
- **Solution**: Use unique email, or clear database with `npm run db:setup`

### Port Already in Use

**Backend (port 5000)**:
```bash
# Find process using port
lsof -i :5000

# Kill process
kill -9 {PID}
```

**Frontend (port 3000)**:
```bash
# Find process using port
lsof -i :3000

# Kill process
kill -9 {PID}
```

---

## 📊 Demo Data

### Admin Account
```
Email: admin@example.com
Password: admin123
Role: admin
```

### Tenant Accounts
```
Email: sarah@example.com
Email: marcus@example.com
Email: david@example.com
Email: emma@example.com
Password: tenant123 (all)
Role: tenant
```

### Demo Rooms
```
Unit A101 - Type: Single - Rent: $500 - Status: Available
Unit A102 - Type: Double - Rent: $700 - Status: Occupied
Unit B101 - Type: Single - Rent: $500 - Status: Available
Unit B102 - Type: Double - Rent: $700 - Status: Occupied
```

### Demo Payments
- Multiple invoices per tenant
- Different statuses: paid, pending, late, overdue
- Due dates for testing payment tracking

---

## 🎓 Learning Outcomes

This project demonstrates:
- ✅ Full-stack development
- ✅ React component architecture
- ✅ Express.js backend setup
- ✅ MySQL database design
- ✅ JWT authentication
- ✅ RESTful API design
- ✅ TypeScript usage
- ✅ Error handling
- ✅ Production best practices
- ✅ Code organization

---

## 📝 Version History

### v1.0.0 (May 2026)
- ✅ Complete full-stack implementation
- ✅ All 10 features implemented
- ✅ Production ready
- ✅ Comprehensive documentation

---

## 🤝 Support & Next Steps

### For Local Testing
1. Follow Quick Start above
2. Test all features with demo accounts
3. Verify CRUD operations
4. Check API endpoints

### For Production
1. Setup production database
2. Configure SSL/HTTPS
3. Setup backups
4. Monitor performance
5. Configure email service

### For Extension
- Add email notifications
- Integrate payment gateway
- Add expense tracking
- Build mobile app
- Add advanced reporting

---

**Built with ❤️ using React, Express, MySQL, and TypeScript**

**Status**: ✅ Production Ready | **Last Updated**: May 2026
