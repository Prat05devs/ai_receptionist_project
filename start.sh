#!/bin/bash

# AI Receptionist Project Startup Script

echo "🚀 Starting AI Receptionist Project..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "📦 Installing backend dependencies..."
cd backend
npm install

echo "📦 Installing frontend dependencies..."
cd ../frontend
npm install

echo "🔧 Setting up environment..."
cd ../backend
if [ ! -f .env ]; then

    echo "⚠️  No .env file found. Please create one with your OpenMic API key"
    echo "   See SETUP.md for detailed instructions"
fi

echo "✅ Setup complete!"
echo ""
echo "🚀 Starting servers..."

# Start backend
echo "📡 Starting backend server..."
npm start &
BACKEND_PID=$!

# Wait for backend to start
sleep 3

# Start frontend
echo "🌐 Starting frontend server..."
cd ../frontend
npm run dev &
FRONTEND_PID=$!

echo ""
echo "✅ Both servers are running!"
echo "   Backend: http://localhost:3001"
echo "   Frontend: http://localhost:3000"
echo ""
echo "📋 Next steps:"
echo "   1. Set up ngrok: ngrok http 3001"
echo "   2. Configure webhooks in OpenMic dashboard"
echo "   3. Create a receptionist bot"
echo "   4. Test the system!"
echo ""
echo "Press Ctrl+C to stop both servers"

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "🛑 Stopping servers..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    echo "✅ Servers stopped"
    exit 0
}

# Set trap to cleanup on script exit
trap cleanup SIGINT SIGTERM

# Wait for user to stop
wait
