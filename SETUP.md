# AI Receptionist Setup Guide

## Prerequisites

1. **Node.js** (v16 or higher)
2. **OpenMic API Key** - Get from https://chat.openmic.ai/api-key-demo-735023852
3. **Ngrok** - For webhook tunneling (install from https://ngrok.com/)

## Environment Setup

Create a `.env` file in the backend directory with the following variables:

```env
# OpenMic API Configuration
OPENMIC_API_KEY=your_openmic_api_key_here

# Server Configuration
PORT=3001

# Ngrok Configuration (for webhooks)
NGROK_URL=your_ngrok_url_here
```

## Installation & Setup

### 1. Backend Setup

```bash
cd backend
npm install
```

### 2. Frontend Setup

```bash
cd frontend
npm install
```

### 3. Start the Backend Server

```bash
cd backend
npm start
```

The backend will run on http://localhost:3001

### 4. Start the Frontend

```bash
cd frontend
npm run dev
```

The frontend will run on http://localhost:3000

### 5. Setup Ngrok for Webhooks

In a new terminal:

```bash
ngrok http 3001
```

Copy the HTTPS URL (e.g., https://abc123.ngrok.io) and update your `.env` file:

```env
NGROK_URL=https://abc123.ngrok.io
```

Restart the backend server after updating the NGROK_URL.

## OpenMic Dashboard Configuration

### 1. Create a Bot

1. Go to the OpenMic dashboard
2. Create a new bot
3. Use the receptionist prompt from the bot creation form
4. Note the bot UID

### 2. Configure Webhooks

Set the following webhook URLs in your bot configuration:

- **Pre-call Webhook**: `https://your-ngrok-url.ngrok.io/api/pre-call`
- **Post-call Webhook**: `https://your-ngrok-url.ngrok.io/api/post-call`

### 3. Configure Function Calls

Add a custom function with:
- **Function Name**: `lookup_employee`
- **Endpoint**: `https://your-ngrok-url.ngrok.io/api/lookup-employee`
- **Description**: Look up employee information including location and availability status
- **Parameters**: 
  ```json
  {
    "type": "object",
    "properties": {
      "employeeName": {
        "type": "string",
        "description": "The full name of the employee to look up"
      }
    },
    "required": ["employeeName"]
  }
  ```

## Testing the System

1. **Create a Bot**: Use the UI to create a new receptionist bot
2. **Test Call**: Use the "Test Call" feature in the OpenMic dashboard
3. **View Logs**: Check the call history in the UI to see the results

## Receptionist Use Case Flow

1. **Pre-call**: System provides company context and visitor ID
2. **During Call**: 
   - AI greets visitor
   - Asks for employee name
   - Uses function call to lookup employee details
   - Provides directions and status
3. **Post-call**: System logs the call with summary and metadata

## Available Employees for Testing

- Alice Johnson (Engineering, Floor 12, Desk A4) - Available
- Bob Williams (Marketing, Floor 10, Desk B2) - In a meeting
- Charlie Brown (HR, Floor 10, Desk C1) - Away
- Diana Prince (Finance, Floor 8, Desk D3) - Available
- Eve Smith (Sales, Floor 6, Desk E1) - In a meeting
- Frank Miller (Engineering, Floor 12, Desk F2) - Available

## Troubleshooting

1. **API Key Issues**: Ensure your OpenMic API key is valid and has proper permissions
2. **Webhook Issues**: Check that ngrok is running and the URL is correct
3. **CORS Issues**: The backend is configured to allow all origins for development
4. **Function Call Issues**: Ensure the function is properly configured in the OpenMic dashboard

## API Endpoints

- `GET /api/bots` - List all bots
- `POST /api/bots` - Create a new bot
- `PUT /api/bots/:uid` - Update a bot
- `DELETE /api/bots/:uid` - Delete a bot
- `POST /api/bots/:uid/webhooks` - Update webhooks
- `GET /api/call-logs` - Get call history
- `POST /api/pre-call` - Pre-call webhook
- `POST /api/lookup-employee` - Employee lookup function
- `POST /api/post-call` - Post-call webhook
