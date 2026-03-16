let businessData = null;

// --- Fetch Knowledge Base ---
async function loadKnowledge() {
    try {
        const response = await fetch('knowledge.json');
        businessData = await response.json();
    } catch (e) {
        console.error("Knowledge base not found, using defaults.");
    }
}

// --- AI Logic (RAG-lite) ---
function getAIResponse(text) {
    if (!businessData) return "I'm ready to help, but I'm still loading my business knowledge.";
    
    const query = text.toLowerCase();
    
    // Check FAQ
    for (const faq of businessData.faq) {
        if (query.includes(faq.question.toLowerCase().split(' ').slice(0, 3).join(' '))) {
            return faq.answer;
        }
    }

    // Check Services
    for (const service of businessData.services) {
        if (query.includes(service.name.toLowerCase())) {
            return `${service.name}: ${service.description} Pricing starts at ${service.price}.`;
        }
    }

    if (query.includes("price") || query.includes("cost")) {
        return "Our pricing varies by service. For example, our Custom AI Chatbots start at $499 setup + $99/mo. Would you like a custom quote?";
    }

    if (query.includes("who") || query.includes("about")) {
        return businessData.about;
    }

    return "That's a great question! While I'm in prototype mode, I can tell you about our AI Chatbots, Voice Assistants, and pricing. What would you like to know more about?";
}

// --- Chat Logic ---
async function handleSend() {
    const text = userInput.value.trim();
    if (!text) return;

    addMessage(text, 'user');
    userInput.value = '';

    // Mock thinking state
    const thinkingMsg = "Thinking...";
    addMessage(thinkingMsg, 'system');
    
    setTimeout(() => {
        // Remove the "Thinking..." message (last element)
        messagesContainer.lastElementChild.remove();
        
        const response = getAIResponse(text);
        addMessage(response, 'system');
        speak(response);
    }, 1000);
}

sendBtn.addEventListener('click', handleSend);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend();
});

// --- Initialization ---
window.addEventListener('load', () => {
    loadKnowledge();
    setTimeout(() => {
        const greeting = "Welcome to Vantage AI. I'm trained on your business data and ready to help. How can I assist you today?";
        addMessage(greeting, 'system');
        speak(greeting);
    }, 1000);
});
