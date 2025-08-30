# CodeAlpha E-Store

A full-stack e-commerce application built with React frontend and Node.js backend with MongoDB database.

## 🏗️ Project Structure

```
CodeAlpha_estore/
├── frontend/          # React frontend application
│   ├── src/          # React source code
│   ├── public/       # Public assets
│   └── package.json  # Frontend dependencies
├── backend/           # Node.js backend API
│   ├── models/       # Database models
│   ├── routes/       # API routes
│   ├── middleware/   # Custom middleware
│   └── package.json  # Backend dependencies
└── package.json      # Root project configuration
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd CodeAlpha_estore
   ```

2. **Install all dependencies**
   ```bash
   npm run install-all
   ```

3. **Configure environment variables**
   - Update `backend/config.env` with your MongoDB Atlas connection string
   - Set your JWT secret

4. **Start both frontend and backend**
   ```bash
   npm start
   ```

## 📁 Individual Setup

### Frontend Setup
```bash
cd frontend
npm install
npm start
```
Frontend will run on: `http://localhost:3000`

### Backend Setup
```bash
cd backend
npm install
npm run dev
```
Backend will run on: `http://localhost:5000`

## 🛠️ Available Scripts

### Root Level
- `npm start` - Start both frontend and backend
- `npm run server` - Start only backend
- `npm run client` - Start only frontend
- `npm run install-all` - Install dependencies for all parts
- `npm run build` - Build frontend for production

### Frontend
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests

### Backend
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server

## 🔧 Configuration

### Backend Environment Variables
Create `backend/config.env`:
```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

### Frontend Configuration
The frontend is configured to connect to the backend API at `http://localhost:5000`.

## 🌟 Features

### Frontend
- React 18 with modern hooks
- Responsive design with CSS
- Dark/Light theme toggle
- Shopping cart functionality
- Product browsing and details
- User authentication UI

### Backend
- RESTful API with Express.js
- MongoDB with Mongoose ODM
- JWT authentication
- File upload with Multer
- Input validation
- Security middleware

## 📚 API Documentation

### Authentication
- `POST /api/users/register` - User registration
- `POST /api/users/login` - User login
- `GET /api/users/profile` - Get user profile

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update` - Update cart item
- `DELETE /api/cart/remove/:productId` - Remove item from cart

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order details

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Input validation and sanitization
- CORS configuration
- Rate limiting
- Helmet security headers

## 🚀 Deployment

### Frontend Deployment
```bash
cd frontend
npm run build
```
Deploy the `build` folder to your hosting service.

### Backend Deployment
```bash
cd backend
npm start
```
Deploy to platforms like Heroku, Railway, or DigitalOcean.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions, please create an issue in the repository.
