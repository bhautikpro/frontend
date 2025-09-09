# User Management System - Project Documentation

## 📋 Project Overview
A modern React frontend application for user management with authentication, CRUD operations, search, filter, pagination, and beautiful UI built with Tailwind CSS.

**Live Demo**: `http://localhost:5173/`
**Admin Login**: admin@example.com / admin123

## ✨ Key Features
- ✅ JWT Authentication with secure cookie storage
- ✅ User CRUD operations (Create, Read, Update, Delete)
- ✅ Real-time search by name/email
- ✅ Filter users by role (Admin/User)
- ✅ Pagination for efficient data loading
- ✅ Responsive design for all devices
- ✅ Professional UI with Tailwind CSS

## 🛠️ Tech Stack
- **React 18** - Frontend framework
- **React Router DOM** - Client-side routing
- **Tailwind CSS v4** - Styling framework
- **Axios** - API client
- **React Hook Form** - Form handling
- **js-cookie** - Cookie management

## 📁 Project Structure
```
src/
├── components/
│ ├── LoginForm.js # Login form
│ ├── UserTable.js # User table with search/filter
│ ├── UserForm.js # Create/Edit form
│ └── ProtectedRoute.js # Route protection
├── pages/
│ ├── Login.js # Login page
│ └── Dashboard.js # Main dashboard
├── services/
│ └── api.js # API configuration
├── App.js
├── index.js
└── index.CSS
```
## 🚀 Installation & Setup

**Install Dependencies**
```npm install```
**Start Application**
```npm start```

## 🔌 API Endpoints
- `POST /api/auth/login` - User login
- `GET /api/users` - Get users (with search, filter, pagination)
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## 📱 Features Walkthrough

### Authentication
- Login with JWT token storage in cookies
- Automatic redirect for protected routes
- Token expires in 24 hours

### User Management
- **View Users**: Paginated table with all user data
- **Search**: Type in search box to filter by name/email
- **Filter**: Select role dropdown (Admin/User/All)
- **Create**: Click "Create New User" button, fill form
- **Edit**: Click "Edit" button in table row
- **Delete**: Click "Delete" with confirmation dialog

### UI Features
- Mobile-responsive design
- Professional color scheme (blue/gray)
- Hover effects and smooth transitions
- Form validation with error messages

## 🧪 Testing Checklist
- [ ] Login with admin credentials
- [ ] Create new user
- [ ] Search for existing user
- [ ] Filter by role
- [ ] Edit user information
- [ ] Delete user

## 🔒 Security Features
- JWT token authentication
- Protected routes
- Form validation
- Secure cookie storage