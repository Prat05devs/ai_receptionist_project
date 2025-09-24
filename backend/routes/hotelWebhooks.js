const express = require('express');
const router = express.Router();
const { guests, reservations, callLogs } = require('../data/mockDatabase');

// Pre-call webhook - Fetch guest data before call starts
router.post('/pre-call', (req, res) => {
  console.log('Hotel Pre-call webhook triggered with data:', req.body);
  
  const { guestId, reservationId, phoneNumber } = req.body;
  
  // Simulate fetching guest data from hotel system
  const guestData = {
    hotelName: 'Grand Plaza Hotel',
    currentTime: new Date().toISOString(),
    location: 'Downtown Business District',
    checkInTime: '3:00 PM',
    checkOutTime: '11:00 AM',
    conciergeAvailable: true,
    roomServiceHours: '6:00 AM - 11:00 PM',
    amenities: ['Pool', 'Spa', 'Restaurant', 'Business Center', 'Fitness Center'],
    weather: 'Sunny, 72°F',
    specialEvents: 'Wine tasting in lobby at 6 PM'
  };

  // If we have guest/reservation info, fetch specific data
  if (guestId || reservationId) {
    const guest = guests.find(g => g.id === guestId || g.reservationId === reservationId);
    const reservation = reservations.find(r => r.id === reservationId || r.guestId === guestId);
    
    if (guest) {
      guestData.guestName = guest.name;
      guestData.roomNumber = guest.roomNumber;
      guestData.checkInDate = guest.checkInDate;
      guestData.checkOutDate = guest.checkOutDate;
      guestData.preferences = guest.preferences;
      guestData.lastStay = guest.lastStay;
    }
    
    if (reservation) {
      guestData.reservationStatus = reservation.status;
      guestData.roomType = reservation.roomType;
      guestData.specialRequests = reservation.specialRequests;
    }
  }

  console.log('Pre-call data prepared:', guestData);
  res.status(200).json(guestData);
});

// In-call function - Look up guest information
router.post('/lookup-guest', (req, res) => {
  console.log('Hotel In-call function /lookup-guest triggered with data:', req.body);
  
  const { guestIdentifier } = req.body.parameters || req.body;
  
  if (!guestIdentifier) {
    return res.status(400).json({
      success: false,
      error: 'Guest identifier is required',
      suggestions: ['Please provide your reservation ID, booking reference, or full name']
    });
  }

  // Search for guest by various identifiers
  const guest = guests.find(g => 
    g.id.toLowerCase().includes(guestIdentifier.toLowerCase()) ||
    g.name.toLowerCase().includes(guestIdentifier.toLowerCase()) ||
    g.reservationId.toLowerCase().includes(guestIdentifier.toLowerCase())
  );

  const reservation = reservations.find(r => 
    r.id.toLowerCase().includes(guestIdentifier.toLowerCase()) ||
    r.guestId.toLowerCase().includes(guestIdentifier.toLowerCase())
  );

  if (!guest && !reservation) {
    return res.status(404).json({
      success: false,
      error: 'Guest not found',
      suggestions: [
        'Please check your reservation ID or booking reference',
        'Try using your full name as registered',
        'Contact our front desk at extension 1000 for assistance'
      ]
    });
  }

  const response = {
    success: true,
    guest: guest || {
      name: 'Guest',
      id: reservation?.guestId || 'Unknown'
    },
    reservation: reservation || {
      id: guest?.reservationId || 'Unknown',
      status: 'Confirmed'
    },
    roomNumber: guest?.roomNumber || 'TBD',
    checkInDate: guest?.checkInDate || reservation?.checkInDate,
    checkOutDate: guest?.checkOutDate || reservation?.checkOutDate,
    roomType: reservation?.roomType || 'Standard',
    status: guest?.status || reservation?.status || 'Confirmed',
    specialRequests: reservation?.specialRequests || [],
    preferences: guest?.preferences || {},
    canCheckIn: guest?.status === 'Confirmed' && new Date() >= new Date(guest?.checkInDate),
    canCheckOut: guest?.status === 'Checked In' && new Date() <= new Date(guest?.checkOutDate),
    amenities: ['Pool', 'Spa', 'Restaurant', 'Business Center', 'Fitness Center'],
    conciergeAvailable: true,
    roomServiceHours: '6:00 AM - 11:00 PM'
  };

  console.log('Guest lookup result:', response);
  res.status(200).json(response);
});

// Post-call webhook - Process call details after conversation ends
router.post('/post-call', (req, res) => {
  console.log('Hotel Post-call webhook triggered with data:', req.body);
  
  const callData = req.body;
  // Handle transcript as array or string
  let transcript = '';
  if (Array.isArray(callData.transcript)) {
    transcript = callData.transcript.map(entry => {
      if (Array.isArray(entry) && entry.length >= 2) {
        return `${entry[0]}: ${entry[1]}`;
      }
      return entry;
    }).join('\n');
  } else {
    transcript = callData.transcript || '';
  }
  // Calculate duration from timestamps if not provided
  let duration = callData.duration || 0;
  if (duration === 0 && callData.createdAt && callData.endedAt) {
    const startTime = new Date(callData.createdAt);
    const endTime = new Date(callData.endedAt);
    duration = Math.round((endTime - startTime) / 1000); // Convert to seconds
  }
  
  // Extract guest information from transcript
  const guestMentioned = extractGuestFromTranscript(transcript);
  const serviceRequested = extractServiceRequest(transcript);
  
  const newLog = {
    id: `hotel-call-${Date.now()}`,
    timestamp: new Date().toISOString(),
    duration: duration,
    transcript: transcript,
    guestMentioned: guestMentioned,
    serviceRequested: serviceRequested,
    callSummary: generateHotelCallSummary(transcript, guestMentioned, serviceRequested),
    callType: determineCallType(transcript),
    priority: determinePriority(serviceRequested),
    followUpRequired: requiresFollowUp(serviceRequested),
    status: 'completed',
    ...callData,
    receivedAt: new Date().toISOString()
  };

  callLogs.unshift(newLog);
  
  console.log('Hotel call logged:', {
    id: newLog.id,
    duration: newLog.duration,
    guestMentioned: newLog.guestMentioned,
    serviceRequested: newLog.serviceRequested,
    summary: newLog.callSummary
  });

  res.status(200).json({ 
    status: "log_received",
    callId: newLog.id,
    summary: newLog.callSummary,
    followUpRequired: newLog.followUpRequired
  });
});

// Helper functions
function extractGuestFromTranscript(transcript) {
  const guestPatterns = [
    /guest\s+([A-Za-z\s]+)/i,
    /reservation\s+([A-Z0-9-]+)/i,
    /booking\s+([A-Z0-9-]+)/i,
    /name\s+is\s+([A-Za-z\s]+)/i
  ];
  
  for (const pattern of guestPatterns) {
    const match = transcript.match(pattern);
    if (match) return match[1].trim();
  }
  
  return 'Unknown Guest';
}

function extractServiceRequest(transcript) {
  const serviceKeywords = {
    'check-in': ['check in', 'checkin', 'arrival', 'checking in'],
    'check-out': ['check out', 'checkout', 'departure', 'leaving'],
    'room-service': ['room service', 'food', 'meal', 'order'],
    'concierge': ['concierge', 'recommendations', 'restaurants', 'activities'],
    'housekeeping': ['housekeeping', 'cleaning', 'towels', 'room cleaning'],
    'maintenance': ['maintenance', 'repair', 'broken', 'not working'],
    'billing': ['bill', 'payment', 'charge', 'invoice']
  };
  
  for (const [service, keywords] of Object.entries(serviceKeywords)) {
    if (keywords.some(keyword => transcript.toLowerCase().includes(keyword))) {
      return service;
    }
  }
  
  return 'general-inquiry';
}

function generateHotelCallSummary(transcript, guestMentioned, serviceRequested) {
  const baseSummary = `Hotel guest inquiry received`;
  const guestInfo = guestMentioned !== 'Unknown Guest' ? ` - Guest: ${guestMentioned}` : '';
  const serviceInfo = serviceRequested !== 'general-inquiry' ? ` - Service: ${serviceRequested.replace('-', ' ')}` : '';
  
  return `${baseSummary}${guestInfo}${serviceInfo} - Status: Processed - Hotel: Grand Plaza Hotel`;
}

function determineCallType(transcript) {
  if (transcript.toLowerCase().includes('check in') || transcript.toLowerCase().includes('arrival')) {
    return 'check-in';
  } else if (transcript.toLowerCase().includes('check out') || transcript.toLowerCase().includes('departure')) {
    return 'check-out';
  } else if (transcript.toLowerCase().includes('room service') || transcript.toLowerCase().includes('food')) {
    return 'room-service';
  } else if (transcript.toLowerCase().includes('concierge') || transcript.toLowerCase().includes('recommendation')) {
    return 'concierge';
  } else {
    return 'general-inquiry';
  }
}

function determinePriority(serviceRequested) {
  const highPriority = ['maintenance', 'billing'];
  const mediumPriority = ['check-in', 'check-out', 'room-service'];
  
  if (highPriority.includes(serviceRequested)) return 'high';
  if (mediumPriority.includes(serviceRequested)) return 'medium';
  return 'low';
}

function requiresFollowUp(serviceRequested) {
  const followUpServices = ['maintenance', 'billing', 'concierge'];
  return followUpServices.includes(serviceRequested);
}

module.exports = router;
