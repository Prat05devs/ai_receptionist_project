const axios = require('axios');

class OpenMicClient {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseURL = 'https://api.openmic.ai/v1';
    this.client = axios.create({
      baseURL: this.baseURL,
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      }
    });
  }

  // Create a new bot
  async createBot(botData) {
    try {
      const response = await this.client.post('/bots', botData);
      return response.data;
    } catch (error) {
      console.error('Error creating bot:', error.response?.data || error.message);
      throw error;
    }
  }

  // Get all bots
  async getBots() {
    try {
      const response = await this.client.get('/bots');
      return response.data;
    } catch (error) {
      console.error('Error fetching bots:', error.response?.data || error.message);
      throw error;
    }
  }

  // Get a specific bot by UID
  async getBot(botUid) {
    try {
      const response = await this.client.get(`/bots/${botUid}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching bot:', error.response?.data || error.message);
      throw error;
    }
  }

  // Update a bot
  async updateBot(botUid, botData) {
    try {
      const response = await this.client.put(`/bots/${botUid}`, botData);
      return response.data;
    } catch (error) {
      console.error('Error updating bot:', error.response?.data || error.message);
      throw error;
    }
  }

  // Delete a bot
  async deleteBot(botUid) {
    try {
      const response = await this.client.delete(`/bots/${botUid}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting bot:', error.response?.data || error.message);
      throw error;
    }
  }

  // Create a function for the bot
  async createFunction(botUid, functionData) {
    try {
      const response = await this.client.post(`/bots/${botUid}/functions`, functionData);
      return response.data;
    } catch (error) {
      console.error('Error creating function:', error.response?.data || error.message);
      throw error;
    }
  }

  // Update webhook configuration
  async updateWebhooks(botUid, webhookConfig) {
    try {
      const response = await this.client.put(`/bots/${botUid}/webhooks`, webhookConfig);
      return response.data;
    } catch (error) {
      console.error('Error updating webhooks:', error.response?.data || error.message);
      throw error;
    }
  }
}

module.exports = OpenMicClient;
