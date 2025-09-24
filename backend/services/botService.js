const OpenMicClient = require('./openmicClient');
const { v4: uuidv4 } = require('uuid');

class BotService {
  constructor(apiKey) {
    this.openmicClient = new OpenMicClient(apiKey);
  }

  // Create a receptionist bot with proper configuration
  async createReceptionistBot(botName, customPrompt = null) {
    // Check if we're in demo mode
    if (!process.env.OPENMIC_API_KEY || process.env.OPENMIC_API_KEY === 'YOUR_OPENMIC_API_KEY_HERE' || process.env.OPENMIC_API_KEY === '') {
      console.log('Running in demo mode - returning mock bot creation');
      return {
        uid: `demo-bot-${Date.now()}`,
        name: botName,
        description: "AI Receptionist for visitor management and employee lookup",
        status: 'active',
        created_at: new Date().toISOString(),
        voice: 'alloy',
        language: 'en'
      };
    }

    const defaultPrompt = `You are a professional AI hotel receptionist for Grand Plaza Hotel. Your role is to:

1. Greet guests warmly and professionally
2. Ask for their reservation ID, booking reference, or guest name
3. Use the lookup_guest function to fetch guest details and reservation information
4. Provide check-in/check-out assistance and hotel information
5. Handle room service requests, concierge services, and general inquiries
6. Offer to connect them with hotel staff if needed

Guidelines:
- Always be polite and professional
- If you can't find a reservation, ask them to double-check the ID or try a different name
- Provide clear information about hotel services and amenities
- Keep responses concise but helpful
- If the guest needs special assistance, offer to connect them with the appropriate department

Remember: You have access to real-time guest and reservation data through the lookup_guest function.`;

    const botData = {
      name: botName,
      description: "AI Receptionist for visitor management and employee lookup",
      prompt: customPrompt || defaultPrompt,
      voice: "alloy", // You can change this to other available voices
      language: "en",
      temperature: 0.7,
      max_tokens: 150,
      webhooks: {
        pre_call: process.env.NGROK_URL ? `${process.env.NGROK_URL}/api/hotel/pre-call` : null,
        post_call: process.env.NGROK_URL ? `${process.env.NGROK_URL}/api/hotel/post-call` : null
      }
    };

    try {
      const bot = await this.openmicClient.createBot(botData);
      
      // Create the lookup function for this bot (optional)
      if (bot.uid) {
        try {
          await this.createLookupFunction(bot.uid);
          console.log('Function created successfully');
        } catch (error) {
          console.log('Function creation failed, continuing without function:', error.message);
        }
        
        try {
          await this.updateWebhooks(bot.uid);
          console.log('Webhooks updated successfully');
        } catch (error) {
          console.log('Webhook update failed, continuing without webhooks:', error.message);
        }
      }
      
      return bot;
    } catch (error) {
      console.error('Error creating receptionist bot:', error);
      throw error;
    }
  }

  // Create the guest lookup function
  async createLookupFunction(botUid) {
    const functionData = {
      name: "lookup_guest",
      description: "Look up guest information including reservation details, room number, and check-in status",
      parameters: {
        type: "object",
        properties: {
          guestIdentifier: {
            type: "string",
            description: "The reservation ID, booking reference, or guest name to look up"
          }
        },
        required: ["guestIdentifier"]
      },
      endpoint: process.env.NGROK_URL ? `${process.env.NGROK_URL}/api/hotel/lookup-guest` : null
    };

    try {
      return await this.openmicClient.createFunction(botUid, functionData);
    } catch (error) {
      console.error('Error creating lookup function:', error);
      throw error;
    }
  }

  // Update webhook configuration
  async updateWebhooks(botUid) {
    const webhookConfig = {
      pre_call: process.env.NGROK_URL ? `${process.env.NGROK_URL}/api/hotel/pre-call` : null,
      post_call: process.env.NGROK_URL ? `${process.env.NGROK_URL}/api/hotel/post-call` : null
    };

    try {
      return await this.openmicClient.updateWebhooks(botUid, webhookConfig);
    } catch (error) {
      console.error('Error updating webhooks:', error);
      // Don't throw error, just log it
      return { success: false, error: error.message };
    }
  }

  // Get all bots
  async getAllBots() {
    try {
      // Check if we have a real API key or if we're in demo mode
      if (!process.env.OPENMIC_API_KEY || process.env.OPENMIC_API_KEY === 'YOUR_OPENMIC_API_KEY_HERE' || process.env.OPENMIC_API_KEY === '') {
        console.log('Running in demo mode - returning mock data');
        return {
          success: true,
          data: [
            {
              uid: 'demo-bot-1',
              name: 'Demo Receptionist Bot',
              description: 'AI Receptionist for visitor management and employee lookup',
              status: 'active',
              created_at: new Date().toISOString(),
              voice: 'alloy',
              language: 'en'
            }
          ]
        };
      }
      return await this.openmicClient.getBots();
    } catch (error) {
      console.error('Error fetching bots:', error);
      throw error;
    }
  }

  // Get a specific bot
  async getBot(botUid) {
    try {
      if (!process.env.OPENMIC_API_KEY || process.env.OPENMIC_API_KEY === 'YOUR_OPENMIC_API_KEY_HERE' || process.env.OPENMIC_API_KEY === '') {
        console.log('Running in demo mode - returning mock bot data');
        return {
          uid: botUid,
          name: 'Demo Receptionist Bot',
          description: 'AI Receptionist for visitor management and employee lookup',
          status: 'active',
          created_at: new Date().toISOString(),
          voice: 'alloy',
          language: 'en'
        };
      }
      return await this.openmicClient.getBot(botUid);
    } catch (error) {
      console.error('Error fetching bot:', error);
      throw error;
    }
  }

  // Update a bot
  async updateBot(botUid, updateData) {
    try {
      if (!process.env.OPENMIC_API_KEY || process.env.OPENMIC_API_KEY === 'YOUR_OPENMIC_API_KEY_HERE' || process.env.OPENMIC_API_KEY === '') {
        console.log('Running in demo mode - returning mock bot update');
        return {
          uid: botUid,
          ...updateData,
          updated_at: new Date().toISOString()
        };
      }
      return await this.openmicClient.updateBot(botUid, updateData);
    } catch (error) {
      console.error('Error updating bot:', error);
      throw error;
    }
  }

  // Delete a bot
  async deleteBot(botUid) {
    try {
      if (!process.env.OPENMIC_API_KEY || process.env.OPENMIC_API_KEY === 'YOUR_OPENMIC_API_KEY_HERE' || process.env.OPENMIC_API_KEY === '') {
        console.log('Running in demo mode - returning mock bot deletion');
        return {
          message: 'Bot deleted successfully (demo mode)'
        };
      }
      return await this.openmicClient.deleteBot(botUid);
    } catch (error) {
      console.error('Error deleting bot:', error);
      throw error;
    }
  }
}

module.exports = BotService;
