const express = require('express');
const router = express.Router();
const { employees, callLogs, visitors } = require('../data/mockDatabase');

// 1. Pre-call Webhook Endpoint
// Returns initial context to the AI before the call starts.
router.post('/pre-call', (req, res) => {
    console.log('Pre-call webhook triggered with data:', req.body);
    
    // Generate a visitor ID for tracking
    const visitorId = `VIS-${Date.now()}`;
    
    // This provides context for the AI's initial prompt.
    res.status(200).json({
        context: {
            companyName: "Innovate Inc.",
            welcomeMessage: "Welcome to Innovate Inc. I'm your AI receptionist. How can I help you today?",
            visitorId: visitorId,
            currentTime: new Date().toLocaleString(),
            buildingInfo: {
                floors: "10 floors",
                departments: ["Engineering", "Marketing", "HR", "Finance", "Sales"],
                amenities: ["Cafeteria on Floor 5", "Parking Garage", "Visitor Parking on Ground Floor"]
            }
        }
    });
});

// 2. In-call Function Call Endpoint
// Fetches employee details based on a name provided during the call.
router.post('/lookup-employee', (req, res) => {
    console.log('In-call function /lookup-employee triggered with data:', req.body);
    const employeeName = req.body.parameters?.employeeName || '';

    // Search for exact match first, then partial match
    let foundEmployee = employees.find(emp => emp.name.toLowerCase() === employeeName.toLowerCase());
    
    if (!foundEmployee) {
        // Try partial matching
        foundEmployee = employees.find(emp => 
            emp.name.toLowerCase().includes(employeeName.toLowerCase()) ||
            employeeName.toLowerCase().includes(emp.name.toLowerCase())
        );
    }

    if (foundEmployee) {
        res.status(200).json({
            data: {
                name: foundEmployee.name,
                department: foundEmployee.department,
                location: foundEmployee.location,
                status: foundEmployee.status,
                directions: `To reach ${foundEmployee.name}, please go to ${foundEmployee.location}. They are currently ${foundEmployee.status.toLowerCase()}.`,
                canNotify: foundEmployee.status === "Available" || foundEmployee.status === "In a meeting"
            }
        });
    } else {
        // Suggest similar names
        const suggestions = employees
            .filter(emp => 
                emp.name.toLowerCase().includes(employeeName.toLowerCase().split(' ')[0]) ||
                emp.name.toLowerCase().includes(employeeName.toLowerCase().split(' ')[1] || '')
            )
            .slice(0, 3)
            .map(emp => emp.name);

        res.status(200).json({
            data: {
                error: "I'm sorry, I could not find an employee by that name.",
                suggestions: suggestions.length > 0 ? suggestions : null,
                availableEmployees: employees.map(emp => emp.name)
            }
        });
    }
});

// 3. Post-call Webhook Endpoint
// Receives and logs the call transcript and metadata after the call ends.
router.post('/post-call', (req, res) => {
    console.log('Post-call webhook triggered with data:', req.body);
    
    // Extract key information from the call
    const callData = req.body;
    const transcript = callData.transcript || '';
    const duration = callData.duration || 0;
    
    // Extract employee name from transcript if mentioned
    const employeeMentioned = extractEmployeeFromTranscript(transcript);
    
    const newLog = {
        id: `call-${Date.now()}`,
        timestamp: new Date().toISOString(),
        duration: duration,
        transcript: transcript,
        employeeMentioned: employeeMentioned,
        callSummary: generateCallSummary(transcript, employeeMentioned),
        visitorArrival: new Date().toISOString(),
        status: 'completed',
        ...callData,
        receivedAt: new Date().toISOString()
    };
    
    callLogs.unshift(newLog); // Add to the beginning of the array
    
    // Log to console for debugging
    console.log('Call logged:', {
        id: newLog.id,
        duration: newLog.duration,
        employeeMentioned: newLog.employeeMentioned,
        summary: newLog.callSummary
    });
    
    res.status(200).json({ 
        status: "log_received",
        callId: newLog.id,
        summary: newLog.callSummary
    });
});

// Helper function to extract employee name from transcript
function extractEmployeeFromTranscript(transcript) {
    const lowerTranscript = transcript.toLowerCase();
    for (const employee of employees) {
        const nameParts = employee.name.toLowerCase().split(' ');
        if (nameParts.some(part => lowerTranscript.includes(part))) {
            return employee.name;
        }
    }
    return null;
}

// Helper function to generate call summary
function generateCallSummary(transcript, employeeMentioned) {
    let summary = "Visitor inquiry received";
    
    if (employeeMentioned) {
        const employee = employees.find(emp => emp.name === employeeMentioned);
        if (employee) {
            summary += ` - Looking for ${employee.name} (${employee.department})`;
            summary += ` - Location: ${employee.location}`;
            summary += ` - Status: ${employee.status}`;
        }
    }
    
    if (transcript.toLowerCase().includes('meeting') || transcript.toLowerCase().includes('appointment')) {
        summary += " - Meeting/appointment related";
    }
    
    if (transcript.toLowerCase().includes('directions') || transcript.toLowerCase().includes('where')) {
        summary += " - Requested directions";
    }
    
    return summary;
}

// 4. Endpoint for the Frontend
// Allows the frontend UI to fetch all collected call logs. 
router.get('/call-logs', (req, res) => {
    res.status(200).json(callLogs);
});

module.exports = router;
