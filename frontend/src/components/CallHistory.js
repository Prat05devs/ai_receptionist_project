'use client';

import { useState, useEffect } from 'react';

export default function CallHistory() {
  const [logs, setLogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [expandedTranscript, setExpandedTranscript] = useState(null);

  const fetchLogs = async () => {
    try {
      console.log('Fetching call logs...');
      // NOTE: Replace with your actual ngrok or deployed backend URL
      const response = await fetch('http://localhost:3002/api/call-logs');
      console.log('Response status:', response.status);
      const data = await response.json();
      console.log('Call logs data:', data);
      
      // Handle both array and object responses
      if (Array.isArray(data)) {
        console.log('Setting logs array:', data.length, 'items');
        setLogs(data);
      } else if (data.success && Array.isArray(data.data)) {
        console.log('Setting logs from data.data:', data.data.length, 'items');
        setLogs(data.data);
      } else {
        console.log('Unexpected call logs response format:', data);
        setLogs([]);
      }
    } catch (error) {
      console.error("Failed to fetch call logs:", error);
      setLogs([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
    const interval = setInterval(fetchLogs, 15000); // Refresh every 15 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold text-gray-800">Call History</h2>
        <button 
          onClick={() => {
            setIsLoading(true);
            fetchLogs();
          }} 
          className="bg-blue-600 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-700 transition"
        >
          {isLoading ? 'Loading...' : 'Refresh'}
        </button>
      </div>
      <div className="bg-white/80 backdrop-blur-sm shadow-lg rounded-lg overflow-x-auto border border-white/20">
        {isLoading ? (
          <p className="p-4 text-center">Loading call logs...</p>
        ) : logs.length === 0 ? (
          <div className="p-4 text-center">
            <p>No call logs yet. Click Refresh to load existing logs.</p>
            <p className="text-sm text-gray-500 mt-2">Debug: logs.length = {logs.length}</p>
          </div>
        ) : (
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Timestamp</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Guest/Service</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Summary</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Transcript</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {logs.map((log, index) => (
                <tr key={log.id || index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(log.timestamp || log.receivedAt).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {log.duration ? `${log.duration}s` : 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {log.guestMentioned || log.employeeMentioned ? (
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                        {log.guestMentioned || log.employeeMentioned}
                      </span>
                    ) : (
                      <span className="text-gray-400">None</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 max-w-xs">
                    <div className="truncate" title={log.callSummary}>
                      {log.callSummary || 'No summary available'}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 max-w-xl">
                    {log.transcript ? (
                      <div>
                        <div className="truncate" title={log.transcript}>
                          {log.transcript.length > 100 
                            ? `${log.transcript.substring(0, 100)}...` 
                            : log.transcript}
                        </div>
                        {log.transcript.length > 100 && (
                          <button
                            onClick={() => setExpandedTranscript(expandedTranscript === log.id ? null : log.id)}
                            className="text-blue-600 hover:text-blue-800 text-xs mt-1"
                          >
                            {expandedTranscript === log.id ? 'Show Less' : 'Show Full Transcript'}
                          </button>
                        )}
                        {expandedTranscript === log.id && (
                          <div className="mt-2 p-3 bg-gray-50 rounded-md border max-h-40 overflow-y-auto">
                            <div className="text-sm text-gray-700 whitespace-pre-wrap">
                              {log.transcript}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <span className="text-gray-400">No transcript available</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
