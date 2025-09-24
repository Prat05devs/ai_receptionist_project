# AI Receptionist Agent using OpenMic API

A comprehensive AI receptionist system built with OpenMic API integration, featuring bot management, real-time call handling, and intelligent hotel guest assistance.

## 🎯 Project Overview

This project implements a domain-specific AI intake agent for hotel receptionist services using the OpenMic API. The system provides:

- **Bot Management**: Create, update, and manage AI receptionist bots
- **Real-time Call Handling**: Pre-call, in-call, and post-call webhook integration
- **Guest Lookup**: Dynamic function calls to fetch guest information during calls
- **Call Logging**: Comprehensive call history and transcript management
- **Modern UI**: Clean, responsive interface built with Next.js and Tailwind CSS

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend       │    │   OpenMic API   │
│   (Next.js)     │◄──►│   (Node.js)     │◄──►│   (External)    │
│   Port: 3005    │    │   Port: 3002    │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │
         │                       │
         ▼                       ▼
┌─────────────────┐    ┌─────────────────┐
│   Bot Manager   │    │   Webhooks      │
│   Call History  │    │   Function API  │
└─────────────────┘    └─────────────────┘
         │                       │
         │                       │
         ▼                       ▼
┌─────────────────┐    ┌─────────────────┐
│   ngrok Tunnel  │    │   Hotel Data    │
│   (Public URL)  │    │   (Mock DB)     │
└─────────────────┘    └─────────────────┘
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v16 or higher)
- **OpenMic API Key** (Get from [OpenMic Dashboard](https://dashboard.openmic.ai))
- **ngrok** (for webhook tunneling)
- **Git** (for cloning the repository)

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd ai-receptionist-project
```

### Step 2: Install Dependencies

```bash
# Backend dependencies
cd backend
npm install

# Frontend dependencies
cd ../frontend
npm install
```

### Step 3: Get Your OpenMic API Key

1. Go to [OpenMic Dashboard](https://dashboard.openmic.ai)
2. Sign up or log in to your account
3. Navigate to API Keys section
4. Generate a new API key
5. Copy the API key (starts with `omic_`)

### Step 4: Set Up ngrok

1. **Install ngrok**:
   ```bash
   # Download from https://ngrok.com/download
   # Or install via package manager
   brew install ngrok  # macOS
   ```

2. **Sign up for ngrok**:
   - Go to [ngrok.com](https://ngrok.com)
   - Create a free account
   - Get your authtoken from the dashboard

3. **Configure ngrok**:
   ```bash
   ngrok config add-authtoken YOUR_NGROK_AUTHTOKEN
   ```

### Step 5: Configure Environment Variables

Create a `.env` file in the `backend` directory:

```bash
cd backend
touch .env
```

Add the following content to `.env`:

```env
# Required - Your OpenMic API Key
OPENMIC_API_KEY=omic_your_actual_api_key_here

# Required - Will be set after starting ngrok
NGROK_URL=https://your-ngrok-url.ngrok-free.dev

# Optional - Backend port (default: 3002)
PORT=3002
```

### Step 6: Start the Application

**Terminal 1 - Start Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Start ngrok:**
```bash
cd backend
./ngrok http 3002
```
*Copy the ngrok URL (e.g., `https://abc123.ngrok-free.dev`) and update your `.env` file*

**Terminal 3 - Start Frontend:**
```bash
cd frontend
npm run dev
```

### Step 7: Update Environment with ngrok URL

After starting ngrok, update your `.env` file with the actual ngrok URL:

```env
NGROK_URL=https://abc123.ngrok-free.dev
```

Then restart the backend:
```bash
cd backend
# Stop with Ctrl+C, then restart
npm run dev
```

### Step 8: Access the Application

- **Frontend Dashboard**: http://localhost:3005
- **Backend API**: http://localhost:3002
- **ngrok Tunnel**: https://your-ngrok-url.ngrok-free.dev

## 📋 Features

### Bot Management
- ✅ Create new receptionist bots with custom prompts
- ✅ List and view all configured bots
- ✅ Update bot configurations
- ✅ Delete bots
- ✅ Update webhook configurations

### Call Handling
- ✅ **Pre-call Webhook**: Provides hotel context and guest information
- ✅ **In-call Function Calls**: Real-time guest lookup during conversations
- ✅ **Post-call Webhook**: Logs call transcripts and generates summaries

### Call History
- ✅ View all call logs with timestamps
- ✅ Guest lookup tracking
- ✅ Call summaries and transcripts
- ✅ Real-time updates
- ✅ Expandable transcript viewing

## 🔧 API Endpoints

### Bot Management
- `GET /api/bots` - List all bots
- `POST /api/bots` - Create a new bot
- `PUT /api/bots/:uid` - Update a bot
- `DELETE /api/bots/:uid` - Delete a bot
- `POST /api/bots/:uid/webhooks` - Update webhooks

### Hotel Webhooks
- `POST /api/hotel/pre-call` - Pre-call webhook (hotel context)
- `POST /api/hotel/lookup-guest` - Guest lookup function
- `POST /api/hotel/post-call` - Post-call webhook (call logging)
- `GET /api/call-logs` - Get call history

## 🏨 Hotel Receptionist Use Case

### Pre-call Flow
1. System receives call initiation
2. Provides hotel context (amenities, services, weather)
3. Loads guest information if available
4. Sets up initial conversation parameters

### During Call Flow
1. AI greets guest professionally
2. Asks for reservation ID, booking reference, or guest name
3. Uses function call to lookup guest details
4. Provides check-in/check-out assistance
5. Offers hotel services and amenities information
6. Handles room service, concierge, and general inquiries

### Post-call Flow
1. Receives call transcript and metadata
2. Extracts guest information mentioned
3. Identifies service requests (check-in, room service, etc.)
4. Generates call summary
5. Logs all information for hotel staff review

## 🧪 Testing

### Available Test Guests
- **John Smith** (Room 1205, Checked In) - Deluxe King
- **Sarah Johnson** (Room 0803, Confirmed) - Standard Queen
- **Michael Brown** (Room 1502, Checked In) - Executive Suite
- **Emily Davis** (Room TBD, Confirmed) - Pool View King
- **David Wilson** (Room 2201, Checked In) - Presidential Suite

### Test Scenarios
1. **Guest Lookup by Name**: "Look up John Smith" - should return room 1205, check-in status
2. **Reservation Lookup**: "Find reservation RES-2024-002" - should return Sarah Johnson's details
3. **Room Service Request**: "I need room service" - should be categorized as room-service
4. **Check-in Inquiry**: "I want to check in" - should be categorized as check-in
5. **Concierge Request**: "What restaurants do you recommend?" - should be categorized as concierge

### OpenMic Dashboard Testing
1. Go to your OpenMic dashboard
2. Select your bot
3. Click "Test Call"
4. Try the test scenarios above
5. Check your dashboard at http://localhost:3005 for logged calls

## 📁 Project Structure

```
ai-receptionist-project/
├── backend/
│   ├── data/
│   │   └── mockDatabase.js          # Hotel guests and reservations data
│   ├── routes/
│   │   ├── bots.js                  # Bot management routes
│   │   ├── webhooks.js              # General webhook endpoints
│   │   └── hotelWebhooks.js         # Hotel-specific webhook endpoints
│   ├── services/
│   │   ├── openmicClient.js         # OpenMic API client
│   │   └── botService.js            # Bot management service
│   ├── server.js                    # Main server file
│   ├── .env                         # Environment variables
│   ├── ngrok                        # ngrok executable
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx             # Main dashboard page
│   │   │   ├── page.js              # Alternative page (can be removed)
│   │   │   └── layout.tsx           # App layout
│   │   └── components/
│   │       ├── BotManager.js        # Bot management UI
│   │       └── CallHistory.js       # Call history UI
│   ├── package.json
│   └── next.config.ts
├── SETUP.md                         # Detailed setup guide
└── README.md                        # This file
```

## 🔐 Environment Variables

Create a `.env` file in the `backend` directory with the following variables:

```env
# Required - Your OpenMic API Key from dashboard
OPENMIC_API_KEY=omic_your_actual_api_key_here

# Required - Your ngrok URL (update after starting ngrok)
NGROK_URL=https://your-ngrok-url.ngrok-free.dev

# Optional - Backend port (default: 3002)
PORT=3002
```

## 🚨 Troubleshooting

### Common Issues

1. **API Key Invalid**
   - Verify your OpenMic API key is correct
   - Check API key permissions in OpenMic dashboard
   - Ensure the key starts with `omic_`

2. **Webhooks Not Working**
   - Ensure ngrok is running and accessible
   - Verify NGROK_URL in environment variables
   - Check webhook URLs in OpenMic dashboard
   - Test webhook endpoints manually with curl

3. **Function Calls Failing**
   - Verify function configuration in OpenMic dashboard
   - Check function endpoint URL is accessible
   - Ensure function parameters match expected format
   - Test function endpoint manually

4. **Port Already in Use**
   ```bash
   # Kill process using port 3002
   lsof -ti:3002 | xargs kill -9
   
   # Or use a different port
   PORT=3003 npm run dev
   ```

5. **ngrok Authentication Failed**
   ```bash
   # Reconfigure ngrok with correct authtoken
   ngrok config add-authtoken YOUR_CORRECT_AUTHTOKEN
   ```

6. **Frontend Not Loading**
   - Check if backend is running on port 3002
   - Verify frontend is running on port 3005
   - Check browser console for errors
   - Ensure all dependencies are installed

### Testing Webhooks Manually

```bash
# Test pre-call webhook
curl -X POST -H "Content-Type: application/json" \
  -d '{"guestId":"guest-001"}' \
  https://your-ngrok-url.ngrok-free.dev/api/hotel/pre-call

# Test guest lookup function
curl -X POST -H "Content-Type: application/json" \
  -d '{"parameters":{"guestIdentifier":"John Smith"}}' \
  https://your-ngrok-url.ngrok-free.dev/api/hotel/lookup-guest

# Test call logs
curl https://your-ngrok-url.ngrok-free.dev/api/call-logs
```

## 📚 Documentation

- [OpenMic API Documentation](https://docs.openmic.ai/)
- [Pre-call Webhook Docs](https://docs.openmic.ai/pre-call-webhook)
- [Post-call Webhook Docs](https://docs.openmic.ai/post-call-webhook)
- [Function Call Docs](https://docs.openmic.ai/function-calls)

## 🎯 Assignment Requirements

This project fulfills the following assignment requirements:

- ✅ **Domain-specific AI intake agent** (Hotel Receptionist)
- ✅ **OpenMic API integration** (Complete)
- ✅ **Bot CRUD operations** (Create, Read, Update, Delete)
- ✅ **Pre-call webhook implementation** (Hotel context loading)
- ✅ **In-call function call integration** (Guest lookup)
- ✅ **Post-call webhook implementation** (Call logging)
- ✅ **Call logging and history** (Comprehensive)
- ✅ **Modern UI for bot management** (Next.js + Tailwind)
- ✅ **Comprehensive documentation** (This README)

## 🎥 Demo Flow

For a complete demo of the system, follow this flow:

1. **Setup**: Follow the installation steps above
2. **Create Bot**: Use the frontend to create a new receptionist bot
3. **Configure Webhooks**: Update webhooks with your ngrok URL
4. **Test Call**: Make a test call from OpenMic dashboard
5. **Guest Lookup**: During the call, ask to look up a guest
6. **View Logs**: Check the call logs in the dashboard
7. **Verify Transcript**: Expand the transcript to see full conversation

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Test thoroughly
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues:

1. Check the troubleshooting section above
2. Verify all environment variables are set correctly
3. Ensure all services are running (backend, frontend, ngrok)
4. Check the browser console and terminal logs for errors
5. Test webhook endpoints manually with curl

## 🎉 Success!

Once everything is set up correctly, you should see:

- ✅ Frontend dashboard at http://localhost:3005
- ✅ Backend API responding at http://localhost:3002
- ✅ ngrok tunnel active with public URL
- ✅ Bots listed in the dashboard
- ✅ Test calls working with guest lookup
- ✅ Call logs appearing in real-time

Your AI Receptionist system is now ready for production use! 🚀