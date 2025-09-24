const express = require('express');
const router = express.Router();
const BotService = require('../services/botService');

// Initialize bot service with API key from environment
const botService = new BotService(process.env.OPENMIC_API_KEY);

// Get all bots
router.get('/', async (req, res) => {
  try {
    const result = await botService.getAllBots();
    
    // Handle both direct array and wrapped response
    if (Array.isArray(result)) {
      res.json({ success: true, data: result });
    } else if (result.success && result.data) {
      res.json({ success: true, data: result.data });
    } else {
      res.json({ success: true, data: result });
    }
  } catch (error) {
    console.error('Error fetching bots:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to fetch bots',
      details: error.message 
    });
  }
});

// Get a specific bot by UID
router.get('/:botUid', async (req, res) => {
  try {
    const { botUid } = req.params;
    const bot = await botService.getBot(botUid);
    res.json({ success: true, data: bot });
  } catch (error) {
    console.error('Error fetching bot:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to fetch bot',
      details: error.message 
    });
  }
});

// Create a new receptionist bot
router.post('/', async (req, res) => {
  try {
    const { name, customPrompt } = req.body;
    
    if (!name) {
      return res.status(400).json({ 
        success: false, 
        error: 'Bot name is required' 
      });
    }

    const bot = await botService.createReceptionistBot(name, customPrompt);
    res.json({ success: true, data: bot });
  } catch (error) {
    console.error('Error creating bot:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to create bot',
      details: error.message 
    });
  }
});

// Update a bot
router.put('/:botUid', async (req, res) => {
  try {
    const { botUid } = req.params;
    const updateData = req.body;
    
    const bot = await botService.updateBot(botUid, updateData);
    res.json({ success: true, data: bot });
  } catch (error) {
    console.error('Error updating bot:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to update bot',
      details: error.message 
    });
  }
});

// Delete a bot
router.delete('/:botUid', async (req, res) => {
  try {
    const { botUid } = req.params;
    await botService.deleteBot(botUid);
    res.json({ success: true, message: 'Bot deleted successfully' });
  } catch (error) {
    console.error('Error deleting bot:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to delete bot',
      details: error.message 
    });
  }
});

// Update webhooks for a bot
router.post('/:botUid/webhooks', async (req, res) => {
  try {
    const { botUid } = req.params;
    await botService.updateWebhooks(botUid);
    res.json({ success: true, message: 'Webhooks updated successfully' });
  } catch (error) {
    console.error('Error updating webhooks:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to update webhooks',
      details: error.message 
    });
  }
});

module.exports = router;
