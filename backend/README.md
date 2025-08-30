# CodeAlpha E-Store Backend

A complete Node.js backend for the CodeAlpha E-Store application with MongoDB database, featuring user authentication, product management, shopping cart functionality, and order processing.

## Features

- 🔐 **User Authentication & Authorization**
  - JWT-based authentication
  - User registration and login
  - Role-based access control (User/Admin)
  - Password hashing with bcrypt

- 🛍️ **Product Management**
  - CRUD operations for products
  - Image upload with validation
  - Category-based filtering
  - Search functionality
  - Stock management

- 🛒 **Shopping Cart**
  - Add/remove items
  - Update quantities
  - Stock validation
  - Cart persistence

- 📦 **Order Management**
  - Create orders from cart
  - Order status tracking
  - Payment integration ready
  - Order history

- 🔒 **Security Features**
  - Input validation
  - Rate limiting
  - CORS configuration
  - Helmet security headers
  - File upload validation

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **File Upload**: Multer
- **Validation**: Express-validator
- **Security**: Helmet, bcryptjs
- **Rate Limiting**: Express-rate-limit

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd CodeAlpha_estore/backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   - Copy `config.env` and update the values:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/codealpha_estore
   JWT_SECRET=your_jwt_secret_key_here_change_in_production
   NODE_ENV=development
   ```

4. **Start MongoDB**
   - Make sure MongoDB is running on your system
   - Or use MongoDB Atlas (cloud service)

5. **Run the application**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| POST | `/api/users/register` | Register new user | Public |
| POST | `/api/users/login` | User login | Public |
| GET | `/api/users/profile` | Get user profile | Private |
| PUT | `/api/users/profile` | Update user profile | Private |
| PUT | `/api/users/change-password` | Change password | Private |

### Products

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| GET | `/api/products` | Get all products | Public |
| GET | `/api/products/:id` | Get single product | Public |
| GET | `/api/products/categories` | Get product categories | Public |
| POST | `/api/products` | Create product | Admin |
| PUT | `/api/products/:id` | Update product | Admin |
| DELETE | `/api/products/:id` | Delete product | Admin |

### Cart

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| GET | `/api/cart` | Get user cart | Private |
| POST | `/api/cart/add` | Add item to cart | Private |
| PUT | `/api/cart/update` | Update cart item | Private |
| DELETE | `/api/cart/remove/:productId` | Remove item from cart | Private |
| DELETE | `/api/cart/clear` | Clear cart | Private |
| GET | `/api/cart/summary` | Get cart summary | Private |

### Orders

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| POST | `/api/orders` | Create order | Private |
| GET | `/api/orders` | Get user orders | Private |
| GET | `/api/orders/:id` | Get order details | Private |
| PUT | `/api/orders/:id/pay` | Mark order as paid | Private |
| GET | `/api/orders/admin/all` | Get all orders | Admin |
| PUT | `/api/orders/:id/status` | Update order status | Admin |
| GET | `/api/orders/admin/stats` | Get order statistics | Admin |

## API Usage Examples

### User Registration
```bash
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### User Login
```bash
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get Products
```bash
curl -X GET "http://localhost:5000/api/products?page=1&limit=10&category=Electronics"
```

### Add to Cart (with authentication)
```bash
curl -X POST http://localhost:5000/api/cart/add \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "productId": "product_id_here",
    "quantity": 2
  }'
```

### Create Order
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "shippingAddress": {
      "name": "John Doe",
      "street": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001",
      "country": "USA",
      "phone": "+1234567890"
    },
    "paymentMethod": "Credit Card",
    "notes": "Please deliver in the morning"
  }'
```

## Database Models

### User
- Basic user information
- Email and password authentication
- Role-based access control
- Profile management

### Product
- Product details (name, price, description)
- Category classification
- Image storage
- Stock management
- Rating and reviews

### Cart
- User-specific shopping cart
- Product items with quantities
- Price calculations
- Stock validation

### Order
- Order details and items
- Shipping information
- Payment status
- Order status tracking
- Automatic order numbering

## Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: Bcrypt for password security
- **Input Validation**: Comprehensive request validation
- **Rate Limiting**: Protection against abuse
- **CORS**: Cross-origin resource sharing configuration
- **Helmet**: Security headers
- **File Upload Validation**: Image type and size validation

## Error Handling

The API returns consistent error responses:

```json
{
  "status": "error",
  "message": "Error description",
  "errors": [] // Validation errors if any
}
```

## Development

### Project Structure
```
backend/
├── models/          # Database models
├── routes/          # API routes
├── middleware/      # Custom middleware
├── uploads/         # File uploads
├── config.env       # Environment variables
├── package.json     # Dependencies
├── server.js        # Main server file
└── README.md        # This file
```

### Adding New Features

1. **Create Model**: Add new schema in `models/` directory
2. **Create Routes**: Add new routes in `routes/` directory
3. **Update Server**: Register new routes in `server.js`
4. **Add Validation**: Use express-validator for input validation
5. **Add Authentication**: Use middleware for protected routes

## Production Deployment

1. **Environment Variables**: Update `config.env` for production
2. **Database**: Use MongoDB Atlas or production MongoDB instance
3. **JWT Secret**: Use strong, unique JWT secret
4. **File Storage**: Consider cloud storage for images
5. **SSL**: Enable HTTPS
6. **Monitoring**: Add logging and monitoring

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please contact the development team or create an issue in the repository.
