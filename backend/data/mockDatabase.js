// Mock hotel guest database
const guests = [
    { 
        id: 'guest-001', 
        name: 'John Smith', 
        reservationId: 'RES-2024-001', 
        roomNumber: '1205', 
        checkInDate: '2024-09-21', 
        checkOutDate: '2024-09-25', 
        status: 'Checked In', 
        phone: '+1-555-0123', 
        email: 'john.smith@email.com', 
        preferences: ['High floor', 'City view', 'Extra pillows'], 
        lastStay: '2024-08-15', 
        specialRequests: ['Late checkout', 'Airport shuttle'] 
    },
    { 
        id: 'guest-002', 
        name: 'Sarah Johnson', 
        reservationId: 'RES-2024-002', 
        roomNumber: '0803', 
        checkInDate: '2024-09-22', 
        checkOutDate: '2024-09-24', 
        status: 'Confirmed', 
        phone: '+1-555-0456', 
        email: 'sarah.johnson@email.com', 
        preferences: ['Quiet room', 'King bed'], 
        lastStay: '2024-07-20', 
        specialRequests: ['Spa appointment', 'Room service'] 
    },
    { 
        id: 'guest-003', 
        name: 'Michael Brown', 
        reservationId: 'RES-2024-003', 
        roomNumber: '1502', 
        checkInDate: '2024-09-20', 
        checkOutDate: '2024-09-23', 
        status: 'Checked In', 
        phone: '+1-555-0789', 
        email: 'michael.brown@email.com', 
        preferences: ['Business center access', 'Wake-up call'], 
        lastStay: '2024-06-10', 
        specialRequests: ['Meeting room', 'Concierge services'] 
    },
    { 
        id: 'guest-004', 
        name: 'Emily Davis', 
        reservationId: 'RES-2024-004', 
        roomNumber: 'TBD', 
        checkInDate: '2024-09-25', 
        checkOutDate: '2024-09-28', 
        status: 'Confirmed', 
        phone: '+1-555-0321', 
        email: 'emily.davis@email.com', 
        preferences: ['Pool view', 'Pet-friendly'], 
        lastStay: '2024-05-15', 
        specialRequests: ['Pet accommodation', 'Pool access'] 
    },
    { 
        id: 'guest-005', 
        name: 'David Wilson', 
        reservationId: 'RES-2024-005', 
        roomNumber: '2201', 
        checkInDate: '2024-09-19', 
        checkOutDate: '2024-09-22', 
        status: 'Checked In', 
        phone: '+1-555-0654', 
        email: 'david.wilson@email.com', 
        preferences: ['Suite upgrade', 'Champagne service'], 
        lastStay: '2024-04-20', 
        specialRequests: ['Anniversary celebration', 'Romantic dinner'] 
    }
];

// Mock reservation database
const reservations = [
    { 
        id: 'RES-2024-001', 
        guestId: 'guest-001', 
        roomType: 'Deluxe King', 
        status: 'Confirmed', 
        checkInDate: '2024-09-21', 
        checkOutDate: '2024-09-25', 
        specialRequests: ['Late checkout', 'Airport shuttle'], 
        totalAmount: 1200.00, 
        paymentStatus: 'Paid' 
    },
    { 
        id: 'RES-2024-002', 
        guestId: 'guest-002', 
        roomType: 'Standard Queen', 
        status: 'Confirmed', 
        checkInDate: '2024-09-22', 
        checkOutDate: '2024-09-24', 
        specialRequests: ['Spa appointment', 'Room service'], 
        totalAmount: 600.00, 
        paymentStatus: 'Paid' 
    },
    { 
        id: 'RES-2024-003', 
        guestId: 'guest-003', 
        roomType: 'Executive Suite', 
        status: 'Confirmed', 
        checkInDate: '2024-09-20', 
        checkOutDate: '2024-09-23', 
        specialRequests: ['Meeting room', 'Concierge services'], 
        totalAmount: 1800.00, 
        paymentStatus: 'Paid' 
    },
    { 
        id: 'RES-2024-004', 
        guestId: 'guest-004', 
        roomType: 'Pool View King', 
        status: 'Confirmed', 
        checkInDate: '2024-09-25', 
        checkOutDate: '2024-09-28', 
        specialRequests: ['Pet accommodation', 'Pool access'], 
        totalAmount: 900.00, 
        paymentStatus: 'Pending' 
    },
    { 
        id: 'RES-2024-005', 
        guestId: 'guest-005', 
        roomType: 'Presidential Suite', 
        status: 'Confirmed', 
        checkInDate: '2024-09-19', 
        checkOutDate: '2024-09-22', 
        specialRequests: ['Anniversary celebration', 'Romantic dinner'], 
        totalAmount: 2400.00, 
        paymentStatus: 'Paid' 
    }
];

// Keep employees for backward compatibility
const employees = [
    { id: 1, name: "Alice Johnson", department: "Engineering", location: "Floor 12, Desk A4", status: "Available" },
    { id: 2, name: "Bob Williams", department: "Marketing", location: "Floor 10, Desk B2", status: "In a meeting" },
    { id: 3, name: "Charlie Brown", department: "HR", location: "Floor 10, Desk C1", status: "Away" },
    { id: 4, name: "Diana Prince", department: "Finance", location: "Floor 8, Desk D3", status: "Available" },
    { id: 5, name: "Eve Smith", department: "Sales", location: "Floor 6, Desk E1", status: "In a meeting" },
    { id: 6, name: "Frank Miller", department: "Engineering", location: "Floor 12, Desk F2", status: "Available" }
];

// An array to store incoming call logs from the post-call webhook.
let callLogs = [
  {
    id: 'hotel-call-1758616762643',
    timestamp: '2025-09-23T08:39:22.126Z',
    duration: 24,
    transcript: 'user: Introduce yourself and ask user how can you help today\nuser: Hello. Who am I talking to?\nuser: Am I audible?\nuser: I can\'t hear your voice.\nuser: I can\'t hear any voice right now.',
    guestMentioned: 'Unknown Guest',
    serviceRequested: 'general-inquiry',
    callSummary: 'Hotel guest inquiry received - Status: Processed - Hotel: Grand Plaza Hotel',
    callType: 'general-inquiry',
    priority: 'low',
    followUpRequired: false,
    status: 'completed',
    receivedAt: '2025-09-23T08:39:22.126Z'
  },
  {
    id: 'hotel-call-1758616881435',
    timestamp: '2025-09-23T08:41:20.859Z',
    duration: 27,
    transcript: 'user: Introduce yourself and ask user how can you help today\nuser: I can\'t hear your voice.\nuser: Tell me about the hotels.',
    guestMentioned: 'Unknown Guest',
    serviceRequested: 'general-inquiry',
    callSummary: 'Hotel guest inquiry received - Status: Processed - Hotel: Grand Plaza Hotel',
    callType: 'general-inquiry',
    priority: 'low',
    followUpRequired: false,
    status: 'completed',
    receivedAt: '2025-09-23T08:41:20.859Z'
  }
];

// An array to store visitor information
let visitors = [
    { id: 1, name: "John Doe", company: "Tech Corp", purpose: "Meeting", employeeVisiting: "Alice Johnson", arrivalTime: "2024-01-15T10:30:00Z" },
    { id: 2, name: "Jane Smith", company: "Design Inc", purpose: "Interview", employeeVisiting: "Charlie Brown", arrivalTime: "2024-01-15T14:00:00Z" }
];

module.exports = { employees, guests, reservations, callLogs, visitors };
