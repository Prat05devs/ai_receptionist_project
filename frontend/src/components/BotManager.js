'use client';

import { useState, useEffect } from 'react';

export default function BotManager() {
  const [bots, setBots] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingBot, setEditingBot] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    customPrompt: ''
  });
  const [webhookUrls, setWebhookUrls] = useState({});
  const [showWebhookUrls, setShowWebhookUrls] = useState({});

  const fetchBots = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('http://localhost:3002/api/bots');
      const data = await response.json();
      
      if (data.success) {
        // Handle nested data structure: data.data.bots or data.data
        let botsArray = [];
        if (data.data?.bots && Array.isArray(data.data.bots)) {
          botsArray = data.data.bots;
        } else if (data.data?.data && Array.isArray(data.data.data)) {
          botsArray = data.data.data;
        } else if (Array.isArray(data.data)) {
          botsArray = data.data;
        } else if (Array.isArray(data)) {
          botsArray = data;
        }
        setBots(botsArray);
      } else {
        console.error('Failed to fetch bots:', data.error);
        setBots([]);
      }
    } catch (error) {
      console.error('Error fetching bots:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBots();
  }, []);

  const handleCreateBot = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:3002/api/bots', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      
      if (data.success) {
        setBots([data.data, ...bots]);
        setFormData({ name: '', customPrompt: '' });
        setShowCreateForm(false);
        alert('Bot created successfully!');
      } else {
        alert('Failed to create bot: ' + data.error);
      }
    } catch (error) {
      console.error('Error creating bot:', error);
      alert('Error creating bot');
    }
  };

  const handleUpdateBot = async (botUid, updateData) => {
    try {
      const response = await fetch(`http://localhost:3002/api/bots/${botUid}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updateData),
      });

      const data = await response.json();
      
      if (data.success) {
        setBots(bots.map(bot => bot.uid === botUid ? data.data : bot));
        setEditingBot(null);
        alert('Bot updated successfully!');
      } else {
        alert('Failed to update bot: ' + data.error);
      }
    } catch (error) {
      console.error('Error updating bot:', error);
      alert('Error updating bot');
    }
  };

  const handleDeleteBot = async (botUid) => {
    if (!confirm('Are you sure you want to delete this bot?')) return;

    try {
      const response = await fetch(`http://localhost:3002/api/bots/${botUid}`, {
        method: 'DELETE',
      });

      const data = await response.json();
      
      if (data.success) {
        setBots(bots.filter(bot => bot.uid !== botUid));
        alert('Bot deleted successfully!');
      } else {
        alert('Failed to delete bot: ' + data.error);
      }
    } catch (error) {
      console.error('Error deleting bot:', error);
      alert('Error deleting bot');
    }
  };

  const handleUpdateWebhooks = async (botUid) => {
    try {
      const response = await fetch(`http://localhost:3002/api/bots/${botUid}/webhooks`, {
        method: 'POST',
      });

      const data = await response.json();
      
      if (data.success) {
        alert('Webhooks updated successfully!');
      } else {
        alert('Failed to update webhooks: ' + data.error);
      }
    } catch (error) {
      console.error('Error updating webhooks:', error);
      alert('Error updating webhooks');
    }
  };

  return (
    <section>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold text-gray-800">Bot Management</h2>
        <div className="space-x-2">
          <button 
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="bg-blue-600 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-700 transition"
          >
            {showCreateForm ? 'Cancel' : 'Create New Bot'}
          </button>
          <button 
            onClick={fetchBots}
            className="bg-gray-200 text-gray-700 font-bold py-2 px-4 rounded-md hover:bg-gray-300 transition"
          >
            Refresh
          </button>
        </div>
      </div>

      {/* Create Bot Form */}
      {showCreateForm && (
        <div className="bg-white/80 backdrop-blur-sm shadow-lg rounded-lg p-6 mb-6 border border-white/20">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Create New Receptionist Bot</h3>
          <form onSubmit={handleCreateBot} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Bot Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter bot name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Custom Prompt (Optional)
              </label>
              <textarea
                value={formData.customPrompt}
                onChange={(e) => setFormData({...formData, customPrompt: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows="4"
                placeholder="Enter custom prompt (leave empty for default receptionist prompt)"
              />
            </div>
            <div className="flex space-x-2">
              <button
                type="submit"
                className="bg-green-600 text-white font-bold py-2 px-4 rounded-md hover:bg-green-700 transition"
              >
                Create Bot
              </button>
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="bg-gray-500 text-white font-bold py-2 px-4 rounded-md hover:bg-gray-600 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Bots List */}
      <div className="bg-white/80 backdrop-blur-sm shadow-lg rounded-lg overflow-hidden border border-white/20">
        {isLoading ? (
          <p className="p-4 text-center">Loading bots...</p>
        ) : !Array.isArray(bots) || bots.length === 0 ? (
          <p className="p-4 text-center">No bots found. Create your first bot above.</p>
        ) : (
          <ul className="divide-y divide-gray-200">
            {bots.map((bot) => (
              <li key={bot.uid} className="p-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <p className="font-medium text-gray-900">{bot.name}</p>
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                        {bot.status || 'Active'}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mb-2">{bot.description}</p>
                    <p className="text-xs text-gray-400 font-mono mb-2">UID: {bot.uid}</p>
                    <div className="text-xs text-gray-500">
                      <p>Voice: {bot.voice || 'alloy'}</p>
                      <p>Language: {bot.language || 'en'}</p>
                      <p>Temperature: {bot.temperature || 0.7}</p>
                    </div>
                  </div>
                  <div className="flex flex-col space-y-2 ml-4">
                    <button 
                      onClick={() => handleUpdateWebhooks(bot.uid)}
                      className="text-blue-600 hover:text-blue-800 text-sm"
                    >
                      Update Webhooks
                    </button>
                    <button 
                      onClick={() => setEditingBot(editingBot === bot.uid ? null : bot.uid)}
                      className="text-yellow-600 hover:text-yellow-800 text-sm"
                    >
                      {editingBot === bot.uid ? 'Cancel Edit' : 'Edit'}
                    </button>
                    <button 
                      onClick={() => handleDeleteBot(bot.uid)}
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
                
                {/* Edit Form */}
                {editingBot === bot.uid && (
                  <div className="mt-4 p-4 bg-gray-50 rounded-md">
                    <h4 className="font-medium text-gray-800 mb-2">Edit Bot</h4>
                    <div className="space-y-2">
                      <input
                        type="text"
                        defaultValue={bot.name}
                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
                        placeholder="Bot name"
                        id={`edit-name-${bot.uid}`}
                      />
                      <button
                        onClick={() => {
                          const newName = document.getElementById(`edit-name-${bot.uid}`).value;
                          if (newName && newName !== bot.name) {
                            handleUpdateBot(bot.uid, { name: newName });
                          }
                        }}
                        className="bg-blue-600 text-white text-xs px-3 py-1 rounded hover:bg-blue-700"
                      >
                        Save Changes
                      </button>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
