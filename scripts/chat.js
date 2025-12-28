// Chat functionality matching Figma design

let chatHistory = [];

// Handle image upload
function handleImageUpload(event) {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = function(e) {
            addImageMessage(e.target.result);
        };
        reader.readAsDataURL(file);
    }
}

// Add image message
function addImageMessage(imageSrc) {
    const messagesContainer = document.getElementById('chatMessages');
    const imageDiv = document.createElement('div');
    imageDiv.className = 'building-renders';
    imageDiv.innerHTML = `
        <div class="render-card">
            <img src="${imageSrc}" alt="Uploaded image">
        </div>
    `;
    messagesContainer.appendChild(imageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Send chat message
function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (message) {
        addChatMessage(message, 'user');
        input.value = '';
        
        // Simulate AI response
        setTimeout(() => {
            const response = generateAIResponse(message);
            addChatMessage(response, 'bot');
        }, 1000);
    }
}

// Add chat message
function addChatMessage(text, sender) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageGroup = document.createElement('div');
    messageGroup.className = `message-group ${sender}`;
    
    messageGroup.innerHTML = `
        <div class="message-content">
            <p>${text}</p>
        </div>
    `;
    
    messagesContainer.appendChild(messageGroup);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    chatHistory.push({ text, sender, timestamp: new Date() });
}

// Generate AI response
function generateAIResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    
    // Context-aware responses for architecture design
    if (lowerMessage.includes('floor') || lowerMessage.includes('dimension')) {
        return "I can help you create a floor plan! The current dimensions are " + floorPlan.width + "ft x " + floorPlan.length + "ft. Would you like to modify them?";
    }
    
    if (lowerMessage.includes('wall')) {
        return "To add walls, select the wall tool from the toolbar and click and drag on the canvas. Walls will automatically snap to the grid for precise placement.";
    }
    
    if (lowerMessage.includes('door') || lowerMessage.includes('window')) {
        return "You can add doors and windows by selecting the respective tool and clicking on a wall. They'll be placed automatically with proper spacing.";
    }
    
    if (lowerMessage.includes('furniture')) {
        return "Check out the furniture library on the right sidebar! We have office furniture, seating, storage, and more. Click any item to add it to your floor plan.";
    }
    
    if (lowerMessage.includes('material')) {
        return "Browse the materials section on the right to select finishes for your design. We have concrete, wood, glass, steel, brick, marble, and more!";
    }
    
    if (lowerMessage.includes('3d') || lowerMessage.includes('render')) {
        return "Switch to 3D view using the buttons at the bottom of the canvas. You can see your design in isometric 3D or request a photorealistic render!";
    }
    
    if (lowerMessage.includes('cost') || lowerMessage.includes('budget')) {
        return "The cost breakdown is shown on the right sidebar. Total carpet area is 64,000 sq ft, divided into departments and pods with individual cost estimates.";
    }
    
    if (lowerMessage.includes('save') || lowerMessage.includes('export')) {
        return "Your design is automatically saved as you work. You can export to various formats including PDF, DWG, and 3D models (coming soon).";
    }
    
    if (lowerMessage.includes('revise') || lowerMessage.includes('change')) {
        return "I'll help you revise the design. What specific changes would you like to make? You can modify dimensions, move furniture, or change materials.";
    }
    
    if (lowerMessage.includes('research center') || lowerMessage.includes('nexus')) {
        return "The Nexus Research Center design includes offices, services, and public areas. I can help you optimize the layout for research activities and collaboration spaces.";
    }
    
    // Default responses
    const defaultResponses = [
        "I'm analyzing your design. What would you like to focus on - layout, materials, or functionality?",
        "Great question! I can help you with floor plans, 3D visualization, material selection, and cost estimation. What interests you?",
        "Let me help you create an amazing research center. Would you like to start with the floor plan or explore furniture options?",
        "I'm here to assist with your architectural design. Try asking about walls, doors, furniture, or materials!",
        "Your Nexus Research Center is taking shape! What aspect would you like to work on next?"
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

// Handle Enter key
function handleChatEnter(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

// Initialize chat with welcome message
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        addChatMessage("Welcome to the Nexus Research Center design studio! I'm your AI assistant. I can help you create floor plans, add furniture, select materials, and visualize your design in 3D. What would you like to start with?", 'bot');
    }, 1000);
});

