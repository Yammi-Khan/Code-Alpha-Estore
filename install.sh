#!/bin/bash

echo "🚀 Setting up CodeAlpha E-Store..."

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install

# Install backend dependencies
echo "🔧 Installing backend dependencies..."
cd backend
npm install
cd ..

# Install frontend dependencies
echo "⚛️ Installing frontend dependencies..."
cd frontend
npm install
cd ..

echo "✅ Installation complete!"
echo ""
echo "🎯 Next steps:"
echo "1. Update backend/config.env with your MongoDB Atlas connection string"
echo "2. Run 'npm start' to start both frontend and backend"
echo "3. Frontend will be available at: http://localhost:3000"
echo "4. Backend will be available at: http://localhost:5000"
echo ""
echo "📚 For more information, check the README.md file"
