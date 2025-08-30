# Authentication Setup Guide

This guide explains how to set up and use the authentication system in the CodeAlpha E-Store application.

## Overview

The application now includes a complete authentication system with:
- User registration and login
- JWT-based authentication
- Role-based access control (User/Admin)
- Protected routes for admin functions

## Backend Setup

### 1. Create Admin User

To create an admin user for testing, run the following command from the `backend` directory:

```bash
cd backend
node createAdmin.js
```

This will create an admin user with the following credentials:
- **Email**: admin@example.com
- **Password**: admin123
- **Role**: admin

### 2. Start Backend Server

```bash
cd backend
npm install
npm start
```

The backend will run on `http://localhost:5000`

## Frontend Setup

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Start Frontend Development Server

```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Using the Authentication System

### 1. User Registration

1. Navigate to `/register` or click "Register" in the header
2. Fill in your details:
   - Full Name (minimum 2 characters)
   - Email Address (must be valid format)
   - Password (minimum 6 characters)
   - Confirm Password
3. Click "Create Account"
4. You'll be automatically logged in and redirected to the home page

### 2. User Login

1. Navigate to `/login` or click "Login" in the header
2. Enter your email and password
3. Click "Sign In"
4. You'll be redirected to the home page

### 3. Admin Features

After logging in as an admin user, you'll have access to:

- **Add Product** (`/add-product`) - Create new products
- **Edit Product** (`/edit-product/:id`) - Modify existing products
- **Delete Products** - Remove products from the store

### 4. Logout

1. Click on your username in the header
2. Click the "Logout" button in the dropdown menu
3. You'll be logged out and redirected to the home page

## Protected Routes

The following routes require authentication and admin privileges:

- `/add-product` - Create new products
- `/edit-product/:id` - Edit existing products

If you try to access these routes without proper authentication:
1. You'll be redirected to the login page
2. After logging in, you'll be redirected back to the intended page

## API Endpoints

### Authentication
- `POST /api/users/register` - User registration
- `POST /api/users/login` - User login
- `GET /api/users/profile` - Get user profile (requires authentication)

### Products (Admin Only)
- `POST /api/products` - Create product (requires admin token)
- `PUT /api/products/:id` - Update product (requires admin token)
- `DELETE /api/products/:id` - Delete product (requires admin token)

## Security Features

- **JWT Tokens**: Secure authentication tokens with 30-day expiration
- **Password Hashing**: Passwords are hashed using bcrypt
- **Role-based Access**: Admin functions are restricted to admin users
- **Protected Routes**: Frontend routes check authentication status
- **Token Validation**: Backend validates tokens on each protected request

## Troubleshooting

### "Not authorized, no token" Error

This error occurs when trying to access admin functions without authentication:

1. **Solution**: Log in to your account first
2. **Check**: Ensure you're using an admin account
3. **Verify**: Check that the backend is running and accessible

### "You need admin privileges" Error

This error occurs when a regular user tries to access admin functions:

1. **Solution**: Use an admin account (admin@example.com / admin123)
2. **Alternative**: Register a new account and modify the database to set role to 'admin'

### Token Expired

If you get authentication errors after being inactive:

1. **Solution**: Log out and log back in
2. **Note**: Tokens expire after 30 days of inactivity

## Development Notes

- The authentication context is available throughout the app via `useAuth()`
- User state is persisted in localStorage
- Admin status is checked on each protected route access
- All API requests to protected endpoints include the Authorization header

## Testing

To test the complete flow:

1. Start both backend and frontend servers
2. Create an admin user using `node createAdmin.js`
3. Log in with admin credentials
4. Try adding a product
5. Try editing a product
6. Log out and verify you can't access admin functions
7. Log back in and verify functionality is restored
